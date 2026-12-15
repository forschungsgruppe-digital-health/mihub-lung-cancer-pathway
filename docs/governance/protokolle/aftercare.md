# Abnahmedokumentation: Teilpfad Nachsorge

> **In Sichtung, noch keine Abnahme.** Die Spalte „Beleg / Bemerkung“ ist KI-gestützt mit den Ergebnissen der
> Werkzeuge und der Sichtprüfung des Modellierungsteams vorbefüllt (Stand 15.12.2026). Die Spalte „Ergebnis“
> und die Abnahmeentscheidung füllen die Beteiligten aus, kein Werkzeug und kein Agent. Genannt werden nur
> Organisationen und Funktionen, keine Namen und keine Unterschriften.

## 0. Rahmendaten

| Feld | Eintrag |
|---|---|
| Pfad / Modellname | [`models/lung-cancer-aftercare-pathway`](../../../models/lung-cancer-aftercare-pathway.bpmn) |
| Modellversion / Commit-Hash | Fassung vom 15.12.2026, enthalten im Release `v0.7.0-rc.1` (Pull Request #162), SHA-256 der `.bpmn`-Datei beginnt mit `30ab52b17badf643` |
| Verfahren | ☐ Termin ☒ Kommentierungsverfahren (Sichtung und Rückmeldung bis 23.12.2026) |
| Bisheriger Stand | Erstentwurf am 17.03.2026, Workshop am 20.03.2026, Kommentierung vom 24.03. bis 03.04.2026, getrennte Kommentierung desselben Modells durch einen weiteren Projektpartner (Antworten des Modellierungsteams am 13.05.2026), Überarbeitung am 15.12.2026 |
| Kriteriengrundlage | Abnahmetest-Instrument v0.4.0 |
| Beteiligte | [PLATZHALTER: AMED, MUL-CT (Projektpartner in MiHUB). Funktionen der Beteiligten zu ergänzen, keine Namen] |
| Abnahmeentscheidung | ☐ abgenommen ☐ abgenommen mit Auflagen ☐ nicht abgenommen |
| Protokoll-ID | |


## 1. Prüfergebnisse

| ID | Kriterium | Ergebnis | Beleg / Bemerkung | Hinweis und Bearbeitung |
|---|---|---|---|---|
| SYN-1 | Sprachumfang deklariert und eingehalten | ☐ ja ☐ nein | `lint:bpmn` 0 Fehler, 0 Warnungen. Verwendete Elementtypen: Aufgabe, XOR-, AND- und ereignisbasiertes Gateway, Start-, End- und eintretende Zwischenereignisse (Zeit, Bedingung), aufgeklappte Teilprozesse, Nachrichtenfluss. Keine `businessRuleTask` | |
| SYN-2 | Genau ein Start- und ein End-Event je Ebene | ☐ ja ☐ nein | Je Ebene ein Startereignis. Beide Teilprozesse haben ein Endereignis. Die Hauptebene hat drei benannte Enden (Abschluss der spezialfachärztlichen Nachsorge, Screening und Versorgung Langzeitüberlebender, Tumorkonferenz-Vorstellung veranlasst). Begründung: drei klinische Endzustände | |
| SYN-3 | Aktivitäten als Verb + Objekt | ☐ ja ☐ nein | 25 Aufgaben, alle als Verb und Objekt benannt (Sichtprüfung des Modellierungsteams) | |
| SYN-4 | Höchstens 50 Symbole, sonst dekomponiert | ☐ ja ☐ nein | 42 Knoten auf der Hauptebene, 16 und 10 in den beiden Teilprozessen. `check:metrics` meldet als Hinweis 134 Flusselemente, weil es Sequenzflüsse und Datenobjekte mitzählt | |
| SYN-5 | Gepaarte Verzweigungen, kein OR-Gateway | ☐ ja ☐ nein | `check:metrics`: kein OR-Gateway (vorher 4). 14 XOR-Verzweigungen mit Frage und beschrifteten Ausgängen, 12 XOR-Zusammenführungen, 2 AND-Paare | |
| STR-1 | Jeder Durchlauf kann das Ende erreichen | ☐ ja ☐ nein | `check:soundness` im CI-Lauf zum Pull Request #162: INCONCLUSIVE, weil das Werkzeug das Zeitereignis „Warten bis Nachsorgetermin“ (`Event_1lwreze`) nicht unterstützt. Kein gemeldeter Verstoß. Sichtprüfung mit Begründung nach Abschnitt 3a vom 15.12.2026 (KI-gestützt, siehe Abschnitt 3, Nr. 1): In einer Prüfsicht ohne das Zeit- und das Bedingungsereignis erreicht jeder Durchlauf der Hauptebene eines der drei Enden, und beide Teilprozesse erreichen ihr Ende | |
| STR-2 | Am Ende keine offenen Parallelzweige | ☐ ja ☐ nein | Prüfsicht wie STR-1: kein Ende wird mehrfach erreicht, am Ende bleibt keine Marke zurück. Die beiden AND-Paare liegen in den Teilprozessen und schließen dort | |
| STR-3 | Keine toten oder unerreichbaren Aktivitäten | ☐ ja ☐ nein | Prüfsicht wie STR-1: alle 25 Aufgaben und beide Teilprozesse sind erreichbar | |
| STR-4 | Kein Deadlock oder Livelock | ☐ ja ☐ nein | Prüfsicht wie STR-1: kein Zustand ohne Fortsetzung außer den Enden. Die Schleife über die Nachsorgetermine endet über die Verzweigung „Aktuelle Dauer der Nachsorge?“ oder über ein Rezidiv | |
| SEM-1 | Alle beteiligten Disziplinen als Lane oder Pool sichtbar | ☐ ja ☐ nein | Lanes „Koordinierende nachsorgende Praxis (hausärztlich, pneumologisch, onkologisch)“, „Mitbehandelnde Einrichtungen (Radiologie, Pneumologie, Nuklearmedizin, Labor)“ und „Patient:in“, dazu der Pool „Behandelndes Krankenhaus (Lungenkrebszentrum)“ | |
| SEM-2 | Leitlinien- und Evidenzbezug vermerkt | ☐ ja ☐ nein | 13 von 27 Anmerkungen nennen eine Leitlinienstelle (S3-Leitlinie Kapitel 16, Onkopedia NSCLC Tab. 12, DKG-Erhebungsbogen). Abweichungen von der Leitlinie sind als Anmerkung ausgewiesen (körperliche Untersuchung als individuelle Entscheidung) | |
| SEM-3 | Wesentliche Behandlungsschritte vollständig | ☐ ja ☐ nein | Terminierung, Anamnese, Untersuchung, Anforderungen und Verordnungen, Diagnostik, Befundbesprechung, Komplikationen, Rezidivabklärung, Dokumentation, Folgetermin. Zusätzlich der symptomorientierte Zweig | |
| SEM-4 | Übergänge an Fristen und Kriterien geknüpft | ☐ ja ☐ nein | Erste Vorstellung und Intervalle nach Leitlinie als Anmerkung, Dauer der Nachsorge von 60 Monaten als Verzweigung | |
| SEM-5 | Zielpopulation und Standardisierung abgegrenzt | ☐ ja ☐ nein | Nachsorge nach kurativer Therapie. Stadium IV unter Systemtherapie und das kleinzellige Karzinom sind als nicht modelliert ausgewiesen | |
| SEM-6 | Face Validity: Konsens der Fachexpert:innen | ☐ ja ☐ nein | Offen. Sichtung durch die Projektpartner bis 23.12.2026 | |
| SEM-7 | Domänen-Artefakte erfasst | ☐ ja ☐ nein | 21 Datenobjekte, 14 Datenspeicher (PVS, ePA, KIM, LIS, Terminbuchungssystem), 2 Nachrichtenflüsse. Qualitätsindikatoren sind in den feinmodellierten Teilpfaden bewusst nicht geführt (#145) | |
| PRA-1 | Klinik- und IT-Seite verstehen das Modell gleich | ☐ ja ☐ nein | Offen. Sichtung durch die Projektpartner bis 23.12.2026 | |
| PRA-2 | Übersichts- und Detailsicht vorhanden | ☐ ja ☐ nein | Die Detailsicht liegt vor. Die Übersicht liefert der übergreifende Pfad mit dem Aufruf „Nachsorge durchführen“ | |
| PRA-3 | Keine überflüssigen Elemente | ☐ ja ☐ nein | „Rezept ausstellen“ und die erneute Erhebung der Risikofaktoren sind nach Rückmeldung entfernt | |

## 2. Gate-Auswertung

| Gate | Bedingung | Ergebnis |
|---|---|---|
| Technisch | SYN-1, SYN-2, STR-1 bis STR-4 | |
| Klinisch | SEM-1, mindestens 3 von 4 aus SEM-2 bis SEM-5, SEM-6 | |
| Pragmatisch | PRA-1 | |

## 3. Auflagen und offene Punkte

| Nr. | Bezug | Punkt | Maßnahme | Verantwortlich | Frist | Status |
|---|---|---|---|---|---|---|
| 1 | STR-1 bis STR-4 | Die Strukturprüfung endet mit INCONCLUSIVE (Zeitereignis `Event_1lwreze`, #161) | Begründet, keine Modelländerung: Der Befund folgt aus dem Werkzeug, das Zeitereignisse nicht unterstützt, und nicht aus dem Ablauf. Sichtprüfung vom 15.12.2026 an drei Prüfsichten (Lesekopien außerhalb des Repositorys, nachgebaute Semantik des Werkzeugs): (a) Hauptebene mit beiden Teilprozessen als Aufgabe, das Zeitereignis „Warten bis Nachsorgetermin“ und das Bedingungsereignis „Neues oder verändertes Symptom aufgetreten“ als Ereignisse ohne Auslöser, das ereignisbasierte Gateway als Auswahl zwischen beiden: 42 Knoten, 49 Flüsse, 52 Zustände. (b) Teilprozess „Symptomabklärung“: 10 Knoten, 11 Flüsse, 12 Zustände. (c) Teilprozess „Anforderungen und Verordnungen“: 16 Knoten, 22 Flüsse, 628 Zustände. In allen drei Sichten: keine tote Aufgabe, kein Ende mehrfach erreicht, kein Zustand ohne Fortsetzung. Annahme der Prüfsicht: Eines der beiden Ereignisse tritt ein. Die Nachrichtenflüsse zum Pool ohne eigenen Ablauf sind nicht Teil der Prüfung | FGDH, Modellierung (KI-gestützt) | 15.12.2026 | begründet, Bestätigung durch die Beteiligten der Abnahme offen |
| 2 | SEM-2 | Leitlinienanmerkungen sind an der Langversion 5.0 der S3-Leitlinie gelesen | Kapitel 16 der Langversion 5.1 (Juli 2026, S. 491 bis 500) am 15.12.2026 KI-gestützt gegengelesen. Ergebnis: Nummern, Empfehlungsgrade und Tabellennummer der Anmerkungen im Modell stimmen mit der Langversion 5.1 überein. Geprüft sind die Empfehlungen 16.1 (EK, S. 492), 16.2 (EK, S. 492), 16.3 (B, S. 493), 16.4 (EK, S. 497), 16.5 (A/B, S. 497), 16.7 (EK, S. 498), 16.9 (EK, S. 499), Abschnitt 16.3.2 (S. 494) und Tabelle 44 (S. 499). Keine Korrektur am Modell nötig. Das Modell nennt keine Versionsnummer der Leitlinie | FGDH, Modellierung (KI-gestützt) | 15.12.2026 | erledigt, Stichprobe durch einen Menschen empfohlen |
| 3 | SEM-6, PRA-1 | Die Fassung vom 15.12.2026 ändert den Ablauf gegenüber dem kommentierten Stand | Sichtung und Rückmeldung der Projektpartner bis 23.12.2026. Die Frist ist kürzer als die zwei Wochen nach Abschnitt 3a des Instruments | Leitung des Arbeitspakets | 23.12.2026 | offen |
| 4 | Kommentierung | Die Rückfrage zu „engmaschigere Kontrollen“ aus der Kommentierung ist formal offen. Der betroffene Einstieg ist entfernt | Stand in der Kommentierungstabelle des Projekts nachtragen | Leitung des Arbeitspakets | mit der Abnahme | offen |
| 5 | SYN-3 | Aufgaben in Standardgröße 100 × 80, lange Wörter bricht der Modeler innerhalb des Worts um | Beschriftungen bei der Sichtung prüfen | Modellierungsteam | mit der Abnahme | offen |

## 4. Quelle

