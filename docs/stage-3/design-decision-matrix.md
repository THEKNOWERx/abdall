# Stage 3: Design Decision Matrix — CAMPUS ONE Prototype I

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Evaluated Prototype:** [prototype/prototype-1/](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/index.html)  

---

## 1. Comprehensive Design Decision Matrix

Every row below documents an **actually implemented** interface decision in Prototype I, evaluated strictly against what exists in `index.html`, `styles.css`, and `app.js`.

| ID | Relevant Screen | Interface Element | HCI / Cognitive Principle | Benefit to the User | Potential Limitation |
|---|---|---|---|---|---|
| `DD-01` | Screen 1 (`#screen-1`) | Centered `.c1-welcome__hero-card`, 3 preview chips, `#btn-start` (`76px`), privacy footer | **Attention & Learnability:** Single-focus visual hierarchy and clear system purpose | Communicates supported services and privacy safety at a glance before interaction begins | Does not include an automated card-tap attract animation or audio prompt |
| `DD-02` | Screen 1 & Top Bar (`#top-bar`) | `[data-lang-btn]` (`English` \| `العربية`) segmented pill + CSS logical properties (`dir="rtl"`) | **Consistency & Accessibility:** Cross-language structural parity without resetting user state | Lets Arabic and English students switch languages on any screen while preserving entered IDs/options | System fallback fonts (`Plus Jakarta Sans` / `IBM Plex Sans Arabic`) depend on host OS fonts when offline |
| `DD-03` | Screen 2 (`#screen-2`) | 3-column `.c1-services-grid` (`#svc-certificate`, `#svc-tuition`, `#svc-tracking`) with `28px` gutters | **Usability & Memory:** Recognition over recall; Fitts's Law spacing reduces mis-taps | Students immediately identify all three kiosk services via icons and plain-language descriptions | *Tuition Fees* and *Request Tracking* open Scope Preview modals rather than full multi-screen workflows |
| `DD-04` | Screens 2–5 (`#top-bar`, `.c1-dock`) | Persistent `96px` Navy Top Bar (`Home`, `End Session`, `Simulate Timeout`) & `108px` Bottom Dock | **Consistency & Navigation:** Fixed spatial landmarks across screens | Eliminates re-learning where Back, Home, and Exit controls live on every screen | On viewports narrower than `1280px`, grid stacking introduces vertical scrolling unlike the `1920x1080` target |
| `DD-05` | Screens 3–5 (`#progress-stepper`) | Horizontal 3-step stepper (`1. Student Verification` -> `2. Request Review` -> `3. Confirmation`) | **Navigation, Learnability & Memory:** Externalized workflow state and step feedback | Shows completed, current, and remaining steps (`Step X of 3`), reducing uncertainty | Stepper is strictly linear; secondary services outside the 3-step flow would need a different header |
| `DD-06` | Screen 3 (`#screen-3`) | `3x4` `.c1-keypad-grid` (`82px` key height, `direction: ltr`) + `76px` `#student-id-input` | **Usability & Accessibility:** Task-matched numeric input and large touchscreen targets | Eliminates tiny QWERTY keys and keeps `1–9` digit layout consistent in both English and Arabic | Requires typing an `8-digit` number rather than tapping a simulated physical student ID card |
| `DD-07` | Screen 3 (`#screen-3`) | `#btn-toggle-mask` eye toggle, `#btn-clear-input`, and `.c1-demo-box` sample ID chips (`20240158`, `20230419`) | **Emotional Experience & Learnability:** Public-space privacy control + guided prototype testing | Protects entered digits from nearby bystanders while letting evaluators test valid records in one tap | Accepts only 2 hardcoded sample IDs; `.c1-demo-box` is a prototype-only helper not meant for production |
| `DD-08` | Screen 3 (`#id-validation-box`) | Fixed-height (`60px`) inline alert slot checking empty input, `8-digit` regex, and sample match | **Attention & Navigation (Error Recovery):** Salient, non-destructive inline feedback | Alerts users clearly without layout jumps and preserves entered digits for quick correction | Tapping **Back** from Screen 3 to Screen 2 clears `studentIdInput` for privacy, requiring re-entry if returning |
| `DD-09` | Screen 4 (`#screen-4`) | Left `.c1-review-student` card pre-populated from `DEMO_STUDENTS` + `Sample Demonstration Data` badge | **Memory & Emotional Experience:** Recognition over recall; transparent prototype labeling | Removes manual form typing of name/major/term and clearly signals demonstration data | Verified student name and program are shown unmasked on Screen 4 until the session ends |
| `DD-10` | Screen 4 (`#s4-summary-view`, `#s4-edit-view`) | Read-only summary default + `#btn-s4-edit` toggle to `64px` option tiles (`Purpose`, `Language`, `Delivery`) | **Usability & Error Prevention:** Separates calm review from editing; prevents accidental option taps | Prevents unintended changes while reading; validates completeness (`errIncompleteReview`) before submission | In `#s4-validation-box`, reserving `60px` height leaves a slight vertical gap when no error is shown |
| `DD-11` | Screen 4 (`#btn-s4-back`, `#btn-s4-cancel`, `#btn-s4-confirm`) | Preserved ID on Back; Cancel modal safeguard; `state.isSubmitting` debounce lock on Confirm | **Navigation & Usability:** Reversible steps and accidental submission/cancellation protection | Users can fix their Student ID without re-typing, cannot double-submit, and cannot cancel by accident | Cancelling on Screen 3 does not show a confirmation prompt (discarding partial digits immediately) |
| `DD-12` | Screen 5 (`#screen-5`) | Green `.c1-success-banner`, boxed `DEMO-C1-2026-XXXX` `.c1-ref-box`, 8-item summary, no Back button | **Emotional Experience, Memory & Navigation:** High-confidence closure and duplicate prevention | Confirms submission clearly, summarizes next steps, and prevents browser-like back-resubmission | Generated reference numbers are session-scoped and do not persist into the Screen 2 *Request Tracking* preview |
| `DD-13` | Screens 2–5 (`#modal-backdrop`) | `60s` idle timer + `#btn-sim-timeout` triggering a `15s` live countdown modal (`Continue` vs. `End`) | **Attention & Emotional Experience:** Active privacy protection against walk-away exposure | Captures attention before wiping data and guarantees neutral reset to Screen 1 if unattended | Countdown relies purely on visual modal display with no audible chime for users looking away |

