// Sentences for the possessive pronoun exercise (possessivpronomen.html).
// Each sentence has one gap, written as ___ . The correct form is not stored:
// js/possessiv_quiz.js builds it from the person, the case of the round and
// the gender of the noun.
//   p: person ("ich", "du", "er", "sie (Sg.)", "wir", "ihr", "Sie", "sie (Pl.)")
//   s: sentence with the gap
//   n: noun, g: its gender ("m", "f", "n" or "pl" for plural), e: emoji
//   pl / en: Polish / English translation (British)
window.GRAMMAR = window.GRAMMAR || {};
window.GRAMMAR.possessiv = {
  title: "Possessivpronomen",
  page: "possessivpronomen.html",
  emoji: "✍️",
  description: "mein, dein, sein …",
  rounds: [
    {
      name: "Nominativ",
      case: "nom",
      items: [
        { p: "ich", s: "Das ist ___ Hund.", n: "Hund", g: "m", e: "🐕", pl: "To jest mój pies.", en: "This is my dog." },
        { p: "du", s: "___ Jacke ist sehr warm.", n: "Jacke", g: "f", e: "", pl: "Twoja kurtka jest bardzo ciepła.", en: "Your jacket is very warm." },
        { p: "er", s: "___ Fahrrad ist neu.", n: "Fahrrad", g: "n", e: "🚲", pl: "Jego rower jest nowy.", en: "His bike is new." },
        { p: "sie (Sg.)", s: "Wie heißt ___ Katze?", n: "Katze", g: "f", e: "🐈", pl: "Jak się nazywa jej kot?", en: "What is her cat called?" },
        { p: "wir", s: "___ Auto ist leider kaputt.", n: "Auto", g: "n", e: "🚗", pl: "Nasz samochód niestety jest zepsuty.", en: "Our car is broken, unfortunately." },
        { p: "ihr", s: "Ist das ___ Computer?", n: "Computer", g: "m", e: "💻", pl: "Czy to wasz komputer?", en: "Is that your computer?" },
        { p: "Sie", s: "Hier ist ___ Handy.", n: "Handy", g: "n", e: "📱", pl: "Oto Pana/Pani telefon.", en: "Here is your phone." },
        { p: "sie (Pl.)", s: "Wo ist ___ Tasche?", n: "Tasche", g: "f", e: "👜", pl: "Gdzie jest ich torba?", en: "Where is their bag?" },
        { p: "ich", s: "___ Brille ist weg!", n: "Brille", g: "f", e: "👓", pl: "Moje okulary zniknęły!", en: "My glasses are gone!" },
        { p: "du", s: "Ist das ___ Rucksack?", n: "Rucksack", g: "m", e: "🎒", pl: "Czy to twój plecak?", en: "Is that your rucksack?" },
        { p: "ihr", s: "___ Uhr geht falsch.", n: "Uhr", g: "f", e: "⌚", pl: "Wasz zegar źle chodzi.", en: "Your clock is wrong." },
        { p: "er", s: "___ Bett ist zu klein.", n: "Bett", g: "n", e: "🛏️", pl: "Jego łóżko jest za małe.", en: "His bed is too small." },
        { p: "ich", s: "Das ist ___ Vater.", n: "Vater", g: "m", e: "👨", pl: "To jest mój tata.", en: "This is my father." },
        { p: "sie (Sg.)", s: "___ Mutter wohnt in Berlin.", n: "Mutter", g: "f", e: "👩", pl: "Jej mama mieszka w Berlinie.", en: "Her mother lives in Berlin." },
        { p: "wir", s: "___ Kinder gehen in die Schule.", n: "Kinder", g: "pl", e: "👧👦", pl: "Nasze dzieci chodzą do szkoły.", en: "Our children go to school." },
        { p: "du", s: "Sind das ___ Eltern?", n: "Eltern", g: "pl", e: "👫", pl: "Czy to twoi rodzice?", en: "Are those your parents?" },
      ],
    },
    {
      name: "Akkusativ",
      case: "akk",
      items: [
        { p: "ich", s: "Ich suche ___ Kuli.", n: "Kuli", g: "m", e: "🖊️", pl: "Szukam mojego długopisu.", en: "I'm looking for my pen." },
        { p: "du", s: "Hast du ___ Uhr?", n: "Uhr", g: "f", e: "⌚", pl: "Masz swój zegarek?", en: "Have you got your watch?" },
        { p: "er", s: "Er findet ___ Brille nicht.", n: "Brille", g: "f", e: "👓", pl: "Nie może znaleźć swoich okularów.", en: "He can't find his glasses." },
        { p: "sie (Sg.)", s: "Sie liebt ___ Hund.", n: "Hund", g: "m", e: "🐕", pl: "Ona kocha swojego psa.", en: "She loves her dog." },
        { p: "wir", s: "Wir verkaufen ___ Auto.", n: "Auto", g: "n", e: "🚗", pl: "Sprzedajemy nasz samochód.", en: "We are selling our car." },
        { p: "ihr", s: "Braucht ihr ___ Fernseher noch?", n: "Fernseher", g: "m", e: "📺", pl: "Potrzebujecie jeszcze waszego telewizora?", en: "Do you still need your TV?" },
        { p: "Sie", s: "Vergessen Sie ___ Regenschirm nicht!", n: "Regenschirm", g: "m", e: "☂️", pl: "Niech Pan/Pani nie zapomni parasola!", en: "Don't forget your umbrella!" },
        { p: "sie (Pl.)", s: "Sie reparieren ___ Fahrrad.", n: "Fahrrad", g: "n", e: "🚲", pl: "Naprawiają swój rower.", en: "They are repairing their bike." },
        { p: "ich", s: "Ich nehme ___ Tasche mit.", n: "Tasche", g: "f", e: "👜", pl: "Biorę ze sobą moją torbę.", en: "I'm taking my bag with me." },
        { p: "du", s: "Liest du ___ Buch?", n: "Buch", g: "n", e: "📕", pl: "Czytasz swoją książkę?", en: "Are you reading your book?" },
        { p: "ihr", s: "Füttert ihr ___ Katze?", n: "Katze", g: "f", e: "🐈", pl: "Karmicie waszego kota?", en: "Are you feeding your cat?" },
        { p: "er", s: "Er zieht ___ Mantel an.", n: "Mantel", g: "m", e: "🧥", pl: "Zakłada swój płaszcz.", en: "He is putting on his coat." },
        { p: "ich", s: "Ich besuche ___ Eltern.", n: "Eltern", g: "pl", e: "👫", pl: "Odwiedzam moich rodziców.", en: "I'm visiting my parents." },
        { p: "er", s: "Er ruft ___ Vater an.", n: "Vater", g: "m", e: "👨", pl: "Dzwoni do swojego taty.", en: "He is calling his father." },
        { p: "du", s: "Fragst du ___ Mutter?", n: "Mutter", g: "f", e: "👩", pl: "Zapytasz swoją mamę?", en: "Will you ask your mother?" },
        { p: "sie (Pl.)", s: "Sie lieben ___ Kinder.", n: "Kinder", g: "pl", e: "👧👦", pl: "Kochają swoje dzieci.", en: "They love their children." },
      ],
    },
    {
      name: "Dativ",
      case: "dat",
      items: [
        { p: "ich", s: "Ich fahre mit ___ Fahrrad.", n: "Fahrrad", g: "n", e: "🚲", pl: "Jadę moim rowerem.", en: "I'm riding my bike." },
        { p: "du", s: "Gehst du mit ___ Hund spazieren?", n: "Hund", g: "m", e: "🐕", pl: "Idziesz na spacer ze swoim psem?", en: "Are you taking your dog for a walk?" },
        { p: "er", s: "Das Handy ist in ___ Tasche.", n: "Tasche", g: "f", e: "👜", pl: "Telefon jest w jego torbie.", en: "The phone is in his bag." },
        { p: "sie (Sg.)", s: "Sie spielt mit ___ Katze.", n: "Katze", g: "f", e: "🐈", pl: "Bawi się ze swoim kotem.", en: "She is playing with her cat." },
        { p: "wir", s: "Wir fahren mit ___ Auto nach Berlin.", n: "Auto", g: "n", e: "🚗", pl: "Jedziemy naszym samochodem do Berlina.", en: "We're driving to Berlin in our car." },
        { p: "ihr", s: "Was macht ihr mit ___ Computer?", n: "Computer", g: "m", e: "💻", pl: "Co robicie z waszym komputerem?", en: "What are you doing with your computer?" },
        { p: "Sie", s: "Gibt es ein Problem mit ___ Brille?", n: "Brille", g: "f", e: "👓", pl: "Czy jest jakiś problem z Pana/Pani okularami?", en: "Is there a problem with your glasses?" },
        { p: "sie (Pl.)", s: "Die Kinder sprechen mit ___ Papagei.", n: "Papagei", g: "m", e: "🦜", pl: "Dzieci rozmawiają ze swoją papugą.", en: "The children are talking to their parrot." },
        { p: "ich", s: "Die Katze schläft auf ___ Bett.", n: "Bett", g: "n", e: "🛏️", pl: "Kot śpi na moim łóżku.", en: "The cat is sleeping on my bed." },
        { p: "du", s: "Ist die Brille in ___ Jacke?", n: "Jacke", g: "f", e: "", pl: "Czy okulary są w twojej kurtce?", en: "Are the glasses in your jacket?" },
        { p: "ihr", s: "Was ist mit ___ Lampe los?", n: "Lampe", g: "f", e: "💡", pl: "Co się dzieje z waszą lampą?", en: "What's wrong with your lamp?" },
        { p: "er", s: "Er telefoniert mit ___ Handy.", n: "Handy", g: "n", e: "📱", pl: "Rozmawia przez swoją komórkę.", en: "He is phoning on his mobile." },
        { p: "ich", s: "Ich wohne bei ___ Eltern.", n: "Eltern", g: "pl", e: "👫", pl: "Mieszkam u moich rodziców.", en: "I live with my parents." },
        { p: "sie (Sg.)", s: "Sie hilft ___ Vater.", n: "Vater", g: "m", e: "👨", pl: "Pomaga swojemu tacie.", en: "She helps her father." },
        { p: "wir", s: "Wir spielen mit ___ Kindern.", n: "Kindern", g: "pl", e: "👧👦", pl: "Bawimy się z naszymi dziećmi.", en: "We play with our children." },
        { p: "ihr", s: "Sprecht ihr oft mit ___ Mutter?", n: "Mutter", g: "f", e: "👩", pl: "Często rozmawiacie z waszą mamą?", en: "Do you often talk to your mother?" },
      ],
    },
  ],
};
