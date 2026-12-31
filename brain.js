
"use strict";

/* =========================================
   NOVA AI BRAIN
   CONNECTED INTELLIGENCE ENGINE
   VERSION 2.0
========================================= */

const NOVABrain = (() => {

    const responses = {

        greeting: [
            "Hello! It's good to hear from you.",
            "Hey! I'm here. What would you like us to do?",
            "Hello. How can I help you today?"
        ],

        identity: [
            "I'm NOVA, your personal AI assistant.",
            "I'm NOVA. I'm here to help you think, organise and get things done."
        ],

        thanks: [
            "You're welcome!",
            "Always happy to help.",
            "Anytime. What else can I help with?"
        ],

        wellbeing: [
            "I'm doing well and ready to assist you. How are you?",
            "Everything is running smoothly on my side. How can I help?"
        ],

        unknown: [
            "I'm listening. Could you explain that a little more?",
            "I want to understand you properly. Tell me a little more.",
            "Let's work through that together."
        ]

    };

    // =====================================
    // RANDOM RESPONSE
    // =====================================

    function randomResponse(list) {

        return list[
            Math.floor(Math.random() * list.length)
        ];

    }

    // =====================================
    // PROCESS USER MESSAGE
    // =====================================

    function processMessage(message) {

        if (!message || typeof message !== "string") {
            return null;
        }

        const text = message.toLowerCase().trim();

        let reply = null;

        // FIRST: CHECK COMMAND ENGINE

        if (window.NOVACommands) {

            const commandResult =
                NOVACommands.process(message);

            if (commandResult.handled) {

                reply = commandResult.reply;

            }

        }

        // SECOND: CHECK NORMAL CONVERSATION

        if (!reply) {

            if (
                /^(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(text)
            ) {

                reply = randomResponse(responses.greeting);

            } else if (
                text.includes("who are you") ||
                text.includes("your name")
            ) {

                reply = randomResponse(responses.identity);

            } else if (
                text.includes("thank you") ||
                text.includes("thanks")
            ) {

                reply = randomResponse(responses.thanks);

            } else if (
                text.includes("how are you") ||
                text.includes("how are things")
            ) {

                reply = randomResponse(responses.wellbeing);

            } else if (text.includes("help")) {

                reply =
                    "I'm here to help. Tell me what you need, and we'll work through it together.";

            } else {

                reply = randomResponse(responses.unknown);

            }

        }

        // DISPLAY RESPONSE

        NOVA.addMessage(
            "NOVA",
            reply,
            "nova-message"
        );

        return reply;

    }

    // =====================================
    // PUBLIC API
    // =====================================

    return {

        processMessage

    };

})();

window.NOVABrain = NOVABrain;

console.log("NOVA CONNECTED AI BRAIN INITIALISED");
