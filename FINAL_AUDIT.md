# FINAL AUDIT REPORT — CAMPUS ONE (Course 503221)

**Auditor Role:** Strict University HCI Project Evaluator  
**Project:** CAMPUS ONE – Smart Student Services Kiosk  
**Course:** Human-Computer Interaction (503221) — First Semester 2026/2027  
**Overall Audit Verdict:** **INCOMPLETE / NOT READY FOR FINAL SUBMISSION**  
**Estimated Mark:** **18.0 / 30 (60.0%)**  

> **Strict Grading Policy:** Zero marks are awarded for missing empirical data, unbuilt Prototype II screens, blank meeting templates, placeholder team names, or uncreated presentation materials. Additionally, the **official assignment document** was not supplied in the workspace, preventing full verification against institution-specific rubric sub-clauses.

---

## 1. Estimated Marks Breakdown (Out of 30)

| Marking Category | Max Marks | Estimated Mark | Status | Primary Justification |
|---|---:|---:|---|---|
| **Q1. HCI Principles & Problem** | 6.0 | **5.0** | `PARTIAL` | Problem statement, objectives, target users, and all 5 HCI factors are thoroughly documented (`docs/stage-1/`, `docs/stage-3/`). Deducted `1.0` mark because the official assignment PDF is absent (preventing rubric confirmation) and Stage 1/2 problem assumptions lack empirical pre-design user survey/interview data. |
| **Q2. Interaction Concept & Flow** | 6.0 | **5.0** | `PARTIAL` | Complete 5-screen architecture, Mermaid & PNG User Flow diagrams, edge cases, and working offline `1920x1080` Prototype I (`prototype/prototype-1/`). Deducted `1.0` mark because *Tuition Fees* and *Request Tracking* only open static Scope Preview modals and `styles.css` duplicates rather than imports `design-system/tokens.css`. |
| **Q3. Cognitive & Emotional Design** | 6.0 | **5.5** | `PARTIAL` | Strong, concrete Attention and Memory analysis (`attention-and-memory.md`) and Emotional Experience safeguards (mask toggle, timeout countdown, calm inline alerts, clear confirmation) tied directly to code. Deducted `0.5` mark because Screen 4 displays verified student data unmasked in public and timeout has no audio cue. |
| **Q4. User Feedback & Re-design** | 6.0 | **1.0** | `FAIL` | Testing protocol and templates exist (`docs/stage-4/`), earning `1.0` mark for research preparation. Zero marks awarded for testing execution, findings, Prototype II, and before-and-after evidence (`U1–U5` logs are empty; `prototype/prototype-2/` does not exist). |
| **Q5. Teamwork & Communication** | 6.0 | **1.5** | `FAIL` | Report follows the 5-section structure and directory organization is mostly clean. Zero marks awarded for meetings (blank templates), member names/contributions (placeholders only), and the 10-minute presentation (completely missing). Additional penalty for unrendered PDF page numbers. |
| **TOTAL** | **30.0** | **18.0** | **INCOMPLETE** | **12.0 marks withheld strictly due to missing empirical, Prototype II, teamwork, and presentation evidence.** |

---

## 2. Detailed Evaluation of the 14 Mandatory Checks

