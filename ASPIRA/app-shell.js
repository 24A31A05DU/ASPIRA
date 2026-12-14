(function () {
    "use strict";

    const profileKey = "ASPIRA";
    const accountsKey = "ASPIRA_STUDENT_ACCOUNTS";
    const legacyProfileKey = "pathforge";

    const navigationIcons = {
        "dashboard.html": "⌂",
        "profile.html": "◉",
        "skills.html": "✦",
        "participated-certificates.html": "▣",
        "hackathons.html": "🏆",
        "projects.html": "◈",
        "activities.html": "◇",
        "interests.html": "◎",
        "company-roadmaps.html": "▣",
        "practice.html": "✎",
        "progress.html": "◔",
        "settings.html": "⚙"
    };
    const navigationItems = [
        ["dashboard.html", "Dashboard"],
        ["profile.html", "Profile"],
        ["skills.html", "Skills"],
        ["participated-certificates.html", "Participated Certificates"],
        ["hackathons.html", "Hackathons"],
        ["projects.html", "Projects"],
        ["activities.html", "Activities"],
        ["interests.html", "Courses"],
        ["company-roadmaps.html", "Company Roadmaps"],
        ["practice.html", "Practice"],
        ["progress.html", "Progress"],
        ["settings.html", "Settings"]
    ];

    function normalizePath(path) {
        return path.split(/[\\/]/).pop().toLowerCase();
    }

    function setupSidebar() {
        const sidebar = document.querySelector(".sidebar");
        if (!sidebar) {
            return;
        }

        let navigation = sidebar.querySelector("nav");
        if (!navigation) {
            throw new Error("The ASPIRA sidebar navigation is missing.");
        }

        const brand = document.createElement("a");
        brand.className = "brand";
        brand.href = "dashboard.html";
        brand.textContent = "ASPIRA";
        const oldBrand = sidebar.querySelector(".brand, .sidebar-brand");
        if (oldBrand) {
            oldBrand.replaceWith(brand);
        } else {
            sidebar.insertBefore(brand, sidebar.firstChild);
        }

        navigation.replaceChildren();
        navigationItems.forEach(function (item) {
            const link = document.createElement("a");
            link.href = item[0];
            const icon = document.createElement("span");
            icon.className = "sidebar-icon";
            icon.setAttribute("aria-hidden", "true");
            icon.textContent = navigationIcons[item[0]];
            link.appendChild(icon);
            link.appendChild(document.createTextNode(item[1]));
            navigation.appendChild(link);
        });

        sidebar.querySelectorAll(".side-bottom").forEach(function (link) {
            link.remove();
        });

        navigation.classList.add("sidebar-nav");
        navigation.setAttribute("aria-label", "Main navigation");

        const currentPage = normalizePath(window.location.pathname);
        navigation.querySelectorAll("a[href]").forEach(function (link) {
            const target = normalizePath(link.getAttribute("href"));
            const isCurrent = target === currentPage;
            link.classList.toggle("active", isCurrent);
            if (isCurrent) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        sidebar.querySelectorAll("a[href]").forEach(function (link) {
            if (normalizePath(link.getAttribute("href")) === currentPage) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            } else if (!navigation.contains(link)) {
                link.classList.remove("active");
                link.removeAttribute("aria-current");
            }
        });
    }

    function readStoredObject(key) {
        const raw = localStorage.getItem(key);
        if (!raw) {
            return {};
        }

        const value = JSON.parse(raw);
        if (!value || typeof value !== "object" || Array.isArray(value)) {
            throw new Error("Saved ASPIRA profile data has an invalid format.");
        }
        return value;
    }

    function mergeProfileData(legacy, current) {
        const merged = Object.assign({}, legacy, current);
        merged.user = Object.assign({}, legacy.user || {}, current.user || {});

        Object.keys(legacy).forEach(function (key) {
            if (Array.isArray(legacy[key]) &&
                (!Array.isArray(current[key]) || current[key].length === 0)) {
                merged[key] = legacy[key];
            } else if (legacy[key] && current[key] &&
                typeof legacy[key] === "object" &&
                typeof current[key] === "object" &&
                !Array.isArray(legacy[key]) &&
                !Array.isArray(current[key])) {
                merged[key] = Object.assign({}, legacy[key], current[key]);
            }
        });

        return merged;
    }

    function updateAccountProfile(profile) {
        const email = profile.user && profile.user.email;
        const storedAccounts = localStorage.getItem(accountsKey);
        if (!email || !storedAccounts) {
            return;
        }

        const accounts = JSON.parse(storedAccounts);
        if (!Array.isArray(accounts)) {
            throw new Error("Saved student accounts have an invalid format.");
        }

        const matchingAccount = accounts.find(function (account) {
            return account &&
                typeof account.email === "string" &&
                account.email.toLowerCase() === email.toLowerCase();
        });

        if (matchingAccount) {
            matchingAccount.profile = profile;
            localStorage.setItem(accountsKey, JSON.stringify(accounts));
        }
    }

    function migrateLegacyAccountProfile(profile) {
        const email = profile.user && profile.user.email;
        const storedAccounts = localStorage.getItem(accountsKey);
        if (!email || !storedAccounts) {
            return false;
        }

        const accounts = JSON.parse(storedAccounts);
        if (!Array.isArray(accounts)) {
            throw new Error("Saved student accounts have an invalid format.");
        }

        const account = accounts.find(function (savedAccount) {
            return savedAccount &&
                typeof savedAccount.email === "string" &&
                savedAccount.email.toLowerCase() === email.toLowerCase();
        });
        if (!account) {
            return false;
        }

        account.profile = mergeProfileData(profile, account.profile || {});
        localStorage.setItem(accountsKey, JSON.stringify(accounts));
        return true;
    }

    function loadProfile() {
        const legacy = readStoredObject(legacyProfileKey);
        const current = readStoredObject(profileKey);
        const activeEmail = (sessionStorage.getItem("ASPIRA_USER_EMAIL") || "")
            .toLowerCase();

        const legacyEmail = legacy.user && legacy.user.email;
        const currentEmail = current.user && current.user.email;
        if (activeEmail &&
            (!currentEmail || currentEmail.toLowerCase() !== activeEmail)) {
            const storedAccounts = localStorage.getItem(accountsKey);
            const accounts = storedAccounts ? JSON.parse(storedAccounts) : [];
            if (!Array.isArray(accounts)) {
                throw new Error("Saved student accounts have an invalid format.");
            }
            const activeAccount = accounts.find(function (account) {
                return account &&
                    typeof account.email === "string" &&
                    account.email.toLowerCase() === activeEmail;
            });
            if (!activeAccount || !activeAccount.profile) {
                throw new Error("The signed-in student profile could not be found.");
            }
            localStorage.setItem(profileKey, JSON.stringify(activeAccount.profile));
            return activeAccount.profile;
        }

        if (activeEmail && Object.keys(legacy).length > 0 &&
            (!legacyEmail || legacyEmail.toLowerCase() !== activeEmail)) {
            if (legacyEmail && migrateLegacyAccountProfile(legacy)) {
                localStorage.removeItem(legacyProfileKey);
            }
            return current;
        }

        if (legacyEmail && currentEmail &&
            legacyEmail.toLowerCase() !== currentEmail.toLowerCase()) {
            if (migrateLegacyAccountProfile(legacy)) {
                localStorage.removeItem(legacyProfileKey);
            }
            return current;
        }

        const profile = mergeProfileData(legacy, current);

        if (Object.keys(legacy).length > 0) {
            localStorage.setItem(profileKey, JSON.stringify(profile));
            localStorage.removeItem(legacyProfileKey);
            updateAccountProfile(profile);
        }

        return profile;
    }

    function saveProfile(profile) {
        if (!profile || typeof profile !== "object" || Array.isArray(profile)) {
            throw new Error("Cannot save an invalid ASPIRA profile.");
        }

        const activeEmail = (sessionStorage.getItem("ASPIRA_USER_EMAIL") || "")
            .toLowerCase();
        const profileEmail = profile.user && profile.user.email
            ? profile.user.email.toLowerCase()
            : "";
        if (sessionStorage.getItem("pf_auth") !== "1" ||
            !activeEmail || profileEmail !== activeEmail) {
            throw new Error("Sign in to the correct student account before saving profile details.");
        }

        const serialized = JSON.stringify(profile);
        localStorage.setItem(profileKey, serialized);
        updateAccountProfile(profile);
    }

    setupSidebar();

    function findActiveAccount() {
        const activeEmail = (sessionStorage.getItem("ASPIRA_USER_EMAIL") || "")
            .toLowerCase();
        if (sessionStorage.getItem("pf_auth") !== "1" || !activeEmail) {
            return null;
        }

        const storedAccounts = localStorage.getItem(accountsKey);
        if (!storedAccounts) {
            return null;
        }

        const accounts = JSON.parse(storedAccounts);
        if (!Array.isArray(accounts)) {
            throw new Error("Saved student accounts have an invalid format.");
        }

        return accounts.find(function (account) {
            return account &&
                typeof account.email === "string" &&
                account.email.toLowerCase() === activeEmail &&
                account.profile &&
                account.profile.user &&
                account.profile.user.email &&
                account.profile.user.email.toLowerCase() === activeEmail;
        }) || null;
    }

    let activeAccount = null;
    try {
        activeAccount = findActiveAccount();
    } catch (error) {
        console.error("Unable to verify the signed-in student:", error);
    }

    if (!activeAccount) {
        sessionStorage.removeItem("pf_auth");
        sessionStorage.removeItem("ASPIRA_USER_EMAIL");
        window.location.replace("login.html");
    } else {
        localStorage.setItem(profileKey, JSON.stringify(activeAccount.profile));
    }

    window.ASPIRAProfileStore = {
        load: function () {
            return activeAccount ? loadProfile() : {};
        },
        save: function (profile) {
            if (!activeAccount) {
                throw new Error("Sign in before saving student profile details.");
            }
            saveProfile(profile);
        }
    };

    const assistantScript = document.createElement("script");
    assistantScript.src = "assistant.js";
    assistantScript.async = true;
    document.body.appendChild(assistantScript);
}());
