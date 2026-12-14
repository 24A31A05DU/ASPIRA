(function () {
    "use strict";

    if (document.getElementById("aspira-assistant")) {
        return;
    }

    const root = document.createElement("div");
    root.id = "aspira-assistant";
    root.className = "aspira-assistant";

    const launcher = document.createElement("button");
    launcher.className = "assistant-launcher";
    launcher.type = "button";
    launcher.setAttribute("aria-label", "Open ASPIRA AI assistant");
    launcher.setAttribute("aria-expanded", "false");
    launcher.setAttribute("aria-controls", "assistant-panel");
    launcher.textContent = "Ask AI";

    const panel = document.createElement("section");
    panel.id = "assistant-panel";
    panel.className = "assistant-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "ASPIRA AI assistant");
    panel.hidden = true;

    const header = document.createElement("header");
    header.className = "assistant-header";
    const heading = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = "ASPIRA Assistant";
    const subtitle = document.createElement("span");
    subtitle.textContent = "Ask about learning, careers, or anything else. Powered by Grok.";
    heading.append(title, subtitle);

    const closeButton = document.createElement("button");
    closeButton.className = "assistant-close";
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close assistant");
    closeButton.textContent = "×";
    header.append(heading, closeButton);

    const messages = document.createElement("div");
    messages.className = "assistant-messages";
    messages.setAttribute("role", "log");
    messages.setAttribute("aria-live", "polite");
    messages.setAttribute("aria-relevant", "additions");

    const form = document.createElement("form");
    form.className = "assistant-form";
    const input = document.createElement("textarea");
    input.name = "question";
    input.rows = 2;
    input.maxLength = 2000;
    input.placeholder = "Type your question...";
    input.setAttribute("aria-label", "Your question");
    input.required = true;

    const submit = document.createElement("button");
    submit.className = "assistant-send";
    submit.type = "submit";
    submit.textContent = "Send";
    form.append(input, submit);
    panel.append(header, messages, form);
    root.append(launcher, panel);
    document.body.appendChild(root);

    const history = [];
    const assistantEndpoint =
        ["127.0.0.1", "localhost"].indexOf(window.location.hostname) !== -1 &&
        window.location.port === "5500"
            ? "http://127.0.0.1:8000/api/assistant"
            : "/api/assistant";

    function addMessage(role, text) {
        const message = document.createElement("p");
        message.className = "assistant-message assistant-message-" + role;
        message.textContent = text;
        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    function setOpen(open) {
        panel.hidden = !open;
        launcher.setAttribute("aria-expanded", String(open));
        if (open) {
            input.focus();
        } else {
            launcher.focus();
        }
    }

    launcher.addEventListener("click", function () {
        setOpen(panel.hidden);
    });
    closeButton.addEventListener("click", function () {
        setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && !panel.hidden) {
            setOpen(false);
        }
    });
    addMessage("assistant", "Hi! I can help answer your questions. What would you like to know?");

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        const question = input.value.trim();
        if (!question || submit.disabled) {
            return;
        }

        addMessage("user", question);
        input.value = "";
        input.disabled = true;
        submit.disabled = true;
        submit.textContent = "Thinking...";

        try {
            const response = await fetch(assistantEndpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: question,
                    history: history.slice(-4).map(function (turn) {
                        return {
                            role: turn.role,
                            content: turn.content.slice(0, 500)
                        };
                    }),
                    page: document.title
                })
            });
            const responseText = await response.text();
            let result;
            try {
                result = JSON.parse(responseText);
            } catch (error) {
                throw new Error(
                    "ASPIRA's AI API returned a non-JSON response (HTTP " +
                    response.status +
                    "). This page is likely running from file:// or a static server. Run start-aspira.ps1 and use http://127.0.0.1:8000/dashboard.html."
                );
            }
            if (!response.ok) {
                throw new Error(result && result.error
                    ? result.error
                    : "The assistant could not answer right now. Please try again.");
            }
            if (!result || typeof result.reply !== "string" || !result.reply.trim()) {
                throw new Error("The assistant returned an empty answer. Please try again.");
            }

            addMessage("assistant", result.reply);
            history.push(
                { role: "user", content: question },
                { role: "assistant", content: result.reply }
            );
            if (history.length > 12) {
                history.splice(0, history.length - 12);
            }
        } catch (error) {
            let errorMessage = error instanceof Error
                ? error.message
                : "The assistant could not answer right now. Please try again.";
            if (window.location.protocol === "file:") {
                errorMessage =
                    "This dashboard is opened as a local file, so it cannot reach the Grok API. Run start-aspira.ps1 and use the http://127.0.0.1:8000/dashboard.html page it opens.";
            } else if (error instanceof TypeError && /fetch/i.test(error.message)) {
                errorMessage =
                    "ASPIRA's server is not reachable. In PowerShell, run start-aspira.ps1 from the ASPIRA folder, then use the http://127.0.0.1:8000/dashboard.html page it opens.";
            }
            addMessage("assistant", errorMessage);
        } finally {
            input.disabled = false;
            submit.disabled = false;
            submit.textContent = "Send";
            input.focus();
        }
    });
}());
