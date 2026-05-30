const STORAGE_KEY = "shapeToStoryState:v1";

const lessons = [
  {
    id: "shapes",
    title: "Shape Basics",
    description: "Use circles, squares, and triangles to create personality before details.",
    skill: "shapes",
    tip: "A readable character starts with a clear shape family."
  },
  {
    id: "body",
    title: "Body Builder",
    description: "Build a simple body from head, torso, arms, legs, and a gesture line.",
    skill: "poses",
    tip: "Pose first, details second. A simple gesture makes a character feel alive."
  },
  {
    id: "faces",
    title: "Faces & Expressions",
    description: "Place eyes, brows, mouths, and simple expressions with confidence.",
    skill: "faces",
    tip: "Eyebrows and mouth corners carry more emotion than tiny details."
  },
  {
    id: "outfits",
    title: "Outfits & Accessories",
    description: "Give characters clothing and items that reveal their role.",
    skill: "outfits",
    tip: "One memorable accessory is stronger than ten random details."
  },
  {
    id: "personality",
    title: "Personality Design",
    description: "Match traits to shape language, pose, expression, and color.",
    skill: "personality",
    tip: "A character feels consistent when shape, pose, and outfit say the same thing."
  },
  {
    id: "sheet",
    title: "Final Character Sheet",
    description: "Combine front pose, face close-up, palette, notes, and signature item.",
    skill: "storytelling",
    tip: "A good character sheet explains who they are at a glance."
  }
];

const traitRules = {
  cheerful: {
    shapes: ["circles", "rounded rectangles"],
    poses: ["open arms", "bouncy stance"],
    expressions: ["big smile", "raised cheeks"],
    accessories: ["star pin", "colorful scarf", "sticker-covered bag"]
  },
  brave: {
    shapes: ["squares", "wide rectangles"],
    poses: ["wide stance", "forward lean"],
    expressions: ["focused eyes", "bold smile"],
    accessories: ["shield", "tool belt", "hero jacket"]
  },
  shy: {
    shapes: ["circles", "small ovals"],
    poses: ["closed posture", "hands close to body"],
    expressions: ["small smile", "looking away"],
    accessories: ["oversized sweater", "book", "tiny lantern"]
  },
  mysterious: {
    shapes: ["triangles", "thin rectangles"],
    poses: ["turned shoulder", "hidden hands"],
    expressions: ["half-lidded eyes", "quiet smile"],
    accessories: ["cloak", "mask", "strange key"]
  },
  chaotic: {
    shapes: ["mixed shapes", "tilted triangles"],
    poses: ["off-balance stance", "wild gesture"],
    expressions: ["wide eyes", "crooked grin"],
    accessories: ["patched bag", "mismatched shoes", "springy gadget"]
  }
};

const themeAccessories = {
  forest: ["leaf cape", "tiny lantern", "mushroom satchel", "wooden walking stick"],
  fantasy: ["rune necklace", "small shield", "wizard hat", "map scroll"],
  school: ["sticker notebook", "oversized backpack", "lucky pencil", "club badge"],
  space: ["bubble helmet", "star boots", "tool wristband", "alien pet"],
  creature: ["tail charm", "shell backpack", "glowing spots", "little horns"]
};

const state = loadState();

function defaultState() {
  return {
    completedLessons: [],
    practiceCount: 0,
    skillScores: {
      shapes: 0,
      poses: 0,
      faces: 0,
      outfits: 0,
      personality: 0,
      storytelling: 0
    },
    characters: [],
    lastPrompt: null
  };
}

