(() => {
  "use strict";

  const STORAGE_KEY = "bytequest-progress-v1";
  const challenges = {
    loop: {
      title: "Loop the Loop",
      prompt: "A robot needs to collect exactly 3 gems. Which loop makes that happen?",
      hint: "Tiny hint: a loop that starts at 0 and stops before 3 runs three times.",
      xp: 50,
      answers: [
        "for (let i = 0; i < 3; i++)",
        "for (let i = 0; i <= 3; i++)",
        "for (let i = 3; i > 3; i++)"
      ],
      correct: 0,
      success: "Beep boop! Three gems collected. You earned 50 XP."
    },
    tags: {
      title: "Tag Detective",
      prompt: "You need the main heading of a webpage. Which HTML tag should you use?",
      hint: "Tiny hint: it is the top-level heading tag.",
      xp: 40,
      answers: ["<h1>Welcome!</h1>", "<p>Welcome!</p>", "<head>Welcome!</head>"],
      correct: 0,
      success: "Case closed! You found the heading tag. You earned 40 XP."
    },
    pixel: {
      title: "Pixel Painter",
      prompt: "Which CSS declaration changes the colour of text?",
      hint: "Tiny hint: think of the property that literally describes the text's colour.",
      xp: 40,
      answers: ["color: tomato;", "font-size: 20px;", "font-family: Arial;"],
      correct: 0,
      success: "Colour mastered! Your CSS eye is getting sharper. You earned 40 XP."
    }
  };

  const worlds = {
    html: {
      emoji: "🌿",
      title: "HTML Hills",
      description: "Build the skeleton of the web. Learn how headings, paragraphs, links, images and semantic elements fit together.",
      topics: ["Elements & tags", "Headings & paragraphs", "Links & images", "Page structure"]
    },
    javascript: {
      emoji: "⚡",
      title: "JavaScript Jungle",
      description: "Bring pages to life. Start with variables and conditions, then explore loops, functions and interactive logic.",
      topics: ["Variables", "Conditions", "Loops", "Functions"]
    },
    python: {
      emoji: "🐍",
      title: "Python Peaks",
      description: "Climb into programming with readable, beginner-friendly syntax. Build confidence with data, decisions and problem-solving.",
      topics: ["Print & variables", "Data types", "If / else", "Loops"]
    }
  };


  const pythonLevels = {
    1: {
      title: "First Steps", kind: "Concept", unlocked: true, xp: "+40 XP",
      description: "Meet Python, send messages to the screen, and run your very first program.",
      topics: ["What Python is", "print() and text", "Your first program"],
      briefing: "Your first mission is to make Python speak. You will meet print(), display text, and understand how a simple Python file runs.",
      challengeTitle: "Send a welcome message",
      challengePrompt: "Write a program that displays this exact message. Use print() to show it in the terminal.",
      expectedOutput: "Hello, ByteQuest!",
      tests: [{ name: "Welcome message", stdin: "", expectedOutput: "Hello, ByteQuest!" }]
    },
    2: {
      title: "Variable Village", kind: "Concept", unlocked: false, xp: "+50 XP",
      description: "Give information a name and learn how programs remember values.",
      topics: ["Creating variables", "Naming values", "Updating stored information"],
      briefing: "Learn how to store and update information using variables.",
      challengeTitle: "Welcome the hero",
      challengePrompt: "Create a variable named hero and store the text BYTE in it. Then use that variable to display the welcome message shown below.",
      expectedOutput: "Welcome, BYTE!",
      tests: [{ name: "Hero welcome", stdin: "", expectedOutput: "Welcome, BYTE!" }]
    },
    3: {
      title: "Data Type Grove", kind: "Concept", unlocked: false, xp: "+50 XP",
      description: "Explore the different kinds of values your programs can work with.",
      topics: ["Strings", "Integers and floats", "Booleans", "Type conversion"],
      briefing: "Discover how text, whole numbers, decimal numbers and true/false values behave.",
      challengeTitle: "Turn text into a number",
      challengePrompt: "Read a whole number from input. Convert it from text into an integer, add 8, and print the result.",
      expectedOutput: "20",
      tests: [
        { name: "Positive number", stdin: "12", expectedOutput: "20" },
        { name: "Zero", stdin: "0", expectedOutput: "8" },
        { name: "Another value", stdin: "25", expectedOutput: "33" }
      ]
    },
    4: {
      title: "Operator Outpost", kind: "Challenge", unlocked: false, xp: "+60 XP",
      description: "Use operators to calculate, compare and combine values.",
      topics: ["Arithmetic operators", "Comparison operators", "Logical operators"],
      briefing: "Put your values to work with calculations and comparisons.",
      challengeTitle: "Calculate the crystal cost",
      challengePrompt: "The program will receive two input lines: the price of one crystal, followed by the quantity. Read both values, multiply them, and print the total cost.",
      expectedOutput: "28",
      tests: [
        { name: "Four crystals", stdin: "7\n4", expectedOutput: "28" },
        { name: "Five crystals", stdin: "3\n5", expectedOutput: "15" },
        { name: "Two crystals", stdin: "12\n2", expectedOutput: "24" }
      ]
    },
    5: {
      title: "Condition Caverns", kind: "Concept", unlocked: false, xp: "+60 XP",
      description: "Teach your program how to make decisions when the path splits.",
      topics: ["if statements", "else and elif", "Combining conditions"],
      briefing: "Guide your program through branching paths by checking conditions and choosing what happens next.",
      challengeTitle: "Open the mountain gate",
      challengePrompt: "Read the key number from input. If it equals 42, print Door unlocked. For any other number, print Try again.",
      expectedOutput: "Door unlocked",
      tests: [
        { name: "Correct key", stdin: "42", expectedOutput: "Door unlocked" },
        { name: "Wrong key", stdin: "7", expectedOutput: "Try again" },
        { name: "Zero key", stdin: "0", expectedOutput: "Try again" }
      ]
    },
    6: {
      title: "Looping River", kind: "Mini-game", unlocked: false, xp: "+70 XP",
      description: "Repeat actions without writing the same instruction over and over.",
      topics: ["for loops", "while loops", "Loop ranges", "Avoiding endless loops"],
      briefing: "Help BYTE cross the river by repeating actions with for loops.",
      challengeTitle: "Count the stepping stones",
      challengePrompt: "Read a whole number n. Use a loop to print every number from 1 up to n, with one number on each line.",
      expectedOutput: "1\n2\n3",
      tests: [
        { name: "Three stones", stdin: "3", expectedOutput: "1\n2\n3" },
        { name: "Five stones", stdin: "5", expectedOutput: "1\n2\n3\n4\n5" },
        { name: "One stone", stdin: "1", expectedOutput: "1" }
      ]
    },
    7: {
      title: "Function Fortress", kind: "Concept", unlocked: false, xp: "+80 XP",
      description: "Build reusable blocks of code and bring your skills together.",
      topics: ["Defining functions", "Parameters", "Return values", "Reusing code"],
      briefing: "Create your own tools with functions, pass in information, and return useful results.",
      challengeTitle: "Build a doubling spell",
      challengePrompt: "Read an integer from input. Define a function named double that accepts a number and returns that number multiplied by 2. Call your function and print the returned value.",
      expectedOutput: "12",
      tests: [
        { name: "Double six", stdin: "6", expectedOutput: "12" },
        { name: "Double negative three", stdin: "-3", expectedOutput: "-6" },
        { name: "Double zero", stdin: "0", expectedOutput: "0" },
        { name: "Double eleven", stdin: "11", expectedOutput: "22" }
      ]
    },
    8: {
      title: "The Guardian's Gate", kind: "Chapter Boss", unlocked: false, xp: "BOSS REWARD",
      description: "Face the guardian with a coding challenge that combines the skills from this chapter.",
      topics: ["Variables and data types", "Conditions and operators", "Loops and functions"],
      briefing: "The guardian's challenge combines the concepts from the whole chapter.",
      challengeTitle: "Guardian challenge: sum the even crystals",
      challengePrompt: "The input contains a line of whole numbers separated by spaces. Use a loop and an if statement to add only the even numbers, then print the total. Do not hard-code the sample numbers.",
      expectedOutput: "12",
      tests: [
        { name: "Mixed crystals", stdin: "4 7 2 9 6", expectedOutput: "12" },
        { name: "Only odd crystals", stdin: "1 3 5 7", expectedOutput: "0" },
        { name: "All even crystals", stdin: "2 8 10", expectedOutput: "20" }
      ]
    }
  };
  const readProgress = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        xp: Number.isFinite(saved.xp) && saved.xp > 0 ? saved.xp : 0,
        completed: Array.isArray(saved.completed) ? saved.completed.filter(id => challenges[id]) : []
      };
    } catch {
      return { xp: 0, completed: [] };
    }
  };

  let progress = readProgress();
  let activeChallenge = "loop";

  const byId = id => document.getElementById(id);
  // Shared soundtrack with synchronized controls and a clear missing-track state.
  const backgroundMusic = byId("backgroundMusic");
  const musicToggleButtons = [...document.querySelectorAll("[data-music-toggle]")];
  let musicEnabled = false;
  let musicFailed = false;

  function refreshMusicButtons() {
    musicToggleButtons.forEach(button => {
      button.textContent = musicFailed ? "♫ ADD AUDIO FILE" : (musicEnabled ? "♫ MUSIC ON" : "♫ MUSIC OFF");
      button.setAttribute("aria-pressed", String(musicEnabled));
      button.classList.toggle("is-playing", musicEnabled);
      button.classList.toggle("music-error", musicFailed);
      button.dataset.musicState = musicFailed ? "missing" : (musicEnabled ? "on" : "off");
    });
  }

  async function startBackgroundMusic() {
    if (!backgroundMusic) return;
    backgroundMusic.volume = 0.3;
    musicFailed = false;
    try {
      await backgroundMusic.play();
      musicEnabled = true;
    } catch {
      musicEnabled = false;
      musicFailed = true;
    }
    refreshMusicButtons();
  }

  function stopBackgroundMusic() {
    backgroundMusic?.pause();
    musicEnabled = false;
    musicFailed = false;
    refreshMusicButtons();
  }

  function toggleBackgroundMusic() {
    if (!backgroundMusic) return;
    if (!backgroundMusic.paused && musicEnabled) stopBackgroundMusic();
    else startBackgroundMusic();
  }

  musicToggleButtons.forEach(button => button.addEventListener("click", toggleBackgroundMusic));
  backgroundMusic?.addEventListener("play", () => {
    musicEnabled = true;
    musicFailed = false;
    refreshMusicButtons();
  });
  backgroundMusic?.addEventListener("pause", () => {
    musicEnabled = false;
    refreshMusicButtons();
  });
  backgroundMusic?.addEventListener("error", () => {
    musicEnabled = false;
    musicFailed = true;
    refreshMusicButtons();
  });

  // Global button feedback: a short synthetic pop and a visible ripple for every button.
  let clickAudioContext = null;
  function playButtonPop() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      clickAudioContext = clickAudioContext || new AudioCtx();
      if (clickAudioContext.state === "suspended") clickAudioContext.resume();
      const now = clickAudioContext.currentTime;
      const osc = clickAudioContext.createOscillator();
      const gain = clickAudioContext.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.075);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.065, now + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.105);
      osc.connect(gain); gain.connect(clickAudioContext.destination);
      osc.start(now); osc.stop(now + 0.11);
    } catch { /* sound is an enhancement; button action still works */ }
  }
  document.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || button.disabled) return;
    playButtonPop();
    button.classList.remove("button-pop");
    void button.offsetWidth;
    button.classList.add("button-pop");
    window.setTimeout(() => button.classList.remove("button-pop"), 260);
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement("span");
    ripple.className = "button-ripple";
    ripple.style.left = (event.clientX - rect.left) + "px";
    ripple.style.top = (event.clientY - rect.top) + "px";
    button.append(ripple);
    window.setTimeout(() => ripple.remove(), 520);
  }, true);

  const saveProgress = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // The challenge still works for this visit if browser storage is unavailable.
    }
  };

  const earnedBadges = () => {
    const badges = [];
    if (progress.completed.length >= 1) badges.push("first");
    if (progress.completed.length >= 2) badges.push("curious");
    if (progress.xp >= 100) badges.push("trailblazer");
    return badges;
  };

  function updateProgressUI() {
    const level = Math.floor(progress.xp / 250) + 1;
    const levelXp = progress.xp % 250;
    const remaining = 250 - levelXp;
    const badgeCount = earnedBadges().length;

    byId("levelLabel").textContent = `Level ${level} · ${level === 1 ? "Curious Coder" : level < 4 ? "Quest Seeker" : "Code Adventurer"}`;
    document.querySelector(".level-bubble").textContent = level;
    byId("xpValue").textContent = `${progress.xp} XP`;
    byId("xpNext").textContent = `${remaining} XP to level ${level + 1}`;
    byId("xpBar").style.width = `${(levelXp / 250) * 100}%`;
    byId("completedValue").textContent = progress.completed.length;
    byId("badgeValue").textContent = badgeCount;

    const badgeMap = [
      ["first", "firstBadgeState"],
      ["curious", "curiousBadgeState"],
      ["trailblazer", "trailBadgeState"]
    ];
    badgeMap.forEach(([badge, elementId]) => {
      const earned = earnedBadges().includes(badge);
      const card = document.querySelector(`[data-badge="${badge}"]`);
      card?.classList.toggle("unlocked", earned);
      byId(elementId).textContent = earned ? "✓ UNLOCKED" : "LOCKED";
    });

    document.querySelectorAll(".quest-card").forEach(card => {
      const id = card.dataset.quest;
      const button = card.querySelector("[data-play]");
      const done = progress.completed.includes(id);
      if (button) {
        button.innerHTML = done ? "Quest cleared ✓" : "Play quest <span>→</span>";
        button.classList.toggle("is-complete", done);
      }
    });
  }

  function showChallenge(id, shouldScroll = true) {
    const challenge = challenges[id];
    if (!challenge) return;
    activeChallenge = id;
    byId("challengeTitle").textContent = challenge.title;
    byId("challengePrompt").textContent = challenge.prompt;
    byId("challengeHint").textContent = challenge.hint;

    const answerList = byId("answerList");
    answerList.replaceChildren();
    challenge.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.className = "answer-option";
      button.dataset.answer = String(index);
      const code = document.createElement("code");
      code.textContent = answer;
      const arrow = document.createElement("span");
      arrow.textContent = "↗";
      button.append(code, arrow);
      button.addEventListener("click", () => checkAnswer(index));
      answerList.append(button);
    });

    const feedback = byId("challengeFeedback");
    feedback.className = "challenge-feedback";
    if (progress.completed.includes(id)) {
      feedback.textContent = "Already cleared! Your XP is safely saved on this device.";
      lockAnswers(challenge.correct);
    } else {
      feedback.textContent = "Choose an answer to earn your XP.";
    }
    if (shouldScroll) byId("challengePanel").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function lockAnswers(correctIndex) {
    const buttons = [...byId("answerList").querySelectorAll(".answer-option")];
    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === correctIndex) button.classList.add("correct");
    });
  }

  function checkAnswer(selectedIndex) {
    const challenge = challenges[activeChallenge];
    const feedback = byId("challengeFeedback");
    const buttons = [...byId("answerList").querySelectorAll(".answer-option")];
    const selected = buttons[selectedIndex];
    if (!selected || progress.completed.includes(activeChallenge)) return;

    if (selectedIndex === challenge.correct) {
      progress.completed.push(activeChallenge);
      progress.xp += challenge.xp;
      saveProgress();
      updateProgressUI();
      lockAnswers(challenge.correct);
      feedback.textContent = challenge.success;
      feedback.className = "challenge-feedback success";
      const panel = byId("challengePanel");
      panel.classList.remove("celebrate");
      void panel.offsetWidth;
      panel.classList.add("celebrate");
    } else {
      selected.classList.add("incorrect");
      selected.disabled = true;
      feedback.textContent = "Not quite! " + challenge.hint;
      feedback.className = "challenge-feedback error";
    }
  }


  let pythonEntryTimer = null;
  let selectedPythonLevel = 1;
  const PYTHON_LEVELS_STORAGE_KEY = "bytequest-python-levels-v1";
  let completedPythonLevels = [];
  try {
    const savedLevels = JSON.parse(localStorage.getItem(PYTHON_LEVELS_STORAGE_KEY) || "[]");
    if (Array.isArray(savedLevels)) completedPythonLevels = savedLevels.filter(level => Number.isInteger(level) && level >= 1 && level <= 8);
  } catch { /* progress remains available for this visit */ }

  function isPythonPracticeMode() {
    try { return localStorage.getItem("bytequest-selected-mode-v1") === "practice"; }
    catch { return false; }
  }

  function isPythonLevelUnlocked(levelNumber) {
    return levelNumber === 1 || isPythonPracticeMode() || completedPythonLevels.includes(levelNumber - 1);
  }

  function refreshPythonLevelProgress() {
    const totalLevels = Object.keys(pythonLevels).length;
    const completedCount = completedPythonLevels.length;
    byId("pythonMapProgress").textContent = `${completedCount} / ${totalLevels} levels`;
    byId("pythonChapterProgress").style.width = `${(completedCount / totalLevels) * 100}%`;
    document.querySelectorAll("[data-python-level]").forEach(node => {
      const number = Number(node.dataset.pythonLevel);
      const completed = completedPythonLevels.includes(number);
      const unlocked = isPythonLevelUnlocked(number);
      node.classList.toggle("is-locked", !unlocked);
      node.classList.toggle("is-complete", completed);
      node.classList.toggle("is-current", unlocked && !completed);
      const status = node.querySelector(".level-node-status");
      if (status && !status.textContent.includes("BOSS")) {
        status.textContent = completed ? "CLEARED" : (number === 1 ? "START HERE" : "");
      }
    });
  }

  function renderPythonLevel(levelNumber) {
    const level = pythonLevels[levelNumber];
    if (!level) return;
    selectedPythonLevel = levelNumber;

    document.querySelectorAll("[data-python-level]").forEach(node => {
      node.classList.toggle("is-selected", Number(node.dataset.pythonLevel) === levelNumber);
    });

    const practiceMode = isPythonPracticeMode();
    const isUnlocked = isPythonLevelUnlocked(levelNumber);
    const isBoss = level.kind === "Chapter Boss";
    byId("selectedLevelNumber").textContent = isBoss ? "CHAPTER BOSS" : `LEVEL ${String(levelNumber).padStart(2, "0")} · ${level.kind.toUpperCase()}`;
    byId("selectedLevelTitle").textContent = level.title;
    byId("selectedLevelDescription").textContent = level.description;
    byId("selectedLevelChallengeTitle").textContent = level.challengeTitle;
    byId("selectedLevelChallengePrompt").textContent = level.challengePrompt;
    byId("selectedLevelExpectedOutput").textContent = level.expectedOutput;
    // Each map level loads its own editable starter program into Code Lab.
    byId("pythonCodeEditor").value = level.starterCode;
    byId("pythonProgramInput").value = "";
    byId("pythonProgramOutput").textContent = "Starter code loaded. Run it, then edit it to complete the mission.";
    byId("compilerJudgeFeedback").textContent = "Run your code to check it against this mission's output target.";
    byId("compilerJudgeFeedback").dataset.state = "idle";
    byId("selectedLevelXP").textContent = level.xp.startsWith("+") ? `✨ ${level.xp}` : "⚔ BOSS REWARD";

    const topicList = byId("selectedLevelTopics");
    topicList.replaceChildren();
    level.topics.forEach(topic => {
      const item = document.createElement("li");
      item.textContent = topic;
      topicList.append(item);
    });

    const preview = byId("levelPreviewContent");
    preview.hidden = true;
    byId("levelPreviewText").textContent = level.briefing;

    const action = byId("startPythonLevel");
    action.disabled = !isUnlocked;
    action.innerHTML = isUnlocked ? 'View briefing <span>→</span>' : 'Locked <span>🔒</span>';
    const codeLabButton = byId("openPythonCompiler");
    codeLabButton.disabled = !isUnlocked;
    codeLabButton.innerHTML = isUnlocked
      ? '<span>⌨</span> Solve this in Python Code Lab <b>↗</b>'
      : '<span>🔒</span> Unlock this mission first';

    const note = byId("levelPanelNote");
    note.textContent = completedPythonLevels.includes(levelNumber)
      ? "Mission cleared! Your progress is saved. The next trail stop is now unlocked."
      : (isUnlocked
        ? (practiceMode ? "Practice mode: all chapter missions are open. Choose any challenge." : "Complete this coding mission to unlock the next stop.")
        : `Locked for now. Complete the earlier levels to reach ${level.title}.`);
    refreshPythonLevelProgress();
  }


  function focusPythonMapNode(levelNumber) {
    const viewport = byId("pythonMapViewport");
    const node = document.querySelector('[data-python-level="' + levelNumber + '"]');
    if (!viewport || !node) return;
    requestAnimationFrame(() => {
      const viewRect = viewport.getBoundingClientRect();
      const nodeRect = node.getBoundingClientRect();
      const desiredY = viewRect.top + viewport.clientHeight * 0.48;
      const delta = nodeRect.top - desiredY;
      viewport.scrollTo({ top: Math.max(0, viewport.scrollTop + delta), behavior: "smooth" });
    });
  }

  function enterPythonPeaks() {
    const entry = byId("pythonEntry");
    const mapDialog = byId("pythonMapDialog");
    let selectedWorldMode = "learn";
    try { selectedWorldMode = localStorage.getItem("bytequest-selected-mode-v1") || "learn"; } catch { /* use Learn as default */ }
    byId("pythonMapTitle").textContent = "🐍 Python Peaks";
    document.querySelector(".map-world-kicker").textContent = selectedWorldMode === "practice" ? "YOUR PRACTICE ADVENTURE" : "YOUR LEARNING ADVENTURE";
    document.querySelector(".python-map-heading p").textContent = selectedWorldMode === "practice" ? "Choose a challenge. Sharpen your skills. Reach the Guardian." : "Follow the trail. Master each skill. Reach the Guardian.";
    if (pythonEntryTimer) window.clearTimeout(pythonEntryTimer);

    entry.hidden = false;
    entry.setAttribute("aria-hidden", "false");
    document.body.classList.add("world-transition-active");

    pythonEntryTimer = window.setTimeout(() => {
      entry.hidden = true;
      entry.setAttribute("aria-hidden", "true");
      document.body.classList.remove("world-transition-active");
      if (!mapDialog.open) mapDialog.showModal();
      renderPythonLevel(1);
      focusPythonMapNode(1);
      pythonEntryTimer = null;
    }, 1250);
  }

  document.querySelectorAll("[data-python-level]").forEach(node => {
    node.addEventListener("click", () => {
      const levelNumber = Number(node.dataset.pythonLevel);
      if (isPythonLevelUnlocked(levelNumber)) {
        openPythonCodeLab(levelNumber);
      } else {
        renderPythonLevel(levelNumber);
        focusPythonMapNode(levelNumber);
      }
    });
  });

  byId("closePythonMap").addEventListener("click", () => {
    byId("pythonMapDialog").close();
    showAdventurePicker();
  });

  byId("pythonMapDialog").addEventListener("click", event => {
    if (event.target === byId("pythonMapDialog")) { byId("pythonMapDialog").close(); showAdventurePicker(); }
  });

  byId("startPythonLevel").addEventListener("click", () => {
    const level = pythonLevels[selectedPythonLevel];
    if (!level || !level.unlocked) return;
    const preview = byId("levelPreviewContent");
    preview.hidden = !preview.hidden;
    byId("startPythonLevel").innerHTML = preview.hidden
      ? 'View briefing <span>→</span>'
      : 'Hide briefing <span>↑</span>';
  });

  document.querySelectorAll("[data-play]").forEach(button => {
    button.addEventListener("click", () => showChallenge(button.dataset.play));
  });

  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const questCards = [...document.querySelectorAll(".quest-card")];
  let activeFilter = "all";

  function filterQuests() {
    const query = byId("questSearch").value.trim().toLowerCase();
    let visibleCount = 0;
    questCards.forEach(card => {
      const tags = card.dataset.tags.split(" ");
      const matchesFilter = activeFilter === "all" || tags.includes(activeFilter);
      const matchesSearch = !query || card.textContent.toLowerCase().includes(query) || tags.some(tag => tag.includes(query));
      const visible = matchesFilter && matchesSearch;
      card.hidden = !visible;
      if (visible) visibleCount++;
    });
    byId("noResults").hidden = visibleCount !== 0;
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach(item => item.classList.toggle("active", item === button));
      filterQuests();
    });
  });
  byId("questSearch").addEventListener("input", filterQuests);

  const pathDialog = byId("pathDialog");
  document.querySelectorAll("[data-path]").forEach(button => {
    button.addEventListener("click", () => {
      if (button.dataset.path === "python") {
        enterPythonPeaks();
        return;
      }
      const world = worlds[button.dataset.path];
      if (!world) return;
      byId("pathDialogEmoji").textContent = world.emoji;
      byId("pathDialogTitle").textContent = world.title;
      byId("pathDialogDescription").textContent = world.description;
      const topics = byId("pathDialogTopics");
      topics.replaceChildren();
      world.topics.forEach(topic => {
        const chip = document.createElement("span");
        chip.textContent = topic;
        topics.append(chip);
      });
      pathDialog.showModal();
    });
  });
  byId("closePathDialog").addEventListener("click", () => pathDialog.close());
  byId("pathDialogAction").addEventListener("click", () => pathDialog.close());
  pathDialog.addEventListener("click", event => {
    if (event.target === pathDialog) pathDialog.close();
  });

  const profileButton = byId("profileButton");
  const profileMenu = byId("profileMenu");
  profileButton.addEventListener("click", () => {
    const isOpen = profileButton.getAttribute("aria-expanded") === "true";
    profileButton.setAttribute("aria-expanded", String(!isOpen));
    profileMenu.hidden = isOpen;
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".header-actions")) {
      profileMenu.hidden = true;
      profileButton.setAttribute("aria-expanded", "false");
    }
  });

  const mobileMenu = byId("mobileMenu");
  const mainNav = byId("mainNav");
  mobileMenu.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    mobileMenu.setAttribute("aria-expanded", String(open));
    mobileMenu.textContent = open ? "×" : "☰";
  });
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      mobileMenu.setAttribute("aria-expanded", "false");
      mobileMenu.textContent = "☰";
    });
  });


    const pythonConceptExplanations = {
    1: ["print()", "print() displays information in the terminal. Put text inside quotation marks, then place it inside the parentheses. Each print() call normally moves to a new line."],
    2: ["Variables", "A variable is a name that refers to a value. Use = to assign a value, then use the variable name wherever you need that value. Text values need quotation marks."],
    3: ["input() and int()", "input() pauses the program and reads what the learner types as text. int() converts suitable digit text into a whole number, so you can do arithmetic with it."],
    4: ["int(), input() and *", "input() reads each line as text. int() converts the text into a whole number. The * operator multiplies the price by the quantity."],
    5: ["if, else and ==", "if checks whether a condition is true. == compares two values. The indented block under if runs when they match; else runs when they do not."],
    6: ["for loops and range()", "A for loop repeats an indented block. range(1, n + 1) produces numbers starting at 1 and stops just before n + 1, so n is included."],
    7: ["def, parameters and return", "def creates a reusable function. A parameter is the input name inside the parentheses. return sends a result back to the line that called the function."],
    8: ["split(), int(), for, if and +=", "split() separates a line of text into pieces. int() converts each piece into a number. A for loop visits each number, if checks whether it is even using %, and += adds matching values to a running total."]
  };

  function populateCompilerMission(levelNumber) {
    const level = pythonLevels[levelNumber];
    const explanation = pythonConceptExplanations[levelNumber] || ["Python concepts", level.briefing];
    const firstTest = level.tests[0];
    byId("compilerMissionLevel").textContent = "LEVEL " + String(levelNumber).padStart(2, "0") + " · " + level.kind.toUpperCase();
    byId("compilerMissionTitle").textContent = level.challengeTitle;
    byId("compilerMissionPrompt").textContent = level.challengePrompt;
    byId("compilerExpectedInput").textContent = firstTest.stdin || "No input required";
    byId("compilerExpectedOutput").textContent = firstTest.expectedOutput;
    byId("compilerTestCount").textContent = level.tests.length + (level.tests.length === 1 ? " test case" : " test cases");
    byId("compilerConceptTitle").textContent = explanation[0];
    byId("compilerConceptExplanation").textContent = explanation[1];
    pythonCodeEditor.value = "";
    pythonProgramInput.value = "";
    pythonProgramOutput.textContent = "Your program output and test results will appear here.";
    compilerJudgeFeedback.textContent = "Write your solution, then run it against the mission's test cases.";
    compilerJudgeFeedback.dataset.state = "idle";
    compilerExecutionTime.textContent = "";
    compilerRunHint.textContent = pythonWorkerReady ? "Ready to run" : "Loading Python runtime…";
  }

  function openPythonCodeLab(levelNumber) {
    if (!isPythonLevelUnlocked(levelNumber)) return;
    renderPythonLevel(levelNumber);
    populateCompilerMission(levelNumber);
    if (!pythonCompilerDialog.open) pythonCompilerDialog.showModal();
    startPythonEngine();
  }

  // Real Python execution in a dedicated Worker via Pyodide.
  const pythonCompilerDialog = byId("pythonCompilerDialog");
  const pythonCodeEditor = byId("pythonCodeEditor");
  const pythonProgramInput = byId("pythonProgramInput");
  const pythonProgramOutput = byId("pythonProgramOutput");
  const pythonEngineStatus = byId("pythonEngineStatus");
  const runPythonCodeButton = byId("runPythonCode");
  const compilerRunHint = byId("compilerRunHint");
  const compilerExecutionTime = byId("compilerExecutionTime");
  const compilerJudgeFeedback = byId("compilerJudgeFeedback");
  let pythonWorker = null;
  let pythonWorkerReady = false;
  let pythonRunTimer = null;

  function setPythonEngineStatus(message, state = "loading") {
    pythonEngineStatus.textContent = message;
    pythonEngineStatus.dataset.state = state;
    compilerRunHint.textContent = state === "ready" ? "Ready to run" : message;
  }

  function startPythonEngine() {
    if (pythonWorker || pythonWorkerReady) return;
    if (!("Worker" in window)) {
      setPythonEngineStatus("This browser does not support Web Workers", "error");
      return;
    }
    setPythonEngineStatus("Loading Python runtime…", "loading");
    pythonProgramOutput.textContent = "Preparing Python. The first load downloads the runtime and may take a little longer.";
    try {
      pythonWorker = new Worker("python-worker.js");
      pythonWorker.onmessage = event => {
        const message = event.data || {};
        if (message.type === "ready") {
          pythonWorkerReady = true;
          runPythonCodeButton.disabled = false;
          setPythonEngineStatus("Python ready", "ready");
          pythonProgramOutput.textContent = "Python is ready. Write your solution and press Run tests.";
          return;
        }
        if (message.type === "load-error") {
          setPythonEngineStatus("Could not load Python runtime", "error");
          pythonProgramOutput.textContent = message.error || "The Python runtime could not be downloaded. Check your connection and try again.";
          pythonWorker?.terminate();
          pythonWorker = null;
          pythonWorkerReady = false;
          return;
        }
        if (message.type === "test-results") {
          window.clearTimeout(pythonRunTimer);
          pythonRunTimer = null;
          runPythonCodeButton.disabled = false;

          const results = Array.isArray(message.results) ? message.results : [];
          const formatValue = value => value === "" ? "(no output)" : String(value);
          const report = results.map(result => {
            const status = result.error ? "ERROR" : (result.passed === null ? "MANUAL RUN" : (result.passed ? "PASS" : "FAIL"));
            const lines = ["[" + status + "] " + result.name];
            if (result.stdin) lines.push("Input: " + result.stdin.replace(/\n/g, " ↵ "));
            if (result.expectedOutput !== null && result.expectedOutput !== undefined) lines.push("Expected: " + formatValue(result.expectedOutput));
            lines.push("Your output: " + formatValue(result.stdout));
            if (result.stderr) lines.push("Stderr: " + result.stderr);
            if (result.error) lines.push("Error: " + result.error);
            return lines.join("\n");
          });
          pythonProgramOutput.textContent = report.join("\n\n") || "The runner returned no test results.";
          compilerExecutionTime.textContent = Number.isFinite(message.elapsed) ? message.elapsed + " ms" : "";

          const hasError = results.some(result => Boolean(result.error));
          if (message.manual) {
            compilerRunHint.textContent = "Manual run complete";
            compilerJudgeFeedback.textContent = "Your code executed with custom input. This manual run is not scored; clear the custom input and run again to check all official test cases.";
            compilerJudgeFeedback.dataset.state = "idle";
            return;
          }

          const passedCount = results.filter(result => result.passed === true).length;
          const totalCount = pythonLevels[selectedPythonLevel].tests.length;
          const allPassed = !hasError && passedCount === totalCount && results.length === totalCount;
          compilerRunHint.textContent = passedCount + " / " + totalCount + " tests passed";
          compilerJudgeFeedback.textContent = allPassed
            ? "✓ All " + totalCount + " test cases passed. This mission is complete!"
            : (hasError
              ? "Your program raised an error. Read the error in the terminal, fix your code, and run the tests again."
              : passedCount + " of " + totalCount + " tests passed. Check the failing case details in the terminal and try again.");
          compilerJudgeFeedback.dataset.state = allPassed ? "pass" : "fail";

          if (allPassed && !completedPythonLevels.includes(selectedPythonLevel)) {
            completedPythonLevels.push(selectedPythonLevel);
            completedPythonLevels.sort((a, b) => a - b);
            try { localStorage.setItem(PYTHON_LEVELS_STORAGE_KEY, JSON.stringify(completedPythonLevels)); }
            catch { /* current-session unlocks still work */ }
            refreshPythonLevelProgress();
            byId("levelPanelNote").textContent = selectedPythonLevel < 8
              ? "Mission cleared! Your progress is saved and the next level is unlocked."
              : "Chapter cleared! You defeated the Guardian's coding challenge.";
          }
        }
      };
      pythonWorker.onerror = event => {
        window.clearTimeout(pythonRunTimer);
        runPythonCodeButton.disabled = false;
        setPythonEngineStatus("Python worker error", "error");
        pythonProgramOutput.textContent = event.message || "The Python worker stopped unexpectedly.";
        pythonWorker?.terminate();
        pythonWorker = null;
        pythonWorkerReady = false;
      };
      pythonWorker.postMessage({ type: "init" });
    } catch (error) {
      setPythonEngineStatus("Could not start Python runtime", "error");
      pythonProgramOutput.textContent = String(error);
    }
  }

  byId("openPythonCompiler").addEventListener("click", () => openPythonCodeLab(selectedPythonLevel));
  byId("closePythonCompiler").addEventListener("click", () => pythonCompilerDialog.close());
  pythonCompilerDialog.addEventListener("click", event => {
    if (event.target === pythonCompilerDialog) pythonCompilerDialog.close();
  });
  byId("resetPythonCode").addEventListener("click", () => {
    pythonCodeEditor.value = "";
    pythonProgramInput.value = "";
    pythonProgramOutput.textContent = "Editor cleared. Write your own solution, then run it again.";
    compilerJudgeFeedback.textContent = "Write your solution and run the official tests.";
    compilerJudgeFeedback.dataset.state = "idle";
    compilerExecutionTime.textContent = "";
  });
  runPythonCodeButton.addEventListener("click", () => {
    if (!pythonWorker || !pythonWorkerReady || runPythonCodeButton.disabled) return;
    const source = pythonCodeEditor.value.trim();
    if (!source) {
      pythonProgramOutput.textContent = "No code to run. Write your own Python solution in the editor first.";
      compilerJudgeFeedback.textContent = "The editor is empty. Add your code before running the tests.";
      compilerJudgeFeedback.dataset.state = "fail";
      return;
    }

    const customInput = pythonProgramInput.value;
    const manual = customInput.length > 0;
    const tests = manual
      ? [{ name: "Custom input", stdin: customInput, expectedOutput: null, manual: true }]
      : pythonLevels[selectedPythonLevel].tests;

    runPythonCodeButton.disabled = true;
    pythonProgramOutput.textContent = manual
      ? "Running your code with the custom input…"
      : "Running your code against " + tests.length + " test cases…";
    compilerRunHint.textContent = "Executing tests…";
    compilerExecutionTime.textContent = "";
    pythonWorker.postMessage({ type: "run-tests", code: source, tests, manual });
    pythonRunTimer = window.setTimeout(() => {
      pythonWorker?.terminate();
      pythonWorker = null;
      pythonWorkerReady = false;
      runPythonCodeButton.disabled = true;
      setPythonEngineStatus("Execution timed out", "error");
      pythonProgramOutput.textContent = "Execution stopped after 30 seconds. Check for an accidental infinite loop. Reopen Code Lab to restart Python.";
      compilerExecutionTime.textContent = "30,000 ms limit";
    }, 30000);
  });


  // First-visit story entry and Learn / Practise gateway.
  const INTRO_SEEN_KEY = "bytequest-intro-seen-v1";
  const INTRO_ARTWORK_URL = "assets/Frog Knight Enters the Code Realm.png";
  const introScreen = byId("introScreen");
  const adventurePicker = byId("adventurePicker");
  const introArtwork = byId("introArtwork");
  const pickerBackdrop = byId("pickerBackdrop");
  let selectedMode = "";
  let selectedLanguage = "";

  function rememberIntroSeen() {
    try { localStorage.setItem(INTRO_SEEN_KEY, "1"); } catch { /* storage is optional */ }
  }

  function prepareIntroArtwork() {
    // The exact approved first illustration is expected at this repo path.
    introArtwork.src = INTRO_ARTWORK_URL;
    pickerBackdrop.style.backgroundImage = `url("${INTRO_ARTWORK_URL}")`;
  }

  introArtwork.addEventListener("error", () => {
    byId("introArtworkFallback").hidden = false;
    introArtwork.hidden = true;
  });

  function showIntro() {
    adventurePicker.hidden = true;
    introScreen.hidden = false;
    document.body.classList.add("world-transition-active");
    prepareIntroArtwork();
  }

  function showAdventurePicker() {
    rememberIntroSeen();
    introScreen.hidden = true;
    adventurePicker.hidden = false;
    document.body.classList.add("world-transition-active");
    prepareIntroArtwork();
  }

  function closeAdventurePicker() {
    showIntro();
    rememberIntroSeen();
  }

  function updatePickerContinue() {
    byId("continueAdventureButton").disabled = !(selectedMode && selectedLanguage);
    byId("pickerFeedback").textContent = selectedMode && selectedLanguage
      ? `${selectedMode === "learn" ? "Learn" : "Practise"} ${selectedLanguage === "html-css" ? "HTML & CSS" : selectedLanguage} — your adventure is ready.`
      : "Choose a goal and language to continue.";
  }

  document.querySelectorAll("[data-mode]").forEach(button => {
    button.addEventListener("click", () => {
      selectedMode = button.dataset.mode;
      document.querySelectorAll("[data-mode]").forEach(option => {
        const active = option === button;
        option.setAttribute("aria-pressed", String(active));
        option.classList.toggle("is-selected", active);
      });
      updatePickerContinue();
    });
  });

  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => {
      selectedLanguage = button.dataset.language;
      document.querySelectorAll("[data-language]").forEach(option => {
        const active = option === button;
        option.setAttribute("aria-pressed", String(active));
        option.classList.toggle("is-selected", active);
      });
      updatePickerContinue();
    });
  });

  byId("journeysNavButton").addEventListener("click", () => {
    startBackgroundMusic();
    // Re-open the world chooser at any time without replaying the cinematic.
    try { selectedMode = localStorage.getItem("bytequest-selected-mode-v1") || ""; selectedLanguage = localStorage.getItem("bytequest-selected-language-v1") || ""; } catch { selectedMode = ""; selectedLanguage = ""; }
    document.querySelectorAll("[data-mode]").forEach(option => { const active = option.dataset.mode === selectedMode; option.setAttribute("aria-pressed", String(active)); option.classList.toggle("is-selected", active); });
    document.querySelectorAll("[data-language]").forEach(option => { const active = option.dataset.language === selectedLanguage; option.setAttribute("aria-pressed", String(active)); option.classList.toggle("is-selected", active); });
    updatePickerContinue();
    showAdventurePicker();
  });

  byId("enterRealmButton").addEventListener("click", () => { startBackgroundMusic(); showAdventurePicker(); });
  byId("skipIntroButton").addEventListener("click", () => { startBackgroundMusic(); showAdventurePicker(); });
  byId("closePickerButton").addEventListener("click", closeAdventurePicker);
  byId("maybeLaterButton").addEventListener("click", closeAdventurePicker);

  byId("continueAdventureButton").addEventListener("click", () => {
    startBackgroundMusic();
    if (!selectedMode || !selectedLanguage) return;

    try {
      localStorage.setItem("bytequest-selected-mode-v1", selectedMode);
      localStorage.setItem("bytequest-selected-language-v1", selectedLanguage);
    } catch { /* selection still works for this visit */ }

    if (selectedLanguage !== "python") {
      const names = { javascript: "JavaScript Jungle", "html-css": "HTML & CSS worlds", java: "Java Empire" };
      byId("pickerFeedback").textContent = `${names[selectedLanguage]} is coming soon. Python Peaks is the first playable world we're building.`;
      return;
    }

    adventurePicker.hidden = true;
    document.body.classList.remove("world-transition-active");
    enterPythonPeaks();
  });

  byId("replayIntroButton").addEventListener("click", () => {
    byId("profileMenu").hidden = true;
    byId("profileButton").setAttribute("aria-expanded", "false");
    showIntro();
  });

  // Always start with the opening scene. The journey selector is opened
  // only by Enter the Realm / Skip Intro / My Journeys, never automatically.
  showIntro();

  updateProgressUI();
  showChallenge("loop", false);
})();