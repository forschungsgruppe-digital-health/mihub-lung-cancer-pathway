# Modelle / Models

BPMN-2.0-Modelle des Lungenkrebs-Patientenpfads. Namenskonvention:
`lung-cancer-<phase>-pathway.{bpmn,svg}` (kebab-case; [ADR-0004](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/blob/main/docs/decisions/0004-repo-structure-and-model-naming.md);
in der CI als eigener blockierender Schritt geprüft mit `npm run check:naming`). Jede `.bpmn`-Quelle hat eine zugehörige
`.svg`-Visualisierung gleichen Namens.

Die Spalten **Umfang** und **Rollen** sind aus den Start-/Endereignissen bzw. den Pool-/Lane-Namen der `.bpmn`-Dateien
abgelesen (Stand 2026-09-07); **Status** nennt das offene Konformitäts-Issue je Modell (Konformitäts-Gate vom 2026-09-04,
Sammel-Issue [#49](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/49)) und das
Soundness-Urteil (STR-1…4, beratend); **Quellen** verweist auf die Zeile des Modells in
[`docs/governance/clinical-sources.md`](../docs/governance/clinical-sources.md).

> **Lesehilfe zur Spalte „Status“:** Die dort genannten Befunde stammen aus der **automatischen Prüfung der Modell-Zeichnung**
> (Namenskonventionen, Gateway-Typen, Struktur, Erreichbarkeit) und sagen **nichts über die medizinische Richtigkeit** aus — diese
> entscheidet der **Abnahmetest**, den **bisher zwei Modelle im Kommentierungsverfahren bestanden haben** (Screening und initialer Einstieg, siehe [`docs/governance/protokolle/`](../docs/governance/protokolle/)) (Version 1.0.0 bleibt der ersten „Abnahme“ vorbehalten).
> „Soundness VIOLATION/INCONCLUSIVE“ heißt: der automatische Modellprüfer fand einen nicht erreichbaren oder nicht terminierenden Pfad
> bzw. konnte das Modell nicht analysieren — auch das ist eine Aussage über die Modellierung, nicht über die Medizin; die je Modell verlinkten Issues beschreiben jeden Befund auf Deutsch.
> _"Status" findings are automated checks of the model DRAWING, not of the medicine — medical correctness is decided in the acceptance test („Abnahmetest“), which no model has passed yet._

| Modell (`models/…`) | Phase | Umfang (Start → Ende) | Rollen (Pools/Lanes) | Status | Quellen |
|---|---|---|---|---|---|
| `lung-cancer-overarching-pathway` | Übergreifend | Zugang zur Versorgung → Ende der Versorgung / Kein Lungenkarzinom / Screeningzyklus beendet oder keine Teilnahme | Pool „Versorgungsnetzwerk Lungenkrebs (CCCN)“ ohne Lanes. Die Rollen stehen in den aufgerufenen Teilpfaden | Arbeitsfassung vom 14.12.2026 ([#143](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/143)). bpmnlint ohne Befund, Hinweise zu SYN-2 (drei Endereignisse) und SYN-4 (141 Elemente). Abnahme folgt den Teilpfaden ([#118](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/118)) | Eigene Modellierung in MiHUB auf Grundlage von CraNE WP6 und INA — [Quellen](../docs/governance/clinical-sources.md) |
| `lung-cancer-initial-entry-pathway` | Initialer Einstieg | Symptome bemerkt / Zufallsbefund erhalten → Ins klinische Setting verwiesen / Abklärung abgeschlossen | Pools „Versicherte / Betroffene Person“, „Allgemein-/ Innere Medizin / Zuweiser“, „Radiologie“ (ohne Lanes) | Modell vorhanden; Konformitäts-Gate offen ([#89](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/89): 0 blockierende Befunde, 4 beratende; Soundness VIOLATION) | S3-Leitlinie Lungenkarzinom, Kap. 6 — [Quellen](../docs/governance/clinical-sources.md) |
| `lung-cancer-screening-pathway` | Krebsfrüherkennung | Aufforderung zum LKS erhalten / Aus Eigeninitiative an LKS interessiert → Screening beendet / Überweisung zur weiteren Behandlung wird nachgegangen | Pools „Versicherte / Zu untersuchende Person“, „Arbeitsmedizin / Allgemeinmedizin / Innere Medizin“, „Radiologische Praxis / Klinik“ (Lanes „Erstbefunder (Radiologe)“, „Zweitbefunder (Radiologe)“) | Modell vorhanden; Konformitäts-Gate offen ([#79](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/79): 0 blockierende Befunde, 3 beratende; Soundness VIOLATION) | LuKrFrühErkV, G-BA, Workshops 1/2 — [Quellen](../docs/governance/clinical-sources.md) |
| `lung-cancer-diagnostic-pathway` | Diagnostik | Akuteinweisung erhalten / Überweisung erhalten → Staging-Diagnostik beendet / Übergang in Behandlungsplanungsphase / Übergang in Behandlungsphase / Austritt aus Lungenkrebspfad | Pools „Patient:in“ und „Klinik/Zentrum“ (Lanes Notaufnahme, Pneumologie, zuständige Abteilung, Radiologie, Nuklearmedizin, Pathologie), dazu „Zuweisende Einrichtung“ und „Hausärztliche Praxis“ ohne eigenen Ablauf | Überarbeitete Fassung nach S3-Leitlinie (Stand 03.12.2026), **in Abnahme** ([#135](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/135)). `lint:bpmn` meldet 4 Fehler ([#80](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/80)) | Eigene Modellierung in MiHUB nach S3-Leitlinie Lungenkarzinom 5.1 auf Grundlage von CraNE WP6 / INA — [Quellen](../docs/governance/clinical-sources.md) |
| `lung-cancer-patient-consultation-pathway` | Patientengespräch | Termin für das Patientengespräch → Ende des Patientengesprächs | Pool „Patientengespräch“; die Pools „Hausärztliche Praxis“ und „Fachärztliche Praxis“ sind leere Platzhalter (siehe [#49](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/49)) | Modell vorhanden; Konformitäts-Gate offen ([#81](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/81): 10 blockierende Befunde; Soundness INCONCLUSIVE) | CraNE WP6 / INA (LC-SoS-Referenzen) — [Quellen](../docs/governance/clinical-sources.md) |
| `lung-cancer-tumor-board-pathway` | Tumorboard | Therapeutische oder diagnostische Fragestellung für den Patienten → Ende des Tumorboards | Pool „Tumorboard (TB)“ (ohne Lanes) | Modell vorhanden; Konformitäts-Gate offen ([#82](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/82): 15 blockierende Befunde; Soundness VIOLATION) | CraNE WP6 / INA (LC SoS 1.2.3) — [Quellen](../docs/governance/clinical-sources.md) |
| `lung-cancer-molecular-tumor-board-pathway` | Molekulares Tumorboard | Bestimmte Patienten mit fortgeschrittenen Krebserkrankungen und Patienten mit besonderen genetischen Konstellationen → Ende des MTB | Pool „Molekulares Tumorboard (MTB)“ (ohne Lanes) | Modell vorhanden; Konformitäts-Gate offen ([#83](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/83): 12 blockierende Befunde; Soundness VIOLATION) | CraNE WP6 / INA (LC SoS 1.2.4); nNGM-Bezug zu ergänzen — [Quellen](../docs/governance/clinical-sources.md) |
| `lung-cancer-treatment-planning-pathway` | Behandlungsplanung | Patient:in hat Diagnose → Übergang in Behandlungsphase / Übergang zurück zur Diagnostik-Phase | Pools „Klinik/Zentrum“, „Patient:in“ und „Hausärztliche Praxis“ | Neu in MiHUB (Stand 03.12.2026), **in Abnahme** ([#136](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/136)). `lint:bpmn` ohne Befund | Eigene Modellierung in MiHUB nach S3-Leitlinie Lungenkarzinom 5.1 — [Quellen](../docs/governance/clinical-sources.md) |
| `lung-cancer-treatment-pathway` | Behandlung | Beginn der Behandlungsphase → Ende der Behandlungsphase (Übergang in Nachsorge) | Pools „Klinik/Zentrum“, „Patient:in“ und „Hausärztliche Praxis“ | Überarbeitete Fassung nach S3-Leitlinie (Stand 03.12.2026), **in Abnahme** ([#137](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/137)). `lint:bpmn` ohne Befund | Eigene Modellierung in MiHUB nach S3-Leitlinie Lungenkarzinom 5.1 auf Grundlage von CraNE WP6 / INA — [Quellen](../docs/governance/clinical-sources.md) |
| `lung-cancer-study-inclusion-pathway` | Studieneinschluss (MASTER-Programm) | Neue Patientin / neuer Patient → Follow-up abgeschlossen / Patient:in für MASTER nicht geeignet / Dropout | Pool „MASTER“; Lanes „Study Nurse / Dokumentation (Team Dresden)“, „MASTER Dresden“, „Pathologie Dresden“, „MASTER Heidelberg“, „MASTER-Patient:in“, „Zuweiser:in“ | Modell aus dem Vorprojekt MiHUBx (FGDH und NCT Dresden), am 14.12.2026 aufgenommen; keine formale Abnahme vorgesehen (Entscheidung des Maintainers: in der 1. Förderperiode entwickelt). Konformitäts-Gate offen: 14 blockierende bpmnlint-Befunde, davon 3 OR-Gateways, 316 Flusselemente auf einer Ebene (SYN-4). Deutsche und englische Beschriftung KI-gestützt ergänzt (auch im Pathway Modeler eingespielt), am 14.12.2026 ein zweites Mal KI-gestützt geprüft, die Durchsicht durch einen Menschen steht aus. Die Funktionsadresse in einem Aufgabennamen ist auf der Kontaktseite des NCT/UCC Dresden zum MASTER-Programm veröffentlicht und bleibt im Modell (Entscheidung des Maintainers vom 14.12.2026) | Prozessaufnahme im MASTER-Programm (MiHUBx); keine Leitlinienzuordnung im Modell |
| `lung-cancer-palliative-care-pathway` | Palliativversorgung | Patient mit gesicherter Lungenkrebsdiagnose, palliativ/nicht-heilbar → Versorgungszyklus abgeschlossen / Tod des Patienten | Pool „Primärbehandelnde Einrichtungen“; Lanes „Primärbehandelnde (Hausarzt / Onkologe) …“ und „Onkologe / Pneumologe“ | Entwurf/WIP, Stand des Pathway Modeler vom 14.12.2026 (der aus der Fachanwender Journey stammende Teil ist entfernt); Konformitäts-Gate offen ([#85](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/85): `lint:bpmn` meldet 16 Fehler, vor der Angleichung 18; Soundness INCONCLUSIVE) | Leitlinie im Modell nicht benannt — [Quellen](../docs/governance/clinical-sources.md) |
| `lung-cancer-aftercare-pathway` | Nachsorge | Patient:in nach kurativer Therapie → Abschluss der spezialfachärztlichen Nachsorge und Übergang in die ausschließlich primärärztliche Versorgung / Screening und Versorgung Langzeitüberlebender / Tumorkonferenz-Vorstellung veranlasst | Pools „Nachsorge (ambulante Versorgung)“ und „Behandelndes Krankenhaus (Lungenkrebszentrum)“; Lanes „Koordinierende nachsorgende Praxis (hausärztlich, pneumologisch, onkologisch)“, „Mitbehandelnde Einrichtungen (Radiologie, Pneumologie, Nuklearmedizin, Labor)“, „Patient:in“ | Überarbeitete Fassung vom 15.12.2026 mit intervallbasierter und symptomorientierter Nachsorge, **in Sichtung bis 23.12.2026** ([Abnahmedokumentation](../docs/governance/protokolle/aftercare.md)). `lint:bpmn` ohne Befund, kein OR-Gateway ([#86](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/86)). Soundness INCONCLUSIVE wegen eines Zeitereignisses ([#161](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/161)) | Eigene Modellierung in MiHUB nach S3-Leitlinie Lungenkarzinom und Onkopedia, Workshop und Kommentierungen der Projektpartner — [Quellen](../docs/governance/clinical-sources.md) |

Die Start-/Endereignisse sind bei Modellen mit mehreren Pools auf die Ereignisse der Patient:innen-Perspektive gekürzt;
alle Ereignisse stehen in der jeweiligen `.bpmn`-Datei. **Qualitätsindikatoren** (`cp:qualityIndicator`, BPMN4CP) tragen
drei Modelle: Tumorboard 2, Molekulares Tumorboard 2, Studieneinschluss 1 (zusammen 5) — die übrigen neun keine. In den im Projekt feinmodellierten Modellen sind sie bewusst entfernt, weil ihre Erhebung in MiHUB nicht vorgesehen ist (#145). Gängige BPMN-Editoren verwerfen diese Angaben beim Speichern, siehe den Hinweis im [README](../README.md#verwendung).

## Sprachen

**Deutsch ist die maßgebliche Sprache der Modelle.** Der Name eines Elements (`name`, bei Anmerkungen `text`) ist deutsch. Jedes beschriftete Element trägt zusätzlich die Einträge `i18n:translation` für Deutsch (`de`, gleich dem Namen) und Englisch (`en`).

> ⚠️ **Die englischen Beschriftungen sind KI-basierte Übersetzungen** (Claude, Anthropic). Stand 15.12.2026 sind sie in allen zwölf Modellen vollständig, aber **noch nicht von einem Menschen durchgesehen**. Fachbegriffe, Rechtsverweise und Abkürzungen des deutschen Gesundheitswesens (zum Beispiel ePA, KIM, KV, APV/SPV) sind teils beibehalten. Bei Abweichungen gilt der deutsche Text. Einzelheiten: [`AI_USAGE.md`](../AI_USAGE.md).
>
> _The English labels are AI-based translations and have not yet been reviewed by a human. German is the authoritative language._

### Lizenz / Licence

Die Modelle und ihre SVG-Renderings stehen unter **[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)** (Weitergabe unter gleichen Bedingungen) — Teile sind aus den CC-BY-SA-4.0-BPMNs der INA-Fachanwender-Journey Onkologie abgeleitet (Herkunft siehe unten; Entscheidung [ADR-0005](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/blob/main/docs/decisions/0005-licensing-of-derived-models.md)). Das Abnahmetest-Instrument und die Dokumentation bleiben CC BY 4.0.

### Farblegende / Colour legend

Die Modelle nutzen drei Farbkonventionen, die in den `.bpmn`/`.svg`-Dateien selbst nicht erläutert sind
(_the models carry three colour conventions that are not explained inside the files_):

- **Orange (`#ff9200`) umrandete Elemente** = Ergänzungen bzw. Abweichungen gegenüber dem
  CraNE-WP6-Lungenkrebspfad und der INA Fachanwender Journey Onkologie (Interop Council), aus denen die Modelle
  `diagnostic`, `patient-consultation`, `tumor-board`, `molecular-tumor-board`, `treatment` und `overarching`
  abgeleitet sind (eingeführt mit Commit `d1a0b43`, 2026-03-17: „Highlights (orange) the delta between CraNE and
  Interop Council pathway“). _Orange border = delta to the CraNE / Interop Council source pathway._
- **Nachsorge-Modell** (`aftercare`): Die rot (`#ff2600`) und grün (`#00f900`) umrandeten Review-Markierungen aus dem Workshop-Review-Zyklus (bis 2026-07-08) sind mit der Fassung vom 15.12.2026 entfernt. Das Modell trägt keine Farbmarkierungen mehr. _Since the version of 2026-12-15 the `aftercare` model no longer carries review colour marks._
- **Rot (`#ff0000` / `#e40707`) umrandete Textannotationen und Elemente im übergreifenden Modell** = offene
  Reviewer-Fragen (z. B. „Gibt es davor ein ‚Entlassungsgespräch‘?“, „löschen?“), die im Konformitäts-Issue
  [#78](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/issues/78) nachgehalten werden.
  _Since the working version of 2026-12-14 the `overarching` model no longer carries reviewer annotations or quality indicators (#143, #145)._

Vereinzelte weitere Farben (blau `#0000ff` in `treatment` und `overarching`, ein rotes Element in `palliative-care`) sind
nicht dokumentiert.

### Herkunft / Provenance

Stand 2026-09-07 (Element-ID-Abgleich und Git-Historie, siehe [ADR-0005](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/blob/main/docs/decisions/0005-licensing-of-derived-models.md)); die Lizenzfrage der abgeleiteten Modelle ist in Prüfung, die Lizenzangaben bleiben bis dahin unverändert.

| Modell | Herkunft |
|---|---|
| `palliative-care` | INA-Datei-Kopie (`palliativmedizin.bpmn`, Import 2026-04-28), seither stark erweitert |
| `molecular-tumor-board` | INA-Datei-Kopie (`molekulares-tumorboard.bpmn`) über den CraNE-Import; Prozess-ID noch identisch |
| `tumor-board` | INA-Anteile + CraNE-Template |
| `diagnostic`, `patient-consultation`, `overarching`, `treatment` | CraNE-Template (Sub-Task 6.4.2, FGDH-Autorenschaft) + INA-Elemente auf Label-Ebene (orange markiert) |
| `initial-entry`, `screening`, `aftercare` | FGDH-Original (S3-Leitlinie / LuKrFrühErkV / Workshops) |

### Verknüpfung / Linking

Das übergreifende Modell ruft die Teilpfade über **Aufrufaktivitäten** (Call Activities) auf. Jede trägt ein `calledElement`
der Form `Process_lung-cancer-<phase>-pathway`, das auf den Prozess des Teilpfads in diesem Ordner zeigt (Stand 15.12.2026):

| Aufrufaktivität im übergreifenden Modell (`id`) | ruft auf |
|---|---|
| „Lungenkrebs-Screening durchführen“ (`Activity_09q6006`) | `lung-cancer-screening-pathway` |
| „Verdacht ambulant abklären“ (`Activity_Vorschau_Einstieg`) | `lung-cancer-initial-entry-pathway` |
| „Diagnostik durchführen“ (`Activity_16oze6f`) | `lung-cancer-diagnostic-pathway` |
| „Behandlung planen“ (`Activity_07ykmjo`) | `lung-cancer-treatment-planning-pathway` |
| „Behandlung durchführen“ (`Activity_00jcqor`) | `lung-cancer-treatment-pathway` |
| „Patient:in in klinische Studie einschließen“ (`Activity_1bp1ni9`) | `lung-cancer-study-inclusion-pathway` |
| „Palliativversorgung frühzeitig einbinden“ (`Activity_150mwao`) | `lung-cancer-palliative-care-pathway` |
| „Palliativversorgung durchführen“ (`Activity_1dixsrq`) | `lung-cancer-palliative-care-pathway` |
| „Nachsorge durchführen“ (`Activity_1lzf9md`) | `lung-cancer-aftercare-pathway` |

Der Aufruf für die klinische Studie zeigt standardmäßig auf den Studieneinschluss des MASTER-Programms. Der allgemeine Pfad
„Klinische Studie“ des Interop Council (`sources/interop-council/`) ist in anderem Kontext als zweites Ziel zulässig
(Entscheidung des Maintainers vom 14.12.2026).

**Ohne Aufruf** aus einem anderen Modell sind `lung-cancer-patient-consultation-pathway`, `lung-cancer-tumor-board-pathway` und
`lung-cancer-molecular-tumor-board-pathway`. Sie tragen eine Prozesskennung derselben Form und stehen als eigenständige Modelle
neben dem übergreifenden Pfad.

_The overarching model calls the sub-pathways through call activities whose `calledElement` has the form `Process_lung-cancer-<phase>-pathway` (table above, as of 2026-12-15). The call activity for the clinical study targets the MASTER study-inclusion pathway by default; the general clinical-study journey of the Interop Council (`sources/interop-council/`) is a permissible second target in another context (maintainer decision 2026-12-14). The patient-consultation, tumor-board and molecular-tumor-board models are not called from another model._

> **Abnahmetest / Status:** siehe [`../docs/governance/`](../docs/governance/); klinische Quellen je Modell in
> [`../docs/governance/clinical-sources.md`](../docs/governance/clinical-sources.md).
> **Bekannte Modellprobleme:** [`docs/model-issues/`](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/tree/main/docs/model-issues)
> (nicht Teil des Release-Archivs).
> **Änderungen** an Modellen erfolgen ausschließlich durch Modellierer:innen (Agenten sind
> read-only, Abnahmetest SEM-6 Face Validity) — siehe [`AGENTS.md`](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/blob/main/AGENTS.md) und
> [`CONTRIBUTING.md`](https://github.com/forschungsgruppe-digital-health/mihub-lung-cancer-pathway/blob/main/CONTRIBUTING.md).
