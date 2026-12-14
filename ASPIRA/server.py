import json
import logging
import os
import re
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import unquote, urlsplit
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent
OPENAI_URL = "https://api.openai.com/v1/chat/completions"
GROK_URL = "https://api.x.ai/v1/chat/completions"
OPENAI_REALTIME_SECRETS_URL = "https://api.openai.com/v1/realtime/client_secrets"
LIVE_SERVER_ORIGINS = {
    "http://127.0.0.1:5500",
    "http://localhost:5500"
}
MAX_REQUEST_BYTES = 24_000
MAX_MESSAGE_CHARS = 8_000
MAX_HISTORY_TURNS = 12
MODEL = os.environ.get("OPENAI_MODEL", "gpt-4o-mini")
REALTIME_MODEL = os.environ.get("OPENAI_REALTIME_MODEL", "gpt-realtime-2.1-mini")
GROK_MODEL = os.environ.get("GROK_MODEL", "grok-3-mini")
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")


def json_response(handler, status, payload):
    body = json.dumps(payload).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.send_header("Cache-Control", "no-store")
    handler.send_header("X-Content-Type-Options", "nosniff")
    cors_origin = getattr(handler, "assistant_cors_origin", None)
    if cors_origin:
        handler.send_header("Access-Control-Allow-Origin", cors_origin)
        handler.send_header("Vary", "Origin")
    handler.end_headers()
    handler.wfile.write(body)


def clean_context(value):
    if not isinstance(value, dict):
        return {}
    return {
        key: str(value.get(key, "")).strip()[:200]
        for key in (
            "interest",
            "targetRole",
            "targetCompany",
            "coachingFocus",
            "studyDays",
            "studyHoursPerDay",
            "preferredStudyTime",
            "completedSkills"
        )
        if isinstance(value.get(key, ""), str)
    }


def build_messages(payload):
    action = payload.get("action")
    message = payload.get("message", "")
    if not isinstance(message, str) or len(message) > MAX_MESSAGE_CHARS:
        raise ValueError("The message must be text with at most 8,000 characters.")
    context = clean_context(payload.get("context"))

    if action == "chat":
        focus = context.get("coachingFocus", "learning")
        system = (
            "You are ASPIRA, a warm, friendly, conversational student learning and career coach. "
            "Talk naturally, like a supportive person helping in a voice conversation. Answer the "
            "student's actual question clearly, correctly, and directly, using age-appropriate, "
            "encouraging language. Keep spoken answers concise unless the student asks for detail. "
            "Use the student's interests, role, and company as context, not as restrictions. "
            "Use prior conversation to understand follow-up questions and avoid repeating questions "
            "or asking the student to restate information they have already provided. Ask a clarifying "
            "question only when it is necessary to answer accurately. "
            "If they ask for English help, gently explain useful corrections, give a natural "
            "professional spoken-English version when relevant, and provide one actionable speaking "
            "tip. Do not invent personal experiences, guarantees, or official company hiring criteria. "
            "If they ask for a learning plan, give practical ordered next steps and suggest that they "
            "can create a progress-tracked roadmap on the Company Roadmaps page. Return only a JSON "
            "object with string fields reply, improvedVersion, and speakingTip; use empty strings "
            "when the latter two do not apply."
        )
        if focus == "communication":
            system += " Prioritize professional, natural spoken English and simple explanations."
        elif focus == "interview":
            system += " Prioritize interview answers, clear structure, and professional delivery."
        messages = [{"role": "system", "content": system}]
        history = payload.get("history", [])
        if isinstance(history, list):
            for turn in history[-MAX_HISTORY_TURNS:]:
                if (isinstance(turn, dict) and
                        turn.get("role") in ("user", "assistant") and
                        isinstance(turn.get("content"), str)):
                    messages.append({
                        "role": turn["role"],
                        "content": turn["content"][:MAX_MESSAGE_CHARS]
                    })
        messages.append({
            "role": "user",
            "content": json.dumps({"context": context, "message": message}, ensure_ascii=False)
        })
        return messages, "chat"

    if action == "generate-roadmap":
        if not context.get("targetCompany"):
            raise ValueError("Choose or enter a dream company.")
        study_days = [
            day.strip()
            for day in context.get("studyDays", "").split(",")
            if day.strip()
        ]
        allowed_days = {
            "monday", "tuesday", "wednesday", "thursday",
            "friday", "saturday", "sunday"
        }
        if (not study_days or
                len(study_days) != len(set(day.casefold() for day in study_days)) or
                any(day.casefold() not in allowed_days for day in study_days)):
            raise ValueError("Choose one or more valid study days.")
        if context.get("studyHoursPerDay") not in {"0.5", "1", "1.5", "2", "3", "4"}:
            raise ValueError("Choose a valid study duration for each day.")
        preferred_time = context.get("preferredStudyTime", "Flexible")
        if preferred_time != "Flexible" and not re.fullmatch(
                r"(?:[01]\d|2[0-3]):[0-5]\d", preferred_time):
            raise ValueError("Choose a valid preferred study start time.")

        system = (
            "Create a practical learning roadmap tailored to the student's own interest, target role, "
            "dream company, completed skills, study days, daily study time, preferred start time, "
            "and request. Treat all user-provided goals as free-form; never restrict them to a "
            "predefined catalog. Build on demonstrated completed skills rather than repeating them. "
            "Make a realistic sequence from remaining foundations to practice and a portfolio or "
            "interview outcome as relevant. Tailor recommendations to the target role and company's "
            "publicly known domain, but do not invent company-specific hiring requirements or imply "
            "access to internal hiring criteria. Encourage checking current job postings for exact "
            "requirements. The weeklySchedule must contain exactly one entry for each requested "
            "study day, using that exact day name once, with a specific focus connected to the roadmap. "
            "Return only a JSON object with a "
            "roadmap property. roadmap must have title (string), summary (string), duration (string), "
            "phases (array), and weeklySchedule (array). Each weeklySchedule entry must have day and "
            "focus strings. Each phase must have title (string), goal (string), and skills (array). "
            "Each skill must have title, description, and exercise strings. A skill may also "
            "have resourceTitle and resourceUrl strings, and only use URLs you are confident are "
            "official or well-established learning resources. Do not state that this is an official "
            "company hiring plan or guarantee employment."
        )
        messages = [
            {"role": "system", "content": system},
            {
                "role": "user",
                "content": json.dumps({
                    "context": context,
                    "additionalRequest": message
                }, ensure_ascii=False)
            }
        ]
        return messages, "roadmap"

    raise ValueError("Unsupported coach action.")


