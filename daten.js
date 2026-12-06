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
  anmeldungAb: "1. November 2027",
  anmeldungAbDatum: "2027-11-01",

  // Dank nach der Saison. Steht auf der Startseite, bis die Anmeldung wieder öffnet
  // (verschwindet dann von selbst). Kein Dank gewünscht: ""
  rueckblick: "Herzlichen Dank für die vielen schönen Begegnungen! Der Samichlaus und seine Schmutzlis freuen sich schon aufs nächste Jahr.",

  // Anmeldung geschlossen? true = überall «Anmeldung geschlossen», alle Anmeldeknöpfe weg.
  // Nächstes Jahr wieder auf false stellen.
  anmeldungGeschlossen: false,

  // ------------------------------------------------------------
  // VOR DEM ANMELDESTART (1. November) AUSFÜLLEN:
  // Daten, Slotr-Link und Anmeldeschluss der neuen Saison.
  // Solange die Daten leer sind (""), steht auf der Seite «Die Daten folgen».
  // Beispiel: hausbesucheDaten: "Freitag, 3. Dezember 2027\nSamstag, 4. Dezember 2027"
  // ------------------------------------------------------------
  hausbesucheDaten: "",
  // hausbesucheTage: die einzelnen Tage für die Auswahl im Anmeldeformular (Wunschtermin 1. und 2. Wahl)
  hausbesucheTage: [],
  // hausbesucheAusgebucht: Tage, die voll sind. Sie stehen im Formular grau und lassen sich nicht wählen.
  // Genau gleich schreiben wie oben bei hausbesucheTage. Keine ausgebuchten Tage: []
  // Sind ALLE Tage hier eingetragen, zeigt die Seite überall «ausgebucht» und blendet das Anmeldeformular aus.
  hausbesucheAusgebucht: [],
  // Slotr-Link für den Besuch im Chlaushüsli (2026 war es https://slotr.nl/e/GvSXUcWa)
  chlaushuesliLink: "",
  chlaushuesliDaten: "",
  // Anmeldeschluss, gilt für Hausbesuche und Chlaushüsli
  anmeldeschluss: "",

  // Kontakt
  emailAllgemein: "info@samichlausfruende-waedi.ch",
  emailAnmeldung: "samichlaus@samichlausfruende-waedi.ch",
  telefon: "078 620 02 02",
  telefonZeiten: "zwischen 19:00 und 21:00 Uhr",
  telefonHinweis: "Wir rufen gerne zurück."
};