### Check 1: Are all five HCI factors explained?
- **Status:** `PASS`
- **Evidence:** [docs/stage-3/hci-analysis.md](file:///c:/Users/user/Desktop/abdall/docs/stage-3/hci-analysis.md), [design-decision-matrix.md](file:///c:/Users/user/Desktop/abdall/docs/stage-3/design-decision-matrix.md), [prototype/prototype-1/HCI_EXPLANATION.md](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/HCI_EXPLANATION.md), and Section 3 (`3.1`–`3.5`) of [report/CAMPUS_ONE_Final_Report.md](file:///c:/Users/user/Desktop/abdall/report/CAMPUS_ONE_Final_Report.md) analyze **Usability, Consistency, Navigation, Learnability, and Emotional Experience** in concrete detail against implemented elements.
- **Missing Items:** None for Prototype I. (Must be updated once Prototype II is built.)
- **Required Correction:** None for Prototype I; re-verify after Prototype II redesign.

### Check 2: Are Attention and Memory decisions clearly explained?
- **Status:** `PASS`
- **Evidence:** [docs/stage-3/attention-and-memory.md](file:///c:/Users/user/Desktop/abdall/docs/stage-3/attention-and-memory.md) documents 3 Attention decisions (`A1–A3`) and 3 Memory decisions (`M1–M3`) with screen, element, principle, benefit, and limitation; summarized in Section 3.6–3.7 of the final report.
- **Missing Items:** None for Prototype I.
- **Required Correction:** Keep updated when Prototype II changes screen elements.

### Check 3: Are there 3–5 connected screens?
- **Status:** `PASS`
- **Evidence:** [docs/stage-2/screen-architecture.md](file:///c:/Users/user/Desktop/abdall/docs/stage-2/screen-architecture.md) and [prototype/prototype-1/index.html](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/index.html) implement **5 connected primary screens** (`#screen-1` Welcome, `#screen-2` Services, `#screen-3` Student Verification, `#screen-4` Request Review, `#screen-5` Success), verified by Playwright E2E navigation tests and 5 `1920x1080` PNG screenshots.
- **Missing Items:** Secondary services (*Tuition Fees*, *Request Tracking*) are modal previews rather than full screens; Prototype II screens (`prototype/prototype-2/`) do not exist yet.
- **Required Correction:** Maintain 5 connected screens in Prototype II and document whether secondary services remain preview-scoped.

### Check 4: Is the complete user flow understandable?
- **Status:** `PASS`
- **Evidence:** [docs/stage-2/user-flow.md](file:///c:/Users/user/Desktop/abdall/docs/stage-2/user-flow.md) (narrative + Mermaid `flowchart TD`), [docs/stage-2/navigation-specification.md](file:///c:/Users/user/Desktop/abdall/docs/stage-2/navigation-specification.md), [docs/stage-2/edge-cases.md](file:///c:/Users/user/Desktop/abdall/docs/stage-2/edge-cases.md), and [report/figures/user-flow-diagram.png](file:///c:/Users/user/Desktop/abdall/report/figures/user-flow-diagram.png) clearly depict entry, validation loops, editing, cancellation, and timeout reset.
- **Missing Items:** None for Prototype I.
- **Required Correction:** Update User Flow diagram if Prototype II alters screen transitions.

### Check 5: Are there at least five actual user testing participants?
- **Status:** `FAIL`
- **Evidence:** [docs/stage-4/usability-testing-plan.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/usability-testing-plan.md), [observation-form.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/observation-form.md), and [feedback-template.csv](file:///c:/Users/user/Desktop/abdall/docs/stage-4/feedback-template.csv) define anonymous participant slots `U1–U5`, **all of which are completely blank**.
- **Missing Items:** Real testing sessions, consent logs, and observations for at least 5 real participants (`U1–U5`).
- **Required Correction:** Conduct real usability testing with >= 5 university students and record authentic data in `feedback-template.csv` and `observation-form.md`.

### Check 6: Are 2–3 user tasks tested?
- **Status:** `FAIL`
- **Evidence:** Three tasks are *authored* in [docs/stage-4/user-task-scenarios.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/user-task-scenarios.md) (Find Certificate Service, Complete Request, Identify Reference Number), but **0 task executions by human participants** are recorded. (Automated Playwright verification tests functional code, not human usability.)
- **Missing Items:** Actual participant task completion outcomes, completion times, error counts, and assistance logs for Tasks 1–3 across `U1–U5`.
- **Required Correction:** Execute Tasks 1–3 with all 5 participants and log observed timings, errors, and completions.

### Check 7: Are 3–5 real findings documented?
- **Status:** `FAIL`
- **Evidence:** `docs/stage-4/testing-analysis.md` and `docs/stage-4/main-findings.md` do not exist; Section 4.4 of the final report contains only `[MISSING PLACEHOLDER]`.
- **Missing Items:** Real testing data analysis, prioritization by impact/frequency/severity, and 3–5 evidence-backed findings.
- **Required Correction:** Analyze real `U1–U5` data to produce `testing-analysis.md` and `main-findings.md`, then populate Section 4.3–4.4 of the report.

### Check 8: Are at least two screens redesigned?
- **Status:** `FAIL`
- **Evidence:** `prototype/prototype-2/`, `docs/stage-4/redesign-strategy.md`, and `docs/stage-4/redesign-documentation.md` do not exist.
- **Missing Items:** Evidence-based redesign strategy and working **Prototype II** modifying at least two screens.
- **Required Correction:** Document `redesign-strategy.md` from real findings, build `prototype/prototype-2/`, and test the updated prototype.

### Check 9: Are before-and-after screenshots included?
- **Status:** `FAIL`
- **Evidence:** Only Prototype I screenshots (`prototype/prototype-1/screenshots/screen-1..5.png`) exist. `docs/stage-4/final-screenshots/` and `before-after-comparison.md` are absent; Section 4.5 of the report shows `[MISSING]` for all Prototype II columns.
- **Missing Items:** Prototype II screenshots of all updated screens plus side-by-side Before/After comparisons and justification.
- **Required Correction:** Capture Prototype II screenshots, build `before-after-comparison.md`, and embed Figures 7–11 in the final report.

### Check 10: Are two actual team meetings documented?
- **Status:** `FAIL`
- **Evidence:** [docs/stage-1/meeting-records.md](file:///c:/Users/user/Desktop/abdall/docs/stage-1/meeting-records.md) contains two blank templates with `[YYYY-MM-DD]`, `[Member Name]`, and `[Describe decision]` placeholders. Section 5.1–5.2 of the report flags both as `[MISSING]`.
- **Missing Items:** Real dates, times, locations, attendee checks, discussion summaries, decisions, and action items for Meeting #1 and Meeting #2.
- **Required Correction:** Hold/document the two actual team meetings in `meeting-records.md` and update Section 5.1–5.2 of the report.

### Check 11: Are all member responsibilities documented?
- **Status:** `PARTIAL`
- **Evidence:** [docs/stage-1/team-responsibilities.md](file:///c:/Users/user/Desktop/abdall/docs/stage-1/team-responsibilities.md) defines a detailed 3-member responsibility matrix across Stages 1–4, **but** uses placeholders (`[Member 1 Full Name]`, `[Student ID]`, `[Initials]`), and individual actual contributions (Section 5.4) are missing.
- **Missing Items:** Real names, student IDs, emails, signed confirmation dates, and actual verified contributions for all 3 students.
- **Required Correction:** Replace all placeholders in `team-responsibilities.md` and complete Section 5.3–5.4 of the final report.

### Check 12: Does the report follow the required five-section structure?
- **Status:** `PARTIAL`
- **Evidence:** [report/CAMPUS_ONE_Final_Report.md](file:///c:/Users/user/Desktop/abdall/report/CAMPUS_ONE_Final_Report.md), `.docx`, and `.pdf` follow Sections 1 (`a1`), 2 (`a2`), 3 (`a3`), 4 (`b1`), and 5 (`b2`), with TOC and labeled Prototype I figures.
- **Missing Items / Defects:** (a) Sections 4 (`b1`) and 5 (`b2`) contain major `[MISSING PLACEHOLDER]` blocks; (b) `CAMPUS_ONE_Final_Report.pdf` failed to render visible page numbers/headers because `display_header_footer=False` was passed to Chromium; (c) `CAMPUS_ONE_Final_Report.docx` TOC XML field shows empty page numbers until manually updated in Microsoft Word; (d) Official assignment marking sheet is missing.
- **Required Correction:** Populate Sections 4 & 5 after real work, fix Playwright PDF `display_header_footer=True` with explicit header/footer templates, and update Word TOC fields.

### Check 13: Is the presentation approximately 10 minutes?
- **Status:** `FAIL`
- **Evidence:** Workspace file listing confirms **no presentation file** (`.pptx`, `.pdf` slides, `presentation.md`, or timed speaker script) exists anywhere in `c:\Users\user\Desktop\abdall`.
- **Missing Items:** Slide deck, presenter allocation across the 3 team members, live prototype demo plan, and ~10-minute timing breakdown.
- **Required Correction:** Create a structured 10-minute presentation deck (e.g., `presentation/CAMPUS_ONE_Presentation.pptx` + `speaker-script.md`) with timed sections (~2 min per section/demo) and rehearsal notes.

### Check 14: Are all files readable and properly organized?
- **Status:** `PARTIAL`
- **Evidence:** Most files are cleanly organized under `docs/stage-1/` through `docs/stage-4/`, `design-system/`, `prototype/prototype-1/`, and `report/`.
- **Missing Items / Defects:** An untracked Chromium runtime log ([debug.log](file:///c:/Users/user/Desktop/abdall/debug.log)) sits in the workspace root; expected Stage 4 analysis files and `prototype/prototype-2/` are absent; official assignment PDF is absent.
- **Required Correction:** Delete `debug.log`, add missing Stage 4/Prototype II/presentation directories, and keep a root `README.md` index if helpful.