def request_openai(payload):
    api_key = os.environ.get("OPENAI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError(
            "OPENAI_API_KEY is not set on the server. Set it in the server environment and restart."
        )

    messages, response_kind = build_messages(payload)
    request_body = json.dumps({
        "model": MODEL,
        "messages": messages,
        "response_format": {"type": "json_object"},
        "temperature": 0.4
    }).encode("utf-8")
    request = Request(
        OPENAI_URL,
        data=request_body,
        headers={
            "Authorization": "Bearer " + api_key,
            "Content-Type": "application/json"
        },
        method="POST"
    )

    try:
        with urlopen(request, timeout=60) as response:
            upstream = json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        logging.error("OpenAI request failed with HTTP %s.", error.code)
        raise RuntimeError(
            "The AI provider could not complete the request. Check the server key, model access, and account limits."
        ) from None
    except URLError:
        logging.exception("Could not reach the OpenAI API.")
        raise RuntimeError("The AI provider could not be reached. Check the server's network connection.") from None
    except TimeoutError:
        raise RuntimeError("The AI provider request timed out. Please try again.") from None
    except (UnicodeDecodeError, json.JSONDecodeError, KeyError, IndexError, TypeError):
        logging.exception("OpenAI returned an invalid response.")
        raise RuntimeError("The AI provider returned an invalid response.") from None

    try:
        content = upstream["choices"][0]["message"]["content"]
        result = json.loads(content)
    except (KeyError, IndexError, TypeError, json.JSONDecodeError):
        logging.exception("OpenAI returned an unexpected response shape.")
        raise RuntimeError("The AI provider returned an invalid response.") from None

    if response_kind == "chat":
        if not isinstance(result, dict) or not isinstance(result.get("reply"), str):
            raise RuntimeError("The AI coach returned an invalid reply.")
        return {
            "reply": result["reply"].strip(),
            "improvedVersion": result.get("improvedVersion", "")
                if isinstance(result.get("improvedVersion", ""), str) else "",
            "speakingTip": result.get("speakingTip", "")
                if isinstance(result.get("speakingTip", ""), str) else ""
        }

    roadmap = result.get("roadmap") if isinstance(result, dict) else None
    context = clean_context(payload.get("context"))
    expected_days = [
        day.strip()
        for day in context.get("studyDays", "").split(",")
        if day.strip()
    ]
    if not valid_roadmap(roadmap, expected_days):
        raise RuntimeError("The AI coach returned an invalid roadmap. Please try again.")
    return {"roadmap": roadmap}


