(function () {
    "use strict";

    // Keep the OpenAI API key in the server environment, never in this file.
    window.ASPIRA_CONFIG = Object.freeze({
        practiceFeedbackEndpoint: "/api/coach",
        realtimeSessionEndpoint: "/api/realtime-session"
    });
}());
