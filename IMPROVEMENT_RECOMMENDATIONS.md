# IMPROVEMENT RECOMMENDATIONS — CAMPUS ONE Audit Recovery Plan

**Current Estimated Mark:** **18.0 / 30 (60.0%)**  
**Potential Recoverable Marks:** **+12.0 / 30** (if all `P0` and `P1` corrections are genuinely executed and verified)

---

## Priority P0: Mandatory Blockers (Required to Pass `Q4`, `Q5`, and Final Submission)

### 1. Supply the Official Assignment Document & Marking Rubric
- **Addresses:** All Categories (`Q1–Q5`)
- **Action:** Place the official course assignment document in the project directory and run a final verification check against exact rubric weights, formatting rules, and page/word requirements.

### 2. Execute Real Usability Testing with 5 Participants (`U1–U5`)
- **Addresses:** `Q4` (Checks 5 & 6 — currently `0` empirical marks)
- **Action:**
  1. Recruit at least 5 real university students (`U1–U5`) and follow [docs/stage-4/usability-testing-plan.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/usability-testing-plan.md).
  2. Obtain consent (anonymous codes only) and run Tasks 1–3 from [user-task-scenarios.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/user-task-scenarios.md).
  3. Record genuine completion status, elapsed times, errors, assistance, and post-test interview feedback in [observation-form.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/observation-form.md) and [feedback-template.csv](file:///c:/Users/user/Desktop/abdall/docs/stage-4/feedback-template.csv).

### 3. Produce Evidence-Based Testing Analysis & Redesign Strategy
- **Addresses:** `Q4` (Check 7)
- **Action:** Using only observed `U1–U5` data, author `docs/stage-4/testing-analysis.md`, `main-findings.md` (3–5 prioritized findings), `redesign-strategy.md`, and `before-after-plan.md`.

### 4. Build Prototype II (`>= 2` Redesigned Screens) & Before/After Evidence
- **Addresses:** `Q4` (Checks 8 & 9)
- **Action:**
  1. Preserve Prototype I untouched in `prototype/prototype-1/`.
  2. Implement Prototype II in `prototype/prototype-2/`, modifying at least two screens directly justified by `U1–U5` findings.
  3. Capture `1920x1080` Prototype II screenshots in `docs/stage-4/final-screenshots/` and document side-by-side comparisons in `docs/stage-4/before-after-comparison.md` and `redesign-documentation.md`.

### 5. Complete Real Teamwork Records & Member Contributions
- **Addresses:** `Q5` (Checks 10 & 11)
- **Action:**
  1. Replace all `[Member X Full Name]` / `[Student ID]` placeholders in [docs/stage-1/team-responsibilities.md](file:///c:/Users/user/Desktop/abdall/docs/stage-1/team-responsibilities.md) with real member details and sign-off dates.
  2. Complete Meeting Record 1 and Meeting Record 2 in [docs/stage-1/meeting-records.md](file:///c:/Users/user/Desktop/abdall/docs/stage-1/meeting-records.md) with actual dates, attendees, discussions, and decisions.
  3. Write explicit individual contribution statements for all 3 students in Section 5.4 of the final report.

### 6. Build a ~10-Minute Presentation Deck & Speaker Plan
- **Addresses:** `Q5` (Check 13 — currently `0` marks)
- **Action:** Create a focused 10–12 slide deck (`presentation/CAMPUS_ONE_Presentation.pptx` + `speaker-script.md`) paced for **10 minutes** across all 3 team members (e.g., ~2 min Problem & HCI Goals, ~3 min Prototype I & Demo, ~3 min U1–U5 Testing Findings & Prototype II Before/After, ~2 min Teamwork & Conclusion).

---

## Priority P1: Technical & Report Quality Fixes (Required Before Final Packaging)

1. **Fix PDF Page Numbering (`TI-01`):** Regenerate `report/CAMPUS_ONE_Final_Report.pdf` with `display_header_footer=True` and explicit header/footer HTML templates in Chromium `page.pdf(...)` so every content page displays `Page X of Y` and the running header.
2. **Update DOCX Table of Contents (`TI-02`):** After populating Sections 4 and 5 in `report/CAMPUS_ONE_Final_Report.docx`, open in Microsoft Word, right-click the TOC -> `Update Field` -> `Update Entire Table`, and save.
3. **Clean Workspace Root (`TI-03`):** Remove the leftover Chromium `debug.log` file from `c:\Users\user\Desktop\abdall\`.
4. **Update Final Report Sections 4 & 5 (`Check 12`):** Replace every `[MISSING PLACEHOLDER]` across `CAMPUS_ONE_Final_Report.md`, `.docx`, and `.pdf` with real `U1–U5` results, Prototype II screenshots, Before/After tables, meeting records, and member contributions.

---

## Priority P2: Prototype II Candidates (Apply Only Where Supported by Real `U1–U5` Feedback)

1. **Session-Scoped Request Tracking Sync (`TI-05`):** Append newly generated `DEMO-C1-2026-XXXX` reference codes to the in-memory *Request Tracking* view so testers can verify submitted requests end-to-end.
2. **Design Token Consolidation (`TI-04`):** Import `../../design-system/tokens.css` directly in Prototype II rather than duplicating custom properties.
3. **Screen 4 Layout & Privacy Polish (`TI-06`):** Collapse `#s4-validation-box` height when empty (`min-height: 0` unless an error is active) and evaluate whether verified student details on Screen 4 benefit from an optional privacy mask toggle.
4. **Pre-Design Empirical Context (`Q1`):** If time permits within course scope, briefly contrast Stage 1 hypotheses against `U1–U5` interview observations in the final report appraisal.
