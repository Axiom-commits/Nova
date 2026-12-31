
"use strict";

/* =========================================
   NOVA VOICE ENGINE
   SPEECH RECOGNITION + SPEECH OUTPUT
========================================= */

const NOVAVoice = (() => {

    let recognition = null;
    let listening = false;
    let speaking = false;

    const supported =
        ("SpeechRecognition" in window) ||
        ("webkitSpeechRecognition" in window);

    // =====================================
    // INITIALISE SPEECH RECOGNITION
    // =====================================

    function initialise() {

        if (!supported) {
            NOVA.setVoiceStatus("VOICE RECOGNITION NOT SUPPORTED");
            console.warn("NOVA: Speech recognition unavailable.");
            return;
        }

        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        recognition = new SpeechRecognition();

        recognition.lang = "en-US";
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => {

            listening = true;

            NOVA.setVoiceStatus("NOVA IS LISTENING...");
            NOVA.updateMicrophoneLabel("LISTENING...");
            NOVA.setCoreState("listening");

        };

        recognition.onresult = event => {

            const transcript =
                event.results[0][0].transcript.trim();

            if (!transcript) return;

            NOVA.addMessage(
                "YOU",
                transcript,
                "user-message"
            );

            const reply = NOVABrain.processMessage(transcript);

            if (reply) {
                speak(reply);
            }

        };

        recognition.onerror = event => {

            console.error("NOVA VOICE ERROR:", event.error);

            let message = "VOICE RECOGNITION ERROR";

            if (event.error === "not-allowed") {
                message = "MICROPHONE PERMISSION DENIED";
            } else if (event.error === "no-speech") {
                message = "NO SPEECH DETECTED";
            } else if (event.error === "network") {
                message = "VOICE NETWORK ERROR";
            }

            NOVA.setVoiceStatus(message);

        };

        recognition.onend = () => {

            listening = false;

            NOVA.setCoreState("idle");
            NOVA.updateMicrophoneLabel("TAP TO SPEAK");

            if (!speaking) {
                NOVA.setVoiceStatus("READY TO ASSIST");
            }

        };

        console.log("NOVA VOICE ENGINE INITIALISED");

    }

    // =====================================
    // START LISTENING
    // =====================================

    function startListening() {

        if (!recognition) {
            initialise();
        }

        if (!recognition) {
            NOVA.setVoiceStatus(
                "YOUR BROWSER DOES NOT SUPPORT SPEECH RECOGNITION"
            );
            return;
        }

        if (listening) return;

        try {

            recognition.start();

        } catch (error) {

            console.error("NOVA START ERROR:", error);

            NOVA.setVoiceStatus(
                "COULD NOT START MICROPHONE"
            );

        }

    }

    // =====================================
    // STOP LISTENING
    // =====================================

    function stopListening() {

        if (recognition && listening) {
            recognition.stop();
        }

        listening = false;

    }

    // =====================================
    // TEXT TO SPEECH
    // =====================================

    function speak(text) {

        if (!("speechSynthesis" in window)) {
            NOVA.setVoiceStatus("SPEECH OUTPUT NOT SUPPORTED");
            return;
        }

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);

        utterance.lang = "en-US";
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onstart = () => {

            speaking = true;

            NOVA.setVoiceStatus("NOVA IS SPEAKING...");
            NOVA.setCoreState("speaking");

        };

        utterance.onend = () => {

            speaking = false;

            NOVA.setCoreState("idle");
            NOVA.setVoiceStatus("READY TO ASSIST");

        };

        utterance.onerror = error => {

            speaking = false;

            console.error("NOVA SPEECH ERROR:", error);

            NOVA.setCoreState("idle");
            NOVA.setVoiceStatus("SPEECH OUTPUT ERROR");

        };

        window.speechSynthesis.speak(utterance);

    }

    // =====================================
    // PUBLIC FUNCTIONS
    // =====================================

    return {
        initialise,
        startListening,
        stopListening,
        speak
    };

})();

window.NOVAVoice = NOVAVoice;

document.addEventListener("DOMContentLoaded", () => {
    NOVAVoice.initialise();
});
