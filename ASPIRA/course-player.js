(function () {
    "use strict";

    function getVideo(role, skill, topic) {
        const roleKey = String(role || "").toLowerCase();
        const lessonKey = (String(skill || "") + " " + String(topic || "")).toLowerCase();
        if (/sql|database|query|relational/.test(lessonKey)) {
            return {
                id: "HXV3zeQKqGY",
                title: "SQL Tutorial - Full Database Course for Beginners",
                source: "freeCodeCamp.org"
            };
        }
        if (/data scientist|data science|data analyst|business analyst|analytics|machine learning|machine-learning|ml engineer|artificial intelligence|\bai\b/.test(roleKey)) {
            return {
                id: "r-uOLxNrNk8",
                title: "Data Analysis with Python - Full Course for Beginners",
                source: "freeCodeCamp.org"
            };
        }
        if (/ux|ui|product design|designer|visual design/.test(roleKey)) {
            return {
                id: "FTFaQWZBqQ8",
                title: "Figma UI Design Tutorial: Get Started in Just 24 Minutes",
                source: "AJ&Smart"
            };
        }
        if (/cyber|security|soc analyst|penetration/.test(roleKey)) {
            return {
                id: "inWWhr5tnEA",
                title: "What Is Cyber Security? Cyber Security in 7 Minutes",
                source: "Simplilearn"
            };
        }
        if (/cloud|devops|site reliability|platform engineer/.test(roleKey)) {
            return {
                id: "SOTamWNgDKc",
                title: "AWS Certified Cloud Practitioner Course",
                source: "freeCodeCamp.org"
            };
        }
        if (/python/.test(lessonKey)) {
            return {
                id: "rfscVS0vtbw",
                title: "Learn Python - Full Course for Beginners",
                source: "freeCodeCamp.org"
            };
        }
        if (/software|developer|programmer|frontend|front-end|backend|back-end|full.?stack|web|mobile/.test(roleKey)) {
            return {
                id: "zJSY8tbf_ys",
                title: "Frontend Web Development Bootcamp Course",
                source: "freeCodeCamp.org"
            };
        }
        return {
            id: "PkZNo7MFNFg",
            title: "Learn JavaScript - Full Course for Beginners",
            source: "freeCodeCamp.org"
        };
    }

    function getAssessmentQuestions(role) {
        const roleKey = String(role || "").toLowerCase();
        if (/software|developer|programmer|frontend|front-end|backend|back-end|full.?stack|web|mobile/.test(roleKey)) {
            return [
                { question: "What is the usual purpose of an HTTP GET request?", choices: ["Retrieve a resource", "Delete a resource", "Change a password automatically", "Compile source code"], answer: 0 },
                { question: "Why should tests include boundary cases?", choices: ["They remove the need for user feedback", "They help reveal failures at input limits", "They guarantee zero defects", "They replace code review"], answer: 1 },
                { question: "What does a version-control commit normally record?", choices: ["A database backup", "A deployment secret", "A snapshot of tracked changes", "A user login"], answer: 2 },
                { question: "Where should a web application validate untrusted input?", choices: ["Only in the browser", "Only after a production incident", "Nowhere if it has a form", "On the server, with useful client-side checks as well"], answer: 3 },
                { question: "What does the principle of least privilege recommend?", choices: ["Grant only the access needed for a task", "Share one administrator account", "Disable all logging", "Keep permissions permanent"], answer: 0 }
            ];
        }
        if (/data scientist|data science|data analyst|business analyst|analytics|machine learning|machine-learning|ml engineer|artificial intelligence|\bai\b/.test(roleKey)) {
            return [
                { question: "When is the median often more representative than the mean?", choices: ["When every value is identical", "When a few extreme values skew the distribution", "When there are no observations", "When the data is unlabeled"], answer: 1 },
                { question: "What does an INNER JOIN return?", choices: ["Every row from both tables", "Only rows from the left table", "Rows with matching join keys in both tables", "Only rows with missing keys"], answer: 2 },
                { question: "What can you conclude from correlation alone?", choices: ["One variable caused the other", "The result is statistically significant", "The data has no confounders", "The variables move together in the observed data, not necessarily causally"], answer: 3 },
                { question: "What is a responsible first step when data is missing?", choices: ["Inspect how and why values are missing", "Replace every value with zero", "Delete all affected rows without review", "Assume the missing values are random"], answer: 0 },
                { question: "What makes a chart easier to interpret?", choices: ["Decorative effects on every series", "Clear labels and a scale suited to the comparison", "Removing units", "Using the same chart for every question"], answer: 1 }
            ];
        }
        if (/ux|ui|product design|designer|visual design/.test(roleKey)) {
            return [
                { question: "What is a useful goal of a low-fidelity prototype?", choices: ["Test assumptions about a user flow early", "Prove the final visual design is perfect", "Replace all user research", "Measure backend performance"], answer: 0 },
                { question: "What is a good usability-test practice?", choices: ["Tell participants which button to choose", "Observe people attempting realistic tasks", "Only test with the design team", "Ask leading questions"], answer: 1 },
                { question: "Why check color contrast?", choices: ["To increase the number of screens", "To make all text decorative", "To help users read content, including users with low vision", "To replace keyboard navigation"], answer: 2 },
                { question: "Which interview question is least leading?", choices: ["You liked the new screen, right?", "Was that feature easy?", "Wouldn't you use this daily?", "Tell me about the last time you tried to do this task"], answer: 3 },
                { question: "What does a user flow describe?", choices: ["The steps a person takes to complete a task", "A list of brand colors", "Server response times", "A team's reporting structure"], answer: 0 }
            ];
        }
        if (/cyber|security|soc analyst|penetration/.test(roleKey)) {
            return [
                { question: "What does least privilege mean for an account?", choices: ["Give only the access required for its work", "Give administrator access by default", "Disable multi-factor authentication", "Reuse the same password everywhere"], answer: 0 },
                { question: "How should a defender prioritize a security update?", choices: ["Ignore the asset's exposure", "Consider severity, exposure, and available mitigations", "Wait until an incident occurs", "Apply updates without testing in any environment"], answer: 1 },
                { question: "What is a sound first response to a suspicious alert?", choices: ["Delete all logs", "Announce a confirmed breach immediately", "Preserve evidence and follow the incident process", "Disable every account permanently"], answer: 2 },
                { question: "When may security testing be performed?", choices: ["On any public system", "Whenever a tool is available", "If the tester does not save data", "In an environment you own or are explicitly authorized to test"], answer: 3 },
                { question: "What does multi-factor authentication add?", choices: ["An additional independent proof of identity", "A shared team password", "A public user directory", "A replacement for patching"], answer: 0 }
            ];
        }
        if (/cloud|devops|site reliability|platform engineer/.test(roleKey)) {
            return [
                { question: "What does DNS primarily help a client do?", choices: ["Encrypt every file", "Resolve a domain name to network records such as an IP address", "Replace a firewall", "Compile an application"], answer: 1 },
                { question: "Why monitor service health?", choices: ["To remove the need for backups", "To guarantee there will be no outages", "To detect problems and inform response", "To expose credentials in logs"], answer: 2 },
                { question: "What is a benefit of infrastructure as code?", choices: ["It eliminates review", "It hides configuration changes", "It prevents all misconfiguration", "It makes infrastructure changes reviewable and repeatable"], answer: 3 },
                { question: "What is a secure default for service permissions?", choices: ["Grant only the permissions the service needs", "Use an administrator role", "Share credentials between services", "Never rotate credentials"], answer: 0 },
                { question: "What does a health check help a platform do?", choices: ["Predict every future failure", "Determine whether a service instance is ready or healthy", "Replace application tests", "Increase storage capacity"], answer: 1 }
            ];
        }
        return [
            { question: "What should you do before choosing a solution to a problem?", choices: ["Define the user's need and the evidence available", "Select the most complex tool", "Assume the first idea is correct", "Skip constraints"], answer: 0 },
            { question: "What makes a learning project easier to review?", choices: ["Hide the decisions made", "Document the goal, approach, and limitations", "Avoid showing results", "Use unexplained jargon"], answer: 1 },
            { question: "What is a useful way to improve a first draft or prototype?", choices: ["Avoid feedback", "Only add more features", "Test it against the goal and revise using evidence", "Stop measuring outcomes"], answer: 2 },
            { question: "How should you communicate a result?", choices: ["State assumptions as facts", "Omit uncertainty", "Use unexplained metrics", "Explain evidence, limitations, and next steps"], answer: 3 },
            { question: "What does accessibility work aim to do?", choices: ["Reduce barriers so more people can use the experience", "Make every interface identical", "Remove user choice", "Replace usability testing"], answer: 0 }
        ];
    }

    function loadYoutubeIframeApi() {
        if (window.YT && typeof window.YT.Player === "function") {
            return Promise.resolve(window.YT);
        }
        if (window.ASPIRAYoutubeIframeApiPromise) {
            return window.ASPIRAYoutubeIframeApiPromise;
        }
        window.ASPIRAYoutubeIframeApiPromise = new Promise(function (resolve, reject) {
            let settled = false;
            const timeout = window.setTimeout(function () {
                if (!settled) {
                    settled = true;
                    reject(new Error("YouTube player did not load in time."));
                }
            }, 15000);
            const previousReady = window.onYouTubeIframeAPIReady;
            window.onYouTubeIframeAPIReady = function () {
                try {
                    if (typeof previousReady === "function") {
                        previousReady();
                    }
                } finally {
                    if (!settled) {
                        settled = true;
                        window.clearTimeout(timeout);
                        resolve(window.YT);
                    }
                }
            };
            const existingScript = document.querySelector(
                'script[src="https://www.youtube.com/iframe_api"]'
            );
            if (existingScript) {
                existingScript.addEventListener("error", function () {
                    if (!settled) {
                        settled = true;
                        window.clearTimeout(timeout);
                        reject(new Error("YouTube player could not be loaded."));
                    }
                }, { once: true });
                return;
            }
            const script = document.createElement("script");
            script.src = "https://www.youtube.com/iframe_api";
            script.async = true;
            script.onerror = function () {
                if (!settled) {
                    settled = true;
                    window.clearTimeout(timeout);
                    reject(new Error("YouTube player could not be loaded."));
                }
            };
            document.head.appendChild(script);
        });
        return window.ASPIRAYoutubeIframeApiPromise;
    }

    function create(options) {
        const profile = options.profile;
        const courseList = options.courseList;
        const courseLearning = options.courseLearning;
        const courseStatus = options.courseStatus;
        const lessonList = document.getElementById("courseLessonList");
        const videoPanel = document.getElementById("courseVideoPanel");
        const assessmentContainer = document.getElementById("courseAssessment");
        const progressText = document.getElementById("selectedCourseProgress");
        const progressTrack = document.getElementById("selectedCourseProgressTrack");
        let current = null;
        let activeYoutubePlayer = null;
        let activeLessonToken = 0;

        function renderSampleAssessment(section, role, courseTitle) {
            const notice = document.createElement("p");
            notice.textContent =
                "Testing only: this practice assessment is available before course completion. It does not update your progress or issue a certificate.";
            section.appendChild(notice);
            const questions = getAssessmentQuestions(role);
            const form = document.createElement("form");
            form.className = "course-sample-assessment";
            questions.forEach(function (question, questionIndex) {
                const fieldset = document.createElement("fieldset");
                fieldset.className = "course-assessment-question";
                const legend = document.createElement("legend");
                legend.textContent = (questionIndex + 1) + ". " + question.question;
                fieldset.appendChild(legend);
                question.choices.forEach(function (choice, choiceIndex) {
                    const label = document.createElement("label");
                    const radio = document.createElement("input");
                    radio.type = "radio";
                    radio.name = "sample-assessment-" + questionIndex;
                    radio.value = String(choiceIndex);
                    radio.required = true;
                    const text = document.createElement("span");
                    text.textContent = choice;
                    label.append(radio, text);
                    fieldset.appendChild(label);
                });
                form.appendChild(fieldset);
            });
            const submit = document.createElement("button");
            submit.type = "submit";
            submit.className = "course-assessment-submit";
            submit.textContent = "Submit sample assessment";
            form.appendChild(submit);
            form.addEventListener("submit", function (event) {
                event.preventDefault();
                if (!form.reportValidity()) {
                    return;
                }
                const score = questions.reduce(function (total, question, questionIndex) {
                    const answer = form.querySelector(
                        'input[name="sample-assessment-' + questionIndex + '"]:checked'
                    );
                    return total + (answer && Number(answer.value) === question.answer ? 1 : 0);
                }, 0);
                const sampleCertificate = {
                    name: "SAMPLE ONLY - Course Certificate",
                    courseTitle: courseTitle,
                    learnerName: profile.user && profile.user.name
                        ? profile.user.name
                        : "ASPIRA Student",
                    assessmentResult: score + "/" + questions.length +
                        " · SAMPLE ONLY · NOT RECORDED",
                    sample: true
                };
                const result = document.createElement("p");
                result.className = "course-assessment-result";
                result.textContent = "Sample result: " + score + "/" +
                    questions.length + ". This score was not saved.";
                const image = document.createElement("img");
                image.className = "course-sample-certificate";
                image.alt = "Watermarked sample certificate preview; not earned";
                image.src = window.ASPIRACertificate.preview(sampleCertificate);
                form.replaceWith(result, image);
                courseStatus.textContent =
                    "Sample assessment complete. This preview is not saved as course progress or an earned certificate.";
            });
            section.appendChild(form);
        }

        function topicsForPlan(plan) {
            const topics = [];
            plan.roadmap.phases.forEach(function (phase, phaseIndex) {
                if (!phase || !Array.isArray(phase.skills)) {
                    return;
                }
                phase.skills.forEach(function (skill, skillIndex) {
                    if (!skill) {
                        return;
                    }
                    const skillId = "phase-" + phaseIndex + "-skill-" + skillIndex;
                    const lessons = Array.isArray(skill.topics) && skill.topics.length
                        ? skill.topics
                        : [{
                            title: "Complete the learning step",
                            detail: skill.description || "",
                            practice: skill.exercise || ""
                        }];
                    lessons.forEach(function (lesson, topicIndex) {
                        topics.push({
                            id: skillId + "-topic-" + topicIndex,
                            legacyId: skillId,
                            phaseTitle: phase.title || "Course lessons",
                            skill: skill,
                            topic: lesson
                        });
                    });
                });
            });
            return topics;
        }

        function syncCompletedCourseSkills() {
            if (!Array.isArray(profile.skills)) {
                profile.skills = [];
            }
            const completed = current.plan.completed;
            const completedLessons = topicsForPlan(current.plan).filter(function (lesson) {
                return completed.includes(lesson.id) || completed.includes(lesson.legacyId);
            });
            const skills = new Map();
            completedLessons.forEach(function (lesson) {
                const name = lesson.skill && typeof lesson.skill.title === "string"
                    ? lesson.skill.title.trim()
                    : "";
                const title = lesson.topic && typeof lesson.topic.title === "string"
                    ? lesson.topic.title.trim()
                    : "";
                if (!name || !title) {
                    return;
                }
                const key = name.toLowerCase();
                const entry = skills.get(key) || { name: name, topics: [] };
                if (!entry.topics.some(function (topic) {
                    return topic.toLowerCase() === title.toLowerCase();
                })) {
                    entry.topics.push(title);
                }
                skills.set(key, entry);
            });

            skills.forEach(function (courseSkill) {
                let savedSkill = profile.skills.find(function (skill) {
                    const name = typeof skill === "string"
                        ? skill
                        : skill && (skill.name || skill.title || skill.skill);
                    return typeof name === "string" &&
                        name.toLowerCase() === courseSkill.name.toLowerCase();
                });
                if (typeof savedSkill === "string") {
                    const index = profile.skills.indexOf(savedSkill);
                    savedSkill = {
                        name: savedSkill,
                        title: savedSkill,
                        topics: []
                    };
                    profile.skills[index] = savedSkill;
                }
                if (!savedSkill) {
                    savedSkill = {
                        id: "skill-" + Date.now().toString(36),
                        name: courseSkill.name,
                        title: courseSkill.name,
                        topics: [],
                        dateAdded: new Date().toISOString()
                    };
                    profile.skills.push(savedSkill);
                }
                if (!Array.isArray(savedSkill.topics)) {
                    savedSkill.topics = [];
                }
                courseSkill.topics.forEach(function (title) {
                    const exists = savedSkill.topics.some(function (topic) {
                        const topicTitle = typeof topic === "string"
                            ? topic
                            : topic && topic.title;
                        return typeof topicTitle === "string" &&
                            topicTitle.toLowerCase() === title.toLowerCase();
                    });
                    if (!exists) {
                        savedSkill.topics.push({
                            id: "course-topic-" + Date.now().toString(36) + "-" +
                                Math.random().toString(36).slice(2, 7),
                            title: title,
                            sourceCourse: current.trackKey
                        });
                    }
                });
                savedSkill.learned = true;
                if (!Array.isArray(savedSkill.sourceCourseIds)) {
                    savedSkill.sourceCourseIds = [];
                }
                if (!savedSkill.sourceCourseIds.includes(current.trackKey)) {
                    savedSkill.sourceCourseIds.push(current.trackKey);
                }
            });
        }

        function refreshProgress() {
            const topics = topicsForPlan(current.plan);
            const completed = current.plan.completed;
            const completedCount = topics.filter(function (topic) {
                return completed.includes(topic.id) || completed.includes(topic.legacyId);
            }).length;
            const percentage = topics.length
                ? Math.round(completedCount / topics.length * 100)
                : 0;
            progressText.textContent = percentage + "% complete · " +
                completedCount + " of " + topics.length + " lessons";
            progressTrack.setAttribute("aria-valuenow", String(percentage));
            progressTrack.querySelector("span").style.width = percentage + "%";
            options.onProgress();
            return { topics: topics, completedCount: completedCount };
        }

        function stopVideoPlayer() {
            activeLessonToken += 1;
            if (activeYoutubePlayer &&
                typeof activeYoutubePlayer.destroy === "function") {
                activeYoutubePlayer.destroy();
            }
            activeYoutubePlayer = null;
        }

        function showVideo(role, lesson, nextButton, status) {
            stopVideoPlayer();
            const playerToken = activeLessonToken;
            const video = getVideo(role, lesson.skill.title, lesson.topic.title);
            videoPanel.replaceChildren();
            const title = document.createElement("h3");
            title.textContent = "Now playing: " + video.title;
            const attribution = document.createElement("p");
            attribution.className = "course-video-credit";
            attribution.textContent = video.source + " · Embedded video hosted by YouTube.";
            const playerContainer = document.createElement("div");
            playerContainer.id = "aspira-course-video-player";
            playerContainer.className = "course-video-frame";
            const more = document.createElement("a");
            const query = new URL("https://www.youtube.com/results");
            query.searchParams.set("search_query",
                [lesson.topic.title, lesson.skill.title, role, "tutorial lesson"]
                    .filter(Boolean).join(" "));
            more.href = query.href;
            more.target = "_blank";
            more.rel = "noopener noreferrer";
            more.className = "course-lesson-search";
            more.textContent = "Video not playing? Find this lesson on YouTube ↗";
            status.className = "course-video-status";
            status.textContent = "Loading the lesson video…";
            videoPanel.append(title, attribution, playerContainer, status, more);
            videoPanel.hidden = false;
            function showDirectEmbed(message) {
                if (activeYoutubePlayer &&
                    typeof activeYoutubePlayer.destroy === "function") {
                    activeYoutubePlayer.destroy();
                }
                activeYoutubePlayer = null;
                playerContainer.replaceChildren();
                const frame = document.createElement("iframe");
                frame.className = "course-video-frame";
                frame.src = "https://www.youtube-nocookie.com/embed/" +
                    encodeURIComponent(video.id);
                frame.title = video.title;
                frame.loading = "lazy";
                frame.referrerPolicy = "strict-origin-when-cross-origin";
                frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
                frame.allowFullscreen = true;
                frame.onerror = function () {
                    status.textContent =
                        "The video could not load here. Use the lesson link below to watch it on YouTube.";
                };
                playerContainer.appendChild(frame);
                status.textContent = message;
                nextButton.textContent = "Mark as completed";
                nextButton.disabled = false;
            }
            loadYoutubeIframeApi().then(function (YT) {
                if (playerToken !== activeLessonToken ||
                    !playerContainer.isConnected) {
                    return;
                }
                activeYoutubePlayer = new YT.Player(playerContainer.id, {
                    width: "100%",
                    height: "100%",
                    videoId: video.id,
                    host: "https://www.youtube-nocookie.com",
                    playerVars: {
                        playsinline: 1,
                        origin: window.location.origin
                    },
                    events: {
                        onReady: function () {
                            if (playerToken !== activeLessonToken) {
                                return;
                            }
                            activeYoutubePlayer.getIframe().title = video.title;
                            status.textContent =
                                "Study this lesson, then mark it completed when you are ready.";
                            nextButton.textContent = "Mark as completed";
                            nextButton.disabled = false;
                        },
                        onStateChange: function (event) {
                            if (playerToken !== activeLessonToken) {
                                return;
                            }
                            if (event.data === YT.PlayerState.PLAYING) {
                                status.textContent =
                                    "Video playing. The next lesson opens when it finishes.";
                            }
                            if (event.data === YT.PlayerState.ENDED) {
                                status.textContent =
                                    "Video finished. Mark the topic as completed to save progress.";
                                nextButton.textContent = "Mark as completed";
                                nextButton.disabled = false;
                            }
                        },
                        onError: function () {
                            if (playerToken !== activeLessonToken) {
                                return;
                            }
                            showDirectEmbed(
                                "The tracked player could not play this video. Trying the embedded video directly."
                            );
                        }
                    }
                });
            }).catch(function (error) {
                if (playerToken !== activeLessonToken) {
                    return;
                }
                console.warn("YouTube player unavailable:", error);
                showDirectEmbed(
                    "The video progress tracker could not load. The embedded video is available below; continue when you finish watching."
                );
            });
        }

        function completeLesson(lesson, videoEnded) {
            if (!current || !lesson) {
                return;
            }
            const completed = current.plan.completed;
            if (!completed.includes(lesson.id)) {
                completed.push(lesson.id);
                try {
                    window.ASPIRAProfileStore.save(profile);
                } catch (error) {
                    completed.pop();
                    console.error("Unable to save course lesson progress:", error);
                    courseStatus.textContent =
                        "Lesson progress could not be saved. Please try again.";
                    return;
                }
            }
            const nextIndex = topicsForPlan(current.plan).findIndex(function (topic) {
                return !completed.includes(topic.id) &&
                    !completed.includes(topic.legacyId);
            });
            refreshProgress();
            if (nextIndex === -1) {
                stopVideoPlayer();
                videoPanel.replaceChildren();
                videoPanel.hidden = true;
                lessonList.replaceChildren();
                const finished = document.createElement("p");
                finished.className = "course-assessment-result";
                finished.textContent =
                    "All course lessons are complete. Your final assessment is now available below.";
                lessonList.appendChild(finished);
                renderAssessment();
                courseStatus.textContent = videoEnded
                    ? "Video complete. Course progress saved; the final assessment is unlocked."
                    : "Lesson complete. Course progress saved; the final assessment is unlocked.";
                assessmentContainer.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
            }
            courseStatus.textContent = videoEnded
                ? "Video complete. Opening your next lesson…"
                : "Lesson complete. Opening your next lesson…";
            renderCurrentLesson(nextIndex);
        }

        function findCertificate() {
            return Array.isArray(profile.certifications)
                ? profile.certifications.find(function (certificate) {
                    return certificate &&
                        certificate.generatedByASPIRA === true &&
                        certificate.companyRoadmapKey === current.trackKey;
                })
                : null;
        }

        function renderAssessment() {
            assessmentContainer.replaceChildren();
            const state = refreshProgress();
            const section = document.createElement("section");
            section.className = "course-video-panel";
            const heading = document.createElement("h2");
            heading.textContent = "Final assessment";
            section.appendChild(heading);
            if (!state.topics.length || state.completedCount < state.topics.length) {
                const note = document.createElement("p");
                note.textContent = "Complete every lesson above to unlock the 5-question final assessment and certificate.";
                section.appendChild(note);
                const context = current.plan.context || {};
                const role = context.targetRole || context.role || "";
                const company = context.targetCompany || context.company || "Career path";
                const courseTitle = current.plan.roadmap.title + " · " + company;
                const sampleButton = document.createElement("button");
                sampleButton.type = "button";
                sampleButton.className = "course-assessment-submit";
                sampleButton.textContent = "Try sample assessment and certificate";
                sampleButton.addEventListener("click", function () {
                    sampleButton.remove();
                    renderSampleAssessment(section, role, courseTitle);
                });
                section.appendChild(sampleButton);
                assessmentContainer.appendChild(section);
                return;
            }

            const assessment = current.plan.assessment;
            if (assessment && Number.isFinite(assessment.percentage)) {
                const result = document.createElement("p");
                result.className = "course-assessment-result";
                result.textContent = "Latest result: " + assessment.score + "/" +
                    assessment.total + " (" + assessment.percentage + "%) · " +
                    new Date(assessment.completedAt).toLocaleDateString();
                section.appendChild(result);
                const attemptCount = Array.isArray(current.plan.assessmentAttempts)
                    ? current.plan.assessmentAttempts.length
                    : 1;
                const hasPassed = (Array.isArray(current.plan.assessmentAttempts)
                    ? current.plan.assessmentAttempts
                    : [assessment]).some(function (attempt) {
                    return attempt && attempt.percentage >= 80;
                });
                const eligibility = document.createElement("p");
                eligibility.className = "course-assessment-result";
                eligibility.textContent = hasPassed
                    ? "Passed: you are eligible for the course certificate."
                    : "Pass mark: 80%. You can retake the assessment as many times as needed (" +
                        attemptCount + (attemptCount === 1 ? " attempt so far)." : " attempts so far).");
                section.appendChild(eligibility);
                const savedCertificate = findCertificate();
                if (savedCertificate && hasPassed) {
                    const download = document.createElement("button");
                    download.type = "button";
                    download.className = "course-certificate-button";
                    download.textContent = "Download certificate again";
                    download.addEventListener("click", function () {
                        try {
                            window.ASPIRACertificate.download(savedCertificate);
                            courseStatus.textContent = "Your course certificate was downloaded.";
                        } catch (error) {
                            console.error("Unable to download course certificate:", error);
                            courseStatus.textContent = "The certificate is saved, but could not be downloaded. Please try again.";
                        }
                    });
                    section.appendChild(download);
                }
            }

            const context = current.plan.context || {};
            const role = context.targetRole || context.role || "";
            const questions = getAssessmentQuestions(role);
            const passNote = document.createElement("p");
            passNote.className = "course-assessment-result";
            passNote.textContent =
                "Pass mark: 80% (at least 4 of 5 correct). If you do not pass, you can retake the assessment as many times as needed.";
            section.appendChild(passNote);
            const form = document.createElement("form");
            questions.forEach(function (question, questionIndex) {
                const fieldset = document.createElement("fieldset");
                fieldset.className = "course-assessment-question";
                const legend = document.createElement("legend");
                legend.textContent = (questionIndex + 1) + ". " + question.question;
                fieldset.appendChild(legend);
                question.choices.forEach(function (choice, choiceIndex) {
                    const label = document.createElement("label");
                    const radio = document.createElement("input");
                    radio.type = "radio";
                    radio.name = "course-assessment-" + questionIndex;
                    radio.value = String(choiceIndex);
                    radio.required = true;
                    const text = document.createElement("span");
                    text.textContent = choice;
                    label.append(radio, text);
                    fieldset.appendChild(label);
                });
                form.appendChild(fieldset);
            });
            const submit = document.createElement("button");
            submit.type = "submit";
            submit.className = "course-assessment-submit";
            submit.textContent = assessment
                ? "Submit another attempt"
                : "Submit assessment";
            form.appendChild(submit);
            form.addEventListener("submit", function (event) {
                event.preventDefault();
                if (!form.reportValidity()) {
                    return;
                }
                const score = questions.reduce(function (total, question, questionIndex) {
                    const answer = form.querySelector(
                        'input[name="course-assessment-' + questionIndex + '"]:checked'
                    );
                    return total + (answer && Number(answer.value) === question.answer ? 1 : 0);
                }, 0);
                const completedAt = new Date().toISOString();
                const result = {
                    score: score,
                    total: questions.length,
                    percentage: Math.round(score / questions.length * 100),
                    completedAt: completedAt
                };
                const previousAssessment = current.plan.assessment;
                const previousAttempts = Array.isArray(current.plan.assessmentAttempts)
                    ? current.plan.assessmentAttempts.slice()
                    : null;
                const previousSkills = JSON.parse(JSON.stringify(
                    Array.isArray(profile.skills) ? profile.skills : []
                ));
                const previousCertificates = Array.isArray(profile.certifications)
                    ? profile.certifications.slice()
                    : null;
                const passed = result.percentage >= 80;
                let certificate = passed ? findCertificate() : null;
                const existingCertificate = certificate;
                const previousCertificate = certificate
                    ? Object.assign({}, certificate)
                    : null;
                if (passed && !Array.isArray(profile.certifications)) {
                    profile.certifications = [];
                }
                if (passed && !certificate) {
                    const company = context.targetCompany || context.company || "Career";
                    certificate = {
                        name: company + " " + (role || "Course") + " Course Completion",
                        courseTitle: current.plan.roadmap.title + " · " + company,
                        learnerName: profile.user && profile.user.name
                            ? profile.user.name
                            : "ASPIRA Student",
                        companyRoadmapKey: current.trackKey,
                        credentialId: "ASPIRA-" + Date.now().toString(36).toUpperCase(),
                        generatedByASPIRA: true
                    };
                    profile.certifications.push(certificate);
                }
                if (certificate) {
                    certificate.learnerName = profile.user && profile.user.name
                        ? profile.user.name
                        : "ASPIRA Student";
                    certificate.assessmentResult = result.score + "/" +
                        result.total + " (" + result.percentage + "%)";
                    certificate.assessmentDate = completedAt;
                    certificate.issuedAt = completedAt;
                }
                current.plan.assessment = result;
                if (!Array.isArray(current.plan.assessmentAttempts)) {
                    current.plan.assessmentAttempts = [];
                }
                current.plan.assessmentAttempts.push(result);
                try {
                    if (passed) {
                        syncCompletedCourseSkills();
                    }
                    window.ASPIRAProfileStore.save(profile);
                } catch (error) {
                    current.plan.assessment = previousAssessment;
                    current.plan.assessmentAttempts = previousAttempts || [];
                    profile.skills = previousSkills;
                    if (existingCertificate && previousCertificate) {
                        Object.assign(existingCertificate, previousCertificate);
                    } else if (passed) {
                        profile.certifications = previousCertificates || [];
                    }
                    console.error("Unable to save course assessment and certificate:", error);
                    courseStatus.textContent = "Your assessment could not be saved. Please try again.";
                    return;
                }
                courseStatus.textContent = passed
                    ? "Assessment passed with " + result.percentage +
                        "%. You are eligible for your certificate."
                    : "Assessment saved: " + result.percentage +
                        "%. You need 80% to pass. Retake it as many times as you need.";
                options.onProgress();
                renderAssessment();
                if (passed && certificate) {
                    try {
                        window.ASPIRACertificate.download(certificate);
                    } catch (error) {
                        console.error("Unable to download generated course certificate:", error);
                        courseStatus.textContent = "Assessment passed and certificate saved, but the download failed. Use the Certifications page to download it.";
                    }
                }
            });
            section.appendChild(form);
            assessmentContainer.appendChild(section);
        }

        function renderCurrentLesson(lessonIndex) {
            if (!current) {
                return;
            }
            const lessons = topicsForPlan(current.plan);
            if (lessonIndex < 0 || lessonIndex >= lessons.length) {
                return;
            }
            stopVideoPlayer();
            const lesson = lessons[lessonIndex];
            const context = current.plan.context || {};
            const role = context.targetRole || context.role || "";
            lessonList.replaceChildren();
            videoPanel.replaceChildren();
            videoPanel.hidden = true;

            const article = document.createElement("article");
            article.className = "course-lesson";
            const phase = document.createElement("p");
            phase.className = "course-meta";
            phase.textContent = lesson.phaseTitle;
            const heading = document.createElement("h3");
            heading.textContent = "Lesson " + (lessonIndex + 1) + " of " +
                lessons.length + ": " + (lesson.topic.title || lesson.skill.title);
            const skill = document.createElement("p");
            skill.textContent = "Skill: " + lesson.skill.title;
            const detail = document.createElement("p");
            detail.textContent = lesson.topic.detail || lesson.skill.description || "";
            const practice = document.createElement("p");
            practice.textContent = "Practice: " + (lesson.topic.practice ||
                lesson.skill.exercise || "Apply what you learned.");
            const videoStatus = document.createElement("p");
            videoStatus.className = "course-video-status";
            article.append(phase, heading, skill, detail, practice);

            const navigation = document.createElement("div");
            navigation.className = "course-lesson-nav";
            const nextButton = document.createElement("button");
            nextButton.type = "button";
            nextButton.disabled = true;
            nextButton.textContent = "Loading lesson video…";
            nextButton.addEventListener("click", function () {
                if (!nextButton.disabled) {
                    completeLesson(lesson, false);
                }
            });
            navigation.appendChild(nextButton);
            article.appendChild(navigation);
            lessonList.appendChild(article);
            videoPanel.hidden = false;
            showVideo(role, lesson, nextButton, videoStatus);
            article.insertBefore(videoPanel, navigation);
            refreshProgress();
        }

        function openCourse(trackKey) {
            const plans = profile.generatedCompanyRoadmaps;
            const plan = plans && plans[trackKey];
            if (!plan || !plan.roadmap || !Array.isArray(plan.roadmap.phases)) {
                courseStatus.textContent = "Could not find that course. Please refresh and try again.";
                return;
            }
            const previousKey = profile.activeCompanyRoadmap;
            profile.activeCompanyRoadmap = trackKey;
            if (!Array.isArray(plan.completed)) {
                plan.completed = [];
            }
            let migratedLegacyProgress = false;
            topicsForPlan(plan).forEach(function (lesson) {
                if (plan.completed.includes(lesson.legacyId) &&
                    !plan.completed.includes(lesson.id)) {
                    plan.completed.push(lesson.id);
                    migratedLegacyProgress = true;
                }
            });
            try {
                window.ASPIRAProfileStore.save(profile);
            } catch (error) {
                profile.activeCompanyRoadmap = previousKey;
                console.error("Unable to select course:", error);
                courseStatus.textContent = "Could not save your selected course. Please try again.";
                return;
            }
            current = { trackKey: trackKey, plan: plan };
            const context = plan.context || {};
            const company = context.targetCompany || context.company || "Career path";
            const role = context.targetRole || context.role;
            document.getElementById("courseLearningTitle").textContent = role
                ? role + " course · " + company
                : (plan.roadmap.title || "Career learning course") + " · " + company;
            document.getElementById("courseLearningIntro").textContent =
                "Study each topic in order. Viewing a lesson does not change progress; use Mark as completed only after finishing it.";
            courseList.hidden = true;
            courseLearning.hidden = false;
            const lessons = topicsForPlan(plan);
            const firstIncomplete = lessons.findIndex(function (lesson) {
                return !plan.completed.includes(lesson.id) &&
                    !plan.completed.includes(lesson.legacyId);
            });
            refreshProgress();
            renderAssessment();
            if (firstIncomplete === -1) {
                lessonList.replaceChildren();
                const finished = document.createElement("p");
                finished.className = "course-assessment-result";
                finished.textContent =
                    "All course lessons are complete. Your final assessment is available below.";
                lessonList.appendChild(finished);
            } else {
                renderCurrentLesson(firstIncomplete);
            }
            if (migratedLegacyProgress) {
                try {
                    window.ASPIRAProfileStore.save(profile);
                } catch (error) {
                    console.error("Unable to migrate saved course progress:", error);
                    courseStatus.textContent = "Older course progress could not be migrated. Please try again.";
                }
            }
            courseLearning.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        function closeCourse() {
            stopVideoPlayer();
            current = null;
            videoPanel.replaceChildren();
            videoPanel.hidden = true;
            courseLearning.hidden = true;
            courseList.hidden = false;
            courseStatus.textContent = "";
            options.onProgress();
        }

        return {
            openCourse: openCourse,
            closeCourse: closeCourse
        };
    }

    window.ASPIRACoursePlayer = { create: create };
}());