---

## 2. HCI Factor-to-Screen Coverage Matrix

| Required HCI / Cognitive Factor | Screen 1 (Welcome) | Screen 2 (Services) | Screen 3 (Verification) | Screen 4 (Review) | Screen 5 (Success) | Global / Modals |
|---|---|---|---|---|---|---|
| **Usability** | `DD-01` | `DD-03` | `DD-06`, `DD-08` | `DD-10`, `DD-11` | `DD-12` | `DD-04` |
| **Consistency** | `DD-02` | `DD-02`, `DD-04` | `DD-02`, `DD-04`, `DD-05` | `DD-02`, `DD-04`, `DD-05` | `DD-02`, `DD-04`, `DD-05` | `DD-02`, `DD-04` |
| **Navigation** | `DD-01` | `DD-03`, `DD-04` | `DD-04`, `DD-05`, `DD-08` | `DD-04`, `DD-05`, `DD-11` | `DD-04`, `DD-05`, `DD-12` | `DD-04`, `DD-13` |
| **Learnability** | `DD-01` | `DD-03` | `DD-05`, `DD-06`, `DD-07` | `DD-05`, `DD-09` | `DD-05`, `DD-12` | `DD-02` |
| **Emotional Experience** | `DD-01` | `DD-03` | `DD-07`, `DD-08` | `DD-09`, `DD-10`, `DD-11` | `DD-12` | `DD-13` |
| **Attention** | `DD-01` | `DD-03` | `DD-08` | `DD-10` | `DD-12` | `DD-13` |
| **Memory** | — | `DD-03` | `DD-05`, `DD-06`, `DD-07` | `DD-05`, `DD-09`, `DD-11` | `DD-05`, `DD-12` | `DD-04` |
