# Testfaelle – Big5News (LB 2, Modul 294)

---

## T-01
**User Story:** US-01
**Testziel:** Ligatabelle wird korrekt angezeigt
**Voraussetzungen:** App gestartet, API erreichbar oder Fallback-Daten aktiv
**Ablauf:**
1. App im Browser oeffnen (`http://localhost:5173`)
2. Im Liga-Switcher auf «Premier League» klicken
3. Tab «Tabelle» sicherstellen (ist Standard)
4. Tabelle pruefen

**Erwartetes Ergebnis:** 20 Teams mit Spalten #, Verein, Sp, S, U, N, Tore, Diff, Pkt sichtbar; farbige Randlinien fuer CL/EL/Abstieg vorhanden

---

## T-02
**User Story:** US-01
**Testziel:** Fehlerfall – API nicht erreichbar
**Voraussetzungen:** Kein API-Key gesetzt oder Netzwerk deaktiviert
**Ablauf:**
1. `.env.local` leeren / Key entfernen
2. App neu starten
3. Liga-Detailseite aufrufen

**Erwartetes Ergebnis:** Gelbes Info-Banner «Live-Daten nicht verfuegbar – Beispieldaten werden angezeigt.» erscheint; Tabelle mit Fallback-Daten sichtbar (kein leerer Zustand, kein JS-Fehler)

---

## T-03
**User Story:** US-01
**Testziel:** Skeleton-Loader waehrend Ladezeit
**Voraussetzungen:** Netzwerk auf «Slow 3G» gedrosselt (Chrome DevTools)
**Ablauf:**
1. Liga-Detailseite mit gedrosseltem Netz aufrufen
2. Ladevorgang beobachten

**Erwartetes Ergebnis:** Skeleton-Loader (graue Balken) erscheint kurz vor den echten Daten; kein leerer Bereich

---

## T-04
**User Story:** US-02
**Testziel:** Spielresultat klickbar – Weiterleitung zur Detailseite
**Voraussetzungen:** Dashboard geladen
**Ablauf:**
1. Dashboard oeffnen
2. Ein Spielresultat in der «Aktuelle Resultate»-Sektion anklicken

**Erwartetes Ergebnis:** URL wechselt zu `/match/:id`; Spiel-Detailseite mit korrekten Teams und Ergebnis wird angezeigt

---

## T-05
**User Story:** US-03
**Testziel:** Transfer-Filterung nach Liga
**Voraussetzungen:** Transfers-Seite geladen
**Ablauf:**
1. Zu `/transfers` navigieren
2. Filter-Pill «Bundesliga» anklicken
3. Transferliste pruefen

**Erwartetes Ergebnis:** Nur Bundesliga-Transfers werden angezeigt; Pill ist hervorgehoben (Bundesliga-Farbe)

---

## T-06
**User Story:** US-03
**Testziel:** Echtzeitsuche nach Spielernamen
**Voraussetzungen:** Transfers-Seite geladen
**Ablauf:**
1. Suchfeld anklicken
2. «Mbapp» eintippen

**Erwartetes Ergebnis:** Liste filtert sofort auf Kylian Mbappe; kein Reload

---

## T-07
**User Story:** US-04
**Testziel:** Highlight-Button oeffnet YouTube in neuem Tab
**Voraussetzungen:** Spiel mit Status «PLAYED» aufgerufen
**Ablauf:**
1. Spiel-Detailseite aufrufen (z.B. Arsenal vs. Everton)
2. Gelben Play-Button anklicken

**Erwartetes Ergebnis:** Neuer Browser-Tab mit YouTube-Suche `Arsenal vs Everton highlights` oeffnet sich

---

## T-08
**User Story:** US-05
**Testziel:** Prognose wird korrekt angezeigt
**Voraussetzungen:** Spiel-Detailseite geladen
**Ablauf:**
1. Spiel-Detailseite aufrufen
2. Prognose-Karte pruefen

**Erwartetes Ergebnis:** Drei Balken (Heimsieg / Unentschieden / Auswärtssieg) mit Prozentzahlen; Summe ~100%; Hinweistext «Prognose basierend auf den letzten fuenf Spielen, ohne Garantie.» sichtbar

---

## T-09
**User Story:** US-06
**Testziel:** Liga-Switcher zeigt aktive Liga hervorgehoben
**Voraussetzungen:** Liga-Detailseite geladen
**Ablauf:**
1. Auf Liga-Switcher klicken (z.B. «Bundesliga»)
2. Switcher-Zustand pruefen

**Erwartetes Ergebnis:** Bundesliga-Karte hat roten Hintergrund (`#D20515`), weissen Text und 4px Balken oben; alle anderen Karten sind weiss

---

## T-10
**User Story:** US-07 (optional)
**Testziel:** Tipp abgeben und Toast-Benachrichtigung
**Voraussetzungen:** Tippspiel-Seite geladen
**Ablauf:**
1. «+ Tipp abgeben» klicken
2. Stepper auf 2:1 setzen
3. «Speichern» klicken

**Erwartetes Ergebnis:** Toast «Tipp gespeichert» erscheint 3 Sekunden lang rechts oben; Weiterleitung zur Tippspiel-Uebersicht

---

## T-11
**User Story:** US-07 (optional)
**Testziel:** Tipp loeschen mit Bestaetigung
**Voraussetzungen:** Tippspiel-Seite mit bestehendem ausstehenden Tipp
**Ablauf:**
1. X-Button bei einem ausstehenden Tipp klicken
2. Bestaetigen

**Erwartetes Ergebnis:** Bestaetigung-Modal erscheint; nach Bestaetigung wird Tipp aus Liste entfernt

---

## T-12
**User Story:** US-08 (optional)
**Testziel:** Rangliste zeigt aktuellen Nutzer hervorgehoben
**Voraussetzungen:** Tippspiel-Seite geladen
**Ablauf:**
1. Tippspiel-Seite aufrufen
2. Rangliste in der rechten Spalte pruefen

**Erwartetes Ergebnis:** Eigener Eintrag (Mia Meier) hat gelben Hintergrund (`#FEF9C3`); Top 3 haben Medaillen-Icons
