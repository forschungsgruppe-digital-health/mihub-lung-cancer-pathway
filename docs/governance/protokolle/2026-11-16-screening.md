# Abnahmedokumentation: Teilpfad Screening

> **Abnahmedokumentation nach dem Abnahmetest-Instrument v0.4.0, § 3a (Kommentierungsverfahren).** Diese
> Datei gibt wieder, was das Projekt zur Abnahme festgehalten hat. Sie ist KI-gestützt aus der
> projektinternen Dokumentation übertragen. Die Entscheidung über die Abnahme haben die Beteiligten
> getroffen, kein Werkzeug und kein Agent. Genannt werden nur Organisationen und Funktionen, keine Namen
> und keine Unterschriften.

## 0. Rahmendaten

| Feld | Eintrag |
|---|---|
| Pfad / Modellname | [`models/lung-cancer-screening-pathway`](../../../models/lung-cancer-screening-pathway.bpmn) |
| Modellversion / Commit-Hash | Release 0.6.2-rc.1 vom 16.11.2026, letzter Modell-Commit `100364e` [PLATZHALTER: bestätigen] |
| Verfahren | Kommentierungsverfahren. Vorher Erstentwurf am 27.03.2026, Workshops am 08.05.2026 und 19.06.2026, Kommentierung am 22.05.2026. Beginn der Abnahme 02.11.2026, Frist für Einwände 16.11.2026 |
| Kriteriengrundlage | projektinterne Checkliste vom November 2026 (A1 bis A8, B1 bis B7, C1 bis C3), zugeordnet nach Instrument v0.4.0, § 3a |
| Beteiligte | [PLATZHALTER: SKC/SWS, AMED, NCT, MUL-CT (Projektpartner in MiHUB). Funktionen der Beteiligten zu ergänzen, keine Namen] |
| Abnahmeentscheidung | **abgenommen** mit Ablauf der Frist am 16.11.2026 |
| Protokoll-ID | ABN-2026-11-16-screening |

## 1. Prüfergebnisse

Dokumentiert sind die Einschätzung des Modellierungsteams und eine Rückmeldung von klinischer Seite.
Kriterien, die die Rückmeldung nicht bewertet hat, zählen nach § 3a nicht als Einwand. Nach Auskunft
der Leitung des Arbeitspakets vom 14.12.2026 wurden die Pfade in Workshops und Kommentierungen
gemeinsam gesichtet und durchgegangen und alle diese Punkte adressiert.

| Nr. | v0.4.0 | Kriterium | Modellierungsteam | Anmerkung des Teams | Rückmeldung klinische Seite | Hinweis und Bearbeitung |
|---|---|---|---|---|---|---|
| A1 | SYN-1 | Der BPMN-Sprachumfang ist deklariert und eingehalten | ja |  | nicht bewertet. In Workshops und Kommentierung gemeinsam gesichtet und adressiert | Hinweis der Rückmeldung: von klinischer Seite nicht einschätzbar. Nachweis über das Konformitäts-Gate |
| A2 | SYN-2 | Übersichtliche Start- und End-Events je Ebene (möglichst nur eines pro Ebene) | ja |  | ja |  |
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
| B6 | SEM-6 | Face Validity: mit Fachexpert:innen validiert | ja | durch Workshops und Kommentierung | ja |  |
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
| 1 | STR-1 bis STR-4 | Der Soundness-Check meldet im Gesamtlauf „OptionToComplete“ und „ProperCompletion“ an vier Endereignissen ([#79](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/79)). Ursache: Das Prüfwerkzeug startet alle Startereignisse ohne Auslöser gleichzeitig. Die beiden Zugangswege „Aus Eigeninitiative an LKS interessiert“ und „Person mit Risikofaktoren identifiziert“ laufen in der Prüfung deshalb im selben Fall ab | Begründet, keine Modelländerung: Die beiden Startereignisse sind alternative Zugangswege und treten je Fall nicht gemeinsam auf (Entscheidung des Maintainers vom 15.12.2026). Nachweis: Der Soundness-Check prüft seit [#158](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/pull/158) jeden Zugangsweg einzeln. Ergebnis vom 15.12.2026: Der Weg „Aufforderung durch die Praxis“ erfüllt alle vier Eigenschaften. Der Weg „Eigeninitiative“ endet ordnungsgemäß, unerreicht bleibt dort nur „Versicherte Person zu LKS auffordern“, die zum anderen Weg gehört. Keine Aktivität ist in beiden Wegen unerreichbar | FGDH, Modellierung | 15.12.2026 | begründet, Bestätigung durch die Beteiligten der Abnahme offen |
| 2 | STR-1 | in der früheren Checkliste nicht enthalten | mit Nr. 1 nachgewiesen: Jeder Zugangsweg erreicht ein Ende | FGDH, Modellierung | 15.12.2026 | begründet, siehe Nr. 1 |
| 3 | Version | abgenommene Fassung über Commit festlegen | Commit in Abschnitt 0 bestätigen | FGDH | [PLATZHALTER] | offen |

## 4. Quelle

Projektinterne Dokumentation des MiHUB-Projekts, Bereich „Abnahme der Pfade“, Seite zur Abnahme vom
02.11.2026 (Fassung 5 vom 16.11.2026), gelesen am 14.12.2026. Die Seite ist nicht öffentlich.
