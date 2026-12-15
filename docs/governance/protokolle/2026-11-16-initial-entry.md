# Abnahmedokumentation: Teilpfad initialer Einstieg

> **Abnahmedokumentation nach dem Abnahmetest-Instrument v0.4.0, § 3a (Kommentierungsverfahren).** Diese
> Datei gibt wieder, was das Projekt zur Abnahme festgehalten hat. Sie ist KI-gestützt aus der
> projektinternen Dokumentation übertragen. Die Entscheidung über die Abnahme haben die Beteiligten
> getroffen, kein Werkzeug und kein Agent. Genannt werden nur Organisationen und Funktionen, keine Namen
> und keine Unterschriften.

## 0. Rahmendaten

| Feld | Eintrag |
|---|---|
| Pfad / Modellname | [`models/lung-cancer-initial-entry-pathway`](../../../models/lung-cancer-initial-entry-pathway.bpmn) |
| Modellversion / Commit-Hash | Release 0.6.3-rc.1 vom 16.11.2026, letzter Modell-Commit `12c2743` [PLATZHALTER: bestätigen] |
| Verfahren | Kommentierungsverfahren. Vorher Erstentwurf und Kommentierung am 31.07.2026, Workshop am 28.08.2026. Beginn der Abnahme 02.11.2026, Frist für Einwände 16.11.2026 |
| Kriteriengrundlage | projektinterne Checkliste vom November 2026 (A1 bis A8, B1 bis B7, C1 bis C3), zugeordnet nach Instrument v0.4.0, § 3a |
| Beteiligte | [PLATZHALTER: SKC/SWS, AMED, NCT, MUL-CT (Projektpartner in MiHUB). Funktionen der Beteiligten zu ergänzen, keine Namen] |
| Abnahmeentscheidung | **abgenommen** mit Ablauf der Frist am 16.11.2026 |
| Protokoll-ID | ABN-2026-11-16-initial-entry |

## 1. Prüfergebnisse

Dokumentiert sind die Einschätzung des Modellierungsteams und eine Rückmeldung von klinischer Seite.
Kriterien, die die Rückmeldung nicht bewertet hat, zählen nach § 3a nicht als Einwand. Nach Auskunft
der Leitung des Arbeitspakets vom 14.12.2026 wurden die Pfade in Workshops und Kommentierungen
gemeinsam gesichtet und durchgegangen und alle diese Punkte adressiert.

| Nr. | v0.4.0 | Kriterium | Modellierungsteam | Anmerkung des Teams | Rückmeldung klinische Seite | Hinweis und Bearbeitung |
|---|---|---|---|---|---|---|
| A1 | SYN-1 | Der BPMN-Sprachumfang ist deklariert und eingehalten | ja |  | nicht bewertet. In Workshops und Kommentierung gemeinsam gesichtet und adressiert | Hinweis der Rückmeldung: von klinischer Seite nicht einschätzbar. Nachweis über das Konformitäts-Gate |
| A2 | SYN-2 | Übersichtliche Start- und End-Events je Ebene (möglichst nur eines pro Ebene) | ja | mehrere End-Events, der Komplexitätsreduktion geschuldet | ja |  |
| A3 | SYN-3 | Aktivitäten enthalten Objekt + Verb | ja |  | nicht bewertet. In Workshops und Kommentierung gemeinsam gesichtet und adressiert |  |
| A4 | SYN-4 | Pfad angemessen dekomponiert | ja |  | ja |  |
| A5 | SYN-5 | Sauber gepaarte Abzweigungen, geringer Knotengrad | ja |  | nicht bewertet. In Workshops und Kommentierung gemeinsam gesichtet und adressiert | Hinweis der Rückmeldung: teils fehlende zweite Option (zum Beispiel Ausstieg der Patientin oder des Patienten) und fehlende Teilprozesse. Mit den Modelländerungen bis zum 16.11.2026 bearbeitet |
| A6 | STR-2 | Keine offenen Parallelzweige | ja |  | ja |  |
| A7 | STR-3 | Keine toten/unerreichbaren Aktivitäten | ja |  | ja |  |
| A8 | STR-4 | Kein Deadlock/Livelock (Gateway-Typen korrekt gepaart) | ja |  | nicht bewertet. In Workshops und Kommentierung gemeinsam gesichtet und adressiert | Hinweis der Rückmeldung: erfüllt, sofern kein Pfad ins Leere führt |
| B1 | SEM-1 | Multidisziplinär: alle beteiligten Disziplinen als Lane sichtbar | ja |  | ja |  |
| B2 | SEM-2 | Leitlinien-/Evidenzbezug bei wichtigen Schritten vermerkt | ja |  | ja |  |
| B3 | SEM-3 | Wesentliche Behandlungsschritte vollständig | ja |  | ja |  |
| B4 | SEM-4 | Übergänge an Fristen/Kriterien geknüpft | ja |  | ja |  |
| B5 | SEM-5 | Zielpopulation/Standardisierung abgegrenzt | ja |  | ja |  |
| B6 | SEM-6 | Face Validity: mit Fachexpert:innen validiert | ja | durch Workshop und Kommentierung | ja |  |
| B7 | SEM-7 | Relevante Domänen-Artefakte (Ressourcen, Dokumente, Qualitätsindikatoren) | ja |  | nicht bewertet. In Workshops und Kommentierung gemeinsam gesichtet und adressiert | Hinweis der Rückmeldung: keine Angabe |
| C1 | PRA-1 | Klinik- und IT-Seite verstehen das Modell gleich | ja |  | nicht bewertet. In Workshops und Kommentierung gemeinsam gesichtet und adressiert | Hinweis der Rückmeldung: wünschenswert wäre ein kognitives Pretesting. Gemeinsame Sichtung in Workshop und Kommentierung erfolgt |
| C2 | PRA-2 | Ausreichende Abstraktion (Balance zwischen Übersichtlichkeit und Detailgrad) | ja |  | nicht bewertet. In Workshops und Kommentierung gemeinsam gesichtet und adressiert | Hinweis der Rückmeldung: weitere Prozesse würden den Detailgrad erhöhen. Abwägung zugunsten der Übersichtlichkeit |
| C3 | PRA-3 | Keine überflüssigen Elemente | ja |  | ja |  |

