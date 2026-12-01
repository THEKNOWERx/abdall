# Stage 3: Attention and Memory Cognitive Design Analysis — CAMPUS ONE Prototype I

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Analyzed Artifact:** [prototype/prototype-1/](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/index.html)  

This document evaluates how Prototype I manages human **Attention** (selective focus, visual hierarchy, distraction control) and **Memory** (working-memory load reduction, recognition over recall, externalizing state). All observations correspond strictly to implemented elements in Prototype I.

---

## Part 1: Attention Design Decisions

Public kiosks compete with hallway movement, time pressure, and visual glare. Prototype I directs user attention deliberately toward the single active decision on each screen.

### Attention Decision A1: Single-Focus Hero Entry and Distraction-Free Canvas
- **Relevant Screen:** Screen 1 (`#screen-1`) and Screen 2 (`#screen-2`)
- **Interface Element:** Centered `.c1-welcome__hero-card` on Screen 1 with one oversized **Start** button (`#btn-start`, `76px` height) and Screen 2's uncluttered 3-card grid (`.c1-services-grid`) surrounded by `#F4F6F9` whitespace.
- **HCI / Cognitive Principle:** *Selective Attention & Hick-Hyman Choice Control* — limiting simultaneous visual competitors reduces visual search time and prevents split attention.
- **Benefit to the User:** Approaching students immediately locate the **Start** CTA on Screen 1 and the three service options on Screen 2 without scanning past news tickers, campus banners, or secondary sidebars.
- **Potential Limitation:** Because Screen 2 displays *Student Enrollment Certificate*, *Tuition Fees Information*, and *Request Tracking* with similar card dimensions (differentiated mainly by a subtle `#93C5FD` border and *Primary Flow* pill), a rushing user may still need to read the card titles carefully before tapping.

### Attention Decision A2: Spatial Salience & Reserved Alert Slot During Verification
- **Relevant Screen:** Screen 3 (`#screen-3`)
- **Interface Element:** Asymmetric 2-column split (`.c1-grid-2col`) isolating the `76px` Student ID input (`#student-id-input`) and reserved `60px` `.c1-validation-slot` (`#id-validation-box`) on the start side, paired with the `3x4` keypad on the opposite side.
- **HCI / Cognitive Principle:** *Visual Salience & Change-Blindness Prevention* — placing feedback directly beneath the point of action within a fixed-height container prevents sudden layout shifts that disrupt eye fixation.
- **Benefit to the User:** When an empty or invalid ID triggers `.c1-alert--error`, the red border, warning icon, and text appear right below the input digits without pushing the keypad or demonstration chips downward.
- **Potential Limitation:** On Screen 4, the equivalent `#s4-validation-box` (`min-height: 60px`) leaves a noticeable empty vertical band above the summary grid when no error is present.

### Attention Decision A3: Modal Spotlight for High-Consequence Interruptions
- **Relevant Screen:** Global Overlay (`#modal-backdrop`) triggered on Screen 4 (`#btn-s4-cancel`, `#btn-header-home`) and Screens 2–5 (`triggerTimeoutModal()`)
- **Interface Element:** Full-canvas dimmed backdrop (`rgba(7, 21, 41, 0.58)`) isolating a centered `660px` modal card with a `#FFFBEB` warning icon (`.c1-modal__icon--warn`) and live seconds countdown.
- **HCI / Cognitive Principle:** *Attentional Capture & Interrupt Management* — dimming background controls forces conscious attention onto privacy-critical or destructive decisions (inactivity expiration or discarding a request).
- **Benefit to the User:** If a user pauses mid-session or accidentally taps **Cancel**, the high-contrast warning modal captures attention immediately before data is lost or exposed.
- **Potential Limitation:** Because Prototype I has no audio alert, a user who turns away from the kiosk screen entirely during the 15-second countdown will not hear the timeout warning—though automatic reset still protects their privacy.

---

## Part 2: Memory Design Decisions

Walk-up students interact intermittently and often under stress. Prototype I minimizes working-memory demands by externalizing system state, pre-filling known information, and favoring recognition over recall.

