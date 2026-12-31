
/* =========================================
   NOVA AI ASSISTANT
   MAIN VISUAL DESIGN
========================================= */

:root {
    --background: #050b16;
    --panel: #0b1628;
    --blue: #00c8ff;
    --blue-light: #65e5ff;
    --text: #eaf8ff;
    --muted: #8297ad;
    --border: rgba(0, 200, 255, 0.18);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html,
body {
    width: 100%;
    min-height: 100%;
    font-family: Arial, sans-serif;
    background: var(--background);
    color: var(--text);
}

body {
    min-height: 100vh;
    overflow-x: hidden;
    background:
        radial-gradient(
            circle at 50% 38%,
            rgba(0, 119, 190, 0.15),
            transparent 42%
        ),
        linear-gradient(145deg, #071323, #02050c);
}

/* MAIN APP */

.nova-app {
    width: 100%;
    max-width: 600px;
    min-height: 100vh;
    margin: auto;
    padding: 20px;
    display: flex;
    flex-direction: column;
    position: relative;
}

/* HEADER */

.nova-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.brand {
    display: flex;
    align-items: center;
    gap: 12px;
}

.brand-icon {
    width: 43px;
    height: 43px;
    border: 1px solid var(--blue);
    border-radius: 12px;
    display: grid;
    place-items: center;
    color: var(--blue-light);
    font-size: 25px;
    font-weight: bold;
    box-shadow: 0 0 18px rgba(0, 200, 255, 0.2);
}

.brand h1 {
    font-size: 21px;
    letter-spacing: 4px;
}

.brand span {
    font-size: 8px;
    letter-spacing: 2px;
    color: var(--muted);
}

.settings-button {
    width: 42px;
    height: 42px;
    background: var(--panel);
    border: 1px solid var(--border);
    color: var(--blue-light);
    border-radius: 50%;
    font-size: 21px;
}

/* SYSTEM STATUS */

.system-status {
    margin-top: 28px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 9px;
    color: var(--muted);
    font-size: 10px;
    letter-spacing: 2px;
}

.status-dot {
    width: 8px;
    height: 8px;
    background: #00e69a;
    border-radius: 50%;
    box-shadow: 0 0 10px #00e69a;
}

/* MAIN */

.nova-main {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: 35px;
}

/* AI CORE */

.nova-core {
    width: 230px;
    height: 230px;
    position: relative;
    display: grid;
    place-items: center;
    margin-bottom: 25px;
}

.core-ring {
    position: absolute;
    border-radius: 50%;
    border: 1px solid rgba(0, 200, 255, 0.35);
}

.ring-one {
    width: 100%;
    height: 100%;
    animation: rotate 15s linear infinite;
    border-top: 2px solid var(--blue);
}

.ring-two {
    width: 82%;
    height: 82%;
    border-right: 2px solid var(--blue-light);
    animation: rotateReverse 10s linear infinite;
}

.ring-three {
    width: 65%;
    height: 65%;
    border-bottom: 2px solid var(--blue);
    animation: rotate 7s linear infinite;
}

.core-orb {
    width: 110px;
    height: 110px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background:
        radial-gradient(circle at 35% 30%,
        #4deaff,
        #0874b5 45%,
        #04172f 80%);
    box-shadow:
        0 0 25px rgba(0, 200, 255, 0.8),
        0 0 65px rgba(0, 130, 255, 0.3),
        inset 0 0 25px rgba(255,255,255,0.3);
    animation: breathe 3s ease-in-out infinite;
}

.core-orb span {
    font-size: 43px;
    font-weight: bold;
    color: white;
    text-shadow: 0 0 15px white;
}

@keyframes rotate {
    from {
        transform: rotate(0deg);
    }
    to {
        transform: rotate(360deg);
    }
}

@keyframes rotateReverse {
    from {
        transform: rotate(360deg);
    }
    to {
        transform: rotate(0deg);
    }
}

@keyframes breathe {
    0%, 100% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.08);
    }
}

/* GREETING */

#novaGreeting {
    font-size: 23px;
    font-weight: 500;
    text-align: center;
    margin-bottom: 10px;
}

.nova-description {
    color: var(--muted);
    font-size: 13px;
    text-align: center;
}

/* VOICE STATUS */

.voice-status {
    margin-top: 20px;
    font-size: 10px;
    color: var(--blue-light);
    letter-spacing: 3px;
}

/* CONVERSATION */

.conversation {
    width: 100%;
    max-height: 180px;
    overflow-y: auto;
    margin-top: 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.message {
    padding: 13px;
    border-radius: 12px;
    font-size: 13px;
    line-height: 1.6;
}

.nova-message {
    background: rgba(0, 200, 255, 0.07);
    border: 1px solid var(--border);
}

.user-message {
    background: rgba(255, 255, 255, 0.07);
    border: 1px solid rgba(255, 255, 255, 0.1);
    align-self: flex-end;
    max-width: 90%;
}

.message-label {
    display: block;
    color: var(--blue-light);
    font-size: 9px;
    letter-spacing: 2px;
    margin-bottom: 5px;
}

/* INPUT */

.input-area {
    width: 100%;
    display: flex;
    gap: 10px;
    margin-top: 18px;
}

.input-area input {
    flex: 1;
    min-width: 0;
    padding: 15px;
    border-radius: 25px;
    outline: none;
    background: var(--panel);
    border: 1px solid var(--border);
    color: white;
    font-size: 13px;
}

.input-area button {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: none;
    background: var(--blue);
    color: #00101a;
    font-size: 22px;
}

/* MICROPHONE */

.microphone-button {
    width: 65px;
    height: 65px;
    border-radius: 50%;
    margin-top: 20px;
    background: linear-gradient(145deg, #00c8ff, #0065a8);
    border: 2px solid rgba(255,255,255,0.2);
    box-shadow: 0 0 25px rgba(0, 200, 255, 0.4);
    color: white;
    font-size: 25px;
}

.microphone-button:active {
    transform: scale(0.94);
}

.microphone-label {
    margin-top: 10px;
    font-size: 9px;
    color: var(--muted);
    letter-spacing: 2px;
}

/* FOOTER */

.nova-footer {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    margin-top: 25px;
    padding: 15px 0;
    border-top: 1px solid var(--border);
    color: var(--muted);
    font-size: 8px;
    letter-spacing: 1px;
}

/* SMALL SCREENS */

@media (max-width: 380px) {

    .nova-app {
        padding: 15px;
    }

    .nova-core {
        width: 195px;
        height: 195px;
    }

    .core-orb {
        width: 95px;
        height: 95px;
    }

    #novaGreeting {
        font-size: 20px;
    }
}

/* VOICE ACTIVITY */

.nova-core.listening .core-orb {
    animation: breathe 0.8s ease-in-out infinite;
    box-shadow: 0 0 45px var(--blue);
}

.nova-core.speaking .core-ring {
    animation-duration: 2s;
    border-color: var(--blue-light);
}