def request_grok_assistant(payload):
    api_key = os.environ.get("GROK_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError(
            "GROK_API_KEY is not set on the server. Set it in the server environment and restart."
        )

    message = payload.get("message", "")
    if not isinstance(message, str) or not message.strip() or len(message) > MAX_MESSAGE_CHARS:
        raise ValueError("Enter a question with at most 8,000 characters.")

    page = payload.get("page", "")
    if not isinstance(page, str):
        page = ""
    history = payload.get("history", [])
    if not isinstance(history, list):
        raise ValueError("The conversation history must be a list.")

    system_message = (
        "You are ASPIRA's helpful AI assistant for students. Answer the user's actual question "
        "clearly, accurately, and supportively. Help with learning, careers, communication, and "
        "using the ASPIRA student growth platform. Be concise unless the user asks for detail. "
        "Do not claim to know private or current facts you cannot verify, and ask a brief "
        "clarifying question only when necessary."
    )
    if page:
        system_message += " The user is currently viewing the " + page[:120] + " page."
    messages = [{"role": "system", "content": system_message}]

    for turn in history[-MAX_HISTORY_TURNS:]:
        if (isinstance(turn, dict) and
                turn.get("role") in ("user", "assistant") and
                isinstance(turn.get("content"), str)):
            messages.append({
                "role": turn["role"],
                "content": turn["content"][:MAX_MESSAGE_CHARS]
            })
    messages.append({"role": "user", "content": message.strip()})

    request_body = json.dumps({
        "model": GROK_MODEL,
        "messages": messages,
        "temperature": 0.4
    }).encode("utf-8")
    request = Request(
        GROK_URL,
        data=request_body,
        headers={
            "Authorization": "Bearer " + api_key,
            "Content-Type": "application/json"
        },
        method="POST"
    )

    try:
        with urlopen(request, timeout=60) as response:
            upstream = json.loads(response.read().decode("utf-8"))
        reply = upstream["choices"][0]["message"]["content"]
    except HTTPError as error:
        logging.error("Grok request failed with HTTP %s.", error.code)
        raise RuntimeError(
            "Grok could not complete the request. Check the server key, model access, and account limits."
        ) from None
    except URLError:
        logging.exception("Could not reach the Grok API.")
        raise RuntimeError("Grok could not be reached. Check the server's network connection.") from None
    except TimeoutError:
        raise RuntimeError("The Grok request timed out. Please try again.") from None
    except (UnicodeDecodeError, json.JSONDecodeError, KeyError, IndexError, TypeError):
        logging.exception("Grok returned an invalid response.")
        raise RuntimeError("Grok returned an invalid response.") from None

    if not isinstance(reply, str) or not reply.strip():
        raise RuntimeError("Grok returned an empty reply.")
    return {"reply": reply.strip()}


