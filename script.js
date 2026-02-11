/* ============================================================
 *  🎮 PIXEL LOVE — APPLICATION LOGIC
 * ============================================================
 *  State-machine driven screen management.
 *  All content is pulled from CONFIG (config.js).
 * ============================================================ */

(function () {
    "use strict";

    /* ----- DOM REFERENCES ----- */
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    const DOM = {
        // Global
        backBtn: $("#btn-back"),
        audio: $("#audio-player"),

        // Screen 1 — Home
        homeTitle: $("#home-title"),
        homeSubtitle: $("#home-subtitle"),
        startBtn: $("#btn-start"),

        // Screen 2 — Character Select
        selectTitle: $("#select-title"),
        p1Img: $("#p1-img"),
        p1Name: $("#p1-name"),
        p2Img: $("#p2-img"),
        p2Name: $("#p2-name"),
        charCards: $$(".char-card"),

        // Screen 3 — Envelopes
        envelopeTitle: $("#envelope-title"),
        envelopes: $$(".envelope"),

        // Screen 4 — Letter
        letterTitle: $("#letter-title"),
        letterBody: $("#letter-body"),
        letterPhoto: $("#letter-photo"),
        letterCaption: $("#letter-photo-caption"),

        // Screen 5 — Memories
        memoriesTitle: $("#memories-title"),
        memoriesGrid: $("#memories-grid"),

        // Screen 6 — Music
        musicArt: $("#music-art"),
        musicSong: $("#music-song"),
        musicArtist: $("#music-artist"),
        playBtn: $("#btn-play"),
        progressFill: $("#progress-fill"),
        musicNextBtn: $("#btn-music-next"),

        // Screen 7 — Proposal
        proposalText: $("#proposal-text"),
        yesBtn: $("#btn-yes"),
        ofcourseBtn: $("#btn-ofcourse"),
        noBtn: $("#btn-no"),

        // Screen 8 — Success
        successText: $("#success-text"),
        successSubtext: $("#success-subtext"),
        heartsContainer: $("#hearts-container"),

        // Screen 9 — Game Over
        gameoverText: $("#gameover-text"),
        gameoverSubtext: $("#gameover-subtext"),
        replayBtn: $("#btn-replay"),
        gameoverNoBtn: $("#btn-gameover-no"),
        gameoverSecret: $("#gameover-secret"),
    };

    /* ----- SCREEN NAME → ID MAPPING ----- */
    const SCREENS = {
        home: "screen-home",
        select: "screen-select",
        envelopes: "screen-envelopes",
        letter: "screen-letter",
        memories: "screen-memories",
        music: "screen-music",
        proposal: "screen-proposal",
        success: "screen-success",
        gameover: "screen-gameover",
    };

    /* ----- STATE ----- */
    let currentScreen = "home";
    let screenHistory = [];       // For BACK navigation
    let selectedEnvelope = null;  // Which envelope was first-clicked
    let isPlaying = false;
    let heartsInterval = null;

    /* ============================================================
     *  SCREEN MANAGEMENT
     * ============================================================ */

    /**
     * Switch the visible screen.
     * @param {string} name - Key from SCREENS (e.g. "home", "letter")
     * @param {boolean} pushHistory - Whether to add current screen to history
     */
    function goToScreen(name, pushHistory = true) {
        if (pushHistory && currentScreen !== name) {
            screenHistory.push(currentScreen);
        }

        // Deactivate all screens
        $$(".screen").forEach((s) => s.classList.remove("active"));

        // Activate target
        const target = $(`#${SCREENS[name]}`);
        if (target) target.classList.add("active");

        currentScreen = name;

        // Show / hide back button
        updateBackButton();

        // Start hearts on success screen
        if (name === "success") startHearts();
        else stopHearts();

        // Reset envelope state when returning to hub
        if (name === "envelopes") resetEnvelopes();
    }

    /** Show BACK button on all screens except home, success, gameover */
    function updateBackButton() {
        const hideOn = ["home", "success", "gameover"];
        if (hideOn.includes(currentScreen)) {
            DOM.backBtn.classList.add("hidden");
        } else {
            DOM.backBtn.classList.remove("hidden");
        }
    }

    /** Navigate back using the history stack */
    function goBack() {
        if (screenHistory.length > 0) {
            const prev = screenHistory.pop();
            goToScreen(prev, false);
        }
    }

    /* ============================================================
     *  POPULATE CONTENT FROM CONFIG
     * ============================================================ */

    function populateContent() {
        // Screen 1 — Home
        DOM.homeTitle.textContent = CONFIG.home_title;
        DOM.homeSubtitle.textContent = CONFIG.home_subtitle;
        DOM.startBtn.textContent = CONFIG.start_button_text;

        // Screen 2 — Character Select
        DOM.selectTitle.textContent = CONFIG.character_select_title;
        DOM.p1Img.src = CONFIG.player1_img;
        DOM.p1Img.alt = CONFIG.player1_name;
        DOM.p1Name.textContent = CONFIG.player1_name;
        DOM.p2Img.src = CONFIG.player2_img;
        DOM.p2Img.alt = CONFIG.player2_name;
        DOM.p2Name.textContent = CONFIG.player2_name;

        // Screen 3 — Envelopes
        DOM.envelopeTitle.textContent = CONFIG.envelope_title;

        // Screen 4 — Letter
        DOM.letterTitle.textContent = CONFIG.letter_title;
        DOM.letterBody.textContent = CONFIG.letter_text;
        DOM.letterPhoto.src = CONFIG.letter_photo;
        DOM.letterCaption.textContent = CONFIG.letter_photo_caption;

        // Screen 5 — Memories
        DOM.memoriesTitle.textContent = CONFIG.memories_title;
        buildMemoriesGrid();

        // Screen 6 — Music
        DOM.musicArt.src = CONFIG.music_album_art;
        DOM.musicSong.textContent = CONFIG.music_song_title;
        DOM.musicArtist.textContent = CONFIG.music_artist;
        DOM.audio.src = CONFIG.music_file;

        // Screen 7 — Proposal
        DOM.proposalText.textContent = CONFIG.proposal_text;
        DOM.yesBtn.textContent = CONFIG.proposal_yes_text;
        DOM.ofcourseBtn.textContent = CONFIG.proposal_ofcourse_text;

        // Show / hide NO button
        if (CONFIG.proposal_show_no) {
            DOM.noBtn.textContent = CONFIG.proposal_no_text;
            DOM.noBtn.classList.remove("hidden");
        }

        // Screen 8 — Success
        DOM.successText.textContent = CONFIG.success_text;
        DOM.successSubtext.textContent = CONFIG.success_subtext;

        // Screen 9 — Game Over
        DOM.gameoverText.textContent = CONFIG.gameover_text;
        DOM.gameoverSubtext.textContent = CONFIG.gameover_subtext;
        DOM.replayBtn.textContent = CONFIG.gameover_play_again_text;
        DOM.gameoverNoBtn.textContent = CONFIG.gameover_no_text;
        DOM.gameoverSecret.textContent = CONFIG.gameover_secret_text;
    }

    /** Build the memories photo grid dynamically */
    function buildMemoriesGrid() {
        DOM.memoriesGrid.innerHTML = "";
        const rotations = [-4, 3, -2, 5, -3, 2];

        CONFIG.memories_photos.forEach((photo, i) => {
            const stamp = document.createElement("div");
            stamp.className = "memory-stamp";
            stamp.style.setProperty("--rot", `${rotations[i % rotations.length]}deg`);

            const img = document.createElement("img");
            img.src = photo.src;
            img.alt = photo.caption;

            // Fallback for missing images
            img.onerror = function () {
                this.src = `https://placehold.co/200x150/ff6b81/ffffff?text=Memory+${i + 1}&font=press-start-2p`;
            };

            const caption = document.createElement("span");
            caption.className = "stamp-caption";
            caption.textContent = photo.caption;

            stamp.appendChild(img);
            stamp.appendChild(caption);
            DOM.memoriesGrid.appendChild(stamp);
        });
    }

    /* ============================================================
     *  EVENT HANDLERS
     * ============================================================ */

    function bindEvents() {
        // BACK button
        DOM.backBtn.addEventListener("click", goBack);

        // Screen 1 — START
        DOM.startBtn.addEventListener("click", () => goToScreen("select"));

        // Screen 2 — Character cards
        DOM.charCards.forEach((card) => {
            card.addEventListener("click", () => {
                // Highlight selected
                DOM.charCards.forEach((c) => c.classList.remove("selected"));
                card.classList.add("selected");

                // Auto-advance after brief highlight
                setTimeout(() => goToScreen("envelopes"), 600);
            });
        });

        // Screen 3 — Envelopes
        DOM.envelopes.forEach((env) => {
            env.addEventListener("click", () => handleEnvelopeClick(env));
        });

        // Screen 6 — Music controls
        DOM.playBtn.addEventListener("click", togglePlay);
        DOM.musicNextBtn.addEventListener("click", () => goToScreen("proposal"));

        // Screen 7 — Proposal buttons
        DOM.yesBtn.addEventListener("click", () => goToScreen("success"));
        DOM.ofcourseBtn.addEventListener("click", () => goToScreen("success"));
        DOM.noBtn.addEventListener("click", () => goToScreen("gameover"));

        // Screen 9 — Game Over buttons
        DOM.replayBtn.addEventListener("click", resetApp);
        DOM.gameoverNoBtn.addEventListener("click", showSecret);

        // Audio time-update for progress bar
        DOM.audio.addEventListener("timeupdate", updateProgress);
        DOM.audio.addEventListener("ended", () => {
            isPlaying = false;
            DOM.playBtn.textContent = "▶";
        });

        // Image error fallbacks (placeholder images)
        setupImageFallbacks();
    }

    /* ============================================================
     *  ENVELOPE LOGIC (Two-click: Select → Open)
     * ============================================================ */

    function handleEnvelopeClick(env) {
        const envId = env.dataset.env;

        if (!selectedEnvelope) {
            // FIRST CLICK — Select this envelope
            selectedEnvelope = envId;

            // Fade out siblings, scale up selected
            DOM.envelopes.forEach((e) => {
                if (e.dataset.env !== envId) {
                    e.classList.add("env-faded");
                } else {
                    e.classList.add("env-selected");
                }
            });

            // Change title to prompt opening
            DOM.envelopeTitle.textContent = CONFIG.envelope_open_text;

        } else if (selectedEnvelope === envId) {
            // SECOND CLICK — Open the envelope
            env.classList.add("env-opened");

            // Map envelope number → screen
            const envScreenMap = { "1": "letter", "2": "memories", "3": "music" };
            const targetScreen = envScreenMap[envId];

            // Short delay for open animation, then navigate
            setTimeout(() => goToScreen(targetScreen), 500);
        }
    }

    /** Reset envelope UI when returning to the hub */
    function resetEnvelopes() {
        selectedEnvelope = null;
        DOM.envelopeTitle.textContent = CONFIG.envelope_title;
        DOM.envelopes.forEach((e) => {
            e.classList.remove("env-selected", "env-faded", "env-opened");
        });
    }

    /* ============================================================
     *  MUSIC PLAYER
     * ============================================================ */

    function togglePlay() {
        if (isPlaying) {
            DOM.audio.pause();
            DOM.playBtn.textContent = "▶";
        } else {
            DOM.audio.play().catch(() => {
                /* Browser may block autoplay; user must interact first */
            });
            DOM.playBtn.textContent = "⏸";
        }
        isPlaying = !isPlaying;
    }

    function updateProgress() {
        if (DOM.audio.duration) {
            const pct = (DOM.audio.currentTime / DOM.audio.duration) * 100;
            DOM.progressFill.style.width = pct + "%";
        }
    }

    /* ============================================================
     *  FLYING HEARTS (Success Screen)
     * ============================================================ */

    function startHearts() {
        stopHearts();
        spawnHeart();
        heartsInterval = setInterval(spawnHeart, 400);
    }

    function stopHearts() {
        if (heartsInterval) {
            clearInterval(heartsInterval);
            heartsInterval = null;
        }
        DOM.heartsContainer.innerHTML = "";
    }

    function spawnHeart() {
        const heart = document.createElement("span");
        heart.className = "flying-heart";
        heart.textContent = ["❤️", "💕", "💖", "💗", "❤"][Math.floor(Math.random() * 5)];
        heart.style.left = Math.random() * 100 + "%";
        heart.style.fontSize = (0.8 + Math.random() * 1.2) + "rem";
        heart.style.animationDuration = (3 + Math.random() * 4) + "s";
        heart.style.animationDelay = Math.random() * 0.5 + "s";

        DOM.heartsContainer.appendChild(heart);

        // Clean up after animation completes
        setTimeout(() => heart.remove(), 8000);
    }

    /* ============================================================
     *  GAME OVER LOGIC
     * ============================================================ */

    function showSecret() {
        DOM.gameoverSecret.classList.remove("hidden");
    }

    function resetApp() {
        // Stop audio
        DOM.audio.pause();
        DOM.audio.currentTime = 0;
        isPlaying = false;
        DOM.playBtn.textContent = "▶";
        DOM.progressFill.style.width = "0%";

        // Reset state
        screenHistory = [];
        selectedEnvelope = null;
        DOM.gameoverSecret.classList.add("hidden");

        // Reset character selection highlight
        DOM.charCards.forEach((c) => c.classList.remove("selected"));

        // Go home
        goToScreen("home", false);
    }

    /* ============================================================
     *  IMAGE FALLBACKS
     * ============================================================ */

    /** Set up onerror handlers to show placeholder images */
    function setupImageFallbacks() {
        DOM.p1Img.onerror = function () {
            this.src = "https://placehold.co/150x150/ff6b81/ffffff?text=P1&font=press-start-2p";
        };
        DOM.p2Img.onerror = function () {
            this.src = "https://placehold.co/150x150/e63946/ffffff?text=P2&font=press-start-2p";
        };
        DOM.letterPhoto.onerror = function () {
            this.src = "https://placehold.co/200x200/ff6b81/ffffff?text=%E2%9D%A4&font=press-start-2p";
        };
        DOM.musicArt.onerror = function () {
            this.src = "https://placehold.co/200x200/1a1a2e/ff6b81?text=%E2%99%AB&font=press-start-2p";
        };
    }

    /* ============================================================
     *  INIT
     * ============================================================ */

    function init() {
        populateContent();
        bindEvents();
        goToScreen("home", false);
    }

    // Boot when DOM is ready
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }

})();
