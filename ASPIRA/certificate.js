(function () {
    "use strict";

    function escapeXml(value) {
        return String(value || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&apos;");
    }

    function formatDate(value) {
        const date = value ? new Date(value) : new Date();
        if (Number.isNaN(date.getTime())) return "";
        return new Intl.DateTimeFormat("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric"
        }).format(date);
    }

    function createSvg(certificate) {
        const learnerNameValue = certificate.learnerName || "ASPIRA Student";
        const courseTitleValue = certificate.courseTitle || certificate.name || "Course Completion";
        const learnerName = escapeXml(learnerNameValue);
        const courseTitle = escapeXml(courseTitleValue);
        const isSample = certificate.sample === true;
        const isCourseCompletion = Boolean(certificate.courseCompletionCourseId);
        const issuedAt = escapeXml(formatDate(certificate.issuedAt));
        const credentialId = escapeXml(certificate.credentialId || "ID pending");
        const learnerFontSize = Math.max(50, Math.min(82, Math.floor(1420 / Math.max(learnerNameValue.length, 1) * 1.45)));
        const courseFontSize = Math.max(26, Math.min(42, Math.floor(1320 / Math.max(courseTitleValue.length, 1) * 1.45)));
        const completionType = isCourseCompletion ? "course" : "learning roadmap";
        const assessmentText = certificate.assessmentResult
            ? (isSample ? "SAMPLE ASSESSMENT: " : "Course assessment: ") +
                escapeXml(certificate.assessmentResult) +
                (certificate.assessmentDate
                    ? " · " + escapeXml(formatDate(certificate.assessmentDate))
                    : "")
            : "";
        const issueText = isSample
            ? "SAMPLE PREVIEW · NOT AN EARNED OR ISSUED CERTIFICATE"
            : "Certificate ID: " + credentialId;

        return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1120" viewBox="0 0 1600 1120">
<defs>
<linearGradient id="header" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#080827"/><stop offset="1" stop-color="#171044"/></linearGradient>
<linearGradient id="purple" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#7958e8"/><stop offset="1" stop-color="#3d19bc"/></linearGradient>
<linearGradient id="gold" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff5a8"/><stop offset=".45" stop-color="#e6ad23"/><stop offset="1" stop-color="#fff0a0"/></linearGradient>
</defs>
<rect width="1600" height="1120" fill="#f3f2ff"/>
<path d="M0 0h1600v136h-515l-56-53H0z" fill="url(#header)"/>
<path d="M0 1120V1004h570l46 46h480l44-46h460v116z" fill="url(#header)"/>
<path d="M0 160l188 0L0 350zM420 0h90L244 160h-90zM1230 0h68L1120 136h-70z" fill="url(#purple)" opacity=".8"/>
<path d="M0 0h1600v1120H0z" fill="none" stroke="#6e53db" stroke-width="8"/>
<path d="M16 16h1568v1088H16z" fill="none" stroke="#c6baff" stroke-width="2"/>
<path d="M205 670 310 380l104 290h-54l-50-148-53 148z" fill="#775be4" opacity=".045"/>
<g transform="translate(82 34)">
<path d="M0 55 38 0l38 55H55L38 30 20 55z" fill="url(#purple)"/>
<text x="92" y="45" fill="#fff" font-family="Arial, sans-serif" font-size="48" font-weight="700">Aspira</text>
<text x="94" y="78" fill="#f3f0ff" font-family="Arial, sans-serif" font-size="17">Learn · Showcase · Grow</text>
</g>
<text x="1410" y="73" text-anchor="middle" fill="#fff" font-family="Arial, sans-serif" font-size="20" font-style="italic">Build Skills. Achieve More.</text>
<path d="M1280 91h260" stroke="#6e42f0" stroke-width="3"/>
<g transform="translate(1440 270)">
<path d="M-70 44h45l-10 115-35-42-35 42-10-115zM25 44h45l10 115-35-42-35 42-10-115z" fill="url(#purple)"/>
<circle r="75" fill="url(#gold)" stroke="#be8513" stroke-width="6"/>
<circle r="60" fill="#11103a" stroke="#fff0a1" stroke-width="4"/>
<path d="M0-36l10 23 25 3-18 17 5 25L0 20l-22 12 5-25-18-17 25-3z" fill="url(#purple)" stroke="#d6b34c" stroke-width="2"/>
<path d="M-48 18c8 28 26 42 48 45M48 18C40 46 22 60 0 63" fill="none" stroke="#f1cf6b" stroke-width="5"/>
<text x="0" y="53" text-anchor="middle" fill="#fff1a4" font-family="Arial, sans-serif" font-size="12" font-weight="700">ASPIRA</text>
</g>
<text x="800" y="292" text-anchor="middle" fill="#100f3f" font-family="Arial, sans-serif" font-size="104" font-weight="750">Certificate</text>
<path d="M390 324h130M1080 324h130" stroke="#20164e" stroke-width="2"/>
<text x="800" y="340" text-anchor="middle" fill="#191543" font-family="Arial, sans-serif" font-size="31" letter-spacing="10">OF ACHIEVEMENT</text>
${isSample ? '<text x="800" y="382" text-anchor="middle" fill="#b42318" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="2">SAMPLE PREVIEW · NOT EARNED</text>' : ""}
<text x="800" y="420" text-anchor="middle" fill="#14143d" font-family="Arial, sans-serif" font-size="27">This is to certify that</text>
<text x="800" y="560" text-anchor="middle" fill="#3516a6" font-family="Georgia, serif" font-size="${learnerFontSize}" font-style="italic">${learnerName}</text>
<path d="M350 575h900" stroke="#352a67" stroke-width="2"/>
<text x="800" y="635" text-anchor="middle" fill="#15153d" font-family="Arial, sans-serif" font-size="26">has successfully completed the</text>
<text x="800" y="689" text-anchor="middle" fill="#15153d" font-family="Arial, sans-serif" font-size="${courseFontSize}" font-weight="700">${courseTitle}</text>
<text x="800" y="735" text-anchor="middle" fill="#25204f" font-family="Arial, sans-serif" font-size="21">${isSample ? "Preview this " + completionType + " achievement certificate." : completionType + " on Aspira. Your dedication to learning and commitment to growth is truly appreciated!"}</text>
<text x="800" y="778" text-anchor="middle" fill="#4527bd" font-family="Arial, sans-serif" font-size="19" font-weight="700">${assessmentText}</text>
<g transform="translate(330 0)">
<path d="M-240 858h280M40 780v164M480 780v164M520 858h280" stroke="#554b79" stroke-width="2"/>
<g transform="translate(-90 815)" fill="none" stroke="#5126d6" stroke-width="5"><rect x="-20" y="0" width="40" height="38" rx="4"/><path d="M-12-8v15M12-8v15M-19 12h38M-11 20h8M3 20h8M-11 29h8M3 29h8"/></g>
<text x="-90" y="900" text-anchor="middle" fill="#15153d" font-family="Arial, sans-serif" font-size="23" font-weight="700">${issuedAt}</text>
<text x="-90" y="930" text-anchor="middle" fill="#26234a" font-family="Arial, sans-serif" font-size="17" letter-spacing="3">DATE OF COMPLETION</text>
<g transform="translate(260 814)"><path d="M-34 46 0-5l35 51H16L0 24-16 46z" fill="url(#purple)"/><text x="0" y="78" text-anchor="middle" fill="#171044" font-family="Arial, sans-serif" font-size="30" font-weight="700">Aspira</text><text x="0" y="105" text-anchor="middle" fill="#45405c" font-family="Arial, sans-serif" font-size="14">Learn · Showcase · Grow</text></g>
<text x="650" y="900" text-anchor="middle" fill="#15153d" font-family="Arial, sans-serif" font-size="23" font-weight="700">B. Sravani</text>
<text x="650" y="930" text-anchor="middle" fill="#26234a" font-family="Arial, sans-serif" font-size="17" letter-spacing="2">FOUNDER &amp; CEO, ASPIRA</text>
</g>
<path d="M20 1012h495l32 30H20zM1580 1012h-495l-32 30h527z" fill="#0c0a2d"/>
<text x="84" y="1072" fill="#fff" font-family="Arial, sans-serif" font-size="20" font-style="italic">${issueText}</text>
<text x="1515" y="1072" text-anchor="end" fill="#fff" font-family="Arial, sans-serif" font-size="20" font-style="italic">Keep Learning. Keep Growing</text>
<text x="800" y="1000" text-anchor="middle" fill="#7a7891" font-family="Arial, sans-serif" font-size="13">ASPIRA course completion record · not an accredited third-party certification</text>
</svg>`;
    }

    function download(certificate) {
        const blob = new Blob([createSvg(certificate)], {
            type: "image/svg+xml;charset=utf-8"
        });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        const safeName = String(certificate.courseTitle || certificate.name || "course-certificate")
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        link.href = url;
        link.download = (safeName || "course-certificate") + ".svg";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(function () {
            window.URL.revokeObjectURL(url);
        }, 1000);
    }

    function preview(certificate) {
        return "data:image/svg+xml;charset=utf-8," +
            encodeURIComponent(createSvg(certificate));
    }

    window.ASPIRACertificate = {
        download: download,
        preview: preview
    };
}());
