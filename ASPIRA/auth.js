(function () {
    "use strict";

    const accountsKey = "ASPIRA_STUDENT_ACCOUNTS";
    const profileKey = "ASPIRA";

    function readAccounts() {
        const stored = localStorage.getItem(accountsKey);
        if (!stored) {
            return [];
        }

        const accounts = JSON.parse(stored);
        if (!Array.isArray(accounts) || accounts.some(function (account) {
            return !account ||
                typeof account.email !== "string" ||
                typeof account.salt !== "string" ||
                typeof account.passwordHash !== "string" ||
                !account.profile ||
                typeof account.profile !== "object";
        })) {
            throw new Error("Saved student accounts have an invalid format.");
        }
        return accounts;
    }

    function encodeBase64(bytes) {
        let binary = "";
        bytes.forEach(function (byte) {
            binary += String.fromCharCode(byte);
        });
        return btoa(binary);
    }

    function decodeBase64(value) {
        return Uint8Array.from(atob(value), function (character) {
            return character.charCodeAt(0);
        });
    }

    async function derivePasswordHash(password, salt) {
        if (!window.crypto || !window.crypto.subtle) {
            throw new Error(
                "Secure account creation requires a secure browser context. Open ASPIRA through localhost or HTTPS."
            );
        }

        const key = await window.crypto.subtle.importKey(
            "raw",
            new TextEncoder().encode(password),
            "PBKDF2",
            false,
            ["deriveBits"]
        );
        const hash = await window.crypto.subtle.deriveBits(
            {
                name: "PBKDF2",
                salt: salt,
                iterations: 120000,
                hash: "SHA-256"
            },
            key,
            256
        );
        return new Uint8Array(hash);
    }

    function passwordsMatch(first, second) {
        if (first.length !== second.length) {
            return false;
        }

        let difference = 0;
        for (let index = 0; index < first.length; index += 1) {
            difference |= first[index] ^ second[index];
        }
        return difference === 0;
    }

    function activateProfile(profile) {
        localStorage.setItem(profileKey, JSON.stringify(profile));
        sessionStorage.setItem("pf_auth", "1");
        sessionStorage.setItem(
            "ASPIRA_USER_EMAIL",
            profile.user.email.trim().toLowerCase()
        );
    }

    function preserveCurrentProfile(accounts) {
        const storedProfile = localStorage.getItem(profileKey);
        if (!storedProfile) {
            return;
        }

        const profile = JSON.parse(storedProfile);
        if (!profile || typeof profile !== "object") {
            return;
        }
        const email = profile.user && profile.user.email;
        if (!email) {
            return;
        }

        const account = accounts.find(function (savedAccount) {
            return savedAccount.email === email.trim().toLowerCase();
        });
        if (account) {
            account.profile = profile;
        }
    }

    async function createAccount(email, password, profile) {
        const normalizedEmail = email.trim().toLowerCase();
        const accounts = readAccounts();
        preserveCurrentProfile(accounts);
        localStorage.setItem(accountsKey, JSON.stringify(accounts));

        if (accounts.some(function (account) {
            return account.email === normalizedEmail;
        })) {
            return { status: "exists" };
        }

        if (!window.crypto || !window.crypto.subtle) {
            throw new Error(
                "Secure account creation requires a secure browser context. Open ASPIRA through localhost or HTTPS."
            );
        }

        const salt = window.crypto.getRandomValues(new Uint8Array(16));
        const hash = await derivePasswordHash(password, salt);
        const account = {
            email: normalizedEmail,
            salt: encodeBase64(salt),
            passwordHash: encodeBase64(hash),
            profile: profile
        };

        accounts.push(account);
        localStorage.setItem(accountsKey, JSON.stringify(accounts));
        activateProfile(profile);
        return { status: "created" };
    }

    async function signIn(email, password) {
        const normalizedEmail = email.trim().toLowerCase();
        const accounts = readAccounts();
        preserveCurrentProfile(accounts);
        const account = accounts.find(function (savedAccount) {
            return savedAccount.email === normalizedEmail;
        });

        localStorage.setItem(accountsKey, JSON.stringify(accounts));

        if (!account) {
            return { status: "not-found" };
        }

        const hash = await derivePasswordHash(
            password,
            decodeBase64(account.salt)
        );
        if (!passwordsMatch(hash, decodeBase64(account.passwordHash))) {
            return { status: "invalid-password" };
        }

        activateProfile(account.profile);
        return { status: "signed-in" };
    }

    window.ASPIRAAuth = {
        createAccount: createAccount,
        signIn: signIn
    };
}());
