// Sentences for the dative personal pronoun exercise (dativpronomen.html).
// Unlike js/possessiv.js the answer is stored with each sentence (a), one of
// the fixed options below; the person p is shown as a hint.
window.GRAMMAR = window.GRAMMAR || {};
window.GRAMMAR.dativ = {
  title: "Personalpronomen",
  page: "dativpronomen.html",
  emoji: "🤝",
  description: "mir, dir, ihm …",
  info: "Dativ",
  options: ["mir", "dir", "ihm", "ihr", "uns", "euch", "ihnen", "Ihnen"],
  rounds: [
    {
      name: "Dativ",
      case: "dat",
      items: [
        { p: "ich", a: "mir", s: "Kannst du ___ helfen?", e: "🙋", pl: "Możesz mi pomóc?", en: "Can you help me?" },
        { p: "ich", a: "mir", s: "Das Fahrrad gehört ___.", e: "🚲", pl: "Ten rower należy do mnie.", en: "The bike belongs to me." },
        { p: "du", a: "dir", s: "Wie geht es ___?", e: "👋", pl: "Jak się masz?", en: "How are you? (informal)" },
        { p: "du", a: "dir", s: "Ich gebe ___ das Buch.", e: "📕", pl: "Daję ci książkę.", en: "I'm giving you the book." },
        { p: "er", a: "ihm", s: "Das ist mein Vater. Ich helfe ___.", e: "👨", pl: "To jest mój tata. Pomagam mu.", en: "That's my father. I help him." },
        { p: "er", a: "ihm", s: "Der Hund gehört ___.", e: "🐕", pl: "Ten pies należy do niego.", en: "The dog belongs to him." },
        { p: "sie (Sg.)", a: "ihr", s: "Die Jacke gefällt ___.", e: "", pl: "Ta kurtka jej się podoba.", en: "She likes the jacket." },
        { p: "sie (Sg.)", a: "ihr", s: "Ich schenke ___ eine Uhr.", e: "⌚", pl: "Daruję jej zegarek.", en: "I'm giving her a watch." },
        { p: "wir", a: "uns", s: "Das Essen schmeckt ___ sehr gut.", e: "🍽️", pl: "Jedzenie bardzo nam smakuje.", en: "We really like the food." },
        { p: "wir", a: "uns", s: "Kommst du mit ___ ins Kino?", e: "🎬", pl: "Pójdziesz z nami do kina?", en: "Are you coming to the cinema with us?" },
        { p: "ihr", a: "euch", s: "Gehört das Auto ___?", e: "🚗", pl: "Czy ten samochód należy do was?", en: "Is this car yours?" },
        { p: "ihr", a: "euch", s: "Ich danke ___!", e: "🙏", pl: "Dziękuję wam!", en: "Thank you (all)!" },
        { p: "sie (Pl.)", a: "ihnen", s: "Meine Eltern wohnen in Berlin. Ich schreibe ___ oft.", e: "👫", pl: "Moi rodzice mieszkają w Berlinie. Często do nich piszę.", en: "My parents live in Berlin. I often write to them." },
        { p: "sie (Pl.)", a: "ihnen", s: "Die Kinder haben Hunger. Ich gebe ___ Äpfel.", e: "🍎", pl: "Dzieci są głodne. Daję im jabłka.", en: "The children are hungry. I'm giving them apples." },
        { p: "Sie", a: "Ihnen", s: "Kann ich ___ helfen?", e: "🙋", pl: "Czy mogę Panu/Pani pomóc?", en: "Can I help you?" },
        { p: "Sie", a: "Ihnen", s: "Wie geht es ___?", e: "👋", pl: "Jak się Pan/Pani miewa?", en: "How are you? (formal)" },
      ],
    },
  ],
};
