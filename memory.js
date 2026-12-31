
"use strict";

/* =========================================
   NOVA MEMORY ENGINE
   LOCAL PERSISTENT MEMORY VERSION 1.0
========================================= */

const NOVAMemory = (() => {

    const STORAGE_KEY = "NOVA_LONG_TERM_MEMORY";

    let memories = [];

    // =====================================
    // LOAD EXISTING MEMORIES
    // =====================================

    function initialise() {

        try {

            const saved = localStorage.getItem(STORAGE_KEY);

            memories = saved ? JSON.parse(saved) : [];

            if (!Array.isArray(memories)) {
                memories = [];
            }

            console.log(
                "NOVA MEMORY INITIALISED:",
                memories.length,
                "memories loaded"
            );

        } catch (error) {

            console.error("NOVA MEMORY LOAD ERROR:", error);

            memories = [];

        }

    }

    // =====================================
    // SAVE MEMORY DATABASE
    // =====================================

    function save() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(memories)
            );

            return true;

        } catch (error) {

            console.error("NOVA MEMORY SAVE ERROR:", error);

            return false;

        }

    }

    // =====================================
    // REMEMBER INFORMATION
    // =====================================

    function remember(key, value) {

        if (!key || !value) {
            return false;
        }

        const cleanKey = String(key).trim().toLowerCase();
        const cleanValue = String(value).trim();

        const existing = memories.find(
            item => item.key === cleanKey
        );

        if (existing) {

            existing.value = cleanValue;
            existing.updatedAt = Date.now();

        } else {

            memories.push({

                id: crypto.randomUUID(),

                key: cleanKey,

                value: cleanValue,

                createdAt: Date.now(),

                updatedAt: Date.now()

            });

        }

        return save();

    }

    // =====================================
    // RECALL INFORMATION
    // =====================================

    function recall(key) {

        if (!key) return null;

        const cleanKey = String(key).trim().toLowerCase();

        const result = memories.find(
            item => item.key === cleanKey
        );

        return result ? result.value : null;

    }

    // =====================================
    // GET ALL MEMORIES
    // =====================================

    function getAll() {

        return memories.map(item => ({ ...item }));

    }

    // =====================================
    // SEARCH MEMORIES
    // =====================================

    function search(query) {

        if (!query) return [];

        const term = String(query).toLowerCase();

        return getAll().filter(item =>

            item.key.includes(term) ||

            item.value.toLowerCase().includes(term)

        );

    }

    // =====================================
    // FORGET ONE MEMORY
    // =====================================

    function forget(key) {

        const cleanKey = String(key).trim().toLowerCase();

        const previousLength = memories.length;

        memories = memories.filter(
            item => item.key !== cleanKey
        );

        if (memories.length === previousLength) {
            return false;
        }

        return save();

    }

    // =====================================
    // CLEAR ALL MEMORIES
    // =====================================

    function clearAll() {

        memories = [];

        return save();

    }

    // =====================================
    // PUBLIC API
    // =====================================

    return {

        initialise,
        remember,
        recall,
        search,
        getAll,
        forget,
        clearAll

    };

})();

window.NOVAMemory = NOVAMemory;

document.addEventListener("DOMContentLoaded", () => {

    NOVAMemory.initialise();

});
