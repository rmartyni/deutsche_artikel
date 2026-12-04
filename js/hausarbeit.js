// Sentences for the household chores exercise (hausarbeit.html), run by
// js/grammar_quiz.js. Each sentence has its own answers: a is the right one,
// o the others (the buttons are shown in alphabetical order).
//   Verben: the verb that fits the noun (nonsense alternatives).
//   Trennbare Verben: the prefix at the end of the sentence.
//   Artikel: the article in the accusative; g is the noun's gender.
(() => {
  const PREFIXES = ["ab", "auf", "aus", "ein", "raus", "sauber"];
  const ARTICLE_RULES = {
    m: "maskulin: der → den",
    f: "feminin: die bleibt die",
    n: "neutral: das bleibt das",
    pl: "Plural: die bleibt die",
  };

  const verb = ({ a, o, ...it }) => ({ ...it, a, o: [a, ...o].sort((x, y) => x.localeCompare(y, "de")) });
  const prefix = (it) => ({ ...it, o: PREFIXES, why: `${it.v}: ${it.s.replace("___", it.a)}` });
  const article = (it) => ({ ...it, o: ["das", "den", "die"], why: ARTICLE_RULES[it.g] });

  window.GRAMMAR = window.GRAMMAR || {};
  window.GRAMMAR.hausarbeit = {
    title: "Hausarbeit",
    page: "hausarbeit.html",
    emoji: "🧹",
    description: "das Bett machen, den Müll rausbringen …",
    info: "3 Runden",
    section: "wortschatz",
    allName: "Alle Sätze",
    rounds: [
      {
        name: "Verben",
        items: [
          { s: "Was ___ du gerne im Haushalt?", a: "machst", o: ["mache", "macht", "machen"], why: "du → machst", e: "🏠", pl: "Co lubisz robić w domu?", en: "What do you like doing around the house?" },
          { s: "Ich ___ das Bett.", a: "mache", o: ["koche", "gieße", "bügle"], why: "das Bett machen", e: "🛏️", pl: "Ścielę łóżko.", en: "I make the bed." },
          { s: "Ich ___ den Müll raus.", a: "bringe", o: ["koche", "bügle", "gieße"], why: "den Müll rausbringen", e: "🗑️", pl: "Wynoszę śmieci.", en: "I take the rubbish out." },
          { s: "Ich ___ die Wäsche.", a: "wasche", o: ["koche", "decke", "gieße"], why: "die Wäsche waschen", e: "🧺", pl: "Robię pranie.", en: "I do the washing." },
          { s: "Ich ___ gerne ein.", a: "kaufe", o: ["wische", "gieße", "bügle"], why: "einkaufen", e: "🛒", pl: "Lubię robić zakupy.", en: "I like shopping." },
          { s: "Ich ___ gerne Suppe.", a: "koche", o: ["wische", "bügle", "gieße"], why: "kochen", e: "🍳", pl: "Lubię gotować zupę.", en: "I like cooking soup." },
          { s: "Ich ___ die Spülmaschine aus.", a: "räume", o: ["koche", "bügle", "gieße"], why: "die Spülmaschine ausräumen", e: "🍽️", pl: "Rozładowuję zmywarkę.", en: "I empty the dishwasher." },
          { s: "Ich ___ die Küche sauber.", a: "mache", o: ["bügle", "gieße", "koche"], why: "die Küche sauber machen", e: "🧽", pl: "Sprzątam kuchnię.", en: "I clean the kitchen." },
          { s: "Ich ___ das Geschirr.", a: "spüle", o: ["bügle", "gieße", "decke"], why: "das Geschirr spülen", e: "🍽️", pl: "Zmywam naczynia.", en: "I wash the dishes." },
          { s: "Ich ___ den Boden.", a: "wische", o: ["koche", "bügle", "gieße"], why: "den Boden wischen", e: "🧹", pl: "Myję podłogę.", en: "I mop the floor." },
          { s: "Ich ___ das Bad.", a: "putze", o: ["koche", "bügle", "gieße"], why: "das Bad putzen", e: "🛁", pl: "Sprzątam łazienkę.", en: "I clean the bathroom." },
          { s: "Ich ___ die Blumen.", a: "gieße", o: ["koche", "bügle", "wische"], why: "die Blumen gießen", e: "🌷", pl: "Podlewam kwiaty.", en: "I water the flowers." },
          { s: "Ich ___ Staub.", a: "sauge", o: ["koche", "gieße", "bügle"], why: "Staub saugen", e: "🧹", pl: "Odkurzam.", en: "I do the hoovering." },
          { s: "Ich ___ die Hemden.", a: "bügle", o: ["koche", "gieße", "wische"], why: "die Hemden bügeln", e: "👔", pl: "Prasuję koszule.", en: "I iron the shirts." },
          { s: "Ich ___ den Tisch.", a: "decke", o: ["koche", "gieße", "bügle"], why: "den Tisch decken", e: "🍴", pl: "Nakrywam do stołu.", en: "I lay the table." },
          { s: "Ich ___ das Zimmer auf.", a: "räume", o: ["koche", "gieße", "bügle"], why: "das Zimmer aufräumen", e: "🧸", pl: "Sprzątam pokój.", en: "I tidy my room." },
          { s: "Nach dem Essen ___ ich ab.", a: "wasche", o: ["koche", "gieße", "bügle"], why: "abwaschen", e: "🧽", pl: "Po jedzeniu zmywam.", en: "After the meal I do the washing-up." },
        ].map(verb),
      },
      {
        name: "Trennbare Verben",
        items: [
          { v: "rausbringen", s: "Ich bringe den Müll ___.", a: "raus", e: "🗑️", pl: "Wynoszę śmieci.", en: "I take the rubbish out." },
          { v: "einkaufen", s: "Ich kaufe gerne ___.", a: "ein", e: "🛒", pl: "Lubię robić zakupy.", en: "I like shopping." },
          { v: "ausräumen", s: "Ich räume die Spülmaschine ___.", a: "aus", e: "🍽️", pl: "Rozładowuję zmywarkę.", en: "I empty the dishwasher." },
          { v: "einräumen", s: "Ich räume das Geschirr in die Spülmaschine ___.", a: "ein", e: "🍽️", pl: "Wkładam naczynia do zmywarki.", en: "I put the dishes in the dishwasher." },
          { v: "sauber machen", s: "Ich mache die Küche ___.", a: "sauber", e: "🧽", pl: "Sprzątam kuchnię.", en: "I clean the kitchen." },
          { v: "aufräumen", s: "Ich räume das Zimmer ___.", a: "auf", e: "🧸", pl: "Sprzątam pokój.", en: "I tidy my room." },
          { v: "abwaschen", s: "Nach dem Essen wasche ich ___.", a: "ab", e: "🧽", pl: "Po jedzeniu zmywam.", en: "After the meal I do the washing-up." },
        ].map(prefix),
      },
      {
        name: "Artikel",
        items: [
          { s: "Ich mache ___ Bett.", a: "das", g: "n", e: "🛏️", pl: "Ścielę łóżko.", en: "I make the bed." },
          { s: "Ich bringe ___ Müll raus.", a: "den", g: "m", e: "🗑️", pl: "Wynoszę śmieci.", en: "I take the rubbish out." },
          { s: "Ich wasche ___ Wäsche.", a: "die", g: "f", e: "🧺", pl: "Robię pranie.", en: "I do the washing." },
          { s: "Ich räume ___ Spülmaschine aus.", a: "die", g: "f", e: "🍽️", pl: "Rozładowuję zmywarkę.", en: "I empty the dishwasher." },
          { s: "Ich mache ___ Küche sauber.", a: "die", g: "f", e: "🧽", pl: "Sprzątam kuchnię.", en: "I clean the kitchen." },
          { s: "Ich spüle ___ Geschirr.", a: "das", g: "n", e: "🍽️", pl: "Zmywam naczynia.", en: "I wash the dishes." },
          { s: "Ich wische ___ Boden.", a: "den", g: "m", e: "🧹", pl: "Myję podłogę.", en: "I mop the floor." },
          { s: "Ich putze ___ Bad.", a: "das", g: "n", e: "🛁", pl: "Sprzątam łazienkę.", en: "I clean the bathroom." },
          { s: "Ich gieße ___ Blumen.", a: "die", g: "pl", e: "🌷", pl: "Podlewam kwiaty.", en: "I water the flowers." },
          { s: "Ich bügle ___ Hemden.", a: "die", g: "pl", e: "👔", pl: "Prasuję koszule.", en: "I iron the shirts." },
          { s: "Ich decke ___ Tisch.", a: "den", g: "m", e: "🍴", pl: "Nakrywam do stołu.", en: "I lay the table." },
          { s: "Ich räume ___ Zimmer auf.", a: "das", g: "n", e: "🧸", pl: "Sprzątam pokój.", en: "I tidy my room." },
        ].map(article),
      },
    ],
  };
})();