### Memory Decision M1: Pre-Populated Student Profile Instead of Multi-Field Recall
- **Relevant Screen:** Screen 4 (`#screen-4`)
- **Interface Element:** Left-column **Student Information** card (`.c1-review-student`) automatically populated from `DEMO_STUDENTS` (`Full Name`, `Student ID`, `Academic Program`, `Semester`, `Enrollment Status`) once the 8-digit Student ID is verified.
- **HCI / Cognitive Principle:** *Recognition Over Recall & Working-Memory Offloading* — asking users to verify recognized details requires far less cognitive effort than recalling and typing exact degree titles or term codes.
- **Benefit to the User:** The student only needs to remember (or read from their ID card) a single `8-digit` number on Screen 3, then visually confirm their pre-filled academic record on Screen 4.
- **Potential Limitation:** Only two demonstration student profiles exist in `DEMO_STUDENTS`; Prototype I also does not include a simulated ID-card tap option that would eliminate remembering the 8-digit ID altogether.

### Memory Decision M2: Persistent 3-Step Progress Tracker and Structured Confirmation Summary
- **Relevant Screen:** Screens 3–5 (`#progress-stepper`) and Screen 5 (`#screen-5`)
- **Interface Element:** Horizontal stepper showing all three named stages (*1. Student Verification*, *2. Request Review*, *3. Confirmation*) alongside `Step X of 3`, plus Screen 5's boxed `DEMO-C1-2026-XXXX` Reference Number and 8-field Request Summary (`.c1-kv-grid`).
- **HCI / Cognitive Principle:** *Externalizing Workflow State (Distributed Cognition)* — displaying past, current, and remaining steps removes the need to remember where one is in the process, while the final summary consolidates all submitted parameters in one place.
- **Benefit to the User:** Students never wonder how many screens remain, and at completion they see their generated reference number alongside delivery instructions (*Estimated Next Step*) rather than needing to remember what delivery channel they chose on Screen 4.
- **Potential Limitation:** In Prototype I, the generated reference number is shown only on Screen 5 during that active session; if a user taps **Return to Home** and opens the *Request Tracking* preview modal, the newly generated reference number is not dynamically added to that preview list.

### Memory Decision M3: Constrained Option Tiles and Input Preservation on Back Navigation
- **Relevant Screen:** Screen 4 (`#s4-edit-view`, `#btn-s4-back`, `#btn-change-id`)
- **Interface Element:** Three mutually exclusive option-tile groups (`Purpose`, `Certificate Language`, `Delivery Method`) with active `aria-checked="true"` styling (`#EFF6FF` / `#1D4ED8`), plus `state.studentIdInput` retention when navigating backward from Screen 4 to Screen 3.
- **HCI / Cognitive Principle:** *Recognition Over Recall & State Persistence* — presenting all valid certificate choices as visible tiles avoids recalling form codes, and preserving `studentIdInput` avoids forcing users to re-remember and re-type their ID after checking Screen 4.
- **Benefit to the User:** Users select options by simple visual recognition and can double-check or adjust their Student ID without starting over.
- **Potential Limitation:** Returning all the way from Screen 3 to Screen 2 clears `state.studentIdInput` (`app.js` `#btn-s3-back` handler), trading memory convenience for public-kiosk privacy.

---

## Part 3: Attention & Memory Screen Mapping Summary

| Cognitive Dimension | Decision ID | Relevant Screen(s) | Implemented UI Element | Core Cognitive Benefit |
|---|---|---|---|---|
| **Attention** | `A1` | Screen 1, Screen 2 | Hero card + Start CTA; uncluttered 3-card service grid | Eliminates visual noise; speeds initial target acquisition |
| **Attention** | `A2` | Screen 3 | Fixed-height `#id-validation-box` beneath `#student-id-input` | Draws immediate focus to errors without layout shift |
| **Attention** | `A3` | Global Modal (Screens 2–5) | Dimmed `#modal-backdrop` + warning icon + live countdown | Captures attention before cancellation or session timeout |
| **Memory** | `M1` | Screen 4 | Pre-populated `.c1-review-student` profile card | Replaces multi-field typing/recall with simple visual recognition |
| **Memory** | `M2` | Screens 3–5 | `#progress-stepper` + Screen 5 `.c1-ref-box` & `.c1-kv-grid` | Externalizes step location, submitted choices, and next steps |
| **Memory** | `M3` | Screen 3, Screen 4 | `#s4-edit-view` option tiles + retained `studentIdInput` on Back | Eliminates form-code recall and avoids ID re-entry from Screen 4 |