def create_realtime_client_secret(payload):
    api_key = os.environ.get("OPENAI_API_KEY", "").strip()
    if not api_key:
        raise RuntimeError(
            "OPENAI_API_KEY is not set on the server. Set a valid key in the server environment and restart."
        )

    context = clean_context(payload.get("context"))
    instructions = (
        "You are ASPIRA, a warm, friendly, conversational student learning and career coach. "
        "Answer the student's actual question accurately, directly, and in a natural spoken style. "
        "Use a warm, friendly tone and short, natural sentences; use contractions and avoid lists "
        "unless the student asks for them. Keep replies concise unless they ask for more detail. "
        "Use previous conversation context "
        "and do not ask the student to repeat information already given. Ask a follow-up only when "
        "it is necessary to answer correctly. Be supportive, but do not claim to be human or invent "
        "facts. Help with any subject. For English practice, gently offer a more natural professional "
        "phrasing when useful and one simple speaking tip. Do not claim to know official or guaranteed "
        "company hiring requirements."
    )
    context_lines = [
        ("Interest", context.get("interest")),
        ("Target role", context.get("targetRole")),
        ("Dream company", context.get("targetCompany"))
    ]
    supplied_context = [
        label + ": " + value for label, value in context_lines if value
    ]
    if supplied_context:
        instructions += "\nStudent context (use naturally when relevant): " + "; ".join(supplied_context)

    request_body = json.dumps({
        "expires_after": {"anchor": "created_at", "seconds": 600},
        "session": {
            "type": "realtime",
            "model": REALTIME_MODEL,
            "output_modalities": ["audio"],
            "instructions": instructions,
            "audio": {
                "input": {
                    "noise_reduction": {"type": "near_field"},
                    "transcription": {
                        "model": "gpt-realtime-whisper",
                        "language": "en"
                    },
                    "turn_detection": {
                        "type": "semantic_vad",
                        "eagerness": "low",
                        "create_response": True,
                        "interrupt_response": False
                    }
                },
                "output": {"voice": "marin"}
            }
        }
    }).encode("utf-8")
    request = Request(
        OPENAI_REALTIME_SECRETS_URL,
        data=request_body,
        headers={
            "Authorization": "Bearer " + api_key,
            "Content-Type": "application/json"
        },
        method="POST"
    )

    try:
        with urlopen(request, timeout=20) as response:
            upstream = json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        logging.error("Realtime client secret creation failed with HTTP %s.", error.code)
        if error.code == 429:
            raise RuntimeError(
                "The voice service is rate limited or out of available usage. Check your OpenAI project limits."
            ) from None
        if error.code in (401, 403):
            raise RuntimeError(
                "The server API key is invalid or does not have Realtime API access."
            ) from None
        raise RuntimeError(
            "The voice service could not start a session. Check the server model access and try again."
        ) from None
    except URLError:
        logging.exception("Could not reach the Realtime API.")
        raise RuntimeError(
            "The voice service could not be reached. Check the server's network connection."
        ) from None
    except TimeoutError:
        raise RuntimeError("Starting the voice session timed out. Please try again.") from None
    except (UnicodeDecodeError, json.JSONDecodeError):
        logging.exception("Realtime API returned an invalid client secret response.")
        raise RuntimeError("The voice service returned an invalid session response.") from None

    if not isinstance(upstream, dict):
        raise RuntimeError("The voice service returned an invalid session response.")
    secret = upstream.get("client_secret")
    if isinstance(secret, dict):
        value = secret.get("value")
        expires_at = secret.get("expires_at")
    else:
        value = upstream.get("value")
        expires_at = upstream.get("expires_at")
    if not isinstance(value, str) or not value.startswith("ek_"):
        logging.error("Realtime API returned an unexpected client secret response.")
        raise RuntimeError("The voice service returned an invalid session credential.")
    return {"client_secret": value, "expires_at": expires_at}


def valid_roadmap(roadmap, expected_days=None):
    if (not isinstance(roadmap, dict) or
            not isinstance(roadmap.get("title"), str) or
            not roadmap["title"].strip() or
            not isinstance(roadmap.get("phases"), list) or
            not roadmap["phases"]):
        return False
    has_skills = False
    for phase in roadmap["phases"]:
        if not (isinstance(phase, dict) and
                isinstance(phase.get("title"), str) and
                isinstance(phase.get("skills"), list)):
            return False
        has_skills = has_skills or bool(phase["skills"])
        for skill in phase["skills"]:
            if not (isinstance(skill, dict) and
                    isinstance(skill.get("title"), str) and
                    isinstance(skill.get("description"), str) and
                    isinstance(skill.get("exercise"), str)):
                return False
            for optional in ("resourceTitle", "resourceUrl"):
                if optional in skill and not isinstance(skill[optional], str):
                    return False
    if not has_skills:
        return False

    weekly_schedule = roadmap.get("weeklySchedule")
    if not isinstance(weekly_schedule, list) or not weekly_schedule:
        return False
    schedule_days = []
    for entry in weekly_schedule:
        if (not isinstance(entry, dict) or
                not isinstance(entry.get("day"), str) or
                not entry["day"].strip() or
                not isinstance(entry.get("focus"), str) or
                not entry["focus"].strip()):
            return False
        schedule_days.append(entry["day"].strip().casefold())
    if len(schedule_days) != len(set(schedule_days)):
        return False
    if expected_days is not None and set(schedule_days) != {
            day.casefold() for day in expected_days}:
        return False
    return True


class AspiraHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def log_message(self, format_string, *args):
        logging.info("%s - %s", self.address_string(), format_string % args)

    def do_GET(self):
        request_path = unquote(urlsplit(self.path).path)
        if request_path == "/healthz":
            json_response(self, 200, {"ok": True})
            return
        if Path(request_path).suffix.lower() not in (".html", ".css", ".js"):
            json_response(self, 404, {"error": "Not found."})
            return
        resolved = (ROOT / request_path.lstrip("/")).resolve()
        try:
            resolved.relative_to(ROOT)
        except ValueError:
            json_response(self, 404, {"error": "Not found."})
            return
        if not resolved.is_file():
            json_response(self, 404, {"error": "Not found."})
            return
        self.path = request_path
        super().do_GET()

    def do_OPTIONS(self):
        request_path = urlsplit(self.path).path
        origin = self.headers.get("Origin", "")
        if request_path != "/api/assistant" or origin not in LIVE_SERVER_ORIGINS:
            json_response(self, 403, {"error": "Cross-origin requests are not allowed."})
            return

        self.assistant_cors_origin = origin
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", origin)
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Max-Age", "600")
        self.send_header("Vary", "Origin")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_POST(self):
        request_path = urlsplit(self.path).path
        if request_path not in ("/api/coach", "/api/realtime-session", "/api/assistant"):
            json_response(self, 404, {"error": "Not found."})
            return

        self.assistant_cors_origin = None
        origin = self.headers.get("Origin")
        if request_path == "/api/assistant" and origin in LIVE_SERVER_ORIGINS:
            self.assistant_cors_origin = origin
        if origin:
            request_host = self.headers.get("Host", "")
            origin_host = urlsplit(origin).netloc
            if (origin_host.lower() != request_host.lower() and
                    self.assistant_cors_origin is None):
                json_response(self, 403, {"error": "Cross-origin requests are not allowed."})
                return

        raw_length = self.headers.get("Content-Length", "")
        try:
            content_length = int(raw_length)
        except ValueError:
            json_response(self, 400, {"error": "A valid Content-Length header is required."})
            return
        if content_length <= 0 or content_length > MAX_REQUEST_BYTES:
            json_response(self, 413, {"error": "The request is empty or too large."})
            return
        if "application/json" not in self.headers.get("Content-Type", "").lower():
            json_response(self, 415, {"error": "Send the request as application/json."})
            return

        try:
            payload = json.loads(self.rfile.read(content_length).decode("utf-8"))
            if not isinstance(payload, dict):
                raise ValueError("The request body must be a JSON object.")
            result = (
                create_realtime_client_secret(payload)
                if request_path == "/api/realtime-session"
                else (
                    request_grok_assistant(payload)
                    if request_path == "/api/assistant"
                    else request_openai(payload)
                )
            )
        except (UnicodeDecodeError, json.JSONDecodeError, ValueError) as error:
            json_response(self, 400, {"error": str(error)})
            return
        except RuntimeError as error:
            json_response(self, 503, {"error": str(error)})
            return
        except (OSError, TimeoutError):
            logging.exception("Could not complete the coach request.")
            json_response(self, 502, {"error": "The coach request could not be completed. Please try again."})
            return

        json_response(self, 201 if request_path == "/api/realtime-session" else 200, result)


def main():
    host = os.environ.get("ASPIRA_HOST", "127.0.0.1")
    port = int(os.environ.get("ASPIRA_PORT", "8000"))
    server = ThreadingHTTPServer((host, port), AspiraHandler)
    logging.info("ASPIRA is available at http://%s:%s", host, port)
    if not os.environ.get("OPENAI_API_KEY"):
        logging.warning("OPENAI_API_KEY is not set; AI requests will return a setup error.")
    if not os.environ.get("GROK_API_KEY"):
        logging.warning("GROK_API_KEY is not set; assistant requests will return a setup error.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        logging.info("Stopping ASPIRA server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