## 2. Gate-Auswertung

| Gate | Bedingung | Ergebnis |
|---|---|---|
| Technisch | SYN-1, SYN-2, STR-1 bis STR-4 | erfüllt mit Auflage, siehe Abschnitt 3 |
| Klinisch | SEM-1, mindestens 3 von 4 aus SEM-2 bis SEM-5, SEM-6 | erfüllt. Konsens über Workshops, Kommentierung und Frist |
| Pragmatisch | PRA-1 | erfüllt über die gemeinsame Sichtung in Workshop und Kommentierung |

## 3. Auflagen und offene Punkte

| Nr. | Bezug | Punkt | Maßnahme | Verantwortlich | Frist | Status |
|---|---|---|---|---|---|---|
| 1 | STR-1 bis STR-4 | Der Soundness-Check meldet zwei nicht erreichbare Aktivitäten („Zufallsbefund beim Hausarzt vorstellen“, „Abklärung des Rundherds veranlassen“) ([#89](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/89)). Ursache: Das Startereignis „Zufallsbefund erhalten“ im Pool „Patient:in“ ist ein Nachrichten-Startereignis. Sein Absender, die Bildgebung aus anderer Indikation, liegt außerhalb des Modells. Das Prüfwerkzeug löst ein solches Startereignis nie aus, der Zugangsweg Zufallsbefund ist für das Werkzeug deshalb nicht erreichbar | Begründet, keine Modelländerung (Entscheidung des Maintainers vom 15.12.2026): Der Zugangsweg wird in der Versorgung von außen ausgelöst, der Befund ist eine Folge der Prüfregel und kein Fehler im Ablauf. Ein Nachweis durch das Werkzeug ist nicht möglich, solange der Absender nicht modelliert ist. Eine Nachrechnung mit ausgelöstem Zugangsweg (Nachbau der Prüfregeln, 15.12.2026) endet ordnungsgemäß und erreicht alle Aktivitäten dieses Wegs. Geprüft und verworfen: ein Startereignis ohne Auslöser, weil es einen neuen Fehler in `lint:bpmn` erzeugt | FGDH, Modellierung | 15.12.2026 | begründet, Bestätigung durch die Beteiligten der Abnahme offen |
| 2 | STR-1 | in der früheren Checkliste nicht enthalten | mit Nr. 1 begründet. Der Zugangsweg Symptome erreicht im Lauf des Werkzeugs ein Ende | FGDH, Modellierung | 15.12.2026 | begründet, siehe Nr. 1 |
| 3 | Version | abgenommene Fassung über Commit festlegen | Commit in Abschnitt 0 bestätigen | FGDH | [PLATZHALTER] | offen |

## 4. Quelle

Projektinterne Dokumentation des MiHUB-Projekts, Bereich „Abnahme der Pfade“, Seite zur Abnahme vom
02.11.2026 (Fassung 5 vom 16.11.2026), gelesen am 14.12.2026. Die Seite ist nicht öffentlich.
