
"use strict";

/* =========================================
   NOVA COMMAND ENGINE
   VERSION 1.0
========================================= */

const NOVACommands = (() => {

    // =====================================
    // PROCESS COMMANDS
    // =====================================

    function process(message) {

        if (!message || typeof message !== "string") {
            return {
                handled: false
            };
        }

        const text = message.trim();

        // REMEMBER INFORMATION

        const rememberMatch = text.match(
            /^remember that (.+?) is (.+)$/i
        );

        if (rememberMatch) {

            const key = rememberMatch[1].trim();
            const value = rememberMatch[2].trim();

            const saved = NOVAMemory.remember(key, value);

            return {
                handled: true,
                reply: saved
                    ? `I'll remember that ${key} is ${value}.`
                    : "I couldn't save that information."
            };

        }

        // RECALL INFORMATION

        const recallMatch = text.match(
            /^(?:what do you remember about|recall) (.+)$/i
        );

        if (recallMatch) {

            const key = recallMatch[1].trim();

            const value = NOVAMemory.recall(key);

            return {
                handled: true,
                reply: value
                    ? `You told me that ${key} is ${value}.`
                    : `I don't have any saved information about ${key}.`
            };

        }

        // FORGET INFORMATION

        const forgetMatch = text.match(
            /^forget (.+)$/i
        );

        if (forgetMatch) {

            const key = forgetMatch[1].trim();

            const deleted = NOVAMemory.forget(key);

            return {
                handled: true,
                reply: deleted
                    ? `I've removed the saved information about ${key}.`
                    : `I couldn't find a saved memory about ${key}.`
            };

        }

        // SHOW CURRENT TIME

        if (/^(what is the )?time(\s+now)?\??$/i.test(text)) {

            return {
                handled: true,
                reply: `The current time is ${
                    new Date().toLocaleTimeString()
                }.`
            };

        }

        // SHOW CURRENT DATE

        if (/^(what is the )?date(\s+today)?\??$/i.test(text)) {

            return {
                handled: true,
                reply: `Today's date is ${
                    new Date().toLocaleDateString()
                }.`
            };

        }

        // LIST SAVED MEMORIES

        if (/^(show|list) my memories$/i.test(text)) {

            const memories = NOVAMemory.getAll();

            if (memories.length === 0) {

                return {
                    handled: true,
                    reply: "I don't have any saved memories yet."
                };

            }

            const list = memories
                .map(item => `${item.key}: ${item.value}`)
                .join("; ");

            return {
                handled: true,
                reply: `Here is what I remember: ${list}`
            };

        }

        // COMMAND NOT RECOGNISED

        return {
            handled: false
        };

    }

    // =====================================
    // PUBLIC API
    // =====================================

    return {
        process
    };

})();

window.NOVACommands = NOVACommands;

console.log("NOVA COMMAND ENGINE INITIALISED");
