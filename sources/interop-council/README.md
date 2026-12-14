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
| Änderungen | keine. Die Dateien tragen die Originalnamen und sind bytegleich mit dem Abruf |
| Abruf | [PLATZHALTER: Abrufdatum, von der ablegenden Person einzutragen. Die lokale Arbeitskopie der Forschungsgruppe trägt das Dateidatum 2026-04-07] |

Die Angaben zur Lizenz geben den Stand der Quellseite wieder. Sie sind keine Rechtsauskunft. Die
offenen Rechtsfragen zur Quelle (Q1, Q3, Q10 in ADR-0005) liegen beim Justiziariat der TU Dresden.

## Dateien

Prüfsummen (SHA-256) stehen in [`SHA256SUMS`](SHA256SUMS). Prüfen mit
`cd sources/interop-council && sha256sum -c SHA256SUMS`.

| Datei | Teiljourney | Verwendung in MiHUB |
|---|---|---|
| `gesamtprozess-uebersicht.bpmn` | Gesamtprozess-Übersicht | Abgleich mit dem übergreifenden Pfad, kein eigenes Modell |
| `hausarzt.bpmn` | Hausarzt | nicht feinmodelliert, nur Quelle |
| `facharzt.bpmn` | Facharzt | nicht feinmodelliert, nur Quelle |
| `radiologie.bpmn` | Radiologie | nicht feinmodelliert, nur Quelle |
| `molpath.bpmn` | Molekularpathologie | nicht feinmodelliert, nur Quelle |
| `tumorkonferenz.bpmn` | Tumorkonferenz | in `models/lung-cancer-tumor-board-pathway` teilweise übernommen (ADR-0005) |
| `molekulares-tumorboard.bpmn` | Molekulares Tumorboard | in `models/lung-cancer-molecular-tumor-board-pathway` übernommen (ADR-0005) |
| `op.bpmn` | Operation | nicht feinmodelliert, nur Quelle |
| `strahlentherapie.bpmn` | Strahlentherapie | nicht feinmodelliert, nur Quelle |
| `systemische-therapie.bpmn` | Systemische Therapie | nicht feinmodelliert, nur Quelle |
| `palliativmedizin.bpmn` | Palliativmedizin | Grundlage von `models/lung-cancer-palliative-care-pathway` (ADR-0005) |
| `nachsorge.bpmn` | Nachsorge | [PLATZHALTER: Verwendung bestätigen. Der Teilpfad Nachsorge in `models/` ist eine eigene Modellierung] |
| `klinische-studie.bpmn` | Klinische Studie | [PLATZHALTER: Verwendung bestätigen] |

Nicht abgelegt sind die PNG-Darstellungen, das Positionspapier, die Übersicht der Datenelemente
und das GOLD-Whitepaper der Quellseite. Für sie ist keine Lizenz genannt oder die Reichweite des
Lizenzhinweises ist ungeklärt (ADR-0005, Q10).

## Regeln für diesen Ordner

- **Die BPMN-Dateien legt ein Mensch ab.** Agenten schreiben keine `.bpmn`-Dateien (`AGENTS.md`).
- **Keine Änderung an den Dateien**, auch keine Umbenennung, Übersetzung, Formatierung oder
  Korrektur. Wer etwas ändern will, modelliert in `models/` und kennzeichnet die Änderung.
- Der Ordner liegt **außerhalb der Prüfwerkzeuge** (`tools/bpmn-files.mjs`, `ROOTS`) und der
  Namensregel (ADR-0004). Die Dateien behalten ihre Originalnamen.
- Der Ordner ist **nicht Teil des Release-Archivs** und damit nicht der Zenodo-Ablage
  (`.gitattributes`, `export-ignore`).
- Git normalisiert die Zeilenenden hier nicht (`.gitattributes`, `-text`), damit die Prüfsummen
  stimmen.
- Eine neue Fassung der Quelle wird als neuer Abruf mit neuem Datum und neuen Prüfsummen
  abgelegt und in ADR-0006 mit Datumsmarke vermerkt.
