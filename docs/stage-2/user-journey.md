# Stage 2: User Journey Map — CAMPUS ONE (Smart Student Services Kiosk)

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Project Title:** CAMPUS ONE – Smart Student Services Kiosk  
**Primary Scenario:** Requesting a Student Enrollment Certificate  

> **Design Note:** This User Journey Map models the end-to-end interaction between a university student and the CAMPUS ONE kiosk for the primary scenario. Hypothetical difficulties and emotional states represent UX design considerations to guide architecture and prototyping; they are not empirical findings from user testing.

---

## 1. Journey Overview

- **Actor:** University Student (e.g., *Hypothetical Design Persona A: Layla Mansour* or any enrolled student)
- **Trigger:** The student needs an official Student Enrollment Certificate between lectures and chooses the walk-up CAMPUS ONE kiosk instead of waiting in an administrative office queue.
- **Entry Point:** Screen 1 (Welcome Screen)
- **End State:** Screen 5 (Success Screen) with demonstration reference number, followed by privacy-safe return to Home / Welcome Screen.

---

## 2. End-to-End User Journey Map

| Journey Stage | 1. Approach & Welcome (Screen 1) | 2. Service Selection (Screen 2) | 3. Student Verification (Screen 3) | 4. Request Review & Details (Screen 4) | 5. Submission, Confirmation & Exit (Screen 5) |
|---|---|---|---|---|---|
| **User Actions** | Approaches the kiosk; glances at branding and language toggle (`English` / `العربية`); taps **Start**. | Scans the Services Menu; taps **Enrollment Certificate Request**. | Reads instructions; enters Student ID on touchscreen keypad; taps **Continue** (corrects typo if validation flags an error). | Reviews pre-loaded sample student profile and certificate options (purpose, format, delivery); taps **Edit** if changes are needed, then taps **Confirm**. | Reads success banner and demonstration Reference Number; reviews summary; takes note/photo of reference; taps **Return to Home** or **End Session**. |
| **User Goals** | Confirm this kiosk handles student administrative requests in their preferred language and begin immediately. | Locate the Enrollment Certificate service without hunting through submenus. | Verify identity accurately with minimal typing effort and move quickly to the request. | Confirm personal academic details are accurate and avoid submitting the wrong certificate type or delivery method. | Know with certainty that the request succeeded, obtain proof/reference, and leave no personal data exposed on screen. |
| **User Thoughts** | *"Is this the right kiosk? Can I switch to Arabic/English easily? Will this take long before my next class?"* | *"Great—the three services are right here. Let me tap Certificate Request."* | *"I just need to type my Student ID. Wait—how many digits does it expect? Did I mistype a digit?"* | *"Good, my name and major are already shown—I don't have to type everything. Let me double-check the delivery choice before confirming."* | *"Done already! Here is my reference number. Let me make sure my session closes so the next person doesn't see my details."* |
| **Possible Difficulties** | - Unclear attract screen fails to communicate available services.<br>- Small or hidden language switcher.<br>- Glare or standing height discomfort. | - Ambiguous labels (e.g., administrative jargon instead of plain language).<br>- Small or tightly packed cards leading to accidental taps (e.g., tapping Tuition Fees instead). | - Forgetting ID format rules or mistyping on an awkward keyboard.<br>- Generic error messages that wipe the whole field.<br>- Fear of bystanders watching ID entry. | - Dense text layout hiding critical details (delivery method or certificate purpose).<br>- Unclear distinction between **Edit** and **Confirm**, risking accidental premature submission.<br>- Navigating back losing prior entries. | - Ambiguous confirmation leaving user unsure whether the request was actually submitted.<br>- Missing reference number or next-step guidance.<br>- Walking away while personal summary remains visible on screen. |
| **Opportunities for Improvement (UX Architecture)** | - Clear CAMPUS ONE branding + one-line value summary.<br>- Prominent top-level `EN | AR` toggle.<br>- Full-width, high-contrast **Start** CTA positioned in comfortable ergonomic reach. | - Display all 3 core functions as large, distinct icon + label cards with brief one-line descriptions.<br>- Keep consistent header with Back/Home/Language controls.<br>- Generous spacing between touch targets. | - Dedicated numeric keypad with large touch keys (`>= 48dp` / `12mm+`).<br>- Visible format hint (e.g., *8-digit Student ID*) + inline non-destructive validation.<br>- Demo-safe sample ID guidance for evaluation.<br>- Masked or clear echo feedback. | - Structured two-block layout: (1) Sample Student Info card, (2) Certificate Request Details card with inline Edit affordance.<br>- Visual progress bar showing Step 2 of 3.<br>- Distinct visual hierarchy separating secondary **Edit / Back** from primary **Confirm**. | - High-contrast success badge + plain-language confirmation.<br>- Prominent, boxed demonstration Reference Number (e.g., `C1-2026-0481`) + clear next steps.<br>- Explicit **Return to Home** and **End Session** buttons plus automatic inactivity timeout reset. |

---

## 3. HCI Factor Alignment Across the Journey

| HCI Factor / Cognitive Dimension | How the Journey Architecture Addresses It |
|---|---|
| **Usability** | Limits each screen to a single primary decision (Start -> Choose Service -> Enter ID -> Review -> Confirm), preventing cluttered multi-purpose forms. |
| **Consistency** | Reserves persistent zones for navigation (`Back` / `Home`), progress indicators, and `EN / AR` language switching across active screens. |
| **Navigation** | Flat 3-step depth from Services Menu to Completion ensures users never feel lost; every screen has an explicit backward and exit path. |
| **Learnability** | Plain-language labels, familiar icon-plus-text cards, and step counters (`Step 1 of 3` -> `Step 3 of 3`) allow first-time users to predict what comes next. |
| **Emotional Experience** | Immediate validation feedback, non-punitive error messages, pre-submission review, and clear reference-number confirmation reduce anxiety and build trust. |
| **Attention Management** | Progressive disclosure keeps Screen 1–5 focused; only relevant information appears at each step without distracting promotional banners or sidebars. |
| **Memory Reduction** | Recognition over recall: Screen 2 displays all services visually, and Screen 4 pre-populates sample student information so users verify rather than recall and re-type data. |