function loadState() {
  try {
    return { ...defaultState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function weightedPick(valuesByDifficulty, difficulty) {
  const pool = valuesByDifficulty[difficulty] || valuesByDifficulty.easy;
  return pick(pool);
}

function generatePrompt(theme, mood, difficulty) {
  const rules = traitRules[mood];
  const shape = pick(rules.shapes);
  const accessory = pick(themeAccessories[theme]);
  const pose = pick(rules.poses);
  const expression = pick(rules.expressions);

  const detail = {
    easy: "Use only three big shapes before adding details.",
    medium: "Add a simple outfit that shows their role.",
    challenge: "Draw a mini character sheet with a pose, face close-up, palette, and item."
  }[difficulty];

  const prompt = `Draw a ${mood} ${theme} character using ${shape}, a ${pose}, ${expression}, and a ${accessory}. ${detail}`;

  const steps = [
    `Start with ${shape}.`,
    `Block in a ${pose}.`,
    `Add ${expression}.`,
    `Include the ${accessory} as the signature item.`,
    "Circle the strongest part of your design when finished."
  ];

  return { prompt, steps, skill: difficulty === "easy" ? "shapes" : difficulty === "medium" ? "outfits" : "storytelling" };
}

function recommendNextSkill() {
  const entries = Object.entries(state.skillScores);
  entries.sort((a, b) => a[1] - b[1]);
  const [skill, score] = entries[0];
  const lesson = lessons.find(item => item.skill === skill);
  if (!lesson) return "Try another 10-minute practice prompt.";
  return `Practice ${lesson.title} next. Your ${skill} score is ${score}, so this will round out your character-building skills.`;
}

function setView(viewId) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === viewId));
  document.querySelectorAll("[data-view]").forEach(btn => btn.classList.toggle("active", btn.dataset.view === viewId));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderLessons() {
  const list = document.querySelector("#lessonList");
  const template = document.querySelector("#lessonTemplate");
  list.innerHTML = "";

  lessons.forEach((lesson, index) => {
    const node = template.content.cloneNode(true);
    const card = node.querySelector(".lesson-card");
    const done = state.completedLessons.includes(lesson.id);
    card.classList.toggle("completed", done);
    node.querySelector(".lesson-number").textContent = index + 1;
    node.querySelector("h3").textContent = lesson.title;
    node.querySelector("p").textContent = lesson.description;
    const button = node.querySelector("button");
    button.textContent = done ? "Completed ✓" : "Complete Lesson";
    button.addEventListener("click", () => completeLesson(lesson));
    list.appendChild(node);
  });
}

function completeLesson(lesson) {
  if (!state.completedLessons.includes(lesson.id)) {
    state.completedLessons.push(lesson.id);
    state.skillScores[lesson.skill] += 2;
  }
  saveState();
  renderAll();
}

function renderHome() {
  const percent = Math.round((state.completedLessons.length / lessons.length) * 100);
  document.querySelector("#progressRing").textContent = `${percent}%`;
  document.querySelector("#progressSummary").textContent = `${state.completedLessons.length} of ${lessons.length} lessons completed.`;
  document.querySelector("#savedCount").textContent = state.characters.length;

  const latestLesson = lessons.find(lesson => state.completedLessons.includes(lesson.id));
  document.querySelector("#coachTip").textContent = latestLesson ? latestLesson.tip : "Start with Shape Basics. Use one circle, one square, and one triangle to invent a character.";
}

function renderPrompt() {
  if (!state.lastPrompt) return;
  document.querySelector("#promptOutput").textContent = state.lastPrompt.prompt;
  const steps = document.querySelector("#promptSteps");
  steps.innerHTML = state.lastPrompt.steps.map(step => `<li>${step}</li>`).join("");
}

function renderAdvice() {
  const trait = document.querySelector("#charTrait").value;
  const rules = traitRules[trait];
  const advice = [
    ...rules.shapes.map(item => `Shape: ${item}`),
    ...rules.poses.map(item => `Pose: ${item}`),
    ...rules.expressions.map(item => `Face: ${item}`),
    ...rules.accessories.map(item => `Item: ${item}`)
  ];

  document.querySelector("#designAdvice").innerHTML = advice.map(item => `<span class="advice-pill">${item}</span>`).join("");
}

function renderCharacters() {
  const list = document.querySelector("#characterList");
  if (!state.characters.length) {
    list.innerHTML = `<p class="card">No saved characters yet. Create one in the builder.</p>`;
    return;
  }

  list.innerHTML = state.characters.map(character => `
    <article class="character-card">
      <h3>${escapeHtml(character.name)}</h3>
      <p><strong>Role:</strong> ${escapeHtml(character.role || "Unknown")}</p>
      <p><strong>Trait:</strong> ${escapeHtml(character.trait)}</p>
      <p><strong>Design:</strong> Use ${escapeHtml(character.shapes.join(", "))}, a ${escapeHtml(character.pose)}, and ${escapeHtml(character.accessory)}.</p>
      <p><strong>Story:</strong> ${escapeHtml(character.story || "No story note yet.")}</p>
      <button class="ghost-btn danger" data-delete="${character.id}">Delete</button>
    </article>
  `).join("");

  list.querySelectorAll("[data-delete]").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.delete;
      state.characters = state.characters.filter(character => character.id !== id);
      saveState();
      renderAll();
    });
  });
}

