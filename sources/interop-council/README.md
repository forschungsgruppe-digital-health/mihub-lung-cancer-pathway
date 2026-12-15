# Quelldateien: Fachanwender-Journey Onkologie (Interop Council)

> ⚠️ **Fremdmaterial, kein Projektergebnis.** Die BPMN-Dateien in diesem Ordner sind die
> **unveränderten** Teiljourneys des Arbeitskreises „Fachanwender Journey Onkologie“ des Interop
> Council. Sie sind **nicht** in MiHUB überarbeitet, **nicht** mit den Werkzeugen dieses Repositorys
> geprüft, **nicht** abgenommen und **nicht** klinisch validiert. Es gilt der
> [Haftungsausschluss](../../DISCLAIMER.md).

## Zweck

Der Ordner hält die Quelle fest, aus der Teile der Modelle in [`models/`](../../models/) abgeleitet
sind und auf die das Projekt für nicht feinmodellierte Teilpfade verweist. Die Dateien dienen dem
Nachweis der Herkunft und dem Vergleich. Sie werden hier nicht weiterentwickelt. Entscheidung und
Begründung: [ADR-0006](../../docs/decisions/0006-upstream-source-files.md).

## Quelle, Lizenz und Namensnennung

| Angabe | Inhalt |
|---|---|
| Urheber / Namensnennung | Interop Council |
| Werk | Fachanwender Journey Onkologie, BPMNs der verschiedenen Teiljourneys (2023) |
| Quelle | <https://www.ina.gematik.de/community-hub/vernetzen-mitwirken/arbeitskreise/fachanwender-journey-onkologie> (INA – Interoperabilitäts-Navigator der gematik) |
| Nutzungsbedingung laut Quellseite | „Creative Commons: Diese BPMNs können mit Namensnennung ("Interop Council") unter den gleichen Bedinungen weitergeben werden.“ (Schreibweise wie veröffentlicht, abgerufen 2026-09-07, siehe [ADR-0005](../../docs/decisions/0005-licensing-of-derived-models.md)) |
| Lizenz | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), Lizenztext in [`LICENSES/CC-BY-SA-4.0.txt`](../../LICENSES/CC-BY-SA-4.0.txt) |
| Änderungen | am Inhalt keine: Die Dateien sind bytegleich mit dem Abruf. Geändert ist nur der Dateiname, er trägt das Präfix `interop-council-` (Entscheidung des Maintainers vom 14.12.2026). Die Originalnamen stehen in der Tabelle unten |
| Abruf | 14.12.2026 von `https://www.ina.gematik.de/fileadmin/Arbeitskreisdokumente/<Originalname>`. Der Server nennt als letzte Änderung den 25.07.2023. Die Prüfsummen des Abrufs stimmen mit der Arbeitskopie der Forschungsgruppe vom 07.04.2026 überein |

Die Angaben zur Lizenz geben den Stand der Quellseite wieder. Sie sind keine Rechtsauskunft. Die
offenen Rechtsfragen zur Quelle (Q1, Q3, Q10 in ADR-0005) liegen beim Justiziariat der TU Dresden.

## Dateien

Prüfsummen (SHA-256) stehen in [`SHA256SUMS`](SHA256SUMS). Prüfen mit
`cd sources/interop-council && sha256sum -c SHA256SUMS`.

