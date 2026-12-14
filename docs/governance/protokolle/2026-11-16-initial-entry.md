# Abnahmedokumentation: Teilpfad initialer Einstieg

> **Übertrag aus der Projektdokumentation, kein Abnahmestempel.** Diese Datei gibt wieder, was das
> Projekt zur Abnahme dieses Teilpfads festgehalten hat. Sie ist KI-gestützt aus der projektinternen
> Dokumentation übertragen und ersetzt weder die Entscheidung der Beteiligten noch ein Protokoll nach
> dem Abnahmetest-Instrument v0.3.1. Personen und Einrichtungen der Partner sind nicht genannt.

## 0. Rahmendaten

| Feld | Eintrag |
|---|---|
| Pfad / Modellname | [`models/lung-cancer-initial-entry-pathway`](../../../models/lung-cancer-initial-entry-pathway.bpmn) |
| Modellversion / Commit-Hash | [PLATZHALTER: bestätigen. Anzunehmen ist Release 0.6.3-rc.1 vom 16.11.2026, letzter Modell-Commit `12c2743`. Die Projektdokumentation nennt keinen Commit] |
| Verfahren | Kommentierung mit Checkliste im Projekt, kein Termin. Beginn 02.11.2026, Frist für Einwände 16.11.2026. Regel der Projektdokumentation: Nach Ablauf der Frist gilt der Abschnitt als abgenommen |
| Kriteriengrundlage | projektinterne Checkliste vom November 2026 mit 18 Kriterien (A1 bis A8, B1 bis B7, C1 bis C3). Sie ist eine frühere Fassung des Abnahmetest-Instruments. Die Spalte „v0.3.1“ nennt die entsprechende Kennung der Fassung 0.3.1. Für STR-1 gibt es keine Entsprechung |
| Beteiligte | [PLATZHALTER: Zahl der Beteiligten nach Rolle, ohne Namen und Einrichtungen] |
| Status laut Projektdokumentation | **abgenommen** (Stand der Projektseite zu Aufgabe 3.1 vom 04.12.2026) |
| Protokoll-ID | ABN-2026-11-16-initial-entry |

## 1. Prüfergebnisse

Die Projektdokumentation enthält zwei ausgefüllte Checklisten: die Einschätzung des Modellierungsteams
und eine Rückmeldung von klinischer Seite. „offen“ bedeutet, dass in der Rückmeldung weder „ja“ noch
„nein“ markiert ist.

| Nr. | v0.3.1 | Kriterium | Modellierungsteam | Anmerkung des Teams | Rückmeldung klinische Seite | Anmerkung der Rückmeldung |
|---|---|---|---|---|---|---|
| A1 | SYN-1 | Der BPMN-Sprachumfang ist deklariert und eingehalten | ja |  | offen | von der rückmeldenden Seite nicht einschätzbar |
| A2 | SYN-2 | Übersichtliche Start- und End-Events je Ebene (möglichst nur eines pro Ebene) | ja | mehrere End-Events, der Komplexitätsreduktion geschuldet | ja |  |
| A3 | SYN-3 | Aktivitäten enthalten Objekt + Verb | ja |  | offen |  |
| A4 | SYN-4 | Pfad angemessen dekomponiert | ja |  | ja |  |
| A5 | SYN-5 | Sauber gepaarte Abzweigungen, geringer Knotengrad | ja |  | offen | teils fehlte eine zweite Option (zum Beispiel Ausstieg der Patientin oder des Patienten). Es fehlten Teilprozesse, die zu mehr Knoten führen würden |
| A6 | STR-2 | Keine offenen Parallelzweige | ja |  | ja |  |
| A7 | STR-3 | Keine toten/unerreichbaren Aktivitäten | ja |  | ja |  |
| A8 | STR-4 | Kein Deadlock/Livelock (Gateway-Typen korrekt gepaart) | ja |  | offen | ja, sofern gemeint ist, dass kein Pfad ins Leere führt |
| B1 | SEM-1 | Multidisziplinär: alle beteiligten Disziplinen als Lane sichtbar | ja |  | ja |  |
| B2 | SEM-2 | Leitlinien-/Evidenzbezug bei wichtigen Schritten vermerkt | ja |  | ja |  |
| B3 | SEM-3 | Wesentliche Behandlungsschritte vollständig | ja |  | ja |  |
| B4 | SEM-4 | Übergänge an Fristen/Kriterien geknüpft | ja |  | ja |  |
| B5 | SEM-5 | Zielpopulation/Standardisierung abgegrenzt | ja |  | ja |  |
| B6 | SEM-6 | Face Validity: mit Fachexpert:innen validiert | ja | durch Workshop und Kommentierung (Kommentierung vom 31.07.2026, Workshop vom 28.08.2026) | ja |  |
| B7 | SEM-7 | Relevante Domänen-Artefakte (Ressourcen, Dokumente, Qualitätsindikatoren) | ja |  | offen | keine Angabe |
| C1 | PRA-1 | Klinik- und IT-Seite verstehen das Modell gleich (gemeinsamer Walkthrough) | ja |  | offen | erhofft. Zur Klärung wäre ein kognitives Pretesting nötig |
| C2 | PRA-2 | Ausreichende Abstraktion (Balance zwischen Übersichtlichkeit und Detailgrad) | ja |  | offen | es fehlen Prozesse, die zu einem größeren Detailgrad führen würden, aber der Komplexität der Versorgung entsprechen |
| C3 | PRA-3 | Keine überflüssigen Elemente | ja |  | ja |  |

## 2. Ergebnis

- Einwände, die der Abnahme entgegenstehen, sind in der Projektdokumentation nicht festgehalten. Der Teilpfad gilt dort seit dem 16.11.2026 als abgenommen.
- Die Rückmeldung von klinischer Seite lässt 7 von 18 Kriterien offen (A1, A3, A5, A8, B7, C1, C2).
- Der Wortlaut der Rückmeldung ist für die Teilpfade Screening und initialer Einstieg identisch.

## 3. Einordnung und offene Punkte

- **Keine Abnahme nach dem Instrument v0.3.1.** Das Instrument verlangt drei erfüllte Teile und ein Protokoll mit Entscheidung der Beteiligten. Der gemeinsame Durchgang von klinischer und technischer Seite (PRA-1, hier C1) ist in der Rückmeldung offen.
- **Werkzeugbefunde.** Das Konformitäts-Gate meldet für dieses Modell keine blockierenden Befunde, der Soundness-Check aber eine Verletzung ([#89](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/89)). Das steht im Widerspruch zur Einschätzung „ja“ bei A6 bis A8 und ist vor einer Abnahme nach v0.3.1 zu klären.
- **Version.** Die abgenommene Modellfassung ist nicht über einen Commit festgelegt.
- [PLATZHALTER: Entscheidung des Projekts, ob diese Abnahme als Abnahme im Sinne des Repositorys gilt oder ob ein Abnahmetest nach v0.3.1 nachgeholt wird.]

## 4. Quelle

Projektinterne Dokumentation des MiHUB-Projekts, Bereich „Abnahme der Pfade“, Seite zur Abnahme vom
02.11.2026 (Fassung 5 vom 16.11.2026), gelesen am 14.12.2026. Die Seite ist nicht öffentlich.
