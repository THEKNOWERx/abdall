# CAMPUS ONE – Smart Student Services Kiosk: Final HCI Project Report

**Course:** Human-Computer Interaction  
**Course Code:** 503221  
**Semester:** First 2026/2027  
**Project Title:** CAMPUS ONE – Smart Student Services Kiosk  
**Tagline:** *One Place. All Your University Services.*  
**Team Size:** 3 Students  
**Submission Language:** English  

**Team Members (Placeholders — Replace Before Submission):**
- **Member 1:** `[MISSING — Member 1 Full Name]` (`[Student ID]`)
- **Member 2:** `[MISSING — Member 2 Full Name]` (`[Student ID]`)
- **Member 3:** `[MISSING — Member 3 Full Name]` (`[Student ID]`)

---

> **Academic Integrity & Missing Information Notice:**  
> This report compiles all verified artifacts produced across Stages 1–4 of **CAMPUS ONE**. No screenshots, participant feedback, test metrics, meeting dates, or team member contributions have been fabricated. Sections awaiting real user testing (`U1`–`U5`), Prototype II implementation, official team records, or the official assignment marking sheet are marked with `[MISSING PLACEHOLDER]` blocks and itemized in **Section 6**.

---

## Table of Contents

1. [Section 1: Introduction (a1)](#section-1-introduction-a1)
   - [1.1 Importance of Human-Computer Interaction](#11-importance-of-human-computer-interaction)
   - [1.2 Project Purpose](#12-project-purpose)
   - [1.3 Target Users](#13-target-users)
   - [1.4 Problem Statement](#14-problem-statement)
   - [1.5 Main Objectives](#15-main-objectives)
2. [Section 2: Kiosk Application (a2)](#section-2-kiosk-application-a2)
   - [2.1 Application Overview](#21-application-overview)
   - [2.2 Main Functions](#22-main-functions)
   - [2.3 Three User Tasks](#23-three-user-tasks)
   - [2.4 Interaction Flow](#24-interaction-flow)
   - [2.5 Prototype I Screenshots](#25-prototype-i-screenshots)
3. [Section 3: Design Description (a3)](#section-3-design-description-a3)
   - [3.1 Usability](#31-usability)
   - [3.2 Consistency](#32-consistency)
   - [3.3 Navigation](#33-navigation)
   - [3.4 Learnability](#34-learnability)
   - [3.5 Emotional Experience](#35-emotional-experience)
   - [3.6 Attention](#36-attention)
   - [3.7 Memory](#37-memory)
   - [3.8 Summary of Key Design Decisions](#38-summary-of-key-design-decisions)
4. [Section 4: Design Appraisal (b1)](#section-4-design-appraisal-b1)
   - [4.1 User Testing Method](#41-user-testing-method)
   - [4.2 Five Participants](#42-five-participants)
   - [4.3 Actual Testing Results](#43-actual-testing-results)
   - [4.4 3–5 Main Findings](#44-35-main-findings)
   - [4.5 Before-and-After Comparisons](#45-before-and-after-comparisons)
   - [4.6 Prototype II Improvements](#46-prototype-ii-improvements)
   - [4.7 Reasons for Changes](#47-reasons-for-changes)
5. [Section 5: Team Engagement (b2)](#section-5-team-engagement-b2)
   - [5.1 Meeting Record 1](#51-meeting-record-1)
   - [5.2 Meeting Record 2](#52-meeting-record-2)
   - [5.3 Team Responsibilities](#53-team-responsibilities)
   - [5.4 Contributions of Every Member](#54-contributions-of-every-member)
6. [Section 6: Assignment Marking Verification & Missing Information](#section-6-assignment-marking-verification--missing-information)
   - [6.1 Marking Sheet Verification Status](#61-marking-sheet-verification-status)
   - [6.2 Complete Inventory of Missing Information](#62-complete-inventory-of-missing-information)
7. [Section 7: References & Project Artifacts Used](#section-7-references--project-artifacts-used)

---

## Section 1: Introduction (a1)

### 1.1 Importance of Human-Computer Interaction
Human-Computer Interaction (HCI) investigates how people perceive, learn, and operate interactive systems so that technology aligns with human capabilities rather than forcing users to adapt to complex interfaces. In public walk-up systems such as university self-service kiosks, effective HCI is critical: users interact intermittently, often while standing in busy corridors under time pressure between classes. Poor navigation depth, unclear labels, high working-memory demands, or weak privacy safeguards lead directly to user errors, frustration, and task abandonment. Applying core HCI principles—**usability, consistency, navigation, learnability, emotional experience, attention management, and memory support**—ensures the kiosk serves diverse student populations quickly, safely, and equitably.

### 1.2 Project Purpose
**CAMPUS ONE** is a conceptual touchscreen **Smart Student Services Kiosk** designed to consolidate routine university administrative and financial services into a single, intuitive walk-up interface. Its core purpose is to demonstrate how structured HCI design reduces waiting friction, improves off-hours service accessibility, and guides first-time users cleanly through high-frequency student transactions without requiring production backend engineering.

### 1.3 Target Users
- **Primary Users:** Enrolled undergraduate and graduate students across all years, first-year students unfamiliar with campus bureaucracy, and international or sponsored students who regularly need official enrollment letters and plain-language fee clarity.
- **Secondary Users:** Registrar, Student Services, and Student Finance staff who manage downstream pickups or exceptions, as well as Campus IT/facilities support staff.
- **User Characteristics & Potential Accessibility Challenges:** Primary users typically operate the kiosk while standing in semi-public spaces between lectures (1–3 minute windows) with varying stress levels and intermittent usage frequency. Design considerations address potential visual challenges (glare, low vision, color deficiency), motor/ergonomic constraints (standing vs. seated reach, one-handed use), cognitive/language barriers (working-memory strain, non-native language fluency), and public privacy risks (shoulder-surfing).

*(Note: Two hypothetical design personas—Layla Mansour and Omar Al-Khatib—were created in [user-personas.md](file:///c:/Users/user/Desktop/abdall/docs/stage-1/user-personas.md) strictly as design aids and not as real interview participants.)*

### 1.4 Problem Statement
*(Framed transparently as Stage 1 design hypotheses rather than empirically proven claims.)*  
On campus, students may experience delays and frustration when accessing routine administrative services due to physical service-desk queues during peak periods, office hours overlapping with lectures, fragmented desktop-oriented web portals, limited visibility into submitted request progress, and cognitive or privacy stress when checking tuition obligations in public. **CAMPUS ONE** addresses the lack of a unified, task-first self-service touchpoint tailored specifically for fast, private, low-effort walk-up use.

### 1.5 Main Objectives
1. **Task Completion Efficiency:** Enable first-time student users to complete primary tasks (such as requesting an enrollment certificate) in under 90 seconds during evaluation.
2. **High First-Time Learnability:** Achieve an unassisted completion target of at least 85% using clear visual hierarchy, plain-language labels, and step-by-step progress cues.
3. **Cognitive Load & Error Reduction:** Limit choices per screen and apply progressive disclosure so critical navigation errors remain below 10% of evaluated attempts.
4. **Consistent Visual & Interaction System:** Maintain 100% component, typography, color, and navigation consistency across all prototype screens.
5. **Accessibility & Bilingual Readiness:** Support large touch targets, strong contrast (`>= 4.5:1`), clear wording, and full English (`LTR`) / Arabic (`RTL`) layout parity.
6. **Positive Emotional Experience & Trust:** Provide transparent status feedback, review safeguards, and privacy-safe session termination.

---

## Section 2: Kiosk Application (a2)

### 2.1 Application Overview
**CAMPUS ONE Prototype I** ([prototype/prototype-1/index.html](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/index.html)) is a lightweight interactive browser prototype built with HTML5, CSS3, and JavaScript following the approved `1920x1080` horizontal touchscreen design system (`#0B1F3A` Deep Navy, `#FFFFFF` Crisp White, `#F4F6F9` Light Gray, `#1D4ED8` Professional Blue, and accessible semantic alert colors). It runs completely offline using clearly labeled demonstration records and does not connect to any live university database or backend.

### 2.2 Main Functions
1. **Student Enrollment Certificate Request *(Full Interactive Flow)*:** Verifies a demonstration Student ID, pre-fills sample student academic records, allows inspecting or editing certificate purpose, document language, and delivery method, and issues a demonstration reference number upon confirmation.
2. **Tuition Fees Information *(Scope Preview Modal in Prototype I)*:** Presents the service entry card on the Services Menu and displays a clearly labeled sample tuition balance, due date, and hold-status preview (`$450.00`, `No Holds`).
3. **Submitted Requests Tracking *(Scope Preview Modal in Prototype I)*:** Presents the service entry card on the Services Menu and displays sample tracking codes (`DEMO-C1-2026-0118`, `DEMO-C1-2026-0094`) with status labels.

### 2.3 Three User Tasks

| Task ID | Task Name | Starting Point | Core User Actions | Expected Outcome & Success Criteria |
|---|---|---|---|---|
| **Task 1** | **Find the Student Enrollment Certificate Service** | Screen 1 (Welcome Screen) | Select preferred language (`English`/`العربية`), tap **Start**, scan Services Menu, tap **Student Enrollment Certificate**. | User reaches Screen 3 (Student Verification) cleanly without assistance. |
| **Task 2** | **Complete Certificate Request Using Demo Information** | Screen 3 (Student Verification) | Enter demo ID `20240158` via keypad/chip, tap **Continue**, verify sample profile on Screen 4, optionally tap **Edit Details** to adjust Purpose/Language/Delivery, tap **Confirm Request**. | Request passes completeness validation and reaches Screen 5 (Success Screen). |
| **Task 3** | **Find Confirmation & Identify Reference Number** | Screen 5 (Success Screen) | Read success confirmation banner, identify `DEMO-C1-2026-XXXX` reference number and next pickup step, and tap **End Session & Clear Screen** (or **Return to Home**). | User accurately identifies reference code/next step and leaves no personal data exposed. |

### 2.4 Interaction Flow
The kiosk connects **exactly five primary screens** in a shallow linear progression anchored around the Services Menu, supplemented by non-destructive validation loops, inline edit mode, a Cancel confirmation safeguard, Scope Preview modals, and a 60-second idle / 15-second countdown privacy timeout simulation.

![Figure 1: CAMPUS ONE End-to-End Kiosk User Flow Diagram](figures/user-flow-diagram.png)

**Figure 1:** End-to-end interaction flowchart for CAMPUS ONE Prototype I showing Screens 1–5, validation loops, editing, cancellation safeguards, and inactivity timeout reset.

### 2.5 Prototype I Screenshots
All five screens were rendered and captured at the `1920x1080` kiosk reference resolution during verified browser execution:

![Figure 2: Prototype I — Screen 1 (Welcome Screen)](../prototype/prototype-1/screenshots/screen-1-welcome.png)

**Figure 2:** Prototype I Screen 1 (*Welcome Screen*) featuring CAMPUS ONE branding, tagline, service preview chips, `English | العربية` language toggle, privacy notice, and **Start** button.

![Figure 3: Prototype I — Screen 2 (Services Menu)](../prototype/prototype-1/screenshots/screen-2-services.png)

**Figure 3:** Prototype I Screen 2 (*Services Menu*) featuring the persistent Deep Navy top utility bar, three equal-width service cards, and **Back to Welcome** dock button.

![Figure 4: Prototype I — Screen 3 (Student Verification)](../prototype/prototype-1/screenshots/screen-3-verification.png)

**Figure 4:** Prototype I Screen 3 (*Student Verification*) showing the 3-step progress stepper (`Step 1 of 3`), 8-digit Student ID input with mask/clear controls, demonstration ID chips (`20240158`, `20230419`), reserved validation slot, and `3x4` touchscreen numeric keypad.

![Figure 5: Prototype I — Screen 4 (Request Review)](../prototype/prototype-1/screenshots/screen-4-review.png)

**Figure 5:** Prototype I Screen 4 (*Request Review*) displaying clearly labeled *Sample Demonstration Data* on the left, certificate request summary with **Edit Details** on the right, and **Back / Cancel / Confirm Request** dock controls.

![Figure 6: Prototype I — Screen 5 (Success Screen)](../prototype/prototype-1/screenshots/screen-5-success.png)

**Figure 6:** Prototype I Screen 5 (*Success Screen*) showing the green confirmation banner, boxed demonstration reference number (`DEMO-C1-2026-XXXX`), 8-field request summary, and **End Session & Clear Screen** / **Return to Home** actions.

---

## Section 3: Design Description (a3)

### 3.1 Usability
Prototype I prioritizes simplicity, efficiency, and error prevention across every screen. Each screen focuses on a single decision (`Start` -> `Select Service` -> `Enter ID` -> `Review` -> `Confirm`). On Screen 3, replacing a full QWERTY keyboard with an `82px`-tall `3x4` numeric keypad speeds digit entry and minimizes mis-taps, while validation blocks empty, non-8-digit, and unrecognized IDs before progression. On Screen 4, defaulting to a read-only summary with an explicit **Edit Details** toggle, completeness validation, and a double-click submission lock prevents premature or duplicate submissions.

### 3.2 Consistency
Visual and interaction consistency is enforced through shared CSS tokens (`#0B1F3A` Deep Navy headers, `#F4F6F9` canvas, `#FFFFFF` cards, `#1D4ED8` primary blue CTAs, and semantic green/amber/red alerts verified at `>= 4.5:1` WCAG contrast). Screens 2–5 share a `96px` Top Utility Bar, Screens 3–5 share an `84px` horizontal 3-step stepper and `108px` Bottom Action Dock, and CSS logical properties (`padding-inline`, `margin-inline`, `inset-inline-end`) guarantee symmetrical behavior in both English (`LTR`) and Arabic (`RTL`).

### 3.3 Navigation
Users orient themselves through the persistent `Step 1 of 3` -> `Step 3 of 3` progress tracker and predictable Back/Home/End Session anchors. Navigating **Back** or **Change Student ID** from Screen 4 preserves the entered Student ID on Screen 3 for effortless editing, whereas **Back** from Screen 5 is intentionally omitted to prevent duplicate submissions. Inline error recovery on Screens 3 and 4 preserves valid inputs and explains both cause and fix, while tapping **Cancel** or **Home** on Screen 4 opens a safeguard confirmation modal.

### 3.4 Learnability
First-time users can operate the kiosk without training because Screen 1 previews supported services immediately, Screen 2 uses plain-language titles paired with descriptive icons and scope badges, and Screen 3 states the exact `8-digit` Student ID constraint alongside an example placeholder (`20240158`). Step counters continuously communicate how short the workflow is.

### 3.5 Emotional Experience
Because students handle personal academic records in public campus areas, emotional comfort and trust are built through five deliberate mechanisms: (1) a neutral Screen 1 displaying zero personal data, (2) a privacy mask eye toggle on Screen 3, (3) calm, non-punitive validation copy, (4) a pre-submission reassurance note on Screen 4, and (5) a high-contrast green confirmation banner with a concrete reference code on Screen 5 paired with an immediate **End Session & Clear Screen** action and 60s/15s inactivity auto-wipe.

### 3.6 Attention
1. **Single-Focus Layouts (`Screen 1`, `Screen 2`):** Centered hero framing and generous `#F4F6F9` whitespace keep attention strictly on primary actions without decorative banners or sidebars.
2. **Fixed-Height Inline Validation Slot (`Screen 3`):** Reserving a `60px` container directly beneath `#student-id-input` ensures validation alerts appear right at the point of fixation without shifting the keypad or demo box.
3. **Dimmed Modal Spotlight (`Screens 2–5`):** Cancel safeguards and timeout countdowns dim the entire background (`rgba(7, 21, 41, 0.58)`) so high-consequence choices capture immediate attention.

### 3.7 Memory
1. **Recognition Over Recall (`Screen 2`, `Screen 4`):** Presenting all three services as visual cards and pre-filling Sample Student Information on Screen 4 removes the need to remember degree codes, term titles, or bureaucratic form numbers.
2. **Externalized Workflow State (`Screens 3–5`):** The 3-step stepper tracks current location, Screen 5 consolidates all selected choices with the next pickup step, and backward navigation from Screen 4 preserves `studentIdInput`.

### 3.8 Summary of Key Design Decisions

| ID | Screen(s) | Implemented Element | HCI / Cognitive Principle | User Benefit | Known Prototype Limitation |
|---|---|---|---|---|---|
| `DD-01` | Screen 1 | Hero card, preview chips, `76px` Start CTA, privacy note | Attention & Learnability | Immediate clarity and privacy reassurance | No audio or animated card-tap prompt |
| `DD-02` | Screen 1–5 | `English \| العربية` toggle + RTL mirroring | Consistency & Accessibility | Bilingual parity without losing session state | Offline font rendering depends on host OS fonts |
| `DD-03` | Screen 2 | 3-column grid with `28px` spacing & Scope Modals | Usability & Memory | Prevents mis-taps; avoids dead clicks | Tuition & Tracking are Scope Previews only |
| `DD-04` | Screen 3 | `3x4` numeric keypad (`82px` keys) & privacy mask | Usability & Trust | Faster numeric entry; shoulder-surf protection | Accepts only 2 hardcoded sample IDs |
| `DD-05` | Screen 3 | Fixed `60px` inline validation container | Attention & Error Recovery | Preserves digits; zero layout jump on error | Returning to Screen 2 clears entered ID |
| `DD-06` | Screen 4 | Pre-filled sample profile + Edit toggle + Cancel modal | Memory & Error Prevention | Avoids re-typing; blocks accidental submit/cancel | Student info is unmasked once loaded on Screen 4 |
| `DD-07` | Screen 5 | Green banner, `DEMO-C1-2026-XXXX` box, no Back button | Emotional Experience & Nav | High confidence; blocks duplicate submission | Demo reference is session-scoped only |
| `DD-08` | Global | `60s` idle -> `15s` countdown timeout modal | Attention & Privacy | Automatically wipes abandoned sessions | Visual-only countdown (no audio chime) |

---

## Section 4: Design Appraisal (b1)

### 4.1 User Testing Method
A structured usability testing package was prepared in `docs/stage-4/` ([usability-testing-plan.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/usability-testing-plan.md), [user-task-scenarios.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/user-task-scenarios.md), [observation-form.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/observation-form.md), [interview-questions.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/interview-questions.md), and [feedback-template.csv](file:///c:/Users/user/Desktop/abdall/docs/stage-4/feedback-template.csv)). Each ~15–20 minute individual session covers informed consent, unassisted execution of Tasks 1–3 on a `1920x1080` screen using think-aloud observation, and a 12-question post-test interview across all five mandatory HCI factors.

### 4.2 Five Participants
The protocol specifies **five anonymous student participants (`U1`–`U5`)** with zero personal data (no real names, student IDs, or contact details) recorded.

> **`[MISSING PLACEHOLDER — Section 4.2 / 4.3]:`** Real participant testing sessions (`U1`–`U5`) have **not yet been supplied or recorded** in [feedback-template.csv](file:///c:/Users/user/Desktop/abdall/docs/stage-4/feedback-template.csv) or [observation-form.md](file:///c:/Users/user/Desktop/abdall/docs/stage-4/observation-form.md).

### 4.3 Actual Testing Results
`[MISSING PLACEHOLDER — Actual U1–U5 Observation & Quantitative Results Required]`

| Participant Code | Task 1 Completion & Time | Task 2 Completion & Time | Task 3 Completion & Time | Errors / Assistance | Overall Rating (`1–5`) |
|---|---|---|---|---|---|
| `U1` | `[MISSING]` | `[MISSING]` | `[MISSING]` | `[MISSING]` | `[MISSING]` |
| `U2` | `[MISSING]` | `[MISSING]` | `[MISSING]` | `[MISSING]` | `[MISSING]` |
| `U3` | `[MISSING]` | `[MISSING]` | `[MISSING]` | `[MISSING]` | `[MISSING]` |
| `U4` | `[MISSING]` | `[MISSING]` | `[MISSING]` | `[MISSING]` | `[MISSING]` |
| `U5` | `[MISSING]` | `[MISSING]` | `[MISSING]` | `[MISSING]` | `[MISSING]` |

### 4.4 3–5 Main Findings
`[MISSING PLACEHOLDER — 3–5 Evidence-Based Findings Pending Real U1–U5 Testing Data]`
- **Finding 1:** `[MISSING — Problem, affected screen, user evidence, severity, and priority]`
- **Finding 2:** `[MISSING — Problem, affected screen, user evidence, severity, and priority]`
- **Finding 3:** `[MISSING — Problem, affected screen, user evidence, severity, and priority]`
- *(Optional Findings 4–5 to be added only if supported by real participant data.)*

### 4.5 Before-and-After Comparisons
`[MISSING PLACEHOLDER — Prototype II Has Not Been Built Yet Pending Real Testing Analysis & Redesign Strategy]`

| Screen | Prototype I ("Before") Screenshot | Prototype II ("After") Screenshot | Problem Observed in Testing | Modification & Justification |
|---|---|---|---|---|
| **Screen 1 (Welcome)** | `prototype/prototype-1/screenshots/screen-1-welcome.png` (Figure 2) | `[MISSING — Prototype II Screen 1 Screenshot]` | `[MISSING — Real Testing Evidence]` | `[MISSING — Redesign Rationale]` |
| **Screen 2 (Services)** | `prototype/prototype-1/screenshots/screen-2-services.png` (Figure 3) | `[MISSING — Prototype II Screen 2 Screenshot]` | `[MISSING — Real Testing Evidence]` | `[MISSING — Redesign Rationale]` |
| **Screen 3 (Verification)** | `prototype/prototype-1/screenshots/screen-3-verification.png` (Figure 4) | `[MISSING — Prototype II Screen 3 Screenshot]` | `[MISSING — Real Testing Evidence]` | `[MISSING — Redesign Rationale]` |
| **Screen 4 (Review)** | `prototype/prototype-1/screenshots/screen-4-review.png` (Figure 5) | `[MISSING — Prototype II Screen 4 Screenshot]` | `[MISSING — Real Testing Evidence]` | `[MISSING — Redesign Rationale]` |
| **Screen 5 (Success)** | `prototype/prototype-1/screenshots/screen-5-success.png` (Figure 6) | `[MISSING — Prototype II Screen 5 Screenshot]` | `[MISSING — Real Testing Evidence]` | `[MISSING — Redesign Rationale]` |

### 4.6 Prototype II Improvements
`[MISSING PLACEHOLDER — To be populated from prototype/prototype-2/ and docs/stage-4/redesign-documentation.md once real testing findings are analyzed and Prototype II is implemented.]`

### 4.7 Reasons for Changes
`[MISSING PLACEHOLDER — Each change must trace explicitly to observed U1–U5 usability evidence, impact, frequency, and severity.]`

---

## Section 5: Team Engagement (b2)

### 5.1 Meeting Record 1
`[PLACEHOLDER — Blank Template Prepared in docs/stage-1/meeting-records.md; Real Date, Attendees & Decisions Must Be Filled In by Team]`

| Field | Current Status |
|---|---|
| **Meeting Title** | Project Kickoff & Stage 1 Alignment |
| **Date / Time / Location** | `[MISSING — YYYY-MM-DD, HH:MM–HH:MM, Location]` |
| **Attendees** | `[MISSING — Member 1, Member 2, Member 3 Names]` |
| **Key Decisions & Action Items** | `[MISSING — Record actual team decisions D-01, D-02 & actions A-01 to A-03]` |

### 5.2 Meeting Record 2
`[PLACEHOLDER — Blank Template Prepared in docs/stage-1/meeting-records.md; Real Date, Attendees & Decisions Must Be Filled In by Team]`

| Field | Current Status |
|---|---|
| **Meeting Title** | Stage 1 Deliverable Review & Stage 2 Transition |
| **Date / Time / Location** | `[MISSING — YYYY-MM-DD, HH:MM–HH:MM, Location]` |
| **Attendees** | `[MISSING — Member 1, Member 2, Member 3 Names]` |
| **Key Decisions & Action Items** | `[MISSING — Record actual team decisions D-03, D-04 & actions A-04 to A-06]` |

### 5.3 Team Responsibilities
The planned three-member structure from [team-responsibilities.md](file:///c:/Users/user/Desktop/abdall/docs/stage-1/team-responsibilities.md) assigns primary ownership across all four stages as follows:

| Member Slot | Name & ID Placeholder | Primary Role | Planned Stage Ownership |
|---|---|---|---|
| **Member 1** | `[MISSING — Member 1 Name & ID]` | Project Coordinator & User Research Lead | Stage 1 Problem/Objectives, Meeting Coordination, Stage 2 Research Protocol, Stage 4 Report & Traceability |
| **Member 2** | `[MISSING — Member 2 Name & ID]` | Information Architecture & UX Design Lead | Stage 1 Tasks/Scenario/Scope, Stage 2 User Flows & Screen Architecture, Stage 3 HCI Rationale |
| **Member 3** | `[MISSING — Member 3 Name & ID]` | Visual UI, Prototyping & Evaluation Lead | Stage 1 Overview/Accessibility Baseline, Stage 3 Design System & Prototypes, Stage 4 Usability Testing Setup & Demo |

### 5.4 Contributions of Every Member
`[MISSING PLACEHOLDER — Actual Verified Contributions of Member 1, Member 2, and Member 3 To Be Completed Upon Team Sign-Off]`

---

## Section 6: Assignment Marking Verification & Missing Information

### 6.1 Marking Sheet Verification Status
- **Official Assignment Document / Marking Sheet Status:** `[MISSING — The official assignment document and marking rubric were not provided in the workspace.]`
- **Verification Against Known Requirements:** All requested sections (`a1`, `a2`, `a3`, `b1`, `b2`), Table of Contents, page numbering (in `.docx` and `.pdf`), labeled figures (`Figure 1` User Flow + `Figures 2–6` Prototype I Screens), and structured tables are included. Sections requiring unprovided real-world inputs are explicitly flagged below rather than fabricated.

### 6.2 Complete Inventory of Missing Information
Before final academic submission, the team must supply and insert the following missing items:
1. **Official Assignment Document & Marking Rubric:** Verify exact point weights, word/page limits, and any institution-specific formatting rules.
2. **Real Team Member Details & Sign-Offs:** Full names, student IDs, university emails, and actual individual contribution statements (Section 5.3 & 5.4).
3. **Completed Meeting Records 1 & 2:** Real dates, start/end times, locations, attendee checks, decisions, and completed action items (Section 5.1 & 5.2).
4. **Actual Usability Testing Data (`U1`–`U5`):** Completed consent log, task completion rates, timings, error counts, assistance logs, and interview notes in `docs/stage-4/feedback-template.csv` and `observation-form.md` (Section 4.2 & 4.3).
5. **Stage 4 Analysis & Redesign Strategy Docs:** `docs/stage-4/testing-analysis.md`, `main-findings.md`, `redesign-strategy.md`, and `before-after-plan.md` derived from real `U1`–`U5` evidence (Section 4.4 & 4.7).
6. **Prototype II Implementation & Screenshots:** Updated screens in `prototype/prototype-2/`, `docs/stage-4/redesign-documentation.md`, `before-after-comparison.md`, and the five Prototype II screenshots in `docs/stage-4/final-screenshots/` for Figures 7–11 (Section 4.5 & 4.6).

---

## Section 7: References & Project Artifacts Used

### Internal Project Artifacts
- Stage 1 Documentation: `docs/stage-1/project-proposal.md`, `problem-statement.md`, `user-personas.md`, `user-needs.md`, `team-responsibilities.md`, `meeting-records.md`.
- Stage 2 Interaction Architecture: `docs/stage-2/user-journey.md`, `user-flow.md`, `screen-architecture.md`, `navigation-specification.md`, `edge-cases.md`.
- Stage 3 Design System & HCI Evaluation: `design-system/tokens.json`, `tokens.css`, `components.css`; `docs/stage-3/design-system.md`, `visual-guidelines.md`, `hci-analysis.md`, `attention-and-memory.md`, `design-decision-matrix.md`.
- Prototype I Implementation & Verified Screenshots: `prototype/prototype-1/index.html`, `styles.css`, `app.js`, `IMPLEMENTATION.md`, `HCI_EXPLANATION.md`, `TESTING_GUIDE.md`, and `prototype/prototype-1/screenshots/screen-1-welcome.png` through `screen-5-success.png`.
- Stage 4 Testing Package: `docs/stage-4/usability-testing-plan.md`, `user-task-scenarios.md`, `observation-form.md`, `interview-questions.md`, `feedback-template.csv`.

### External Standards Referenced
- World Wide Web Consortium (W3C). *Web Content Accessibility Guidelines (WCAG) 2.1* — Contrast Minimum (`4.5:1` normal text, `3:1` large text/UI components) and non-color-only information principles applied in Stage 3 design tokens and contrast verification.