| Datei in diesem Ordner | Originalname der Quelle | Teiljourney | Verwendung in MiHUB |
|---|---|---|---|
| `interop-council-gesamtprozess-uebersicht.bpmn` | `gesamtprozess-uebersicht.bpmn` | Gesamtprozess-Übersicht | Abgleich mit dem übergreifenden Pfad, kein eigenes Modell |
| `interop-council-hausarzt.bpmn` | `hausarzt.bpmn` | Hausarzt | nicht feinmodelliert, nur Quelle |
| `interop-council-facharzt.bpmn` | `facharzt.bpmn` | Facharzt | nicht feinmodelliert, nur Quelle |
| `interop-council-radiologie.bpmn` | `radiologie.bpmn` | Radiologie | nicht feinmodelliert, nur Quelle |
| `interop-council-molpath.bpmn` | `molpath.bpmn` | Molekularpathologie | nicht feinmodelliert, nur Quelle |
| `interop-council-tumorkonferenz.bpmn` | `tumorkonferenz.bpmn` | Tumorkonferenz | bis Release 0.7.0-rc.2 in `models/lung-cancer-tumor-board-pathway` teilweise übernommen (ADR-0005), seit 15.12.2026 nicht mehr in `models/` |
| `interop-council-molekulares-tumorboard.bpmn` | `molekulares-tumorboard.bpmn` | Molekulares Tumorboard | bis Release 0.7.0-rc.2 in `models/lung-cancer-molecular-tumor-board-pathway` übernommen (ADR-0005), seit 15.12.2026 nicht mehr in `models/` |
| `interop-council-op.bpmn` | `op.bpmn` | Operation | nicht feinmodelliert, nur Quelle |
| `interop-council-strahlentherapie.bpmn` | `strahlentherapie.bpmn` | Strahlentherapie | nicht feinmodelliert, nur Quelle |
| `interop-council-systemische-therapie.bpmn` | `systemische-therapie.bpmn` | Systemische Therapie | nicht feinmodelliert, nur Quelle |
| `interop-council-palliativmedizin.bpmn` | `palliativmedizin.bpmn` | Palliativmedizin | Grundlage von `models/lung-cancer-palliative-care-pathway` (ADR-0005) |
| `interop-council-nachsorge.bpmn` | `nachsorge.bpmn` | Nachsorge | Vorarbeit. Der Teilpfad `models/lung-cancer-aftercare-pathway` ist auf Grundlage der Vorarbeiten selbst modelliert |
| `interop-council-klinische-studie.bpmn` | `klinische-studie.bpmn` | Klinische Studie | nicht feinmodelliert. Für den Studieneinschluss wird im Teilpfad entweder diese Teiljourney oder `models/lung-cancer-study-inclusion-pathway` (MASTER-Programm) aufgerufen |

Nicht abgelegt sind die PNG-Darstellungen, das Positionspapier, die Übersicht der Datenelemente
und das GOLD-Whitepaper der Quellseite. Für sie ist keine Lizenz genannt oder die Reichweite des
Lizenzhinweises ist ungeklärt (ADR-0005, Q10).

## Regeln für diesen Ordner

- **Ablage nur auf Anweisung des Maintainers.** Die 13 Dateien wurden am 14.12.2026 auf ausdrückliche Anweisung des Maintainers KI-gestützt abgelegt und mit den Prüfsummen des frischen Abrufs verglichen. Ohne eine solche Anweisung schreiben Agenten keine `.bpmn`-Dateien (`AGENTS.md`).
- **Keine Änderung am Inhalt der Dateien**, auch keine Übersetzung, Formatierung oder
  Korrektur. Wer etwas ändern will, modelliert in `models/` und kennzeichnet die Änderung.
- Der Ordner liegt **außerhalb der Prüfwerkzeuge** (`tools/bpmn-files.mjs`, `ROOTS`) und der
  Namensregel (ADR-0004). Die Dateien tragen den Originalnamen mit dem Präfix `interop-council-`.
- Der Ordner ist **nicht Teil des Release-Archivs** und damit nicht der Zenodo-Ablage
  (`.gitattributes`, `export-ignore`).
- Git normalisiert die Zeilenenden hier nicht (`.gitattributes`, `-text`), damit die Prüfsummen
  stimmen.
- Eine neue Fassung der Quelle wird als neuer Abruf mit neuem Datum und neuen Prüfsummen
  abgelegt und in ADR-0006 mit Datumsmarke vermerkt.
