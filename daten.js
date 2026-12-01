/* ============================================================
   JAHRESDATEN – nur diese Datei muss jedes Jahr angepasst werden
   Text zwischen den Anführungszeichen ändern, Anführungszeichen stehen lassen.
   ============================================================ */
window.DATEN = {
  jahr: "2026",

  // Ab wann kann man sich anmelden? Jedes Jahr BEIDE Zeilen ändern.
  // anmeldungAb: so wird das Datum auf der Seite angezeigt, z. B. "1. November 2027".
  // anmeldungAbDatum: dasselbe Datum als Jahr-Monat-Tag, z. B. "2027-11-01".
  // Ab diesem Tag stellt sich die Seite von selbst um: Hinweis weg, Anmeldung sichtbar.
  anmeldungAb: "1. November 2026",
  anmeldungAbDatum: "2026-11-01",

  // Anmeldung geschlossen? true = überall «Anmeldung geschlossen», alle Anmeldeknöpfe weg.
  // Nächstes Jahr wieder auf false stellen.
  anmeldungGeschlossen: true,

  // Slotr-Link für den Besuch im Chlaushüsli
  hausbesucheDaten: "Freitag, 4. Dezember 2026\nSamstag, 5. Dezember 2026\nSonntag, 6. Dezember 2026",
  // hausbesucheTage: die einzelnen Tage für die Auswahl im Anmeldeformular (Wunschtermin 1. und 2. Wahl)
  hausbesucheTage: ["Freitag, 4. Dezember 2026", "Samstag, 5. Dezember 2026", "Sonntag, 6. Dezember 2026"],
  // hausbesucheAusgebucht: Tage, die voll sind. Sie stehen im Formular grau und lassen sich nicht wählen.
  // Genau gleich schreiben wie oben bei hausbesucheTage. Keine ausgebuchten Tage: []
  // Sind ALLE Tage hier eingetragen, zeigt die Seite überall «ausgebucht» und blendet das Anmeldeformular aus.
  hausbesucheAusgebucht: ["Freitag, 4. Dezember 2026", "Samstag, 5. Dezember 2026", "Sonntag, 6. Dezember 2026"],
  chlaushuesliLink: "https://slotr.nl/e/GvSXUcWa",
  chlaushuesliDaten: "Samstag, 5. Dezember 2026\nSonntag, 6. Dezember 2026",
  // Anmeldeschluss, gilt für Hausbesuche und Chlaushüsli
  anmeldeschluss: "Mittwoch, 2. Dezember 2026",

  // Kontakt
  emailAllgemein: "info@samichlausfruende-waedi.ch",
  emailAnmeldung: "samichlaus@samichlausfruende-waedi.ch",
  telefon: "078 620 02 02",
  telefonZeiten: "zwischen 19:00 und 21:00 Uhr",
  telefonHinweis: "Wir rufen gerne zurück."
};