function renderProgress() {
  document.querySelector("#nextStep").textContent = recommendNextSkill();
  const max = Math.max(6, ...Object.values(state.skillScores));
  document.querySelector("#skillBars").innerHTML = Object.entries(state.skillScores).map(([skill, score]) => {
    const width = Math.min(100, Math.round((score / max) * 100));
    return `
      <div class="skill-row">
        <div class="skill-top"><span>${skill}</span><span>${score}</span></div>
        <div class="meter"><span style="width:${width}%"></span></div>
      </div>
    `;
  }).join("");
}

function renderAll() {
  renderHome();
  renderLessons();
  renderPrompt();
  renderAdvice();
  renderCharacters();
  renderProgress();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

document.querySelectorAll("[data-jump]").forEach(button => {
  button.addEventListener("click", () => setView(button.dataset.jump));
});

document.querySelector("#promptForm").addEventListener("submit", event => {
  event.preventDefault();
  const theme = document.querySelector("#themeSelect").value;
  const mood = document.querySelector("#moodSelect").value;
  const difficulty = document.querySelector("#difficultySelect").value;
  state.lastPrompt = generatePrompt(theme, mood, difficulty);
  saveState();
  renderPrompt();
});

document.querySelector("#completePracticeBtn").addEventListener("click", () => {
  if (!state.lastPrompt) {
    state.lastPrompt = generatePrompt("forest", "cheerful", "easy");
  }
  state.practiceCount += 1;
  state.skillScores[state.lastPrompt.skill] += 1;
  saveState();
  renderAll();
  setView("progress");
});

document.querySelector("#charTrait").addEventListener("change", renderAdvice);

document.querySelector("#characterForm").addEventListener("submit", event => {
  event.preventDefault();
  const trait = document.querySelector("#charTrait").value;
  const rules = traitRules[trait];

  const character = {
    id: crypto.randomUUID ? crypto.randomUUID() : `char_${Date.now()}`,
    name: document.querySelector("#charName").value.trim(),
    role: document.querySelector("#charRole").value.trim(),
    trait,
    shapes: rules.shapes,
    pose: pick(rules.poses),
    accessory: pick(rules.accessories),
    story: document.querySelector("#charStory").value.trim(),
    createdAt: new Date().toISOString()
  };

  state.characters.unshift(character);
  state.skillScores.personality += 1;
  state.skillScores.storytelling += 1;
  saveState();
  event.target.reset();
  renderAll();
});

document.querySelector("#resetProgressBtn").addEventListener("click", () => {
  const keepCharacters = state.characters;
  Object.assign(state, defaultState(), { characters: keepCharacters });
  saveState();
  renderAll();
});

window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);

function updateConnection() {
  const chip = document.querySelector("#offlineChip");
  chip.textContent = navigator.onLine ? "Online and ready" : "Offline mode";
}

let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  document.querySelector("#installBtn").hidden = false;
});

document.querySelector("#installBtn").addEventListener("click", async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.querySelector("#installBtn").hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js");
  });
}

updateConnection();
renderAll();
