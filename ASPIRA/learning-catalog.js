(function () {
    "use strict";

    function createTopicQuiz(title, skill, content, example, exercise, keyPoint) {
        const baseChoices = [
            "Skip checking the result and assume the first attempt is correct.",
            "Use the same method for every situation without considering the goal.",
            "Avoid recording assumptions or testing unusual inputs."
        ];
        const prompts = [
            {
                question: "Which statement best summarizes " + title + "?",
                correct: keyPoint,
                explanation: keyPoint
            },
            {
                question: "What is a reliable first step when applying " + title + " in " + skill + "?",
                correct: "Define the goal and inputs, then work through a small example.",
                explanation: "A clear goal and a small example make the steps and assumptions easier to check."
            },
            {
                question: "How should you check work related to " + title + "?",
                correct: "Compare the observed result with an expected result using a representative case.",
                explanation: example || "Comparing a result with an expected result helps reveal incorrect assumptions."
            },
            {
                question: "Which practice helps avoid a common mistake in " + title + "?",
                correct: "Check constraints and boundary cases before relying on the result.",
                explanation: "Constraints and boundary cases reveal errors that a typical example may not show."
            },
            {
                question: "Which activity best reinforces " + title + "?",
                correct: "Complete a small exercise and explain the decisions you made.",
                explanation: exercise || "A small exercise makes the concept concrete and exposes gaps in understanding."
            }
        ];
        return prompts.map(function (prompt, index) {
            const correctIndex = (title.length + index) % 4;
            const options = baseChoices.slice();
            options.splice(correctIndex, 0, prompt.correct);
            return {
                question: prompt.question,
                options: options,
                answer: correctIndex,
                explanation: prompt.explanation
            };
        });
    }

    function topic(id, title, skill, content, example, exercise, keyPoint, lessonSections) {
        return {
            id: id,
            title: title,
            skill: skill,
            content: content,
            example: example,
            exercise: exercise,
            keyPoint: keyPoint,
            lessonSections: lessonSections || [],
            quiz: createTopicQuiz(title, skill, content, example, exercise, keyPoint)
        };
    }

    function module(id, title, topics, quizSeed) {
        const distractors = [
            "It removes the need to check assumptions or results.",
            "It should be applied without considering the problem or its users.",
            "It is a final output, rather than a way to reason about the work."
        ];
        const correctLocations = [(quizSeed + 1) % 4, (quizSeed + 3) % 4];
        const firstCorrect = correctLocations[0];
        const secondCorrect = correctLocations[1];
        const firstOptions = distractors.slice();
        firstOptions.splice(firstCorrect, 0, topics[0].keyPoint);
        const secondOptions = distractors.slice();
        secondOptions.splice(secondCorrect, 0,
            "Try a small example, then verify the result against the goal.");

        return {
            id: id,
            title: title,
            topics: topics,
            quiz: [
                {
                    question: "Which statement best describes " + topics[0].title + "?",
                    options: firstOptions,
                    answer: firstCorrect,
                    explanation: topics[0].keyPoint
                },
                {
                    question: "What is a sound way to apply " + topics[1].title + " to a new problem?",
                    options: secondOptions,
                    answer: secondCorrect,
                    explanation: "Use a small, relevant example and check that the outcome meets the stated goal."
                }
            ]
        };
    }

    function course(id, title, description, objectives, prerequisite, prerequisiteSkills, modules) {
        return {
            id: id,
            title: title,
            description: description,
            objectives: objectives,
            prerequisite: prerequisite || "",
            prerequisiteSkills: prerequisiteSkills || [],
            modules: modules
        };
    }

    const domains = {
        "Software Development": {
            description: "Learn to turn a problem into a tested, maintainable software product.",
            courses: [
                course("software-foundations", "Programming Foundations", "Build a practical base in programming logic and one general-purpose language.", [
                    "Explain variables, types, expressions and control flow.",
                    "Write small functions and test them with representative inputs."
                ], "", [], [
                    module("programming-logic", "Programming logic", [
                        topic("values-and-types", "Values and data types", "Programming Fundamentals",
                            "Programs work with values such as text, whole numbers, decimal numbers and true/false states. Choosing a suitable type makes operations clearer and helps prevent invalid combinations. A variable gives a meaningful name to a value so later steps can use it.",
                            "A shopping cart can store a product name as text, its quantity as an integer, and its unit price as a decimal number.",
                            "Sketch a small grade tracker. List three values it must store and choose a type for each.",
                            "Choose data types that fit the values, and use named variables to make a program's state understandable."),
                        topic("conditions-and-loops", "Conditions and loops", "Programming Fundamentals",
                            "A condition selects a path when a Boolean expression is true or false. A loop repeats a block while a condition holds or for each item in a collection. Together they let a program handle decisions and repeated work without duplicating instructions.",
                            "A program can inspect each order in a list and apply a delivery fee only when the order total is below a threshold.",
                            "Write pseudocode that checks five temperatures and counts how many are above a chosen limit.",
                            "Conditions choose a path; loops repeat work over a condition or collection.")
                    ], 1),
                    module("functions-and-language", "Functions and language practice", [
                        topic("functions", "Functions and parameters", "Programming Fundamentals",
                            "A function names a task and separates its inputs from its result. Parameters make the task reusable for different values, while a return value lets the caller use the result. Small functions are easier to test than one long block of mixed responsibilities.",
                            "A `calculate_total(price, quantity)` function can return a subtotal without knowing how the order will be displayed.",
                            "Design a function that converts minutes into hours and remaining minutes. Identify its parameter and return value.",
                            "A function packages one named task, accepts inputs, and can return a result."),
                        topic("python-or-java", "Reading Python or Java programs", "Python",
                            "Python and Java express the same core ideas with different syntax and conventions. Python uses indentation to mark blocks; Java uses declared types and class structures more explicitly. In either language, read from the entry point, follow the values, and check each branch.",
                            "Compare a loop that totals three numbers in both languages; the syntax differs, but the accumulator starts at zero and changes once per number.",
                            "Choose Python or Java and write a short program that validates a number before using it. Explain what happens for invalid input.",
                            "Language syntax differs, but variables, branches, loops and functions express shared programming ideas.")
                    ], 2)
                ]),
                course("software-engineering-practice", "Data Structures and Software Engineering", "Extend programming foundations with structured data, object-oriented design, databases and dependable development practices.", [
                    "Select a basic data structure for a problem and explain the trade-off.",
                    "Model related records and query them with SQL.",
                    "Use version control, testing and readable design practices."
                ], "software-foundations", ["Python", "Java", "Programming Fundamentals"], [
                    module("structures-and-objects", "Data structures and object-oriented design", [
                        topic("collections", "Lists, maps and sets", "Data Structures and Algorithms",
                            "A list keeps an ordered sequence and supports position-based access. A map associates keys with values for direct lookup, while a set stores unique members. Choosing a structure around the operations you need often makes code simpler and avoids repeated searches.",
                            "Use a map from student ID to record when looking up a student by ID; use a list when preserving the order of submitted assignments matters.",
                            "For a library catalogue, choose a structure for searching by ISBN and another for displaying recently added books.",
                            "Choose lists for ordered sequences, maps for key-based lookup, and sets for uniqueness."),
                        topic("objects-and-responsibilities", "Objects and responsibilities", "Object-Oriented Programming",
                            "Object-oriented design groups related state and behavior behind a clear interface. A class can protect its invariants, while collaboration between small objects keeps each part focused. It is not necessary to model every noun as a class; use an object when it clarifies responsibility.",
                            "A `Booking` object can validate its date range and expose a `confirm()` action instead of letting unrelated screens change its state freely.",
                            "Model a simple library loan. Name the objects, the state each owns, and one rule each object should enforce.",
                            "Give each object a coherent responsibility and protect the rules that keep its state valid.")
                    ], 3),
                    module("data-and-delivery", "Databases and engineering workflow", [
                        topic("relational-data", "Relational tables and SQL", "Database Management Systems",
                            "A relational database stores records in tables and links related rows through keys. SQL statements select, filter, join and summarize those rows. A useful schema represents each fact once where practical, and constraints help prevent invalid records.",
                            "A `students` table and an `enrollments` table can be linked by student ID; a join can show each student's enrolled courses.",
                            "Draft two tables for projects and contributors. Identify a primary key and the field that links a contributor to a project.",
                            "Relational tables use keys to connect records, and SQL retrieves or changes data explicitly."),
                        topic("tests-and-version-control", "Testing and version control", "Software Engineering",
                            "Tests check important behavior with known inputs and expected outcomes. Version control records a sequence of changes so developers can review, compare and restore work. Small commits with clear messages make collaboration and troubleshooting more reliable.",
                            "A test for a discount function should include a normal purchase, a purchase exactly at the threshold, and an invalid negative quantity.",
                            "Write three test cases for a function that calculates a delivery fee, including one boundary case. Give a clear commit message for that change.",
                            "Tests make expected behavior checkable, and version control makes changes traceable.")
                    ], 4)
                ])
            ]
        },
        "Web Development": {
            description: "Build accessible browser experiences and connect them to dependable application services.",
            courses: [
                course("web-foundations", "HTML, CSS and JavaScript Foundations", "Learn how structure, presentation and browser behavior combine to form an interactive page.", [
                    "Write semantic HTML for a small page.",
                    "Use CSS layout rules to support different screen sizes.",
                    "Use JavaScript to respond to user actions."
                ], "", [], [
                    module("web-structure", "Structure and presentation", [
                        topic("semantic-html", "Semantic HTML", "HTML",
                            "HTML describes the meaning and structure of content. Headings establish hierarchy, links navigate, and form labels identify inputs. Choosing semantic elements gives browsers and assistive technologies useful information beyond visual appearance.",
                            "A page title belongs in a heading, a group of navigation links belongs in a `nav`, and a submit action belongs in a form.",
                            "Outline a student portfolio page using headings, sections, a navigation area and one labeled form. Avoid choosing elements only for their default appearance.",
                            "Semantic HTML communicates the purpose and hierarchy of page content."),
                        topic("responsive-css", "CSS layout and responsive design", "CSS",
                            "CSS separates visual rules from document structure. Flexible grids, relative sizing and media queries let a layout adapt to available space. Responsive design should preserve readable text and usable controls rather than merely shrink a desktop layout.",
                            "A card grid can use flexible columns on a wide screen and stack into one column on a narrow phone.",
                            "Sketch a responsive course-card layout. State what should change at a narrow width and how a keyboard user reaches each card.",
                            "Responsive CSS adapts layout to available space while keeping content usable.")
                    ], 1),
                    module("browser-interaction", "JavaScript and browser interaction", [
                        topic("dom-events", "DOM events and state", "JavaScript",
                            "The Document Object Model represents the page as elements that scripts can inspect or update. Events such as `click` and `submit` signal user intent. Keep the underlying state explicit, then render the interface from that state so visible controls stay consistent.",
                            "When a student saves a topic, update the saved topic list and then render the list from the new data rather than editing unrelated page elements.",
                            "Design a button that adds a bookmark. Identify the state it changes and the visible feedback after the change.",
                            "Browser events communicate actions; a clear state model keeps the interface consistent."),
                        topic("forms-and-validation", "Forms and input validation", "JavaScript",
                            "A form collects user input and should explain what information is expected. Client-side checks can catch missing or malformed values quickly, but must give a useful message and preserve user input. Validation is part of a clear interaction, not a substitute for server-side checks.",
                            "A date field can show an inline message when an end date is earlier than a start date, while leaving both values available for correction.",
                            "Plan validation for a project form with a title and optional URL. Decide which values are required and write a specific error message.",
                            "Good validation explains the problem and helps users correct input without losing their work.")
                    ], 2)
                ]),
                course("web-applications", "APIs, Data and Web Accessibility", "Connect a browser interface to structured services and make the result work for more people.", [
                    "Explain the request and response cycle.",
                    "Handle asynchronous data and common error states.",
                    "Apply accessibility checks to interactive controls."
                ], "web-foundations", ["HTML", "CSS", "JavaScript"], [
                    module("web-services", "HTTP and APIs", [
                        topic("http-basics", "HTTP requests and responses", "Web Development",
                            "A browser sends an HTTP request to a server and receives a response with a status and data. Methods communicate intent, and status codes summarize outcomes. A client should handle both successful responses and expected failures such as missing or unavailable resources.",
                            "A page might request a course record with GET; if the server responds that it cannot be found, the interface can show a recovery link instead of a blank page.",
                            "Draw the request and response for loading a course description. Include one successful response and one useful failure state.",
                            "HTTP exchanges requests and responses; clients should handle status and data explicitly."),
                        topic("json-and-async", "JSON and asynchronous data", "Web Development",
                            "JSON represents structured values that can be exchanged between services. Network work is asynchronous, so an interface needs loading, success and error states. Treat response data as untrusted until its shape is checked before use.",
                            "A course response might contain a title and module array; validate that both are present before rendering the course page.",
                            "Write down the states a search panel should show while waiting for results, after an empty result, and after a request failure.",
                            "Asynchronous interfaces should validate response shapes and make loading and failure states visible.")
                    ], 3),
                    module("inclusive-web", "Accessibility and quality", [
                        topic("keyboard-and-labels", "Keyboard access and accessible labels", "Web Accessibility",
                            "Every interactive control should be reachable and usable with a keyboard. A visible focus indicator helps users track position, and labels give controls a meaningful name. Accessibility is easiest to maintain when it is included in components from the start.",
                            "A custom menu should open with Enter or Space, expose its expanded state, and keep focus behavior predictable.",
                            "Review a sign-up form with a keyboard only. Note the focus order and whether each field has a clear accessible name.",
                            "Keyboard access, visible focus and meaningful labels make controls easier to use.")
                        ,topic("testing-web", "Browser testing and progressive enhancement", "Web Development",
                            "Testing checks behavior across realistic inputs, viewport sizes and interaction methods. Progressive enhancement means core content remains understandable even when optional effects fail. A small test matrix can catch issues before a release.",
                            "Test a course page at a narrow viewport, with an empty module, with a saved module, and with keyboard navigation.",
                            "Create a four-case test checklist for a responsive profile page and include one failure case.",
                            "Test important states and preserve the core task when optional presentation features are unavailable.")
                    ], 4)
                ])
            ]
        },
        "Cloud Computing": {
            description: "Understand the infrastructure, networking and operational habits behind cloud services.",
            courses: [
                course("cloud-foundations", "Cloud and Linux Foundations", "Learn cloud service models alongside the command-line and networking concepts used to operate them.", [
                    "Compare common cloud service models.",
                    "Navigate files and processes in a Linux environment.",
                    "Explain basic IP, DNS and request routing."
                ], "", [], [
                    module("cloud-models", "Cloud concepts and Linux", [
                        topic("cloud-service-models", "Cloud service models", "Cloud Computing",
                            "Cloud services provide computing resources through managed interfaces. Infrastructure as a Service offers more control over virtual machines; Platform as a Service manages more of the runtime; Software as a Service delivers a complete application. The best fit depends on control, responsibility and operational needs.",
                            "A small team may choose a managed application platform to avoid operating a virtual machine, while a specialized system may need direct control of its environment.",
                            "For a student project, compare a virtual machine and a managed application service. List what the team would operate in each case.",
                            "Cloud service models trade operational control for provider-managed responsibility."),
                        topic("linux-files-processes", "Linux files and processes", "Linux",
                            "Linux organizes files under a directory tree and exposes tools for navigating and inspecting that tree. Processes represent running programs. Learn to inspect before changing state, and use permissions carefully so an application receives only the access it needs.",
                            "A developer can inspect an application's logs and running process before restarting it, then check whether the service returns to a healthy state.",
                            "Describe a safe sequence to locate a configuration file, inspect its permissions and identify the process using a service port.",
                            "Inspect files, permissions and processes before making operational changes.")
                    ], 1),
                    module("cloud-networking", "Networking and cloud building blocks", [
                        topic("networking-basics", "IP, DNS and network paths", "Networking",
                            "IP addresses identify endpoints on a network, while DNS maps human-readable names to records used for routing. Firewalls and network rules control which traffic can reach a service. Understanding the path helps locate whether a problem belongs to naming, routing or the service itself.",
                            "If a website name resolves to the wrong address, the browser may never reach the intended server even when the server is healthy.",
                            "Trace a browser request from a domain name to a service. Mark where DNS, routing and access rules could affect the request.",
                            "DNS, addressing, routing and access rules are distinct parts of a network path."),
                        topic("compute-and-storage", "Cloud compute and storage", "Cloud Computing",
                            "Compute runs workloads; storage keeps data beyond a process lifetime. Services vary in durability, access patterns, scaling and cost. Select a service by describing the data and workload first, then compare the required availability and protection.",
                            "A temporary cache and a permanent course record have different durability needs and should not be stored as if they were the same kind of data.",
                            "Choose storage for a profile photo and for an account record. Explain how durability and access patterns influence the choice.",
                            "Match compute and storage services to workload, durability and access needs.")
                    ], 2)
                ]),
                course("cloud-operations", "Cloud Platforms, Containers and DevOps", "Explore platform choices, virtualization, container basics and repeatable delivery.", [
                    "Compare a cloud provider's compute, storage and identity building blocks.",
                    "Explain what a container packages and what it shares with its host.",
                    "Describe a safe deployment and monitoring loop."
                ], "cloud-foundations", ["Cloud Computing", "Linux", "Networking"], [
                    module("provider-building-blocks", "AWS or Azure building blocks", [
                        topic("cloud-identity", "Identity and least privilege", "Cloud Security",
                            "Cloud identity systems assign permissions to people and services. Least privilege means granting only the access necessary for a defined task, then reviewing it as the task changes. Separate identities and avoid embedding credentials in source files.",
                            "A report-generation service may need read access to a specific dataset but not permission to change account settings.",
                            "Write a minimal permission description for a service that reads course data and saves a generated report.",
                            "Grant scoped permissions to the identity that needs them, and protect credentials from source control."),
                        topic("virtualization-and-scale", "Virtualization and scaling", "Cloud Computing",
                            "Virtualization lets multiple isolated computing environments share physical infrastructure. Cloud platforms can adjust capacity as demand changes, but scaling settings should reflect measured workload and service limits. More capacity is not a substitute for diagnosing inefficient work.",
                            "A course site may add application instances during a known enrollment peak and return to normal capacity afterward.",
                            "For a service with predictable traffic peaks, list the measurements you would watch before changing capacity.",
                            "Use workload evidence and service limits to guide virtualization and scaling decisions.")
                    ], 3),
                    module("containers-and-delivery", "Docker and DevOps fundamentals", [
                        topic("containers", "Containers and Docker images", "Docker",
                            "A container image packages an application and its dependencies in a repeatable format. A running container uses that image while sharing the host kernel, unlike a full virtual machine. Images should be built from trusted inputs and kept small enough to review and update.",
                            "A development team can run the same pinned application image locally and in a test environment to reduce environment differences.",
                            "List the files and runtime dependencies a small web service needs in an image, and identify one item that should not be included.",
                            "Images package an application environment; containers run that image with explicit configuration."),
                        topic("deployment-pipelines", "Deployment pipelines and monitoring", "DevOps",
                            "A delivery pipeline runs repeatable checks before software reaches users. Deployment plans should include a health signal and a way to recover when a release behaves unexpectedly. Monitoring helps teams see service behavior rather than relying on assumptions.",
                            "A pipeline can run tests, build an image, deploy to a test environment and require a health check before promotion.",
                            "Sketch a small pipeline for a student application. Include a test stage, a deployment check and a rollback signal.",
                            "Automate repeatable checks and monitor a release so changes can be corrected safely.")
                    ], 4)
                ])
            ]
        },
        "Artificial Intelligence": {
            description: "Explore AI concepts, responsible use and the design of useful AI-assisted applications.",
            courses: [
                course("ai-fundamentals", "AI Fundamentals and Responsible Use", "Learn how AI tasks are framed, how model outputs are assessed and why responsible use matters.", [
                    "Distinguish a task from the model used to address it.",
                    "Recognize data quality and evaluation limits.",
                    "Identify risks and human review needs."
                ], "", [], [
                    module("ai-problem-framing", "AI problem framing", [
                        topic("ai-task-types", "AI task types and boundaries", "Artificial Intelligence",
                            "AI is a broad set of methods for tasks such as classification, generation, search and recommendation. Begin by defining the user need and what a good outcome means; a model is only one possible component. A bounded task makes evaluation and responsibility clearer.",
                            "A student support tool might classify incoming questions by topic, while a separate search system retrieves approved answers for a person to review.",
                            "Choose an everyday campus task and state its user, desired outcome, and one reason a simple non-AI solution might be preferable.",
                            "Define the user task and success criteria before selecting an AI technique."),
                        topic("data-and-evaluation", "Data, outputs and evaluation", "Artificial Intelligence",
                            "Model behavior depends on its data, objective and evaluation method. A single impressive example does not establish reliability. Evaluate representative cases, look for uneven performance, and explain what the results do not prove.",
                            "A text classifier should be tested on examples from different categories, including ambiguous items, rather than only on examples it saw during development.",
                            "Design a small evaluation set for a campus FAQ classifier. Include a difficult case and describe how you would record errors.",
                            "Use representative tests and communicate the limits of an evaluation.")
                    ], 1),
                    module("responsible-ai", "Responsible and generative AI", [
                        topic("responsible-ai", "Privacy, fairness and human review", "Responsible AI",
                            "AI systems can affect people through privacy exposure, uneven errors and unclear accountability. Collect only necessary data, test for gaps and provide a human review path when a result has meaningful consequences. Document who is responsible for decisions and corrections.",
                            "A scholarship screening aid should not make a final decision from an opaque score; reviewers need context, an appeal route and checks for unequal error rates.",
                            "List three safeguards for an AI feature that summarizes student feedback, including one privacy safeguard.",
                            "Responsible AI requires privacy, fairness checks, accountability and proportionate human review."),
                        topic("generative-ai-basics", "Generative AI and verification", "Generative AI",
                            "Generative models produce likely continuations from learned patterns; their fluent wording is not proof of factual accuracy. Clear instructions can guide a response, but important claims still need verification against reliable evidence. Avoid sharing sensitive data with tools unless approved.",
                            "A generated explanation of a programming error can suggest a direction, but a student should reproduce the issue and check the claim against the actual code and documentation.",
                            "Ask a generative tool for an explanation of a familiar topic, then identify two claims you can verify independently.",
                            "Treat generated content as a draft that requires evidence-based review.")
                    ], 2)
                ]),
                course("ai-applications", "Generative AI Applications", "Design a bounded AI-assisted workflow and evaluate its output before it reaches a user.", [
                    "Write instructions with a clear task and expected output.",
                    "Evaluate outputs for accuracy, safety and usefulness.",
                    "Design a human review and fallback path."
                ], "ai-fundamentals", ["Artificial Intelligence", "Responsible AI"], [
                    module("prompt-and-context", "Instructions and context", [
                        topic("structured-instructions", "Task instructions and output shape", "Generative AI",
                            "A useful instruction states the task, audience, constraints and desired format. Providing relevant context can reduce ambiguity, while unnecessary details increase noise. A structured output should be checked for missing fields and unsupported statements.",
                            "For a meeting summary, specify that the response should list decisions and open questions separately and should mark information that was not present.",
                            "Draft an instruction for turning lecture notes into a glossary. State a format and a rule for uncertain terms.",
                            "Clear instructions constrain the task and make the expected result checkable."),
                        topic("context-and-grounding", "Context and grounded answers", "Generative AI",
                            "Grounding supplies an AI workflow with a bounded source, such as a selected document, so answers can be checked against evidence. It does not guarantee correctness: source coverage, retrieval and interpretation can still fail. Show where an answer came from when users need to verify it.",
                            "A course assistant can answer from a supplied lesson and point to the relevant section rather than inventing a policy from general knowledge.",
                            "Plan a grounded answer flow for a course handbook. Describe what to show when the source has no answer.",
                            "Ground answers in reviewable evidence and make missing evidence visible.")
                    ], 3),
                    module("ai-quality", "Evaluation and user safeguards", [
                        topic("output-evaluation", "Output evaluation", "AI Applications",
                            "Evaluate an AI feature against its intended use with examples that include typical and difficult inputs. Measure correctness and usefulness separately, and inspect failure cases rather than only an average score. Re-test after changing prompts, models or source material.",
                            "A summarizer can be checked for whether key dates and decisions are preserved, not just whether the summary sounds concise.",
                            "Create a three-case evaluation plan for a note summarizer, including a case where the notes are incomplete.",
                            "Evaluate output against the task and inspect representative failure cases."),
                        topic("human-review-fallback", "Human review and fallback design", "AI Applications",
                            "A safe product defines when a person should review output and what happens when the system is uncertain or unavailable. Users need a way to correct mistakes and continue with a non-AI path. Keep the review effort proportional to the impact of an error.",
                            "A study planner can offer a suggested schedule but let a student edit it and continue manually if generation fails.",
                            "Describe a fallback for an AI-generated course recommendation that does not match the student's interests.",
                            "Provide correction and fallback paths so users stay in control.")
                    ], 4)
                ])
            ]
        },
        "Machine Learning": {
            description: "Prepare data, understand common learning methods and evaluate models with care.",
            courses: [
                course("ml-python-data", "Python and Data for Machine Learning", "Prepare a small dataset and build a reliable workflow before choosing a model.", [
                    "Use Python functions and collections to process data.",
                    "Inspect missing values, units and distributions.",
                    "Separate training data from evaluation data."
                ], "", [], [
                    module("python-data-work", "Python data workflow", [
                        topic("python-data-structures", "Python collections and functions", "Python",
                            "Python lists preserve order, dictionaries associate keys with values, and functions let a data task be reused. A small transformation function should make its assumptions clear and avoid changing data unexpectedly. Readability matters because data errors can flow into later analysis.",
                            "A function can convert a list of raw temperatures into a new list of valid numeric readings while recording which inputs could not be parsed.",
                            "Write pseudocode for a function that cleans a list of score values and reports invalid entries separately.",
                            "Use the collection that fits the operation and make each transformation's assumptions explicit."),
                        topic("data-quality", "Data quality and descriptive statistics", "Data Science",
                            "Before modeling, inspect types, missing values, duplicates, units and unusual ranges. Descriptive summaries help reveal patterns but do not explain why they occurred. Keep a record of cleaning decisions so another person can understand how the analysis was produced.",
                            "A dataset with age values in both years and months may show an impossible range until the units are checked.",
                            "For a small table of product ratings, list checks you would run before computing an average.",
                            "Inspect data quality and units before trusting summary statistics.")
                    ], 1),
                    module("ml-preparation", "Features and evaluation setup", [
                        topic("features-and-labels", "Features and labels", "Machine Learning",
                            "A feature is information used by a model to make a prediction; a label is the target value in supervised learning. Features should be available at prediction time and relevant to the task. Including information that leaks the answer can make evaluation look unrealistically strong.",
                            "To estimate whether a delivery will be late, the final delivery timestamp cannot be a feature because it is not known when the prediction is made.",
                            "For a house-price estimate, name two plausible features and one field that could leak information from after the sale.",
                            "Use only features available at prediction time and keep the target separate."),
                        topic("train-test-split", "Training and test data", "Machine Learning",
                            "Training data teaches a model; a separate test set estimates behavior on examples not used during fitting. Repeatedly tuning against the test set leaks its information into decisions. Keep the evaluation process aligned with how the model will be used in practice.",
                            "A time-based forecasting problem should usually keep later dates for evaluation rather than randomly mixing future observations into training.",
                            "Choose a data split for a model that predicts next month's demand. Explain why the order of time matters.",
                            "Keep evaluation data separate and choose a split that reflects the real prediction setting.")
                    ], 2)
                ]),
                course("ml-model-development", "Machine Learning Models and Evaluation", "Compare baseline models, evaluate errors and communicate when a model should not be trusted.", [
                    "Distinguish regression and classification objectives.",
                    "Compare a model with a simple baseline.",
                    "Interpret errors and avoid claims beyond the evidence."
                ], "ml-python-data", ["Python", "Data Science", "Statistics"], [
                    module("learning-methods", "Learning methods", [
                        topic("regression-classification", "Regression and classification", "Machine Learning",
                            "Regression predicts a numeric quantity, while classification assigns an item to a category. The task determines the suitable target and metrics. A model's output should be interpreted in the context of how a person will use the prediction.",
                            "Predicting tomorrow's temperature is regression; labeling a message as spam or not spam is classification.",
                            "Classify three example prediction tasks as regression or classification and explain what each output represents.",
                            "Choose regression for numeric targets and classification for category targets."),
                        topic("baseline-models", "Baselines and model comparison", "Machine Learning",
                            "A baseline is a simple reference that a more complex approach must improve on. It reveals whether the model adds value beyond a straightforward rule or historical average. Compare models on the same held-out data and report the metric that matters to the task.",
                            "A demand forecast should be compared with a rule that predicts the same weekday's recent average, not just with another complex model.",
                            "Propose a baseline for predicting student course completion and a metric that would be useful to an advisor.",
                            "Compare against a simple baseline using a metric suited to the decision.")
                    ], 3),
                    module("model-review", "Model evaluation and responsible delivery", [
                        topic("metrics-and-errors", "Metrics and error analysis", "Machine Learning",
                            "A metric compresses model behavior into a summary, but different metrics emphasize different mistakes. Review examples of false positives and false negatives when their consequences differ. Check performance across relevant groups and report uncertainty and limitations.",
                            "For a medical reminder tool, missing a needed reminder may carry a different cost from sending an extra reminder, so one accuracy number is not enough.",
                            "For a fraud review queue, explain why a team should inspect both missed cases and flagged legitimate transactions.",
                            "Choose metrics around error costs and inspect the errors behind the score."),
                        topic("model-monitoring", "Model monitoring and change", "Machine Learning",
                            "A deployed model can become less reliable when user behavior, data sources or conditions change. Monitoring input distributions and outcome quality can reveal drift, but alerts need an owner and a response plan. Record model versions so a change can be traced.",
                            "A demand model trained before a major schedule change should be checked for systematic forecast errors after the new schedule begins.",
                            "List two signals to monitor after deployment and who should review a sustained change.",
                            "Monitor for changing data and outcomes, then define a clear response process.")
                    ], 4)
                ])
            ]
        },
        "Cybersecurity": {
            description: "Build defensive security knowledge through safe, authorized practice and clear evidence handling.",
            courses: [
                course("cyber-foundations", "Network and Security Foundations", "Learn the basic system and network concepts that help explain how defenders reduce risk.", [
                    "Explain common network roles and boundaries.",
                    "Apply least privilege and strong authentication concepts.",
                    "Describe a safe approach to security observations."
                ], "", [], [
                    module("network-foundations", "Networks and systems", [
                        topic("network-protocols", "Networks, ports and protocols", "Networking",
                            "A network protocol defines how systems exchange information. Addresses identify endpoints, and ports help direct traffic to an application service. Understanding these pieces helps defenders document expected communication and notice when a system exposes more than intended.",
                            "A web service may accept browser traffic on a defined port while its administrative interface should remain restricted to authorized operators.",
                            "Draw a simple web request path and label the client, service, protocol and one access boundary.",
                            "Addresses identify endpoints, ports direct traffic to services, and protocols define exchanges."),
                        topic("operating-system-basics", "Operating-system accounts and updates", "Linux",
                            "Operating systems manage accounts, processes and system resources. Updates address known defects, while account permissions limit what a process can do. A defender should inventory systems, review change impact and keep an auditable record of maintenance.",
                            "A student lab can use a standard account for routine work and a separate authorized administrative action for a needed configuration change.",
                            "Write a short checklist for reviewing an account's access and whether its system updates are current.",
                            "Limit account permissions and maintain systems through reviewed, traceable updates.")
                    ], 1),
                    module("security-principles", "Security principles", [
                        topic("least-privilege-auth", "Least privilege and authentication", "Cybersecurity",
                            "Authentication establishes who or what is requesting access; authorization determines what that identity may do. Least privilege limits authorization to the smallest useful scope. Strong authentication and periodic access review reduce the chance that one exposed account grants unnecessary control.",
                            "A course assistant service can have its own identity with read-only access to the course materials it needs.",
                            "For a shared student project, list which roles need read, edit and administrative access, and why.",
                            "Verify identity and grant only the permissions needed for the task."),
                        topic("threat-modeling", "Threat modeling and risk", "Cybersecurity",
                            "Threat modeling is a structured way to ask what assets matter, what could go wrong and which controls reduce likely impact. It prioritizes understanding and defense rather than assuming every threat is equally likely. Record assumptions so a review can be updated when the system changes.",
                            "For a portfolio site, consider whether an account, profile data or uploaded project file needs protection and what could expose it.",
                            "Choose a small application and identify one asset, one plausible threat and one practical mitigation.",
                            "Identify assets and plausible threats, then choose proportionate mitigations.")
                    ], 2)
                ]),
                course("cyber-defensive-practice", "Defensive Security Operations", "Practice log review, incident readiness and safe security work in environments you own or are authorized to assess.", [
                    "Recognize useful security event fields.",
                    "Preserve evidence and follow an incident process.",
                    "Use tools only in authorized environments."
                ], "cyber-foundations", ["Cybersecurity", "Linux", "Network Security"], [
                    module("logs-and-alerts", "Logs and defensive tools", [
                        topic("security-logs", "Security logs and alerts", "Security Tools",
                            "Logs record events that help explain system behavior; useful entries include a timestamp, source, action and outcome. Alerts should be triaged using context and corroborating evidence, not treated as proof by themselves. Protect logs from unnecessary exposure and preserve them during a review.",
                            "Several failed logins followed by a successful login from a new location may justify a careful account review, but the events need context before conclusions.",
                            "Design a log entry for an account change. Include fields that help an authorized reviewer understand what happened.",
                            "Treat alerts as leads to investigate with context and preserved evidence."),
                        topic("defensive-tools", "Defensive security tools", "Security Tools",
                            "Defensive tools help teams inventory assets, review configurations and observe events. A tool's output is evidence to interpret, not an automatic verdict. Use documented procedures and systems you own or are explicitly authorized to assess.",
                            "A configuration checker can identify a setting that deserves review; a system owner then verifies whether the setting is intentional and corrects it safely.",
                            "Describe a safe lab setup for learning how a defensive scanner reports configuration issues, without targeting public systems.",
                            "Use security tools in an authorized scope and verify their findings before acting.")
                    ], 3),
                    module("incident-readiness", "Incident response and remediation", [
                        topic("incident-process", "Incident response basics", "Cybersecurity",
                            "An incident process helps a team assess a report, limit further impact, preserve evidence and restore service. Clear roles and communication reduce confusion. Avoid speculative public claims while facts are being gathered, and document decisions for later review.",
                            "If a school service reports an unexpected access event, the team can route it to the designated responder, preserve relevant logs and follow the approved response plan.",
                            "Create a simple first-response checklist for a suspected account compromise, including who to notify and what records to preserve.",
                            "Follow an established process to contain impact, preserve evidence and coordinate recovery."),
                        topic("secure-remediation", "Remediation and verification", "Cybersecurity",
                            "A finding is useful when it explains evidence, impact and a practical corrective action. After a change, verify that the intended risk is reduced and that the service still works. Track unresolved risks and communicate their owner and review date.",
                            "After correcting an overly broad permission, a team can verify the intended task still works and that unrelated access is denied.",
                            "Write a concise finding for a hypothetical public test account that has broader access than required. Include a verification step.",
                            "Describe evidence and impact, apply a corrective action, and verify the outcome.")
                    ], 4)
                ])
            ]
        },
        "Data Science": {
            description: "Use clean data, sound analysis and clear communication to answer practical questions.",
            courses: [
                course("data-foundations", "Python, SQL and Data Foundations", "Learn to inspect, query and summarize data before drawing conclusions.", [
                    "Check data types, missing values and units.",
                    "Use SQL to filter and join relational records.",
                    "Summarize patterns without confusing correlation with cause."
                ], "", [], [
                    module("data-quality", "Data quality and Python", [
                        topic("cleaning-data", "Data cleaning and data quality", "Data Science",
                            "Analysis starts by checking where data came from and what each field means. Missing values, duplicates, inconsistent formats and mixed units can distort results. Keep a record of cleaning choices so the work remains understandable and repeatable.",
                            "A table that stores some dates as day/month and others as month/day may silently place events on the wrong day.",
                            "Choose a small attendance table and list checks for duplicates, missing values and inconsistent dates.",
                            "Inspect source, types, missingness and units before interpreting data."),
                        topic("python-analysis", "Python for tabular data", "Python",
                            "Python can make repeatable data transformations easier to review. Break a workflow into steps such as loading, validating, transforming and summarizing. Preserve the original input where possible and make each transformation easy to test on a small example.",
                            "A script can parse dates into one standard format, report rows that fail validation, and summarize attendance by week.",
                            "Outline a Python workflow for counting completed assignments by course. Name one validation check before aggregation.",
                            "Use explicit, testable transformation steps and validate input before summarizing.")
                    ], 1),
                    module("sql-and-statistics", "SQL and descriptive statistics", [
                        topic("sql-querying", "SQL filtering, aggregation and joins", "SQL",
                            "SQL selects rows and columns, filters records, groups observations and joins related tables. State the question first so each clause has a purpose. A join should use the relationship between keys, and aggregate results should be checked against expected row counts.",
                            "A query can join enrollment records to courses, group by course, and count active students for a specific term.",
                            "Sketch a query plan to count active learners by course. Identify the table relationship and the filter conditions.",
                            "Use filters, joins and aggregates to answer a defined question and check the resulting counts."),
                        topic("descriptive-statistics", "Descriptive statistics and distributions", "Statistics",
                            "A mean summarizes a numeric set but can be pulled by extreme values; a median describes the middle observation. A distribution shows spread and shape, which a single statistic hides. Select summaries that fit the question and inspect unusual values before explaining a pattern.",
                            "For response times with a few very long delays, report the median alongside a percentile rather than relying on the mean alone.",
                            "Compare the mean and median for a list with one extreme value. State what each summary helps you see.",
                            "Use distribution shape and appropriate summaries to describe data without overstating it.")
                    ], 2)
                ]),
                course("data-analysis-storytelling", "Data Visualization and Evidence", "Turn a defined question into a readable analysis with transparent limits and useful recommendations.", [
                    "Choose a chart that fits the comparison.",
                    "Distinguish association from causation.",
                    "Communicate evidence, uncertainty and next steps."
                ], "data-foundations", ["Python", "SQL", "Data Science"], [
                    module("visualization", "Visualization and exploration", [
                        topic("chart-selection", "Chart choice and visual encoding", "Data Visualization",
                            "A chart should make the intended comparison easy to see. Bars work for comparing categories, lines can show change over ordered time, and scatter plots reveal relationships between two numeric variables. Labels, units and honest scales keep a visual from misleading its reader.",
                            "A line chart can show monthly enrollment over time, while a bar chart can compare enrollment across departments.",
                            "Choose a chart for comparing category totals and one for tracking a measure across time. Add the labels each requires.",
                            "Choose visual encodings to match the comparison and label the values clearly."),
                        topic("exploratory-analysis", "Exploratory analysis", "Data Science",
                            "Exploratory analysis helps form and refine questions by examining distributions, relationships and outliers. It is a stage for investigation, not proof of a hypothesis. Record what you checked and keep surprising patterns open to alternative explanations.",
                            "A sudden rise in course completion may reflect a real change, a new reporting rule or a change in which students were included.",
                            "For a surprising trend, list two data checks and one alternative explanation before writing a conclusion.",
                            "Explore patterns carefully and test data and alternative explanations before concluding.")
                    ], 3),
                    module("communicating-results", "Evidence and data storytelling", [
                        topic("correlation-causation", "Association, causation and confounding", "Statistics",
                            "Two measures can move together without one causing the other. A third factor may influence both, or the relationship may be coincidental. Causal claims require a study design and evidence that address alternative explanations, not just a chart or correlation score.",
                            "Ice-cream sales and park visits may rise together because warm weather affects both; one does not necessarily cause the other.",
                            "Find two measures that might be associated in a school dataset. Name a third factor that could affect both.",
                            "Association alone does not establish cause; consider confounders and study design."),
                        topic("communicating-evidence", "Communicating findings and limitations", "Data Science",
                            "A useful data story states the question, evidence, uncertainty and limits in plain language. Separate measured results from interpretation and recommend a next step that can be checked. Readers should be able to trace important claims back to the data.",
                            "A report might say that attendance rose in the observed period, note that the sample covered one term, and recommend checking whether the pattern persists.",
                            "Write a three-sentence summary of a made-up trend: one sentence for the result, one limitation and one next step.",
                            "Communicate results with evidence, limitations and a testable next step.")
                    ], 4)
                ])
            ]
        },
        "UI/UX Design": {
            description: "Research user needs, design accessible interfaces and improve them through testing.",
            courses: [
                course("ux-foundations", "User Research and Interface Foundations", "Practice defining a user problem and translating it into a clear, inclusive interface.", [
                    "Plan a focused research question.",
                    "Map a task into clear interface steps.",
                    "Apply hierarchy and accessibility fundamentals."
                ], "", [], [
                    module("ux-research", "User needs and task flows", [
                        topic("user-research", "User research and problem framing", "UX Design",
                            "Research starts with an open question about a real user's context, not a solution the designer already prefers. Interviews and observations reveal needs and constraints, but a small sample is not automatically representative. Summarize evidence separately from assumptions.",
                            "Instead of asking whether someone likes a new planner, ask them to describe the last time they tried to organize study tasks.",
                            "Write two neutral questions for a student who missed a deadline and one assumption you would want to test.",
                            "Ask neutral questions, observe real tasks and separate evidence from assumptions."),
                        topic("user-flows", "User flows and information architecture", "UX Design",
                            "A user flow maps the steps and decisions involved in completing a task. Information architecture groups content so people can predict where to find it. Review paths for unnecessary steps, unclear labels and points where a user may need help.",
                            "A course enrollment flow might move from course details to confirmation, then provide an obvious route to resume the course.",
                            "Map the steps to find and save a certificate. Mark one point where a user might hesitate.",
                            "Organize content and task steps around the user's goal and expectations.")
                    ], 1),
                    module("interface-basics", "Visual hierarchy and accessibility", [
                        topic("visual-hierarchy", "Visual hierarchy and layout", "UI Design",
                            "Visual hierarchy guides attention using size, spacing, contrast and alignment. A consistent layout helps users scan related information, while responsive rules preserve hierarchy on narrow screens. Decorative emphasis should not obscure the most important action.",
                            "A course page can give the title and current progress prominence, with lesson notes grouped below and secondary links clearly distinguished.",
                            "Sketch a mobile course card. Choose which information is most prominent and how the action remains easy to find.",
                            "Use consistent visual cues to make the primary information and next action easy to scan."),
                        topic("accessible-design", "Accessible interface fundamentals", "Accessibility",
                            "Accessible design considers keyboard use, readable contrast, text alternatives and understandable controls. Do not rely on color alone to communicate state. Checking accessibility during design makes corrections cheaper and broadens who can use the experience.",
                            "A completed lesson can use a check icon and the word “Completed,” not only a green background.",
                            "Review a sign-up screen for keyboard access, contrast, labels and non-color status cues.",
                            "Use multiple clear cues and accessible controls so meaning is not hidden from users.")
                    ], 2)
                ]),
                course("ux-prototyping", "Prototyping and Usability Evaluation", "Build a testable prototype and use observed behavior to decide what to improve.", [
                    "Choose prototype fidelity to answer a design question.",
                    "Run an unbiased usability task.",
                    "Prioritize changes using evidence."
                ], "ux-foundations", ["UX Design", "UI Design"], [
                    module("prototype-testing", "Prototypes and usability tests", [
                        topic("prototyping", "Wireframes and interactive prototypes", "UI/UX Design",
                            "A wireframe explores content and structure without requiring polished visual detail. An interactive prototype simulates selected behaviors so a team can test assumptions before implementation. Match prototype effort to the question; do not build more than the test needs.",
                            "A clickable three-screen prototype can test whether students understand how to resume a course without implementing a database.",
                            "Select one risky assumption in a course dashboard and describe the smallest prototype that could test it.",
                            "Choose prototype fidelity based on the design question and the evidence needed."),
                        topic("usability-testing", "Usability test planning", "UX Design",
                            "A usability test asks a participant to attempt a realistic task while a researcher observes. Neutral instructions avoid coaching the participant toward the expected answer. Record where people hesitate and what they do, not only what they say afterward.",
                            "Ask a participant to find an unfinished lesson and continue it; avoid telling them which button to click.",
                            "Write one realistic task prompt for testing course enrollment and two observations you would record.",
                            "Use realistic tasks, neutral prompts and observable behavior.")
                    ], 3),
                    module("design-iteration", "Evaluation and design iteration", [
                        topic("usability-findings", "Turning observations into findings", "UX Design",
                            "A finding connects an observed behavior to a user consequence and supporting evidence. Separate repeated patterns from one-off reactions, then prioritize by impact and frequency. A clear finding suggests what to investigate or change next.",
                            "If several students overlook the same progress label, the finding should state where attention went and what information was missed.",
                            "Turn an observation that users repeatedly miss a save action into a concise finding and a next test.",
                            "Connect observed behavior to impact and evidence before proposing a change."),
                        topic("design-iteration", "Design iteration and handoff", "UI/UX Design",
                            "Iteration changes a design in response to evidence and checks whether the change improved the task. A handoff should explain states, spacing, labels and edge cases, not only show a static screen. Keep a record of decisions so later work can build on them.",
                            "A revised form should document what happens for an invalid entry, a saved entry and a network error.",
                            "Choose a form improvement and list the normal, error and empty states a developer needs to build.",
                            "Use evidence to refine designs and document behavior across states.")
                    ], 4)
                ])
            ]
        },
        "AR/VR Development": {
            description: "Explore spatial interaction, 3D scenes and comfortable immersive experiences.",
            courses: [
                course("xr-foundations", "Spatial Computing Foundations", "Learn the design and technical basics behind an immersive scene.", [
                    "Describe coordinates, scale and spatial anchoring.",
                    "Design interactions that communicate feedback.",
                    "Consider comfort and accessibility."
                ], "", [], [
                    module("xr-space", "3D space and scenes", [
                        topic("spatial-coordinates", "Coordinates, scale and spatial anchors", "AR/VR Development",
                            "A 3D scene places objects in relation to a coordinate system. Scale and orientation need to match the user's surroundings, while an anchor gives an object a stable reference. Incorrect scale or placement can make an experience confusing or uncomfortable.",
                            "A virtual instruction panel should stay near the work area without blocking the user's view of the real object.",
                            "Sketch a training scene with a user, an object and an instruction panel. Label their relative positions and scale.",
                            "Use a clear coordinate reference and realistic scale to place spatial content."),
                        topic("scene-organization", "Scenes and 3D assets", "3D Development",
                            "A scene groups objects, lights, cameras and behaviors into a viewable environment. Reusable assets keep visual elements consistent, while simple geometry can communicate an idea before detailed modeling. Keep the scene focused on the user's task.",
                            "A prototype can use a simple box to test where a control appears before anyone creates a detailed model.",
                            "Plan a small scene containing one object, one light and one interaction. Decide what can remain a placeholder.",
                            "Organize only the scene elements needed to test the intended experience.")
                    ], 1),
                    module("xr-interaction", "Interaction and comfort", [
                        topic("spatial-interaction", "Spatial interaction and feedback", "AR/VR Development",
                            "An interaction should make its available actions and outcomes understandable. Spatial interfaces can use gaze, controllers or gestures, but each method needs feedback and an accessible alternative where possible. Avoid making a user guess whether an action registered.",
                            "A selected virtual object can change outline and announce its name, while a separate button offers a precise alternative to a gesture.",
                            "Design feedback for selecting a 3D object and explain what a user sees or hears after selection.",
                            "Make actions discoverable and provide clear feedback when they occur."),
                        topic("comfort-and-safety", "Comfort and accessibility in XR", "AR/VR Design",
                            "Comfort depends on factors such as motion, visual stability, session length and the user's physical context. Provide a way to pause or exit, avoid unnecessary forced movement, and make instructions understandable without relying on one sensory channel.",
                            "A stationary experience can let the user move their viewpoint naturally and offer seated controls.",
                            "Review an immersive tour for forced movement, text readability, pause access and a non-visual cue.",
                            "Design for comfort, user control and multiple ways to perceive important information.")
                    ], 2)
                ])
            ]
        },
        "Robotics": {
            description: "Connect software, sensors and feedback in a safe, testable robotics workflow.",
            courses: [
                course("robotics-foundations", "Robotics and Embedded Systems Foundations", "Understand robot components and build a small sensor-driven behavior.", [
                    "Identify controller, sensor and actuator roles.",
                    "Read sensor values safely and consistently.",
                    "Use feedback to refine a simple behavior."
                ], "", [], [
                    module("robot-components", "Components and embedded code", [
                        topic("robot-components", "Sensors, actuators and controllers", "Robotics",
                            "A robot combines sensors that measure the environment, a controller that processes inputs and actuators that create movement or other outputs. The controller's behavior should account for uncertainty and safe operating limits. Test one component at a time before combining them.",
                            "A small rover can use a distance sensor as input, a controller to choose a response and motors as actuators.",
                            "Draw a block diagram for a light-following robot and label the sensor, controller and actuator.",
                            "Separate sensing, decision-making and actuation, then verify each part safely."),
                        topic("embedded-programming", "Embedded programming and timing", "Embedded Systems",
                            "Embedded software runs within a device with limited memory, power or timing budgets. A loop may read sensors and update outputs at a defined interval. Clear units and bounds help prevent unstable behavior and make the device easier to test.",
                            "A temperature monitor can read once per second, record the unit as Celsius and avoid triggering an alert from one implausible reading.",
                            "Plan a sensor-reading loop. State its interval, value range and response to an invalid reading.",
                            "Respect device limits and make timing, units and invalid-input behavior explicit.")
                    ], 1),
                    module("robot-feedback", "Control and testing", [
                        topic("feedback-control", "Feedback and control", "Robotics",
                            "A feedback controller compares a measured value with a desired value and adjusts an output. Delays, noisy sensors and excessive corrections can cause unstable motion. Begin with a simple test, record behavior and change one parameter at a time.",
                            "A robot can compare its measured distance from a wall with a target and adjust motor speed gradually.",
                            "Describe how a robot could maintain a target distance. Name one source of sensor noise and a safe test.",
                            "Use measured error to adjust behavior gradually and observe stability."),
                        topic("robot-testing", "Robot testing and safety", "Robotics",
                            "Robotics tests should start in a controlled environment with clear stop conditions. Check power, moving parts and sensor behavior before a longer run. Record the setup and results so a change can be compared rather than judged from memory.",
                            "Test a mobile robot first with wheels lifted, then at low speed inside a clear area with an accessible stop control.",
                            "Write a pre-run checklist for a small mobile robot, including one stop condition.",
                            "Test incrementally in a controlled area and keep a reliable way to stop the system.")
                    ], 2)
                ])
            ]
        },
        "Product Development": {
            description: "Discover a real user problem, shape a small product and learn from outcomes.",
            courses: [
                course("product-discovery", "Product Discovery and Planning", "Turn a broad idea into an evidence-backed user problem and a small first version.", [
                    "Describe a user problem without jumping to a feature.",
                    "Prioritize a testable first release.",
                    "Define an outcome that can be measured."
                ], "", [], [
                    module("product-problem", "Problem discovery", [
                        topic("problem-discovery", "User problems and evidence", "Product Development",
                            "Product discovery seeks evidence about who experiences a problem, when it occurs and what they do today. A feature request is a proposed solution, not proof of the underlying need. Research should include constraints and people who may be affected differently.",
                            "“Add another filter” is a request; observing how staff currently find a record may reveal whether the real issue is slow search or unclear labels.",
                            "Choose an app problem and write one neutral question that helps uncover the user's current workflow.",
                            "Understand the user and evidence before committing to a solution."),
                        topic("problem-framing", "Problem statements and assumptions", "Product Management",
                            "A problem statement names a user, a context and an unmet need without prescribing a feature. Assumptions make uncertainty visible and can be ranked by risk. A useful next step tests the riskiest assumption with the least effort.",
                            "“Students need a reliable way to find the next unfinished lesson” describes a need more clearly than “build a new dashboard.”",
                            "Rewrite a feature idea as a user problem, then list one risky assumption behind it.",
                            "State the need separately from a preferred solution and test uncertain assumptions.")
                    ], 1),
                    module("product-planning", "Priorities and outcomes", [
                        topic("prioritization", "Scope and prioritization", "Product Development",
                            "Prioritization balances user value, effort, risk and learning. A first release should be small enough to evaluate, while still solving one meaningful task end to end. Explicitly defer lower-value work so scope remains understandable.",
                            "A first course dashboard might show enrolled courses and saved progress before adding recommendations, badges and social features.",
                            "Select three candidate features for a first release. Explain which one you would defer and why.",
                            "Choose a focused first release that tests one meaningful user outcome."),
                        topic("product-metrics", "Outcomes and product metrics", "Product Analytics",
                            "A metric should reflect an outcome rather than activity alone. Pair a primary measure with guardrails that reveal unintended effects, and define the population and time period. Metrics inform judgment; they do not replace user research or context.",
                            "Course completion can be paired with lesson return rate and student feedback so a high completion number does not hide a frustrating experience.",
                            "Define one outcome metric and one guardrail for a new course enrollment flow.",
                            "Measure the desired outcome alongside guardrails and a clearly defined population.")
                    ], 2)
                ])
            ]
        }
    };

    function structuredTopic(id, title, skill, sections, exercise, keyPoint) {
        const practical = sections.find(function (section) {
            return section.heading === "Practical example" ||
                section.heading === "Real-world example";
        });
        return topic(
            id,
            title,
            skill,
            sections[0].body,
            practical ? practical.body : "",
            exercise,
            keyPoint,
            sections
        );
    }

    function softwareLesson(id, title, concept, why, example, syntax, mistake, exercise, keyPoint) {
        return structuredTopic(id, title, "Software Development", [
            { heading: "What this means", body: concept },
            { heading: "Why it matters", body: why },
            { heading: "How it works", body: "Start with a small input, follow each step in order, and check how the program's state changes. Give each value and operation a clear meaning before combining steps." },
            { heading: "Syntax and example", body: "Read the example from top to bottom. Trace the values with a small input before trying a larger case.", code: syntax },
            { heading: "Real-world example", body: example },
            { heading: "Common mistakes", body: mistake },
            { heading: "Key points to remember", body: keyPoint }
        ], exercise, keyPoint);
    }

    const softwareDevelopmentCourse = course(
        "career-software-development",
        "Software Development Career Path",
        "A guided, beginner-friendly path from programming fundamentals through software engineering, practical projects and interview preparation.",
        [
            "Write and explain small programs using core programming concepts.",
            "Design, test and improve software using common development practices.",
            "Build a portfolio project and describe your decisions to an interviewer."
        ],
        "",
        [],
        [
            module("career-programming-fundamentals", "Programming Fundamentals", [
                structuredTopic("career-introduction-to-programming", "Introduction to Programming", "Programming Fundamentals", [
                    { heading: "What programming is", body: "Programming is the act of expressing a solution as precise instructions a computer can carry out. A program receives or creates data, applies rules to it, and produces an observable result. A language gives those instructions a consistent vocabulary and grammar." },
                    { heading: "Why we use programs", body: "Programs automate repeatable work, help people explore information, and make services available consistently. A good program does more than run: it solves a real problem, handles expected inputs, and communicates useful results." },
                    { heading: "How a program runs", body: "A computer follows instructions in order, evaluates expressions, stores values, and chooses branches or repeats steps. The developer breaks a large goal into small operations and checks the result after each important stage." },
                    { heading: "A simple mental model", body: "Think of a program as input, transformation, and output. For a grade calculator, the input is a set of scores, the transformation is a clearly defined calculation, and the output is a total or average." },
                    { heading: "Common beginner mistakes", body: "Trying to write a whole application before testing one small part makes mistakes hard to locate. Other common problems are unclear goals, unexamined assumptions about input, and changing several things at once while debugging." },
                    { heading: "Key points to remember", body: "Define the problem first, express one small step at a time, and compare the program's result with an expected result." }
                ], "Write the input, transformation, and output for a program that converts a temperature from Celsius to Fahrenheit.", "A program is a sequence of precise instructions that transforms input into a useful result."),
                structuredTopic("career-variables", "Variables", "Programming Fundamentals", [
                    { heading: "What are variables?", body: "A variable is a named place in a program's working memory. It refers to a value that the program can read later and, when appropriate, replace with an updated value. Names such as `studentName` or `totalCost` explain what a value represents better than names such as `x`." },
                    { heading: "Why do we need variables?", body: "Variables let a program remember information while it works. They make calculations reusable, keep important values visible, and help a reader understand the purpose of each step. Without names for values, even a short calculation becomes difficult to review or change." },
                    { heading: "How variables work", body: "A variable name is associated with a value. An assignment stores or replaces that value; using the name in an expression reads the current value. The exact rules differ by language: some languages allow a name to refer to values of different types over time, while others declare a type." },
                    { heading: "Syntax and examples", body: "The assignment symbol stores a value; it does not claim that two values are mathematically equal. In Python, `score = 92` stores the number 92 under the name `score`. In Java, a declaration such as `int score = 92;` states that `score` is an integer.", code: "student_name = \"Mina\"\\nscore = 92\\nscore = score + 3\\n\\n# Java-style declaration\\nint attempts = 2;" },
                    { heading: "Different types of variables", body: "A variable's value has a type. Common types include integers for whole-number counts, decimals for measurements, strings for text, and Booleans for true-or-false conditions. Collections such as lists store several related values. Choosing a type that matches the information makes valid operations clearer." },
                    { heading: "Real-world example", body: "A course enrollment record might use `studentName` for a learner's name, `completedLessons` for a count, `progressPercent` for a decimal or whole-number percentage, and `isEnrolled` for a true-or-false state." },
                    { heading: "Common mistakes", body: "Using a name before assigning a value can cause an error or an unintended default. Confusing `=` (assignment in many languages) with `==` (comparison in many languages), using vague names, and silently mixing text with numbers are frequent mistakes. Use a value that matches the variable's purpose." },
                    { heading: "Key points to remember", body: "Choose descriptive names, know the type of the stored value, and trace how assignment changes the value. Treat a variable as a named part of the program's state." }
                ], "Create variables for a product name, its price, the quantity ordered, and whether it is in stock. Choose suitable types and calculate a subtotal.", "Variables give meaningful names to values so a program can remember, use, and update information."),
                softwareLesson("career-data-types", "Data Types", "A data type describes what kind of value is stored and which operations make sense for it. Common beginner types include integers, decimal numbers, text, Boolean values, and collections.", "Choosing a fitting type makes program behavior predictable. It helps prevent invalid operations, clarifies what inputs a function expects, and allows a reader to understand the information being processed.", "A ticket booking may store the number of seats as an integer, the price as a decimal, the passenger name as text, and payment confirmation as a Boolean.", "count = 4\\nprice = 12.50\\nname = \"Ari\"\\npaid = False", "Treating a number stored as text as if it were already numeric can make arithmetic fail. Avoid choosing a type only because it is convenient; consider the meaning and allowed values.", "Make a small table of five values in a student record and select a type for each.", "A value's type should match its meaning and the operations the program needs."),
                softwareLesson("career-operators", "Operators", "Operators combine or compare values. Arithmetic operators calculate, comparison operators produce true-or-false results, and logical operators combine conditions.", "Operators are the building blocks of calculations and decisions. Understanding evaluation order helps you predict results and avoid subtle errors in totals, conditions, and validation rules.", "A checkout program can multiply unit price by quantity, compare the total with a free-shipping threshold, and combine that test with whether the address is valid.", "subtotal = price * quantity\\nfree_shipping = subtotal >= 50\\ncan_ship = address_valid and in_stock", "Incorrect precedence, integer division where a decimal is needed, and using assignment where a comparison is intended can change a result. Add parentheses when they make intent clearer.", "Calculate a discount for a basket and write a Boolean expression that checks whether the basket qualifies.", "Choose operators that match the intended calculation or comparison, and verify precedence with a small example."),
                softwareLesson("career-conditionals", "Conditional Statements", "A conditional statement chooses which instructions run based on a true-or-false expression. An `if` branch handles one case; additional branches can handle alternatives and a final `else` can cover the remaining cases.", "Real programs must respond differently to different inputs. Clear conditions make business rules visible and help prevent invalid states from being treated as normal.", "A registration page might allow submission only when required fields are present and the student confirms the privacy notice.", "if score >= 60:\\n    result = \"pass\"\\nelse:\\n    result = \"retry\"", "Overlapping or incomplete conditions can leave an input unhandled. Check boundary values such as exactly 60, and keep each branch focused on one decision.", "Write a three-way classification for a temperature: cold, comfortable, and hot. Include values on each boundary.", "A conditional makes a decision explicit; test both sides of each condition and its boundary cases."),
                softwareLesson("career-loops", "Loops", "A loop repeats instructions. A counting loop is useful when the number of repetitions is known; a condition-controlled loop continues while a condition remains true.", "Loops process collections and repeat predictable work without copying the same instructions many times. A correct stopping condition prevents skipped work and infinite repetition.", "A report generator can visit each student's score, add it to a running total, and then calculate an average.", "total = 0\\nfor score in scores:\\n    total = total + score", "An off-by-one error can skip the first or last item. A `while` loop whose condition never becomes false may run forever. Trace the loop with a tiny list and confirm the stopping point.", "Trace a loop over the values 3, 5, and 7. Record the total after each iteration.", "A loop repeats a clear step over a defined collection or until a condition changes."),
                softwareLesson("career-functions", "Functions", "A function packages a named task. Parameters provide its inputs, its body performs the task, and a return value can provide a result to the caller.", "Functions reduce duplication and give a program understandable pieces. A small function is easier to test, reuse, and change without affecting unrelated behavior.", "A grade application can use `calculate_average(scores)` in both a student report and a teacher dashboard.", "def calculate_total(price, quantity):\\n    return price * quantity", "A function that changes hidden state unexpectedly is harder to reason about. Also distinguish printing a result from returning a value; callers can reuse a returned value.", "Write a function that converts minutes into hours and remaining minutes. Identify the parameter and return value.", "A focused function has a clear name, explicit inputs, and an understandable result."),
                softwareLesson("career-arrays", "Arrays", "An array or list stores an ordered sequence of values. Each item has a position, often called an index, so a program can retrieve or update an item by position or visit every item in order.", "Collections let a program handle many related values without creating a separate variable for each one. They support practical tasks such as sorting results, searching records, and displaying a student's completed lessons.", "A list of quiz scores can be visited to calculate the sum and then the average.", "scores = [78, 91, 84]\\nfirst_score = scores[0]\\nfor score in scores:\\n    print(score)", "Many languages count array positions from zero, so the first item is not at index one. Check collection length before accessing a position, and do not assume the order is meaningful unless the program defines it.", "Store five weekly study times in a list and calculate the largest value.", "An array stores an ordered collection; use valid indices and choose a collection that fits the task."),
                softwareLesson("career-strings", "Strings", "A string is a sequence of text characters. Programs can join strings, inspect their length, find parts, and convert user-entered text into another type when the input is valid.", "Names, search terms, messages, and identifiers all use text. Careful string handling helps applications communicate clearly and process user input without accidental mismatches.", "A search box can trim extra spaces and compare a normalized course name while still displaying the student's original spelling.", "name = \"Mina\"\\ngreeting = \"Hello, \" + name\\nsearch_key = name.strip().lower()", "Text that looks like a number is still text until converted. Be careful with capitalization, whitespace, and character positions; never assume user input has the exact expected format.", "Normalize a search term by removing surrounding spaces and converting it to lowercase. Explain why the displayed name may remain unchanged.", "Strings represent text; validate and normalize them deliberately before using them."),
                softwareLesson("career-problem-solving", "Basic Problem Solving", "Problem solving starts by stating the goal, inputs, outputs, and constraints. A developer breaks the task into smaller steps, chooses a strategy, and checks the result against examples.", "A clear plan reduces wasted code and makes edge cases easier to notice. It also gives teammates a common explanation of what the software should do.", "For a study-time summary, define which dates count, how missing entries are treated, and whether the result is a total or an average before writing code.", "1. Define inputs and expected output\\n2. Work through a small example\\n3. Write steps in plain language\\n4. Implement and test", "Jumping straight to code, ignoring empty or invalid input, and testing only one happy path can hide important failures. Test a normal, boundary, and unusual case.", "Write pseudocode for finding the largest of three values. Trace it with two equal values and with a negative value.", "A good solution begins with a precise problem statement and is checked with representative examples.")
            ], 1),
            module("career-data-structures-algorithms", "Data Structures and Algorithms", [
                softwareLesson("career-collections", "Choosing Data Structures", "Data structures organize information so a program can perform useful operations. Lists preserve order, maps associate keys with values, and sets keep unique members.", "The right structure can simplify code and reduce unnecessary searching. Choose based on the operations the application actually performs, not on a claim that one structure is always best.", "Use a map from student ID to record for direct lookup, a list to preserve the order of lessons, and a set to detect duplicate tags.", "students_by_id = {\"S17\": student}\\ncompleted_lessons = [\"intro\", \"loops\"]\\nunique_tags = {\"python\", \"sql\"}", "Choosing a structure by habit can make common operations awkward. A list is not automatically a good lookup table, and a set is not appropriate when duplicate entries or order matter.", "For a library app, choose structures for searching by ISBN, listing recent books, and preventing duplicate labels.", "Choose a data structure by describing the access and update operations the program needs."),
                softwareLesson("career-algorithms", "Searching, Sorting, and Complexity", "An algorithm is a finite sequence of steps for a task. Searching finds an item; sorting arranges items according to a rule. Complexity describes how the amount of work grows as input grows.", "Understanding growth helps developers select an approach that remains responsive as data increases. It helps explain trade-offs without relying only on a fast result from a tiny test.", "A linear search may be clear for a small unsorted class list, while binary search can find an item quickly if the list is sorted and the comparison rule is consistent.", "linear search: check each item until a match or end\\nbinary search: repeatedly check the middle of sorted data", "Binary search on unsorted data can return a wrong answer. Complexity estimates are not exact timings; real performance also depends on data shape and implementation.", "Compare the number of checks needed to search 8 items one by one versus repeatedly halving a sorted list.", "Algorithms define repeatable steps, and complexity helps predict how those steps scale."),
                softwareLesson("career-algorithm-design", "Breaking Problems into Algorithms", "Algorithm design turns a problem into explicit steps with clear inputs, outputs, and stopping conditions. Pseudocode lets a developer reason about the approach before committing to a language.", "Separating the plan from syntax makes errors easier to find and lets teams discuss alternatives. It is especially useful when a problem has several cases or constraints.", "A course planner can first filter courses by prerequisites, then order eligible courses by a student's chosen learning path.", "INPUT records\\nFILTER records that meet the rule\\nORDER matching records\\nRETURN the result", "An algorithm can be logically consistent but solve the wrong problem if requirements are unclear. Check empty input, repeated values, and the exact stopping condition.", "Write pseudocode for finding the first unfinished lesson in a course.", "State the rule and stopping condition, then test the algorithm with small and edge-case inputs.")
            ], 2),
            module("career-object-oriented-programming", "Object-Oriented Programming", [
                softwareLesson("career-classes-objects", "Classes and Objects", "A class describes a kind of object; an object is one concrete instance with its own state. Methods define operations related to that object's responsibilities.", "This model can keep related data and behavior together. It is useful when it clarifies a domain, but not every noun needs a class.", "A `Course` class can describe shared behavior, while individual objects represent different courses with different titles and modules.", "class Course:\\n    def __init__(self, title):\\n        self.title = title", "Creating classes with no meaningful responsibility adds complexity. Avoid exposing every internal field when a method can protect a rule.", "Model a library book and a loan. Decide which state and actions belong to each object.", "A class is a blueprint; each object holds its own state and participates through defined behavior."),
                softwareLesson("career-encapsulation", "Encapsulation and Responsibilities", "Encapsulation keeps an object's internal state behind a small interface. Its methods can enforce rules whenever state changes.", "Clear responsibilities reduce accidental updates and make a system easier to test. A class that protects its invariants can prevent invalid data from spreading.", "An enrollment object can expose `markTopicComplete(topicId)` and reject a topic that is not part of that course.", "enrollment.mark_topic_complete(\"variables\")\\n# the method checks that the topic belongs to the course", "Letting unrelated screens edit internal arrays directly bypasses validation. Avoid classes that collect unrelated responsibilities or hide important behavior.", "Name one rule a course enrollment should protect and define the method that enforces it.", "Encapsulation gives callers a clear interface while protecting the rules that keep state valid.")
            ], 3),
            module("career-database-management", "Database Management Systems", [
                softwareLesson("career-relational-model", "Relational Tables and Keys", "A relational database stores related records in tables. A primary key identifies a row; a foreign key connects a row to another table.", "Explicit relationships help keep information consistent and allow queries to combine records. Good table design avoids storing the same fact in many places.", "A `students` table and `enrollments` table can be linked using a student ID so one student can take several courses.", "students(id, name)\\nenrollments(id, student_id, course_id)\\n-- student_id references students.id", "Using a person's name as a key can fail when names change or repeat. Keep key types consistent and define what should happen when a referenced row is removed.", "Design tables for projects and contributors. Mark primary keys and the relationship between them.", "Keys identify records and link related tables without relying on ambiguous text."),
                softwareLesson("career-sql", "SQL Queries and Data Integrity", "SQL is a language for defining, reading, and changing relational data. A query can filter rows, sort results, join related tables, or summarize values.", "Applications depend on correct data, not just a working screen. Constraints and careful query conditions help prevent invalid records and misleading reports.", "A report can join enrollment records to courses and filter for students whose progress is below a chosen threshold.", "SELECT course_id, COUNT(*)\\nFROM enrollments\\nGROUP BY course_id;", "A query without a suitable filter may change more rows than intended. Handle missing values explicitly and verify a change with a safe test dataset.", "Write a query plan to list a student's course titles and completion states.", "Use SQL to express the data question, and protect records with appropriate constraints.")
            ], 4),
            module("career-operating-systems", "Operating Systems", [
                softwareLesson("career-processes", "Processes and Threads", "A process is a running program with its own resources; a thread is a path of execution within a process. The operating system schedules work so programs can share a processor.", "These ideas explain why an application may do background work while remaining responsive and why shared state needs careful coordination.", "A course app can keep the interface responsive while a background task downloads lesson content.", "main task: show the page\\nworker task: load course data\\nreturn result safely to the interface", "Assuming two tasks always finish in a fixed order creates race conditions. Use clear ownership and synchronization when tasks share data.", "Draw two tasks for a file upload and show which results must be coordinated.", "Processes and threads allow work to be organized, but shared state and timing require care."),
                softwareLesson("career-memory-files", "Memory, Files, and Permissions", "The operating system manages memory, files, devices, and permissions for applications. Programs should request resources deliberately and release them when no longer needed.", "Resource management affects reliability and security. Understanding boundaries helps developers diagnose crashes, protect user data, and build applications that behave predictably.", "A report generator should read a selected file, validate its contents, and write output only to a location the user is allowed to access.", "open file → read and validate → process → close file", "Assuming a file exists or has the expected format can cause failures. Avoid storing secrets in ordinary files and handle permission errors clearly.", "List the checks a program should perform before processing a user-selected file.", "The operating system mediates resources; validate access and handle failures explicitly.")
            ], 5),
            module("career-computer-networks", "Computer Networks", [
                softwareLesson("career-network-model", "Addresses, DNS, and Routing", "A network moves data between devices. Addresses identify endpoints, DNS maps readable names to addresses, and routing helps packets travel between networks.", "Knowing the request path helps developers diagnose why a service is unavailable and design clear interfaces between clients and servers.", "When a browser opens a course website, it resolves the domain name, establishes a connection, and sends a request to the server.", "browser → DNS lookup → network route → server → response", "DNS, routing, and application errors are different causes. Do not treat every failed request as an authentication or browser problem.", "Trace a request from a student's device to a learning service and name one failure at each stage.", "A network request crosses distinct layers; diagnose each step instead of guessing at the cause."),
                softwareLesson("career-http-security", "HTTP, APIs, and Secure Communication", "HTTP defines how clients and servers exchange requests and responses. APIs expose a deliberate interface; encrypted transport protects data while it moves across a network.", "Web applications depend on reliable communication. Clear status handling and protected connections help keep student data private and make failures understandable.", "A course page requests module data, receives a success response, and displays a helpful retry option if the service is temporarily unavailable.", "GET /courses/intro\\n200 OK\\n{ \"title\": \"Programming Foundations\" }", "Do not send sensitive data over an unprotected connection or assume every response succeeded. Validate returned data and handle timeouts.", "Sketch one successful course-data request and one recoverable error response.", "APIs define an exchange; secure transport and explicit error handling protect the user experience.")
            ], 6),
            module("career-software-engineering", "Software Engineering", [
                softwareLesson("career-requirements-design", "Requirements and System Design", "Requirements describe the behavior and constraints a system must satisfy. Design divides the system into components with clear responsibilities and interfaces.", "A shared understanding prevents teams from building different interpretations of the same feature. Good design makes change easier without predicting every future need.", "A lesson tracker needs requirements for marking lessons complete, saving progress, and showing what happens when saving fails.", "need → requirement → component → interface → acceptance check", "Vague requirements such as 'make it fast' are difficult to verify. Avoid designing a large system before understanding its users and constraints.", "Write two testable requirements for a course enrollment feature.", "Turn user needs into testable requirements and keep component responsibilities clear."),
                softwareLesson("career-agile-delivery", "Planning, Collaboration, and Delivery", "Software teams plan work in small increments, review changes, and use feedback to improve a product. Agile practices emphasize collaboration and working outcomes rather than a fixed ceremony.", "Small releases make risk visible and allow teams to respond to evidence. Clear issue descriptions and review comments help maintain shared understanding.", "A team may first release course enrollment and progress tracking, then use student feedback to decide whether to add reminders.", "plan a small task → implement → review → test → release → learn", "Treating a process checklist as a substitute for communication misses the goal. Do not release without checking the risks and acceptance criteria.", "Break a learning dashboard improvement into three reviewable tasks and define how each will be accepted.", "Deliver small, testable improvements and use feedback to guide the next step.")
            ], 7),
            module("career-version-control", "Version Control and Git", [
                softwareLesson("career-git-basics", "Repositories, Commits, and History", "Git records changes to a project as a sequence of commits. A repository contains the project history, and each commit captures a reviewable snapshot with a message.", "History helps teams understand why a change was made, compare versions, and recover from mistakes without losing unrelated work.", "A student can commit the course card layout separately from a later change to enrollment logic, making each review focused.", "git init\\ngit add interests.html\\ngit commit -m \"Add course path cards\"", "Committing unrelated work together makes reviews harder. Do not use vague messages such as `update`; describe the change and keep secrets out of the repository.", "Plan three small commits for a course player feature and write a useful message for each.", "Small, focused commits make project history easier to understand and review."),
                softwareLesson("career-git-branches", "Branches, Merges, and Collaboration", "A branch provides an isolated line of work. A merge brings reviewed changes together; conflicts occur when Git cannot determine how overlapping edits should combine.", "Branches let teammates work in parallel while preserving a stable main line. Careful conflict resolution avoids accidentally dropping either person's intended change.", "One student can build the module sidebar on a feature branch while another improves lesson content, then the team reviews and merges both changes.", "git switch -c feature/module-sidebar\\n# edit and test\\ngit merge feature/module-sidebar", "Do not resolve a conflict by blindly accepting one side. Read the surrounding code, understand both changes, and rerun relevant tests after merging.", "Describe steps for reviewing and merging a branch that changes a shared navigation component.", "Branches isolate work; merges require understanding and validating the combined result.")
            ], 8),
            module("career-testing-debugging", "Testing and Debugging", [
                softwareLesson("career-test-design", "Test Cases and Coverage", "A test compares actual behavior with an expected result for a chosen input. Unit tests focus on small pieces; integration tests check how components work together.", "Tests make assumptions visible and help prevent a fixed bug from returning. Representative and boundary cases are more useful than many tests that all repeat the same scenario.", "A progress calculator should be tested with no completed topics, some completed topics, all topics complete, and an empty course if that state is allowed.", "input → action → expected result\\nassert calculate_progress(done, total) == expected", "A passing test does not prove every possible case is correct. Avoid testing implementation details instead of the behavior a user needs.", "Write three test cases for a function that marks a course topic complete.", "Choose tests that exercise normal behavior, boundaries, and important failure cases."),
                softwareLesson("career-debugging", "Debugging and Root-Cause Analysis", "Debugging is a disciplined search for the cause of an incorrect result. Reproduce the issue, gather evidence, narrow the responsible area, change one cause, and verify the fix.", "A root-cause fix prevents repeated symptoms and avoids introducing new failures. Clear logs and a small reproduction make collaboration more effective.", "If a course card appears twice, inspect the saved enrollment identifiers and rendering loop before hiding one of the cards with a visual workaround.", "reproduce → observe → isolate → fix → retest", "Changing several unrelated values at once makes evidence unclear. Do not suppress an error without understanding whether the user data was saved.", "Create a minimal reproduction for a checkbox that loses its saved state after refresh.", "Debug from reproducible evidence and verify that the underlying cause is fixed.")
            ], 9),
            module("career-real-world-projects", "Real-World Projects", [
                softwareLesson("career-project-planning", "Planning a Portfolio Project", "A portfolio project demonstrates how a developer turns a real need into working software. Start with a defined user, a small outcome, and acceptance criteria before selecting technologies.", "A focused project is easier to finish, test, and explain than an oversized idea. Planning helps students show decisions and trade-offs, not just screenshots.", "A student portfolio can begin with skill cards, course history, and project detail pages before adding search and analytics.", "user need → minimum outcome → acceptance criteria → first milestone", "Starting with too many features delays feedback. Avoid using technologies only because they are fashionable; choose tools that fit the learning goal.", "Write a one-paragraph project brief and three acceptance criteria for a simple study planner.", "A strong project starts with a clear user outcome and a scope small enough to complete."),
                softwareLesson("career-project-quality", "Building, Reviewing, and Presenting", "A finished project includes implementation, validation, documentation, and a clear explanation of its limits. A portfolio should let another person understand what you built and why.", "Employers and collaborators look for evidence of problem solving, reliable behavior, and communication. A thoughtful project story is more useful than a list of tools alone.", "For a course tracker, explain how progress is saved, how duplicate enrollments are prevented, and what happens when storage fails.", "problem → design choice → implementation → test evidence → reflection", "Do not claim that an untested feature works or omit known limitations. Avoid exposing private data in screenshots, sample records, or repository history.", "Prepare a short project walkthrough with the user problem, one key design choice, a test, and a next improvement.", "Present evidence of what works, how it was checked, and what you would improve next.")
            ], 10),
            module("career-interview-preparation", "Interview Preparation", [
                softwareLesson("career-interview-problem-solving", "Technical Problem-Solving Interviews", "A technical interview evaluates how you reason through a problem as well as whether you reach a correct answer. Clarify constraints, outline an approach, test examples, and explain trade-offs while working.", "Structured communication helps an interviewer follow your reasoning and gives you a chance to discover ambiguities before committing to an approach.", "For a duplicate-detection task, clarify whether order matters, choose a set or map, state the expected complexity, and test an empty list and repeated values.", "clarify → propose → trace → implement → test → discuss trade-offs", "Jumping straight to code can hide misunderstandings. Do not claim an approach is efficient without explaining how its work grows with input size.", "Explain a plan for finding the first repeated item in a list before writing code.", "Make assumptions explicit, reason in small steps, and verify the solution with representative cases."),
                softwareLesson("career-interview-portfolio", "Portfolio, Resume, and Behavioral Interviews", "A portfolio and resume should connect your contribution to evidence. Behavioral answers are clearest when they describe a situation, the action you took, and the result or lesson.", "Clear evidence helps a reviewer distinguish personal work from team context and understand how you learn from challenges.", "Describe a team project by naming your responsibility, a technical decision, a difficult bug, and the test or feedback that showed the result.", "situation → task → action → result → reflection", "Avoid claiming ownership of another person's work or listing tools without saying how you used them. Protect private data and be honest about project limitations.", "Draft a two-minute explanation of one project, including your role, one challenge, and a measurable outcome.", "Use specific evidence, explain your own contribution, and reflect honestly on what you learned.")
            ], 11)
        ]
    );

    function careerPath(category, title, icon, description, tools, project, roles) {
        return {
            category: category,
            title: title,
            icon: icon,
            domain: title,
            description: description,
            tools: tools,
            project: project,
            roles: roles,
            courseId: "career-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
        };
    }

    const pathDefinitions = [
        careerPath("Computer Science and Engineering (CSE)", "Software Development", "💻", "Learn programming, problem-solving, data structures, and software engineering to build reliable software.", "Python or Java, Git, a code editor, and a test runner", "Build a student course tracker with saved progress and tests", "Software developer, application engineer, or junior backend engineer"),
        careerPath("Computer Science and Engineering (CSE)", "Web Development", "🌐", "Create accessible websites and interactive browser experiences using modern web foundations.", "HTML, CSS, JavaScript, browser tools, and HTTP APIs", "Build a responsive portfolio with a searchable project gallery", "Frontend developer, web developer, or UI engineer"),
        careerPath("Computer Science and Engineering (CSE)", "Artificial Intelligence", "🤖", "Explore AI concepts, evaluate model outputs, and design responsible AI-assisted applications.", "Python, data tables, model APIs, and evaluation checklists", "Prototype a study assistant with verified answers and clear limitations", "AI application developer, AI analyst, or responsible-AI associate"),
        careerPath("Computer Science and Engineering (CSE)", "Machine Learning", "🧠", "Prepare data, train baseline models, and evaluate predictions with practical machine-learning workflows.", "Python, notebooks, tabular data, and model evaluation tools", "Build and evaluate a small prediction model with a held-out test set", "Machine-learning associate, model evaluation analyst, or data engineer"),
        careerPath("Computer Science and Engineering (CSE)", "Data Science", "📊", "Turn questions and datasets into careful analysis, visual evidence, and useful recommendations.", "Python, SQL, spreadsheets, and visualization tools", "Analyze a public dataset and explain the limits of the findings", "Data scientist, research analyst, or decision-support analyst"),
        careerPath("Computer Science and Engineering (CSE)", "Cloud Computing", "☁️", "Learn cloud infrastructure, Linux, networking, identity, and reliable deployment fundamentals.", "Linux shell, cloud console, networking tools, and containers", "Deploy a small service with scoped access and a documented recovery plan", "Cloud support engineer, platform associate, or cloud operations analyst"),
        careerPath("Computer Science and Engineering (CSE)", "Cybersecurity", "🛡️", "Build defensive security foundations in networks, system hardening, monitoring, and incident readiness.", "Linux, network diagrams, logs, and authorized lab environments", "Create a defensive checklist and analyze sample system logs", "Security analyst, SOC associate, or security operations technician"),
        careerPath("Computer Science and Engineering (CSE)", "UI/UX Design", "🎨", "Research user needs and design clear, inclusive interfaces that can be tested and improved.", "Sketching tools, wireframes, prototypes, and usability notes", "Prototype and test a simple course-enrollment flow", "UX designer, product designer, or usability researcher"),
        careerPath("Computer Science and Engineering (CSE)", "Full Stack Development", "🧩", "Connect responsive user interfaces, server-side logic, APIs, and data into a complete application.", "HTML, CSS, JavaScript, server APIs, databases, and Git", "Build a small appointment or study-planning app from interface to database", "Full-stack developer, application developer, or software engineer"),
        careerPath("Computer Science and Engineering (CSE)", "Mobile App Development", "📱", "Design mobile-first applications with accessible screens, local state, network data, and device-aware testing.", "A mobile framework, emulator, device testing, and API tools", "Create a mobile habit tracker with offline-friendly progress", "Mobile app developer, Android/iOS associate, or mobile QA engineer"),
        careerPath("Computer Science and Engineering (CSE)", "DevOps Engineering", "⚙️", "Practice repeatable builds, deployment automation, observability, and safe operations for software teams.", "Git, shell scripting, containers, CI workflows, and logs", "Automate a test-and-deploy workflow for a small application", "DevOps associate, release engineer, or site reliability associate"),
        careerPath("Electronics and Communication Engineering (ECE)", "Embedded Systems", "🔌", "Connect microcontrollers, sensors, and firmware to build dependable devices within resource limits.", "Microcontroller board, C/C++, datasheets, and serial monitor", "Build a sensor logger with clear sampling and safe power limits", "Embedded developer, firmware tester, or hardware validation engineer"),
        careerPath("Electronics and Communication Engineering (ECE)", "VLSI Design", "🔬", "Study digital logic, hardware description, verification, and the flow used to design integrated circuits.", "Digital logic simulator, HDL concepts, timing diagrams, and verification plans", "Model and verify a small counter or finite-state controller", "VLSI design associate, verification engineer, or digital design trainee"),
        careerPath("Electronics and Communication Engineering (ECE)", "IoT Development", "📡", "Connect sensors and devices to secure data services with careful power, network, and privacy choices.", "Microcontroller, sensors, messaging protocol, and dashboard", "Build a temperature-monitoring prototype with validated readings", "IoT developer, connected-device tester, or IoT support engineer"),
        careerPath("Electronics and Communication Engineering (ECE)", "Robotics", "🦾", "Combine sensing, control, actuators, and safe testing to create predictable robot behavior.", "Controller, sensors, actuators, control diagrams, and test space", "Prototype a line-following or obstacle-aware robot in a controlled area", "Robotics technician, robotics software associate, or automation engineer"),
        careerPath("Electronics and Communication Engineering (ECE)", "Digital Electronics", "💡", "Understand Boolean logic, combinational circuits, sequential behavior, and practical verification.", "Logic gates, truth tables, circuit simulator, and timing diagrams", "Design and test a small state-based digital controller", "Digital design technician, electronics tester, or hardware validation associate"),
        careerPath("Electronics and Communication Engineering (ECE)", "Communication Systems", "📶", "Learn signals, modulation, bandwidth, noise, and the system choices behind reliable communication.", "Signal plots, spectrum concepts, simulation, and measurement notes", "Compare two modulation approaches under a simple noise scenario", "Communications engineer, RF test associate, or network systems technician"),
        careerPath("Electrical and Electronics Engineering (EEE)", "Electrical Design", "🔋", "Read electrical requirements and create safe, documented designs using loads, protection, and standards.", "Electrical diagrams, load schedules, CAD tools, and safety checklists", "Prepare a small room load schedule and a reviewed circuit plan", "Electrical design associate, electrical drafter, or project technician"),
        careerPath("Electrical and Electronics Engineering (EEE)", "Power Systems", "⚡", "Study generation, transmission, distribution, protection, and the reliability of electrical power networks.", "Single-line diagrams, load-flow concepts, protection devices, and reports", "Analyze a simplified feeder and identify voltage or protection concerns", "Power systems analyst, grid operations associate, or protection technician"),
        careerPath("Electrical and Electronics Engineering (EEE)", "Renewable Energy", "🌱", "Compare renewable generation options and plan practical systems around resources, storage, and demand.", "Solar resource data, energy calculations, storage concepts, and monitoring", "Estimate a rooftop solar system for a clearly defined daily load", "Renewable energy analyst, solar design associate, or energy technician"),
        careerPath("Electrical and Electronics Engineering (EEE)", "Electric Vehicle Technology", "🚗", "Understand EV powertrains, batteries, charging, power electronics, and safe maintenance fundamentals.", "Battery specifications, motor concepts, charging standards, and safety procedures", "Map the energy flow from battery to motor in a simplified EV", "EV systems associate, battery test technician, or charging-infrastructure analyst"),
        careerPath("Electrical and Electronics Engineering (EEE)", "PLC and Industrial Automation", "🏭", "Use control logic, sensors, actuators, and safety checks to automate industrial processes.", "PLC logic, I/O lists, sensors, actuators, and simulator", "Model a guarded conveyor sequence with clear stop and fault behavior", "PLC programmer trainee, controls technician, or automation engineer"),
        careerPath("Mechanical Engineering", "CAD/CAM", "📐", "Create accurate parametric designs and connect manufacturing plans to machine-ready outputs.", "CAD software, dimensions, tolerances, CAM paths, and inspection plans", "Design a simple bracket and document its manufacturing constraints", "CAD designer, CAM technician, or mechanical design associate"),
        careerPath("Mechanical Engineering", "Automotive Engineering", "🏎️", "Explore vehicle systems, performance, safety, testing, and the trade-offs in automotive design.", "System diagrams, measurement data, CAD concepts, and test procedures", "Analyze a simplified vehicle subsystem and present a test plan", "Automotive engineer trainee, vehicle test associate, or service design analyst"),
        careerPath("Mechanical Engineering", "Robotics and Automation", "🤖", "Integrate mechanical motion, sensing, control, and safe work cells for automated tasks.", "Actuators, sensors, motion concepts, controllers, and safety zones", "Plan an automated pick-and-place cell with a safe stop condition", "Automation engineer, robotics technician, or industrial systems associate"),
        careerPath("Mechanical Engineering", "Manufacturing Technology", "🛠️", "Understand production processes, tooling, quality checks, and efficient manufacturing workflows.", "Process maps, work instructions, quality measurements, and lean tools", "Map a small assembly process and identify one measurable improvement", "Manufacturing engineer trainee, process technician, or quality associate"),
        careerPath("Mechanical Engineering", "3D Design", "🧊", "Use 3D modeling principles to create clear, manufacturable parts and explain design choices.", "3D CAD, sketches, constraints, assemblies, and technical drawings", "Model a simple enclosure and check fit, wall thickness, and assembly access", "3D CAD designer, product design associate, or prototyping technician"),
        careerPath("Mechanical Engineering", "Industrial Engineering", "📈", "Improve systems of people, materials, and information using measurement, process design, and quality methods.", "Process maps, time studies, spreadsheets, and quality tools", "Measure a repeatable workflow and propose a safe, testable improvement", "Industrial engineer trainee, operations analyst, or process improvement associate"),
        careerPath("Civil Engineering", "Structural Engineering", "🏗️", "Learn structural loads, materials, load paths, and the checks that support safe building design.", "Structural drawings, load cases, material properties, and analysis tools", "Trace the load path for a simple frame and list assumptions to review", "Structural design trainee, site engineer, or structural analyst"),
        careerPath("Civil Engineering", "AutoCAD", "📏", "Create precise technical drawings with layers, dimensions, references, and readable documentation.", "CAD commands, layers, coordinate systems, dimensions, and plotting", "Prepare a dimensioned floor plan with a clean layer convention", "CAD drafter, civil design associate, or documentation technician"),
        careerPath("Civil Engineering", "Building Information Modelling (BIM)", "🏢", "Coordinate building information through models, shared parameters, and interdisciplinary review.", "BIM model concepts, object properties, coordination views, and issue logs", "Model a small room and record a coordination issue with a clear reference", "BIM modeler, BIM coordinator trainee, or building design associate"),
        careerPath("Civil Engineering", "Construction Management", "🦺", "Plan construction scope, schedule, resources, quality, and site safety with clear project records.", "Work breakdown structures, schedules, quantity tracking, and safety plans", "Create a short sequence and risk checklist for a small site task", "Construction coordinator, project engineer trainee, or site supervisor"),
        careerPath("Civil Engineering", "Surveying and Geotechnical Engineering", "🧭", "Use field measurements and soil information to support reliable site and foundation decisions.", "Survey instruments, coordinate records, soil logs, and measurement checks", "Prepare a simplified site survey record and identify a foundation question", "Survey technician, geotechnical associate, or site investigation engineer"),
        careerPath("Other Degree and Non-Engineering Students", "B.Sc Computer Science", "💻", "Build a practical computing foundation through programming, databases, systems, and a demonstrable software project.", "Python, SQL, data structures, Git, and a code editor", "Build a small data-backed portfolio application", "Junior software developer, QA analyst, or technical support associate"),
        careerPath("Other Degree and Non-Engineering Students", "BCA", "🖥️", "Practice application development, databases, web foundations, and the teamwork habits used in entry-level IT roles.", "Java or Python, web technologies, SQL, and Git", "Create and document a small full-stack student service", "Application developer, web developer, or IT analyst"),
        careerPath("Other Degree and Non-Engineering Students", "B.Com", "🧾", "Apply accounting, business records, spreadsheets, and data interpretation to practical finance tasks.", "Spreadsheets, bookkeeping concepts, accounting software, and reports", "Prepare a reconciled monthly budget and explain the key variances", "Accounts assistant, finance operations associate, or audit trainee"),
        careerPath("Other Degree and Non-Engineering Students", "BBA", "📋", "Develop practical business skills in planning, customer understanding, operations, and evidence-based decisions.", "Spreadsheets, presentations, process maps, and market research", "Create a simple launch plan with a target customer and measurable outcome", "Business development associate, operations coordinator, or management trainee"),
        careerPath("Other Degree and Non-Engineering Students", "BA", "✍️", "Translate research, communication, and critical thinking into practical content, policy, and project work.", "Research methods, writing tools, presentations, and source evaluation", "Produce a short evidence-based brief for a defined audience", "Content associate, research assistant, communications associate, or program coordinator"),
        careerPath("Other Degree and Non-Engineering Students", "B.Sc Mathematics", "➗", "Connect mathematical reasoning with modeling, computational tools, and clear explanations of assumptions.", "Spreadsheets, Python or R, graphs, and mathematical notation", "Model a real trend with a stated assumption and compare predicted and observed values", "Quantitative analyst trainee, math educator, or operations research associate"),
        careerPath("Other Degree and Non-Engineering Students", "B.Sc Statistics", "📉", "Use sampling, probability, estimation, and statistical communication to make careful data decisions.", "Spreadsheets, R or Python, plots, and reproducible analysis", "Analyze a small survey and state what the sample can and cannot support", "Junior statistician, research analyst, or data quality associate"),
        careerPath("Other Degree and Non-Engineering Students", "Digital Marketing", "📣", "Plan ethical digital campaigns, understand audiences, and use measurement to improve useful outcomes.", "Content calendar, analytics, search concepts, and campaign briefs", "Design a small campaign with a clear audience, message, and success measure", "Digital marketing associate, content marketer, or campaign analyst"),
        careerPath("Other Degree and Non-Engineering Students", "Business Analytics", "📊", "Turn business questions into reliable metrics, analysis, and decisions that can be explained to stakeholders.", "Spreadsheets, SQL, dashboards, and metric definitions", "Build a simple sales dashboard and explain one decision it supports", "Business analyst, reporting analyst, or operations analyst"),
        careerPath("Other Degree and Non-Engineering Students", "Financial Analysis", "💹", "Interpret financial statements, compare scenarios, and communicate assumptions behind forecasts.", "Spreadsheets, financial statements, ratios, and scenario analysis", "Compare two budget scenarios and identify the assumptions that change the outcome", "Financial analyst trainee, FP&A associate, or credit analyst"),
        careerPath("Other Degree and Non-Engineering Students", "Human Resources", "🤝", "Learn structured recruiting, employee support, people operations, and responsible handling of sensitive information.", "Role profiles, interview rubrics, spreadsheets, and HR information concepts", "Create a fair interview rubric and a privacy-aware onboarding checklist", "HR associate, recruiting coordinator, or people operations assistant"),
        careerPath("Other Degree and Non-Engineering Students", "Data Analytics", "🔎", "Collect, clean, analyze, and communicate data to answer practical questions with transparent evidence.", "Spreadsheets, SQL, charts, and data-quality checks", "Clean a small dataset and create a chart with a plain-language finding", "Data analyst, reporting associate, or business intelligence trainee"),
        careerPath("Other Technology Paths", "AR/VR Development", "🥽", "Design comfortable spatial experiences and prototype interactions with clear user and safety goals.", "3D scenes, interaction prototypes, spatial design, and device testing", "Prototype a simple guided learning scene with accessible interaction cues", "XR experience designer, AR developer associate, or spatial UX researcher"),
        careerPath("Other Technology Paths", "Robotics", "🦾", "Combine sensing, control, actuators, and safe testing to create predictable robot behavior.", "Controller, sensors, actuators, control diagrams, and a test space", "Prototype a sensor-driven behavior and record its limits", "Robotics technician, robotics software associate, or automation engineer"),
        careerPath("Other Technology Paths", "Product Development", "🚀", "Discover a real user need, prioritize a small solution, and learn from evidence after launch.", "Interview notes, prioritization, prototypes, and outcome metrics", "Plan a small first release for a student problem and define a useful success measure", "Product associate, product analyst, or product operations coordinator"),
        careerPath("Computer Science and Engineering (CSE)", "Data Structures and Algorithms", "🧮", "Practice selecting data structures, designing algorithms, and explaining performance with clear examples.", "Python or Java, test cases, diagrams, and a code editor", "Build a small searchable task list and compare two search strategies", "Software engineer, algorithm developer, or technical interview candidate"),
        careerPath("Electronics and Communication Engineering (ECE)", "PCB Design", "🟩", "Learn schematic capture, component selection, board layout, design checks, and safe prototyping.", "Circuit diagrams, PCB layout tools, component datasheets, and design-rule checks", "Design a low-voltage sensor board and document its power and clearance checks", "PCB design associate, electronics design trainee, or hardware validation technician"),
        careerPath("Electronics and Communication Engineering (ECE)", "Python Programming", "🐍", "Learn Python fundamentals and apply scripts to data, test automation, and engineering tasks.", "Python, a code editor, sample datasets, and unit tests", "Write a script that summarizes sensor readings and flags values outside a safe range", "Python developer, test automation trainee, or engineering data analyst"),
        careerPath("Electrical and Electronics Engineering (EEE)", "Electrical Machine Design", "⚙️", "Understand machine specifications, magnetic circuits, thermal limits, and design trade-offs.", "Machine diagrams, nameplate data, calculation sheets, and safety references", "Compare two motor selections for a stated load and operating duty", "Electrical design trainee, motor test associate, or machine application engineer"),
        careerPath("Electrical and Electronics Engineering (EEE)", "MATLAB", "📈", "Use MATLAB-style numerical workflows to model, visualize, and validate engineering problems.", "MATLAB or compatible environment, plots, datasets, and calculation notes", "Model a simple RLC response and explain the assumptions behind the plot", "Simulation associate, control systems trainee, or engineering analyst"),
        careerPath("Mechanical Engineering", "SolidWorks", "🧩", "Create parametric parts and assemblies, apply constraints, and prepare clear manufacturing drawings.", "SolidWorks or equivalent CAD, sketches, dimensions, and drawing templates", "Model a small clamp assembly and check fit and drawing dimensions", "CAD designer, mechanical design associate, or product development technician"),
        careerPath("Mechanical Engineering", "AutoCAD", "📐", "Create precise mechanical drawings using coordinates, layers, dimensions, and plotting standards.", "AutoCAD or equivalent CAD, coordinate tools, layers, and dimension styles", "Produce a dimensioned workshop component drawing with a readable layer scheme", "CAD drafter, design technician, or mechanical documentation associate"),
        careerPath("Mechanical Engineering", "Thermal Engineering", "🌡️", "Apply heat-transfer and thermodynamics fundamentals to practical thermal systems.", "Property tables, energy balances, diagrams, spreadsheets, and safety references", "Estimate heat loss through a simple wall and list the assumptions used", "Thermal systems trainee, HVAC associate, or energy analyst"),
        careerPath("Mechanical Engineering", "Industrial Design", "🪑", "Balance user needs, ergonomics, materials, manufacturability, and visual communication in product design.", "Sketches, CAD models, material references, mockups, and user feedback", "Develop and review a desk accessory concept for comfort and manufacturability", "Industrial design associate, product designer, or prototyping specialist"),
        careerPath("Civil Engineering", "Revit Architecture", "🏛️", "Build coordinated architectural models with levels, families, schedules, and documented views.", "Revit or equivalent BIM software, building plans, model properties, and view templates", "Model a small room and produce a coordinated plan, elevation, and schedule", "BIM modeler, architectural technician, or design coordination associate"),
        careerPath("Civil Engineering", "STAAD.Pro", "📊", "Learn structural modeling, load cases, analysis review, and responsible interpretation of results.", "STAAD.Pro or equivalent analysis tool, structural diagrams, load data, and design references", "Analyze a simple frame with stated supports and loads, then check whether the model assumptions are reasonable", "Structural analysis trainee, design engineer associate, or project technician"),
        careerPath("Civil Engineering", "Quantity Surveying", "📏", "Measure work items, prepare quantity takeoffs, track costs, and communicate estimate assumptions.", "Drawings, measurement sheets, spreadsheets, and cost schedules", "Prepare a quantity takeoff for a small room and document measurement assumptions", "Quantity surveyor trainee, estimator, or cost control assistant"),
        careerPath("Civil Engineering", "Project Management", "🗂️", "Plan scope, schedule, resources, risks, communication, and progress for construction projects.", "Work breakdown structures, schedules, risk registers, and progress reports", "Create a short work plan for a small renovation with dependencies and safety checks", "Project coordinator, site planner, or construction management trainee"),
        careerPath("Civil Engineering", "Sustainable Construction", "🌿", "Consider energy, water, materials, waste, and lifecycle impacts in construction decisions.", "Material data, energy estimates, site plans, lifecycle checklists, and measurement notes", "Compare two material options for a small project using cost and environmental criteria", "Sustainability analyst, green building assistant, or civil design trainee"),
        careerPath("Other Degree and Non-Engineering Students", "B.Sc Physics", "🔭", "Connect mechanics, electricity, waves, and measurement to clear models and practical experiments.", "Lab notes, measurement tools, graphs, spreadsheets, and optional Python", "Analyze a small motion dataset and explain the uncertainty in a measured quantity", "Physics lab assistant, testing technician, or scientific data analyst"),
        careerPath("Other Degree and Non-Engineering Students", "B.Sc Electronics", "🔋", "Build foundations in circuit analysis, digital logic, measurements, and safe electronics testing.", "Circuit diagrams, a simulator, datasheets, and low-voltage lab equipment", "Simulate and document a basic sensor signal-conditioning circuit", "Electronics test associate, lab technician, or embedded systems trainee"),
        careerPath("Other Degree and Non-Engineering Students", "Accounting Foundations", "🧾", "Practice bookkeeping, reconciliations, financial statements, and accurate business records.", "Spreadsheets, sample ledgers, accounting principles, and reconciliation checklists", "Reconcile a sample cash account and explain one difference", "Accounts assistant, bookkeeper, or audit support trainee"),
        careerPath("Other Degree and Non-Engineering Students", "Finance Foundations", "💰", "Build practical understanding of budgeting, cash flow, financial products, and risk-aware decisions.", "Spreadsheets, sample statements, budgeting templates, and public financial data", "Compare two simple savings plans and state the time, risk, and fee assumptions", "Finance operations associate, banking trainee, or financial analyst assistant"),
        careerPath("Other Degree and Non-Engineering Students", "Human Resources Management", "👥", "Develop fair recruitment, onboarding, people operations, and privacy-aware workplace practices.", "Role profiles, structured interview guides, onboarding checklists, and HR data examples", "Design a consistent interview rubric and a respectful onboarding plan", "HR associate, recruiting coordinator, or people operations assistant")
    ];

    const pathModuleOutlines = {
        "Web Development": [
            "Internet Fundamentals", "HTML", "CSS", "JavaScript", "Responsive Design",
            "DOM Manipulation", "Frontend Frameworks", "Backend Development", "APIs",
            "Database Integration", "Deployment", "Real-World Projects"
        ],
        "Cloud Computing": [
            "Introduction to Cloud Computing", "Cloud Service Models (IaaS, PaaS, SaaS)",
            "Deployment Models", "Virtualization", "Cloud Storage", "Networking",
            "AWS Fundamentals", "Azure Fundamentals", "Google Cloud Fundamentals",
            "Cloud Security", "Practical Projects"
        ],
        "Artificial Intelligence": [
            "Introduction to AI", "History and Applications", "Intelligent Agents",
            "Search Algorithms", "Knowledge Representation", "Machine Learning Fundamentals",
            "Neural Networks", "Natural Language Processing", "AI Ethics", "Practical Projects"
        ],
        "Machine Learning": [
            "Introduction to Machine Learning", "Types of Machine Learning",
            "Python for Machine Learning", "NumPy and Pandas", "Data Preprocessing",
            "Supervised Learning", "Unsupervised Learning", "Model Evaluation",
            "Feature Engineering", "Practical Projects"
        ],
        "Cybersecurity": [
            "Introduction to Cybersecurity", "Networking Fundamentals",
            "Operating System Security", "Cryptography", "Web Security",
            "Authentication and Authorization", "Ethical Hacking Fundamentals",
            "Vulnerability Assessment", "Security Tools", "Practical Security Projects"
        ],
        "UI/UX Design": [
            "Introduction to UI/UX", "Design Principles", "Color Theory", "Typography",
            "User Research", "Wireframing", "Prototyping", "Usability Testing",
            "Design Systems", "Portfolio Projects"
        ],
        "Full Stack Development": [
            "Internet and Web Foundations", "Frontend Structure and Styling",
            "JavaScript and Browser State", "Server-Side Programming", "API Design",
            "Database Modeling", "Authentication and Security", "Testing and Deployment",
            "Full-Stack Portfolio Project"
        ],
        "Mobile App Development": [
            "Mobile Application Foundations", "Screen Layout and Navigation",
            "State and Local Storage", "Device Features and Permissions",
            "Network Requests and APIs", "Accessibility and Performance",
            "Testing on Devices", "Publishing and Portfolio Project"
        ],
        "DevOps Engineering": [
            "Linux and Shell Fundamentals", "Git and Collaboration", "Build Automation",
            "Continuous Integration", "Containers", "Deployment and Rollback",
            "Monitoring and Logs", "Reliability Project"
        ],
        "Data Science": [
            "Asking Data Questions", "Python and Data Tables", "SQL and Data Collection",
            "Data Cleaning", "Exploratory Analysis", "Visualization and Communication",
            "Portfolio Analysis"
        ],
        "Embedded Systems": [
            "Microcontroller Foundations", "C Programming for Devices", "Digital I/O",
            "Sensors and Actuators", "Timing and Interrupts", "Device Communication",
            "Power, Safety, and Testing", "Embedded Project"
        ],
        "VLSI Design": [
            "Digital Logic Foundations", "Combinational Circuits", "Sequential Circuits",
            "Hardware Description Languages", "Simulation and Verification",
            "Synthesis and Timing", "VLSI Design Project"
        ],
        "IoT Development": [
            "Connected Device Foundations", "Sensors and Microcontrollers",
            "Network and Messaging Protocols", "Data Collection and Cloud Services",
            "Device Security and Privacy", "Testing and Reliability", "IoT Project"
        ],
        "Robotics": [
            "Robotics System Foundations", "Sensors and Measurements",
            "Actuators and Motion", "Control and Feedback", "Embedded Programming",
            "Safety and Testing", "Robotics Project"
        ],
        "Digital Electronics": [
            "Number Systems and Boolean Logic", "Logic Gates and Truth Tables",
            "Combinational Circuit Design", "Sequential Logic and State",
            "Timing and Programmable Logic", "Digital Design Project"
        ],
        "Communication Systems": [
            "Signals and Systems", "Analog and Digital Modulation", "Channels and Noise",
            "Antennas and Radio-Frequency Basics", "Communication Protocols",
            "Measurement and Simulation", "Communication Project"
        ],
        "Electrical Design": [
            "Electrical Safety and Standards", "Loads and Circuit Planning",
            "Protection and Wiring Diagrams", "Electrical CAD and Documentation",
            "Inspection and Quality Checks", "Electrical Design Project"
        ],
        "Power Systems": [
            "Power Generation and Grid Basics", "Transmission and Distribution",
            "Load Flow and Voltage", "Protection and Switching", "Grid Stability",
            "Renewable Grid Integration", "Power Systems Project"
        ],
        "Renewable Energy": [
            "Energy Resources and Demand", "Solar and Wind Fundamentals",
            "System Sizing and Energy Estimates", "Storage and Inverters",
            "Grid Connection and Safety", "Performance Monitoring",
            "Renewable Energy Project"
        ],
        "Electric Vehicle Technology": [
            "EV Architecture and Power Flow", "Battery Fundamentals and Safety",
            "Electric Motors and Drives", "Power Electronics",
            "Charging Systems and Standards", "Thermal and Energy Management",
            "Testing and Diagnostics", "EV Technology Project"
        ],
        "PLC and Industrial Automation": [
            "Industrial Control Foundations", "Sensors and Actuators",
            "PLC Inputs and Outputs", "Ladder Logic and Sequencing",
            "Interlocks and Safety", "Troubleshooting and Simulation",
            "Automation Project"
        ],
        "CAD/CAM": [
            "Engineering Drawing and Constraints", "Parametric CAD Modeling",
            "Assemblies and Technical Drawings", "Manufacturing Process Selection",
            "CAM Toolpaths and Simulation", "Inspection and Design Project"
        ],
        "Automotive Engineering": [
            "Vehicle Systems Overview", "Powertrain and Energy",
            "Chassis, Steering, and Braking", "Materials and Manufacturing",
            "Vehicle Safety and Testing", "Diagnostics and Data",
            "Automotive Systems Project"
        ],
        "Robotics and Automation": [
            "Automation Cell Foundations", "Mechanical Motion and Actuators",
            "Sensors and Control", "Robot Programming and Paths",
            "Safety Zones and Interlocks", "Integration and Testing",
            "Automation Project"
        ],
        "Manufacturing Technology": [
            "Manufacturing Process Overview", "Materials and Process Selection",
            "Production Planning and Tooling", "Quality Measurement",
            "Lean Workflow and Safety", "Manufacturing Improvement Project"
        ],
        "3D Design": [
            "3D Design and Spatial Thinking", "Sketches and Constraints",
            "Solid and Surface Modeling", "Assemblies and Fit",
            "Rendering and Technical Communication", "3D Design Project"
        ],
        "Industrial Engineering": [
            "Systems and Process Mapping", "Work Measurement",
            "Operations and Capacity Planning", "Quality and Variation",
            "Human Factors and Safety", "Continuous Improvement Project"
        ],
        "Structural Engineering": [
            "Structural Loads and Load Paths", "Materials and Member Behavior",
            "Structural Systems", "Analysis Assumptions and Modeling",
            "Codes, Safety, and Documentation", "Structural Case Study",
            "Design Review Project"
        ],
        "AutoCAD": [
            "Drawing Environment and Coordinates", "Precise Geometry and Editing",
            "Layers, Blocks, and References", "Dimensions and Annotations",
            "Layouts, Scale, and Plotting", "Technical Drawing Project"
        ],
        "Building Information Modelling (BIM)": [
            "BIM Concepts and Model Structure", "Objects and Parameters",
            "Architectural and Engineering Coordination", "Clash Review and Issue Logs",
            "Schedules and Information Exchange", "Model Quality and Handover",
            "BIM Coordination Project"
        ],
        "Construction Management": [
            "Project Scope and Site Roles", "Work Breakdown and Scheduling",
            "Quantities, Cost, and Resources", "Quality and Inspection",
            "Site Safety and Risk", "Progress Reporting and Coordination",
            "Construction Planning Project"
        ],
        "Surveying and Geotechnical Engineering": [
            "Surveying Concepts and Site Records", "Measurements and Coordinate Systems",
            "Leveling and Field Procedures", "Soil Types and Site Investigation",
            "Foundations and Groundwater", "Data Quality and Safety",
            "Site Assessment Project"
        ],
        "B.Sc Computer Science": [
            "Programming and Computational Thinking", "Data Structures and Algorithms",
            "Databases and SQL", "Operating Systems and Networks",
            "Software Development and Testing", "Data and Web Applications",
            "Portfolio Project", "Career Preparation"
        ],
        "BCA": [
            "Programming Foundations", "Web and Application Development",
            "Database Design and SQL", "Computer Networks and Systems",
            "Software Testing and Collaboration", "Application Project",
            "Career Preparation"
        ],
        "B.Com": [
            "Accounting Records and Principles", "Financial Statements",
            "Spreadsheet Skills and Reconciliation", "Business Tax and Compliance Basics",
            "Budgeting and Variance Analysis", "Finance Operations Case Study"
        ],
        "BBA": [
            "Business Foundations and Customers", "Marketing and Market Research",
            "Operations and Process Design", "People and Team Management",
            "Finance and Business Metrics", "Business Plan Project"
        ],
        "BA": [
            "Research and Critical Reading", "Evidence and Source Evaluation",
            "Writing for Different Audiences", "Communication and Presentation",
            "Project and Program Coordination", "Evidence-Based Brief Project"
        ],
        "B.Sc Mathematics": [
            "Mathematical Reasoning and Proof", "Algebra and Functions",
            "Calculus and Change", "Probability and Modeling",
            "Computational Methods", "Applied Modeling Project"
        ],
        "B.Sc Statistics": [
            "Data Types and Study Design", "Probability and Sampling",
            "Descriptive Statistics and Visualization", "Estimation and Uncertainty",
            "Statistical Tests and Interpretation", "Reproducible Analysis Project",
            "Communicating Findings"
        ],
        "Digital Marketing": [
            "Audience and Customer Needs", "Content Strategy and Brand Voice",
            "Search and Social Channels", "Campaign Planning and Budget",
            "Analytics and Conversion Measures", "Ethics, Privacy, and Accessibility",
            "Campaign Case Study"
        ],
        "Business Analytics": [
            "Business Questions and Metrics", "Spreadsheet Analysis",
            "SQL and Data Preparation", "Dashboards and Visualization",
            "Decision Analysis and Communication", "Business Analytics Project",
            "Career Readiness"
        ],
        "Financial Analysis": [
            "Financial Statements and Accounting", "Ratio and Trend Analysis",
            "Budgeting and Forecasting", "Cash Flow and Valuation Concepts",
            "Scenario and Risk Analysis", "Financial Model Case Study",
            "Professional Reporting"
        ],
        "Human Resources": [
            "People Operations Foundations", "Role Design and Fair Recruitment",
            "Interviewing and Selection", "Onboarding and Employee Support",
            "People Data, Privacy, and Policy", "HR Case Study"
        ],
        "Data Analytics": [
            "Analytical Questions and Data Types", "Spreadsheets and Data Cleaning",
            "SQL Queries and Joins", "Descriptive Statistics",
            "Visualization and Dashboards", "Data Quality and Responsible Use",
            "Analytics Portfolio Project"
        ],
        "AR/VR Development": [
            "Spatial Computing Foundations", "3D Scenes and Coordinate Spaces",
            "Interaction Design and Comfort", "Prototyping and Device Constraints",
            "Accessibility and User Testing", "XR Project and Portfolio"
        ],
        "Product Development": [
            "User Needs and Problem Discovery", "Research and Assumption Testing",
            "Prioritization and Product Scope", "Prototype and Experiment",
            "Outcomes and Product Metrics", "Product Case Study"
        ],
        "Data Structures and Algorithms": [
            "Algorithmic Thinking and Complexity", "Arrays and Strings", "Linked Lists",
            "Stacks and Queues", "Trees and Graphs", "Searching and Sorting",
            "Problem-Solving Practice"
        ],
        "PCB Design": [
            "Circuit Requirements and Schematics", "Components and Datasheets",
            "Board Layout and Routing", "Design-Rule Checks and Manufacturing",
            "Prototype Testing and Documentation"
        ],
        "Python Programming": [
            "Python Fundamentals", "Conditions, Loops, and Functions",
            "Collections and File Handling", "Modules and Testing",
            "Automation and Data Tasks", "Python Portfolio Project"
        ],
        "Electrical Machine Design": [
            "Machine Types and Operating Principles", "Magnetic Circuits and Materials",
            "Motor Ratings and Duty Cycles", "Thermal Limits and Protection",
            "Selection Calculations and Design Review"
        ],
        "MATLAB": [
            "MATLAB Workspace and Syntax", "Vectors, Matrices, and Indexing",
            "Scripts, Functions, and Visualization", "Numerical Methods and Simulation",
            "Engineering Data and Validation Project"
        ],
        "SolidWorks": [
            "Sketches and Parametric Constraints", "Part Modeling and Features",
            "Assemblies and Mates", "Drawings and Tolerances",
            "Design Validation and Portfolio Project"
        ],
        "Thermal Engineering": [
            "Thermodynamic Properties and Energy", "Heat Transfer Fundamentals",
            "Conduction, Convection, and Radiation", "Thermal Systems and Components",
            "Measurements, Efficiency, and Safety"
        ],
        "Industrial Design": [
            "User Needs and Product Briefs", "Ergonomics and Human Factors",
            "Sketching and Form Exploration", "Materials and Manufacturing",
            "Prototyping and User Review", "Industrial Design Portfolio"
        ],
        "Revit Architecture": [
            "BIM and Project Setup", "Levels, Grids, and Building Elements",
            "Families, Parameters, and Schedules", "Views, Sheets, and Documentation",
            "Coordination and Model Quality", "Architectural Modeling Project"
        ],
        "STAAD.Pro": [
            "Structural Modeling and Supports", "Materials, Sections, and Loads",
            "Load Cases and Combinations", "Analysis Results and Model Checks",
            "Design Assumptions and Reporting"
        ],
        "Quantity Surveying": [
            "Construction Drawings and Scope", "Measurement Rules and Takeoff",
            "Quantity Schedules and BOQ", "Cost Estimates and Rate Analysis",
            "Variation Tracking and Cost Reporting"
        ],
        "Project Management": [
            "Project Scope and Stakeholders", "Work Breakdown and Scheduling",
            "Resources, Cost, and Procurement", "Risk, Quality, and Safety",
            "Progress Reporting and Change Control", "Construction Project Plan"
        ],
        "Sustainable Construction": [
            "Sustainability Goals and Site Context", "Materials and Lifecycle Thinking",
            "Energy and Water Efficiency", "Waste and Construction Practices",
            "Measurement, Standards, and Case Study"
        ],
        "B.Sc Physics": [
            "Measurement, Units, and Uncertainty", "Mechanics and Motion",
            "Electricity and Magnetism", "Waves and Optics",
            "Data Analysis and Experimental Methods", "Applied Physics Project"
        ],
        "B.Sc Electronics": [
            "Circuit Quantities and Components", "Analog Circuit Foundations",
            "Digital Logic and Number Systems", "Sensors and Measurements",
            "Circuit Simulation and Testing", "Electronics Project"
        ],
        "Accounting Foundations": [
            "Accounting Principles and Records", "Journal Entries and Ledgers",
            "Trial Balance and Reconciliation", "Financial Statements",
            "Controls, Accuracy, and Reporting"
        ],
        "Finance Foundations": [
            "Financial Goals and Time Value", "Budgeting and Cash Flow",
            "Interest, Fees, and Financial Products", "Risk and Scenario Analysis",
            "Evidence-Based Financial Decisions"
        ],
        "Human Resources Management": [
            "People Operations and Workplace Basics", "Role Design and Fair Hiring",
            "Interviewing and Selection", "Onboarding and Employee Support",
            "People Data, Privacy, and Policy", "HR Case Study"
        ]
    };

    function defaultPathModuleTitles(path) {
        return [
            path.title + " Foundations",
            path.title + " Tools and Workflows",
            "Applied " + path.title + " Methods",
            "Quality, Safety, and Responsible Practice",
            path.title + " Practical Project",
            "Portfolio and Career Readiness"
        ];
    }

    function careerTopic(path, id, title, kind, moduleTitle) {
        moduleTitle = moduleTitle || title;
        const sections = [];
        let exercise;
        let keyPoint;
        if (kind === "concepts") {
            sections.push(
                { heading: "What you will learn", body: path.title + " brings together practical ideas used to solve problems in " + path.description.toLowerCase() },
                { heading: "Why it matters", body: "A beginner needs a dependable vocabulary before choosing tools. Understanding the purpose of each concept helps you explain a decision, recognize a bad assumption, and learn more advanced techniques safely." },
                { heading: "How professionals use it", body: "Start with the user or system need, identify the information and constraints, and compare a proposed result with an explicit goal. Record assumptions so a teammate can review them." },
                { heading: "Practical example", body: path.project + ". Begin by writing the user need, expected result, and one limitation." },
                { heading: "Common beginner mistakes", body: "Memorizing terms without connecting them to a task, skipping assumptions, and treating one example as proof that a solution works are common early mistakes." },
                { heading: "Key points to remember", body: "Learn the vocabulary, connect it to a real task, and check each decision against a stated outcome." }
            );
            exercise = "Explain one core idea in " + path.title + " in your own words, then give a small example from " + path.project.toLowerCase() + ".";
            keyPoint = "Connect the core vocabulary of " + path.title + " to a practical problem and a checkable result.";
        } else if (kind === "tools") {
            sections.push(
                { heading: "What the tools are for", body: "Tools help people create, inspect, measure, or communicate work. For this path, common starting tools include " + path.tools + ". Learn the purpose and limits of each tool before relying on its output." },
                { heading: "Why workflow matters", body: "A repeatable workflow makes work easier to review and reproduce. It also helps you separate a tool problem from a concept problem when an outcome is unexpected." },
                { heading: "A beginner workflow", body: "Define the task, prepare a small input, choose one tool, record the settings or assumptions, inspect the output, and save the result with a useful explanation." },
                { heading: "Practical example", body: "For " + path.project.toLowerCase() + ", use " + path.tools + " only where they support a clear step. Keep a note of what you changed and how you checked it." },
                { heading: "Common beginner mistakes", body: "Installing many tools before defining a task, trusting defaults without checking them, and failing to save the setup are frequent problems. Use the smallest toolset that can answer the question." },
                { heading: "Key points to remember", body: "Choose tools for a defined task, learn their limits, and make the workflow repeatable." }
            );
            exercise = "Write a five-step workflow for " + path.project.toLowerCase() + " and include one check that would catch an incorrect result.";
            keyPoint = "A tool is useful when its purpose, limits, and output checks are understood.";
        } else if (kind === "plan") {
            sections.push(
                { heading: "Start with a clear problem", body: "Before building, state who needs the result, what they need to do, and what constraints matter. A clear problem statement gives the project a useful boundary." },
                { heading: "Why planning matters", body: "A small plan prevents wasted effort and gives you a way to tell whether the result is useful. It makes technical and non-technical choices easier to discuss." },
                { heading: "How to plan", body: "List inputs, expected outputs, constraints, and one acceptance check. Break the work into steps small enough to complete and review. Decide which risks need an early test." },
                { heading: "Practical example", body: "For " + path.project + ", define a first version that one person can try. State what it will not do yet so the scope remains achievable." },
                { heading: "Common beginner mistakes", body: "Planning every future feature before testing the first need, using vague success criteria, and ignoring time or safety constraints make projects hard to finish." },
                { heading: "Key points to remember", body: "Keep the first scope small, measurable, and connected to a real need." }
            );
            exercise = "Write a one-sentence user need and three acceptance checks for " + path.project.toLowerCase() + ".";
            keyPoint = "A useful plan defines the need, constraints, first result, and checks for success.";
        } else if (kind === "build") {
            sections.push(
                { heading: "Build in small steps", body: "A first version should demonstrate one important outcome, not every possible feature. Create a small artifact, inspect it, and adjust one part at a time." },
                { heading: "Why hands-on practice matters", body: "Practice reveals gaps that reading alone cannot show. A concrete result gives you evidence to discuss and a way to receive useful feedback." },
                { heading: "A practical method", body: "Prepare the work area, follow the plan, record key choices, and compare the result with the acceptance checks. If something fails, isolate one cause before changing the approach." },
                { heading: "Guided project", body: "Build " + path.project + ". Begin with the smallest safe version, then add one improvement based on a test or review." },
                { heading: "Common beginner mistakes", body: "Making several changes before checking results, skipping documentation, and continuing after a safety or quality concern can hide problems." },
                { heading: "Key points to remember", body: "Create a small working result, check it against the goal, and explain the decisions you made." }
            );
            exercise = "Create a first draft of " + path.project.toLowerCase() + " and record one result, one limitation, and one change you would test next.";
            keyPoint = "Build a small, checkable result and use evidence to decide what to improve.";
        } else if (kind === "test") {
            sections.push(
                { heading: "What validation means", body: "Validation checks whether a result is accurate, useful, and safe for its intended purpose. The right check depends on the field: it may be a test case, measurement, review, comparison, or user observation." },
                { heading: "Why it matters", body: "A result can look convincing and still be wrong. Independent checks help identify hidden assumptions, edge cases, measurement error, and unintended outcomes." },
                { heading: "How to check a result", body: "Write down the expected outcome, select representative and boundary cases, record the actual result, and compare the two. When they differ, keep the evidence and investigate the cause." },
                { heading: "Practical example", body: "For " + path.project.toLowerCase() + ", ask a peer to follow the documented steps and note where the result differs from the stated goal." },
                { heading: "Common beginner mistakes", body: "Checking only a happy path, changing the expected result to match a failure, and ignoring uncertainty make validation unreliable." },
                { heading: "Key points to remember", body: "Use explicit criteria, representative cases, and recorded evidence to validate work." }
            );
            exercise = "Create a three-case validation checklist for " + path.project.toLowerCase() + ": normal use, a boundary case, and a failure or safety case.";
            keyPoint = "Validation compares observed evidence with a clear expectation and records important limits.";
        } else if (kind === "responsible") {
            sections.push(
                { heading: "Responsible practice", body: "Professional work considers who may be affected, what information is sensitive, and what could go wrong. Follow applicable standards and ask for review when a task exceeds your training or authority." },
                { heading: "Why safety and ethics matter", body: "A technically successful result can still cause harm if privacy, accessibility, safety, or fairness is ignored. Responsible choices protect people and make work more trustworthy." },
                { heading: "A practical review", body: "Identify hazards and assumptions, limit access to sensitive information, check inclusive use, and document who should review a high-impact decision." },
                { heading: "Practical example", body: "While completing " + path.project.toLowerCase() + ", describe one user or environmental risk and the control that reduces it." },
                { heading: "Common beginner mistakes", body: "Assuming a tool's default is safe, collecting unnecessary information, and presenting uncertain results as guaranteed are common risks." },
                { heading: "Key points to remember", body: "Protect people, information, and the environment; disclose limits and seek qualified review." }
            );
            exercise = "List two risks connected to " + path.project.toLowerCase() + " and one practical safeguard for each.";
            keyPoint = "Responsible work identifies who may be affected and reduces foreseeable risks.";
        } else if (kind === "moduleConcepts") {
            sections.push(
                { heading: "What this module covers", body: moduleTitle + " introduces a set of connected ideas used in " + path.title + ". Begin with the purpose of each concept, learn the terms used to describe it, and notice how it connects to the larger workflow." },
                { heading: "Why it matters", body: "A clear understanding of " + moduleTitle + " helps you choose appropriate methods and explain your decisions instead of following steps without knowing their purpose." },
                { heading: "How to learn the topic", body: "Describe the expected input and result, sketch the sequence of steps, and identify one assumption that could change the outcome. Use a simple example before adding complexity." },
                { heading: "Practical example", body: "For the project \"" + path.project + "\", apply " + moduleTitle.toLowerCase() + " and record the decisions that affect reliability, usability, safety, or accuracy." },
                { heading: "Common beginner mistakes", body: "Skipping definitions, copying a workflow without checking its constraints, and overlooking a boundary case can make the result unreliable." },
                { heading: "Key points to remember", body: "Understand the purpose, connect the concept to the whole process, and check its assumptions." }
            );
            exercise = "Explain the main idea in " + moduleTitle + " and describe how it could affect the project \"" + path.project + "\".";
            keyPoint = moduleTitle + " is most useful when its purpose, assumptions, and place in the workflow are understood.";
        } else if (kind === "modulePractice") {
            sections.push(
                { heading: "A practical method", body: "Use " + moduleTitle + " to move from an idea to a result. Prepare the required materials or data, follow one step at a time, and record any settings or decisions that another person would need to repeat the work." },
                { heading: "Tools and resources", body: "Useful starting resources for " + path.title + " include " + path.tools + ". Select only the tools needed for the task and check their requirements before use." },
                { heading: "Work through an example", body: "Complete one small part of the project \"" + path.project + "\" using the method in this module. Compare the result with your stated goal and note what still needs review." },
                { heading: "Quality and safety check", body: "Before accepting the result, inspect it for errors, missing information, unsafe assumptions, and effects on other people. Ask for qualified review when the task has high safety or compliance impact." },
                { heading: "Common beginner mistakes", body: "Changing many variables at once, failing to record the setup, and treating an unreviewed output as final make practical work difficult to trust." },
                { heading: "Key points to remember", body: "Work in small steps, record the process, and verify the outcome before sharing it." }
            );
            exercise = "Complete a small task related to " + moduleTitle.toLowerCase() + " within the project \"" + path.project + "\". Record the setup, outcome, and one improvement.";
            keyPoint = "Reliable practice combines a repeatable method with checks for quality, safety, and the intended result.";
        } else if (kind === "portfolio") {
            sections.push(
                { heading: "What a portfolio case study shows", body: "A case study explains the problem, your role, the process, the result, and what you learned. It gives a reviewer evidence of how you work, not only a finished image or file." },
                { heading: "Why documentation matters", body: "Clear documentation helps another person reproduce or evaluate your work. It also makes your contribution and the limits of the result honest and easy to understand." },
                { heading: "How to present your work", body: "Describe the user need, explain your choices, show a test or measurement, credit collaborators, and state what you would improve next." },
                { heading: "Practical example", body: "Present " + path.project.toLowerCase() + " with a short summary, one process image or artifact, two validation results, and a reflection." },
                { heading: "Common beginner mistakes", body: "Showing only a polished result, omitting your role, overstating impact, or including private information weakens a portfolio." },
                { heading: "Key points to remember", body: "Use evidence, state your contribution, credit others, and be transparent about limitations." }
            );
            exercise = "Draft a portfolio summary for " + path.project.toLowerCase() + " using problem, process, result, evidence, and next step.";
            keyPoint = "A portfolio communicates the problem, your decisions, evidence, and what you learned.";
        } else {
            sections.push(
                { heading: "Career opportunities", body: "Skills from " + path.title + " can support roles such as " + path.roles + ". These roles vary by employer, so compare job descriptions and identify the tools, responsibilities, and experience they actually request." },
                { heading: "Why career planning matters", body: "A career goal is easier to act on when it is connected to evidence: practical work, clear communication, and relevant foundational knowledge." },
                { heading: "A realistic next step", body: "Choose one role to explore, compare several current descriptions, and select one small skill gap to address. Build a project that demonstrates the skill instead of relying only on a list of completed lessons." },
                { heading: "Practical example", body: "Use " + path.project.toLowerCase() + " as a portfolio example. Explain your contribution, the result you checked, and one limitation." },
                { heading: "Common beginner mistakes", body: "Applying to roles based only on title, claiming experience you do not have, and treating one course as proof of job readiness can lead to unrealistic expectations." },
                { heading: "Key points to remember", body: "Explore real role requirements, build evidence of skills, communicate honestly, and keep learning." }
            );
            exercise = "Choose one role from " + path.roles + " and write three skills to practice plus one portfolio artifact that could demonstrate them.";
            keyPoint = "Career readiness grows through relevant practice, evidence, and honest communication.";
        }
        return structuredTopic(id, title, path.title, sections, exercise, keyPoint);
    }

    function createCareerPathCourse(path) {
        if (path.title === "Software Development") {
            return softwareDevelopmentCourse;
        }
        const moduleTitles = pathModuleOutlines[path.title] || defaultPathModuleTitles(path);
        const moduleList = moduleTitles.map(function (moduleTitle, index) {
            const topicSubject = moduleTitle.replace(/^Introduction to\s+/i, "");
            return module(
                path.courseId + "-module-" + (index + 1),
                moduleTitle,
                [
                    careerTopic(path, path.courseId + "-topic-" + (index + 1) + "-a", topicSubject + ": Principles and Terminology", "moduleConcepts", moduleTitle),
                    careerTopic(path, path.courseId + "-topic-" + (index + 1) + "-b", topicSubject + ": Guided Practice", "modulePractice", moduleTitle)
                ],
                index + 1
            );
        });
        return course(
            path.courseId,
            path.title + " Career Learning Path",
            path.description + " Practice with " + path.tools + " and finish with " + path.project + ".",
            [
                "Explain essential concepts and select appropriate tools for " + path.title + ".",
                "Complete a practical project and validate its result.",
                "Present evidence of your work and identify relevant career opportunities."
            ],
            "",
            [],
            moduleList
        );
    }

    const careerPaths = pathDefinitions.map(function (path) {
        const learningCourse = createCareerPathCourse(path);
        if (!domains[path.domain]) {
            domains[path.domain] = {
                description: path.description,
                courses: []
            };
        }
        domains[path.domain].courses.push(learningCourse);
        return path;
    });

    function createCustomDomain(domain) {
        const safeDomain = String(domain || "Learning").trim().slice(0, 60) || "Learning";
        const slug = safeDomain.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "learning";
        const title = safeDomain + " Foundations";
        const generated = course("custom-" + slug, title,
            "Build a structured starting point in " + safeDomain + " by learning its vocabulary, tools and ways to practice.",
            ["Describe key ideas and vocabulary in " + safeDomain + ".", "Practice a small task and explain what you learned."],
            "", [], [
                module("foundations", "Foundations and vocabulary", [
                    topic("core-concepts", "Core concepts and vocabulary", safeDomain,
                        "Start by collecting the terms that appear repeatedly in " + safeDomain + ". For each term, write a plain-language definition and connect it to a problem or example. A useful foundation distinguishes evidence from assumption and gives you a map for further study.",
                        "Choose one familiar example connected to " + safeDomain + " and explain which key terms help describe how it works.",
                        "Create a short glossary of five terms in " + safeDomain + " and explain one relationship between them.",
                        "A foundation is a connected vocabulary that helps explain real examples."),
                    topic("tools-and-workflows", "Tools and common workflows", safeDomain,
                        "Tools are useful when they support a clear task. Learn what information a tool accepts, what it produces and what limits it has before relying on its output. A repeatable workflow makes it easier to compare results and notice mistakes.",
                        "Document a small task from setup through result review, noting where a person should verify the output.",
                        "Write a four-step workflow for a beginner task in " + safeDomain + ", including one validation step.",
                        "Choose tools for a defined task and verify their outputs.")
                ], 1),
                module("practice-and-reflection", "Practice and reflection", [
                    topic("guided-practice", "A small practical exercise", safeDomain,
                        "A focused exercise turns an abstract idea into something you can observe. Keep the scope small, record the starting conditions and compare the result with your goal. When an attempt does not work, use the evidence to revise one part of your approach.",
                        "Try a short exercise with a known expected outcome before making the task more complex.",
                        "Complete a small beginner exercise in " + safeDomain + " and record the goal, steps and result.",
                        "Practice with a clear goal and use observed results to guide the next attempt."),
                    topic("learning-reflection", "Reviewing and explaining your learning", safeDomain,
                        "Explaining a concept in your own words helps reveal what is clear and what needs further practice. Keep notes on decisions, uncertainties and questions that remain. A learning record is most useful when it is specific enough to discuss with another person.",
                        "After completing an exercise, write what you expected, what happened and one change you would make next time.",
                        "Write a short reflection on one concept you practiced in " + safeDomain + " and identify a next topic to explore.",
                        "A clear reflection connects your goal, evidence and next learning step.")
                ], 2)
            ]);
        return {
            description: "Explore a student-curated learning path for " + safeDomain + ".",
            courses: [generated]
        };
    }

    function getDomain(name) {
        if (domains[name]) return domains[name];
        const key = Object.keys(domains).find(function (domain) {
            return domain.toLowerCase() === String(name || "").trim().toLowerCase();
        });
        return key ? domains[key] : createCustomDomain(name);
    }

    function findCourse(courseId) {
        const domainNames = Object.keys(domains);
        for (let index = 0; index < domainNames.length; index++) {
            const found = domains[domainNames[index]].courses.find(function (item) {
                return item.id === courseId;
            });
            if (found) {
                return { domain: domainNames[index], course: found };
            }
        }
        const customMatch = /^custom-([a-z0-9-]+)$/.exec(courseId || "");
        if (customMatch) {
            const label = customMatch[1].replace(/-/g, " ");
            const customDomain = createCustomDomain(label);
            return { domain: label, course: customDomain.courses[0] };
        }
        return null;
    }

    window.ASPIRALearningCatalog = {
        domains: domains,
        careerPaths: careerPaths,
        getDomain: getDomain,
        findCourse: findCourse
    };
}());
