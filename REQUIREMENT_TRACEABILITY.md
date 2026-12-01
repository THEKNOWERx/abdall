# REQUIREMENT TRACEABILITY MATRIX — CAMPUS ONE (Course 503221)

**Audit Baseline:** Verified Workspace Files in `c:\Users\user\Desktop\abdall`  
**Note:** The official assignment document/marking rubric was not provided in the workspace; traceability maps the 5 marking categories (`Q1–Q5`) and 14 evaluator checks to actual repository artifacts.

---

## 1. Marking Category Traceability (`Q1–Q5`)

| Category | Max | Est. | Status | Linked Artifacts | Critical Gap Blocking Full Marks |
|---|---:|---:|---|---|---|
| **Q1. HCI Principles & Problem** | 6.0 | **5.0** | `PARTIAL` | `docs/stage-1/project-proposal.md`, `problem-statement.md`, `user-personas.md`, `user-needs.md`; `docs/stage-3/hci-analysis.md`; `report/CAMPUS_ONE_Final_Report.md` (Sec 1 & 3) | Official assignment document missing for rubric cross-check; Stage 1 problem hypotheses not backed by empirical pre-design survey/interviews. |
| **Q2. Interaction Concept & Flow** | 6.0 | **5.0** | `PARTIAL` | `docs/stage-2/user-journey.md`, `user-flow.md`, `screen-architecture.md`, `navigation-specification.md`, `edge-cases.md`; `design-system/*`; `prototype/prototype-1/*`; `report/figures/user-flow-diagram.png` | Secondary services (*Tuition Fees*, *Request Tracking*) are static modal previews only; `prototype-1/styles.css` duplicates `design-system/tokens.css`. |
| **Q3. Cognitive & Emotional Design** | 6.0 | **5.5** | `PARTIAL` | `docs/stage-3/attention-and-memory.md`, `design-decision-matrix.md`, `hci-analysis.md`; `prototype/prototype-1/app.js`, `index.html`; `report/CAMPUS_ONE_Final_Report.md` (Sec 3.5–3.7) | Screen 4 displays loaded sample profile unmasked in public; timeout countdown has no audible cue. |
| **Q4. User Feedback & Re-design** | 6.0 | **1.0** | `FAIL` | `docs/stage-4/usability-testing-plan.md`, `user-task-scenarios.md`, `observation-form.md`, `interview-questions.md`, `feedback-template.csv` | **0 real participants tested**; `testing-analysis.md`, `main-findings.md`, `redesign-strategy.md`, `before-after-plan.md`, `prototype/prototype-2/`, and `final-screenshots/` all missing. |
| **Q5. Teamwork & Communication** | 6.0 | **1.5** | `FAIL` | `docs/stage-1/team-responsibilities.md`, `meeting-records.md`; `report/CAMPUS_ONE_Final_Report.{md,docx,pdf}` | Blank meeting records; placeholder team names & missing member contributions; **10-min presentation missing**; PDF page numbers unrendered; `debug.log` in root. |

---

## 2. Granular 14-Check Traceability Table

| Check # | Requirement | Status | Observed Evidence (Exact File Paths) | Missing Items | Required Correction |
|---:|---|---|---|---|---|
| **1** | Five HCI factors explained | `PASS` | `docs/stage-3/hci-analysis.md` (Sec 1–5); `prototype/prototype-1/HCI_EXPLANATION.md`; `report/CAMPUS_ONE_Final_Report.md` (Sec 3.1–3.5) | None for Prototype I | Re-verify descriptions after Prototype II changes |
| **2** | Attention & Memory explained | `PASS` | `docs/stage-3/attention-and-memory.md` (`A1–A3`, `M1–M3`); `docs/stage-3/design-decision-matrix.md`; Report Sec 3.6–3.7 | None for Prototype I | Re-verify after Prototype II changes |
| **3** | 3–5 connected screens | `PASS` | `docs/stage-2/screen-architecture.md`; `prototype/prototype-1/index.html` (`#screen-1` to `#screen-5`) & `screenshots/screen-1..5.png` | Prototype II screens (`prototype/prototype-2/`) | Build Prototype II keeping 5 connected primary screens |
| **4** | Complete user flow understandable | `PASS` | `docs/stage-2/user-flow.md`; `navigation-specification.md`; `edge-cases.md`; `report/figures/user-flow-diagram.png` | None for Prototype I | Update diagram if Prototype II flow changes |
| **5** | >= 5 actual testing participants | `FAIL` | `docs/stage-4/usability-testing-plan.md`, `observation-form.md`, `feedback-template.csv` (slots `U1–U5` exist, empty) | Real data for `U1–U5` | Test >= 5 real student participants and log results |
| **6** | 2–3 user tasks tested | `FAIL` | `docs/stage-4/user-task-scenarios.md` (3 tasks defined; 0 human test runs recorded) | Real participant task timings, completions, errors | Run Tasks 1–3 with `U1–U5` and record outcomes |
| **7** | 3–5 real findings documented | `FAIL` | `report/CAMPUS_ONE_Final_Report.md` Sec 4.4 (`[MISSING PLACEHOLDER]`) | `docs/stage-4/testing-analysis.md`, `main-findings.md` | Analyze `U1–U5` logs and document 3–5 prioritized findings |
| **8** | >= 2 screens redesigned | `FAIL` | Absent: no `prototype/prototype-2/` or `redesign-strategy.md` | `redesign-strategy.md`, `prototype/prototype-2/`, `redesign-documentation.md` | Document redesign strategy and implement Prototype II (>= 2 screens improved) |
| **9** | Before-and-after screenshots | `FAIL` | Prototype I PNGs exist (`prototype/prototype-1/screenshots/`); Prototype II absent | `docs/stage-4/final-screenshots/`, `before-after-comparison.md`, Report Sec 4.5 | Capture Prototype II screenshots and build Before/After comparisons |
| **10** | 2 actual team meetings documented | `FAIL` | `docs/stage-1/meeting-records.md` (2 blank templates); Report Sec 5.1–5.2 (`[MISSING]`) | Real dates, attendees, discussions, decisions | Complete Meeting Records 1 & 2 with real team meeting logs |
| **11** | All member responsibilities documented | `PARTIAL` | `docs/stage-1/team-responsibilities.md` (3-role matrix with `[Member X Full Name]` placeholders) | Real names, IDs, sign-offs, verified contributions (Sec 5.4) | Fill real member identities and actual contribution records |
| **12** | Report follows 5-section structure | `PARTIAL` | `report/CAMPUS_ONE_Final_Report.{md,docx,pdf}` (`a1, a2, a3, b1, b2`, TOC, Figures 1–6) | Real `b1`/`b2` content; PDF page numbers; Word TOC update; Official rubric | Fix PDF page numbering (`display_header_footer=True`), refresh DOCX TOC, fill `b1`/`b2` |
| **13** | Presentation ~10 minutes | `FAIL` | None found anywhere in workspace | Slide deck, speaker notes, 10-min timing allocation | Create ~10-minute presentation slides + speaker guide |
| **14** | Files readable & organized | `PARTIAL` | Clean directories `docs/stage-1..4/`, `design-system/`, `prototype/prototype-1/`, `report/` | Root `debug.log` clutter; missing Stage 4/Proto II/presentation files; missing official assignment doc | Remove `debug.log`, add missing deliverables, verify against assignment PDF |
