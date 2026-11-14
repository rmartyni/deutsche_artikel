// Sentences for the modal verb exercise (modalverben.html). Each sentence
// names its verb v and person p; the answer, the buttons and the rule shown
// after answering are built from the conjugation table FORMS below.
//   Konjugation: the verb is given, choose its form (kann, kannst, können, könnt).
//   Welches Verb?: choose the verb that fits, all seven in the person's form.
(() => {
  const PERSONS = ["ich", "du", "er", "wir", "ihr", "sie"];
  const PERSON_NAMES = ["ich", "du", "er / sie / es", "wir", "ihr", "sie / Sie"];
  const FORMS = {
    "können": ["kann", "kannst", "kann", "können", "könnt", "können"],
    "müssen": ["muss", "musst", "muss", "müssen", "müsst", "müssen"],
    "wollen": ["will", "willst", "will", "wollen", "wollt", "wollen"],
    "dürfen": ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"],
    "sollen": ["soll", "sollst", "soll", "sollen", "sollt", "sollen"],
    "möchten": ["möchte", "möchtest", "möchte", "möchten", "möchtet", "möchten"],
    "mögen": ["mag", "magst", "mag", "mögen", "mögt", "mögen"],
  };
  const VERBS = Object.keys(FORMS);
  const MEANINGS = {
    "können": "Fähigkeit oder Möglichkeit",
    "müssen": "Pflicht, Notwendigkeit",
    "wollen": "Wille, Plan",
    "dürfen": "Erlaubnis (nicht dürfen: Verbot)",
    "sollen": "Auftrag oder Rat von jemand anderem",
    "möchten": "höflicher Wunsch",
    "mögen": "gern haben",
  };

  // Konjugation: the four different forms of the verb (ich = er, wir = sie).
  function conjugate(it) {
    const f = FORMS[it.v];
    const i = PERSONS.indexOf(it.p);
    return { ...it, h: it.v, a: f[i], o: [f[0], f[1], f[3], f[4]], why: `${it.v} · ${PERSON_NAMES[i]} → ${f[i]}` };
  }

  // Welches Verb?: every verb in the form for the sentence's person.
  function choose(it) {
    const i = PERSONS.indexOf(it.p);
    return { ...it, a: FORMS[it.v][i], o: VERBS.map((v) => FORMS[v][i]), why: `${it.v}: ${MEANINGS[it.v]}` };
  }

  // Singular forms whose vowel differs from the infinitive (kann ← können).
  const changed = (v, form, i) => i < 3 && form.slice(0, 2) !== v.slice(0, 2);

  window.GRAMMAR = window.GRAMMAR || {};
  window.GRAMMAR.modal = {
    title: "Modalverben",
    page: "modalverben.html",
    emoji: "💪",
    description: "können, müssen, wollen …",
    info: "2 Runden",
    allName: "Alle Sätze",
    table: {
      head: ["", ...VERBS],
      rows: PERSONS.map((p, i) => [
        PERSON_NAMES[i],
        ...VERBS.map((v) => ({ t: FORMS[v][i], hl: changed(v, FORMS[v][i], i) })),
      ]),
    },
    rounds: [
      {
        name: "Konjugation",
        items: [
          { v: "können", p: "ich", s: "Ich ___ gut schwimmen.", e: "🏊", pl: "Umiem dobrze pływać.", en: "I can swim well." },
          { v: "können", p: "du", s: "___ du mir helfen?", e: "🙋", pl: "Możesz mi pomóc?", en: "Can you help me?" },
          { v: "müssen", p: "er", s: "Er ___ heute lange arbeiten.", e: "💼", pl: "On musi dziś długo pracować.", en: "He has to work late today." },
          { v: "müssen", p: "wir", s: "Wir ___ jetzt nach Hause gehen.", e: "🏠", pl: "Musimy teraz iść do domu.", en: "We have to go home now." },
          { v: "wollen", p: "du", s: "Was ___ du am Wochenende machen?", e: "📅", pl: "Co chcesz robić w weekend?", en: "What do you want to do at the weekend?" },
          { v: "wollen", p: "ihr", s: "___ ihr ins Kino gehen?", e: "🎬", pl: "Chcecie iść do kina?", en: "Do you want to go to the cinema?" },
          { v: "dürfen", p: "ich", s: "___ ich hier parken?", e: "🅿️", pl: "Czy mogę tu zaparkować?", en: "May I park here?" },
          { v: "dürfen", p: "sie", s: "Die Kinder ___ heute lange fernsehen.", e: "📺", pl: "Dzieci mogą dziś długo oglądać telewizję.", en: "The children are allowed to watch TV late today." },
          { v: "sollen", p: "ich", s: "Der Arzt sagt, ich ___ viel Wasser trinken.", e: "💧", pl: "Lekarz mówi, że mam pić dużo wody.", en: "The doctor says I should drink a lot of water." },
          { v: "sollen", p: "ihr", s: "Ihr ___ eure Hausaufgaben machen.", e: "📚", pl: "Macie odrobić zadanie domowe.", en: "You are supposed to do your homework." },
          { v: "möchten", p: "ich", s: "Ich ___ einen Kaffee trinken.", e: "☕", pl: "Chciał(a)bym wypić kawę.", en: "I would like to drink a coffee." },
          { v: "möchten", p: "sie", s: "Was ___ Sie bestellen?", e: "🍽️", pl: "Co chciałby Pan / chciałaby Pani zamówić?", en: "What would you like to order?" },
          { v: "mögen", p: "du", s: "___ du Katzen?", e: "🐈", pl: "Lubisz koty?", en: "Do you like cats?" },
          { v: "mögen", p: "er", s: "Er ___ keine Tomaten.", e: "🍅", pl: "On nie lubi pomidorów.", en: "He doesn't like tomatoes." },
        ].map(conjugate),
      },
      {
        name: "Welches Verb?",
        items: [
          { v: "dürfen", p: "er", s: "Hier ___ man nicht rauchen.", e: "🚭", pl: "Tu nie wolno palić.", en: "You mustn't smoke here." },
          { v: "müssen", p: "ich", s: "Ich habe Kopfschmerzen. Ich ___ eine Tablette nehmen.", e: "💊", pl: "Boli mnie głowa. Muszę wziąć tabletkę.", en: "I have a headache. I have to take a tablet." },
          { v: "können", p: "er", s: "Mein Bruder ___ sehr gut Gitarre spielen.", e: "🎸", pl: "Mój brat umie bardzo dobrze grać na gitarze.", en: "My brother can play the guitar very well." },
          { v: "möchten", p: "ich", s: "Ich ___ bitte ein Glas Wasser.", e: "🥛", pl: "Poproszę szklankę wody.", en: "I would like a glass of water, please." },
          { v: "mögen", p: "ich", s: "Ich ___ Schokolade sehr gern.", e: "🍫", pl: "Bardzo lubię czekoladę.", en: "I like chocolate very much." },
          { v: "wollen", p: "er", s: "Tom ___ Pilot werden.", e: "✈️", pl: "Tom chce zostać pilotem.", en: "Tom wants to become a pilot." },
          { v: "sollen", p: "wir", s: "Der Lehrer sagt, wir ___ leise sein.", e: "🤫", pl: "Nauczyciel mówi, że mamy być cicho.", en: "The teacher says we should be quiet." },
          { v: "dürfen", p: "ich", s: "Mama, ___ ich heute zu Anna gehen?", e: "🙏", pl: "Mamo, czy mogę dziś iść do Anny?", en: "Mum, may I go to Anna's today?" },
          { v: "können", p: "du", s: "___ du schwimmen?", e: "🏊", pl: "Umiesz pływać?", en: "Can you swim?" },
          { v: "müssen", p: "er", s: "Im Bus ___ man eine Fahrkarte haben.", e: "🚌", pl: "W autobusie trzeba mieć bilet.", en: "On the bus you have to have a ticket." },
          { v: "möchten", p: "ihr", s: "Was ___ ihr trinken? – Einen Tee, bitte.", e: "☕", pl: "Czego się napijecie? – Herbaty, proszę.", en: "What would you like to drink? – A tea, please." },
          { v: "mögen", p: "du", s: "___ du Hunde? – Ja, sehr!", e: "🐕", pl: "Lubisz psy? – Tak, bardzo!", en: "Do you like dogs? – Yes, very much!" },
        ].map(choose),
      },
    ],
  };
})();
