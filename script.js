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

  updateProgressUI();
  showChallenge("loop", false);
})();