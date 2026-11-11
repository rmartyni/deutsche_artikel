// Sentences for the "es gibt" exercise (esgibt.html). As in js/possessiv.js,
// the gap ___ is filled by js/grammar_quiz.js: es gibt takes the accusative,
// so the form is the stem w ("ein" or "kein") plus the accusative ending
// for the gender g of the noun n.
window.GRAMMAR = window.GRAMMAR || {};
window.GRAMMAR.esgibt = {
  title: "Es gibt",
  page: "esgibt.html",
  emoji: "📍",
  description: "ein, eine, einen · kein …",
  info: "Akkusativ",
  choices: ["", "e", "en"],
  rounds: [
    {
      name: "Akkusativ",
      case: "akk",
      items: [
        { w: "ein", s: "In meiner Stadt gibt es ___ Bahnhof.", n: "Bahnhof", g: "m", e: "🚉", pl: "W moim mieście jest dworzec.", en: "There is a railway station in my town." },
        { w: "ein", s: "Im Park gibt es ___ Spielplatz.", n: "Spielplatz", g: "m", e: "🛝", pl: "W parku jest plac zabaw.", en: "There is a playground in the park." },
        { w: "ein", s: "Gibt es hier ___ Apotheke?", n: "Apotheke", g: "f", e: "💊", pl: "Czy jest tu apteka?", en: "Is there a chemist's here?" },
        { w: "ein", s: "Neben der Schule gibt es ___ Bäckerei.", n: "Bäckerei", g: "f", e: "🥖", pl: "Obok szkoły jest piekarnia.", en: "There is a bakery next to the school." },
        { w: "ein", s: "In der Altstadt gibt es ___ Museum.", n: "Museum", g: "n", e: "🏺", pl: "Na starym mieście jest muzeum.", en: "There is a museum in the old town." },
        { w: "ein", s: "Es gibt in Wrocław ___ Rathaus.", n: "Rathaus", g: "n", e: "🏛️", pl: "We Wrocławiu jest ratusz.", en: "There is a town hall in Wrocław." },
        { w: "ein", s: "Neben dem Bahnhof gibt es ___ Hotel.", n: "Hotel", g: "n", e: "🏨", pl: "Obok dworca jest hotel.", en: "There is a hotel next to the railway station." },
        { w: "kein", s: "Im Haus gibt es ___ Aufzug.", n: "Aufzug", g: "m", e: "🛗", pl: "W budynku nie ma windy.", en: "There is no lift in the building." },
        { w: "kein", s: "In dieser Straße gibt es ___ Ampel.", n: "Ampel", g: "f", e: "🚦", pl: "Na tej ulicy nie ma sygnalizacji świetlnej.", en: "There are no traffic lights in this street." },
        { w: "kein", s: "Im Dorf gibt es ___ Kino.", n: "Kino", g: "n", e: "🎬", pl: "We wsi nie ma kina.", en: "There is no cinema in the village." },
        { w: "kein", s: "Im Zentrum gibt es ___ Parkplätze.", n: "Parkplätze", g: "pl", e: "🅿️", pl: "W centrum nie ma miejsc parkingowych.", en: "There are no parking spaces in the centre." },
      ],
    },
  ],
};
