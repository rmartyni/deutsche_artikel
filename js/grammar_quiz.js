// Fill-the-gap engine for the grammar exercises: possessive pronouns
// (js/possessiv.js), "es gibt" with ein/kein (js/esgibt.js), personal
// pronouns in the dative (js/dativ.js) and modal verbs (js/modalverben.js).
// The first two decline alike, so the correct form is the stem (from the
// person, or the item's own stem "w") plus the ending for the case of the
// round and the gender of the noun. Other exercises store the correct answer
// with each sentence (a), chosen from fixed options: the same for every
// sentence ("options" of the exercise) or its own (o).
(() => {
  const quizId = document.querySelector("[data-grammar]").dataset.grammar;
  const quiz = window.GRAMMAR[quizId];

  const STEMS = {
    "ich": "mein", "du": "dein", "er": "sein", "sie (Sg.)": "ihr",
    "wir": "unser", "ihr": "euer", "Sie": "Ihr", "sie (Pl.)": "ihr",
  };
  const ENDINGS = {
    nom: { m: "", f: "e", n: "", pl: "e" },
    akk: { m: "en", f: "e", n: "", pl: "e" },
    dat: { m: "em", f: "er", n: "em", pl: "en" },
  };
  // Endings on the answer buttons, in order: mein, meine, meinen, meinem,
  // meiner. An exercise with fewer cases can list fewer.
  const ENDING_CHOICES = quiz.choices || ["", "e", "en", "em", "er"];
  const CASES = { nom: "Nominativ", akk: "Akkusativ", dat: "Dativ" };
  const GENDERS = { m: "maskulin", f: "feminin", n: "neutral", pl: "Plural" };

  // Fixed options are shown on the buttons as they are.
  const isFixed = (it) => Boolean(it.o || quiz.options);
  const choicesOf = (it) => it.o || quiz.options || ENDING_CHOICES;

  // Every sentence keeps the case and name of its round, also in "Alle".
  const ROUNDS = quiz.rounds.map((r) => ({
    name: r.name,
    items: r.items.map((it) => ({ ...it, c: r.case, rn: r.name })),
  }));
  const OPTIONS = ROUNDS.length > 1
    ? [...ROUNDS, { name: quiz.allName || "Alle Fälle", items: ROUNDS.flatMap((r) => r.items) }]
    : ROUNDS;

  const ROUND_KEY = `${quizId}:round`;

  const $ = (id) => document.getElementById(id);
  let buttons = [];
  let choices = []; // answers of the current sentence, one per button

  let round = 0;
  try {
    const saved = Number(localStorage.getItem(ROUND_KEY));
    if (OPTIONS[saved]) round = saved;
  } catch (e) {}

  let hints = true;
  try {
    hints = localStorage.getItem("hints") !== "off";
  } catch (e) {}
  $("hints").checked = hints;

  const LANGS = ["pl", "en"];
  let lang = (() => {
    const fromHash = location.hash.slice(1);
    if (LANGS.includes(fromHash)) return fromHash;
    try {
      const saved = localStorage.getItem("lang");
      if (LANGS.includes(saved)) return saved;
    } catch (e) {}
    const browser = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    return /^pl\b/i.test(browser) ? "pl" : "en";
  })();

  let deck = [];
  let pos = 0;
  let correct = 0;
  let answered = 0;
  let streak = 0;
  let mistakes = new Map();
  let locked = false;
  let nextTimer = null;
  let fixing = null; // after a mistake: the choice that must be made to go on
  let last = null;
  let view = "quiz"; // "quiz" or "table"

  const stemOf = (it) => (it.p ? STEMS[it.p] : it.w);

  // The word for a button: a fixed option, or stem + ending. euer drops its
  // second e before an ending: eure, euren, eurem, eurer.
  function form(it, choice) {
    let word = choice;
    if (!isFixed(it)) {
      const stem = stemOf(it);
      word = choice && stem === "euer" ? `eur${choice}` : stem + choice;
    }
    return it.s.startsWith("___") ? word[0].toUpperCase() + word.slice(1) : word;
  }

  const rightOf = (it) => (isFixed(it) ? it.a : ENDINGS[it.c][it.g]);

  function rule(it) {
    if (it.why) return it.why;
    if (isFixed(it)) return `${CASES[it.c]} · ${it.p} → ${it.a}`;
    const e = rightOf(it);
    return `${CASES[it.c]} · ${GENDERS[it.g]} → ${e ? `-${e}` : "ohne Endung"}`;
  }

  // The sentence with the gap either empty or filled with the given word.
  function renderSentence(el, it, word) {
    el.innerHTML = "";
    const [before, after] = it.s.split("___");
    const gap = document.createElement("span");
    gap.className = word ? `gap filled g-${it.g || "none"}` : "gap";
    gap.textContent = word || "   ";
    el.append(before, gap, after);
  }

  // One button per choice; rebuilt only when the number of choices changes.
  function renderButtons(it) {
    choices = choicesOf(it);
    const box = $("answers");
    if (buttons.length !== choices.length) {
      box.innerHTML = "";
      box.dataset.n = choices.length;
      buttons = choices.map((_, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.addEventListener("click", () => answer(choices[i]));
        box.append(b);
        return b;
      });
    }
    buttons.forEach((b, i) => {
      b.disabled = false;
      b.classList.remove("is-correct", "is-wrong", "g-m", "g-f", "g-n", "g-pl", "g-none");
      b.textContent = form(it, choices[i]);
    });
  }

  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    // Do not start a new round with the sentence the previous one ended with.
    if (a.length > 1 && a[0] === last) [a[0], a[1]] = [a[1], a[0]];
    return a;
  }

  function renderSets() {
    const nav = $("sets");
    nav.innerHTML = "";
    OPTIONS.forEach((r, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.id = `set-${i}`;
      b.setAttribute("aria-pressed", String(i === round));
      b.innerHTML = `${r.name} <span class="count">· ${r.items.length}</span>`;
      b.addEventListener("click", () => selectRound(i));
      nav.append(b);
    });
  }

  function selectRound(i) {
    if (i === round && $("summary").hidden) return;
    clearTimeout(nextTimer);
    round = i;
    try { localStorage.setItem(ROUND_KEY, String(i)); } catch (e) {}
    correct = 0;
    answered = 0;
    streak = 0;
    $("score").textContent = "0 / 0";
    $("streak").textContent = "0";
    renderSets();
    newRound();
    renderTable();
  }

  function newRound() {
    deck = shuffle(OPTIONS[round].items);
    pos = 0;
    mistakes = new Map();
    $("summary").hidden = true;
    $("quiz").hidden = false;
    show();
  }

  // An empty translation shows nothing, with no fallback to another language.
  function renderGloss(it) {
    $("gloss").lang = lang;
    $("gloss").textContent = it[lang] || "";
  }

  function renderLangs() {
    for (const b of document.querySelectorAll("#langs button")) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    }
  }

  // With hints off, the picture, case and translation appear only after answering.
  function updateHints() {
    document.querySelector(".sign").classList.toggle("hide-hints", !hints && !locked);
  }

  function show() {
    const it = deck[pos];
    locked = false;
    fixing = null;
    $("pic").textContent = it.e;
    $("pic").hidden = !it.e;
    // The line above the sentence: the sentence's own hint (h, e.g. the verb
    // to conjugate), or the person when the options are fixed pronouns.
    // Possessive pronouns show only the case: the buttons already give the
    // stem. Without hint and person (es gibt) the line is left out.
    const hint = it.h || (quiz.options ? it.p : "");
    $("person").textContent = hint;
    $("case").textContent = CASES[it.c] || "";
    $("person").parentElement.hidden = !hint && !(it.p && it.c);
    renderSentence($("sentence"), it);
    renderGloss(it);
    updateHints();
    renderButtons(it);
    $("feedback").className = "feedback";
    $("feedback").innerHTML = `<span class="hint">Wähle die richtige Form<span class="kbd-only"> oder drücke 1 bis ${choices.length}</span>.</span>`;
    $("round-info").textContent = `Satz ${pos + 1} von ${deck.length}`;
    $("bar").style.width = `${(pos / deck.length) * 100}%`;
  }

  function answer(choice) {
    if (locked) {
      // After a mistake only the correct form moves on to the next sentence.
      if (fixing !== null && choice === fixing) next();
      return;
    }
    locked = true;
    const it = deck[pos];
    const right = rightOf(it);
    const word = form(it, right);
    const ok = choice === right;
    answered++;

    buttons.forEach((b, i) => {
      b.disabled = true;
      if (choices[i] === right) b.classList.add("is-correct", `g-${it.g || "none"}`);
      else if (choices[i] === choice) b.classList.add("is-wrong");
    });

    renderSentence($("sentence"), it, word);
    updateHints();
    const fb = $("feedback");
    if (ok) {
      correct++;
      streak++;
      fb.className = "feedback ok";
      fb.textContent = `Richtig: ${word} (${rule(it)})`;
      nextTimer = setTimeout(next, 900);
    } else {
      streak = 0;
      mistakes.set(it, (mistakes.get(it) || 0) + 1);
      requeue(it);
      // The correct form stays clickable; pressing it moves on.
      fixing = right;
      buttons.forEach((b, i) => { b.disabled = choices[i] !== right; });
      fb.className = "feedback bad";
      fb.textContent = `Falsch. Richtig ist: ${word} (${rule(it)}). Drücke „${word}“, um weiterzumachen. Der Satz kommt noch zweimal.`;
    }
    last = it;
    $("score").textContent = `${correct} / ${answered}`;
    $("streak").textContent = streak;
  }

  // After a mistake the sentence comes back twice in the same round: 2-4
  // sentences later and again 3-5 after that or at the end if fewer are left.
  function requeue(it) {
    let at = pos;
    for (let i = 0; i < 2; i++) {
      const remaining = deck.length - at - 1;
      const gap = Math.min(remaining, (i === 0 ? 2 : 3) + Math.floor(Math.random() * 3));
      at += 1 + gap;
      deck.splice(at, 0, it);
    }
  }

  function next() {
    if (!locked) return;
    clearTimeout(nextTimer);
    fixing = null;
    pos++;
    if (pos < deck.length) show();
    else finishRound();
  }

  function finishRound() {
    locked = true;
    $("bar").style.width = "100%";
    $("quiz").hidden = true;
    $("summary").hidden = false;
    const n = OPTIONS[round].items.length;
    const good = n - mistakes.size;
    const name = OPTIONS[round].name;
    $("summary-title").textContent = mistakes.size
      ? `${name}: ${good} von ${n} beim ersten Versuch`
      : `${name} ohne Fehler: ${n} von ${n}`;
    const body = $("summary-body");
    body.innerHTML = "";
    if (mistakes.size) {
      const p = document.createElement("p");
      p.style.margin = "0";
      p.textContent = "Zum Wiederholen:";
      const ul = document.createElement("ul");
      for (const [it, count] of mistakes) {
        const li = document.createElement("li");
        const s = document.createElement("span");
        s.lang = "de";
        renderSentence(s, it, form(it, rightOf(it)));
        const note = document.createElement("span");
        note.style.color = "var(--muted)";
        note.textContent = ` (${rule(it)}; ${count} Fehler)`;
        li.append(s, note);
        ul.append(li);
      }
      body.append(p, ul);
    }
    $("round-info").textContent = `${name}: ${n} Sätze`;
    $("btn-restart").focus();
  }

  // A table given by the exercise (quiz.table: head and rows; a cell is a
  // string or {t, hl} with hl for a highlighted form). Other pages have their
  // table as static HTML.
  function renderFixedTable() {
    const box = $("fixed-table");
    if (!box || !quiz.table) return;
    const table = document.createElement("table");
    table.className = "endings conj";
    table.lang = "de";
    const head = table.createTHead().insertRow();
    for (const h of quiz.table.head) {
      const th = document.createElement("th");
      th.textContent = h;
      head.append(th);
    }
    const body = table.createTBody();
    for (const row of quiz.table.rows) {
      const tr = body.insertRow();
      row.forEach((cell, i) => {
        const td = document.createElement(i === 0 ? "th" : "td");
        const text = typeof cell === "string" ? cell : cell.t;
        if (cell.hl) {
          const b = document.createElement("b");
          b.textContent = text;
          td.append(b);
        } else {
          td.textContent = text;
        }
        tr.append(td);
      });
    }
    box.append(table);
  }

  // The sentences of the selected round with the answers filled in,
  // grouped by the round they come from.
  function renderTable() {
    const r = OPTIONS[round];
    $("table-title").textContent = `${r.name} · ${r.items.length} Sätze`;
    const container = $("sentences");
    container.innerHTML = "";
    for (const name of ROUNDS.map((x) => x.name)) {
      const items = r.items.filter((it) => it.rn === name);
      if (!items.length) continue;

      const group = document.createElement("section");
      group.className = "group";
      const title = document.createElement("h3");
      title.className = "group-title";
      title.innerHTML = `${name} <span class="count">${items.length}</span>`;
      const list = document.createElement("ul");
      list.className = "words";
      for (const it of items) {
        const li = document.createElement("li");
        const s = document.createElement("span");
        s.className = "word sentence-row";
        s.lang = "de";
        renderSentence(s, it, form(it, rightOf(it)));
        const tr = document.createElement("span");
        tr.className = "word-tr";
        tr.lang = lang;
        tr.textContent = it[lang] || "";
        li.append(s, tr);
        list.append(li);
      }
      group.append(title, list);
      container.append(group);
    }
  }

  function setView(v) {
    view = v;
    $("practice").hidden = v !== "quiz";
    $("table").hidden = v !== "table";
    for (const b of document.querySelectorAll(".views button")) {
      b.setAttribute("aria-pressed", String(b.dataset.view === v));
    }
    if (v === "table") renderTable();
  }

  $("btn-restart").addEventListener("click", newRound);
  $("hints").addEventListener("change", (e) => {
    hints = e.target.checked;
    try { localStorage.setItem("hints", hints ? "on" : "off"); } catch (err) {}
    updateHints();
  });
  for (const b of document.querySelectorAll("#langs button")) {
    b.addEventListener("click", () => {
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (err) {}
      renderLangs();
      if (deck[pos]) renderGloss(deck[pos]);
      if (view === "table") renderTable();
    });
  }
  for (const b of document.querySelectorAll(".views button")) {
    b.addEventListener("click", () => setView(b.dataset.view));
  }
  renderLangs();
  renderSets();
  renderFixedTable();

  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || view !== "quiz") return;
    const i = Number(e.key) - 1;
    if (!$("quiz").hidden && i >= 0 && i < choices.length) {
      e.preventDefault();
      answer(choices[i]);
    } else if (e.key === "Enter" && !$("quiz").hidden && locked && fixing === null) {
      e.preventDefault();
      next();
    }
  });

  newRound();
})();
