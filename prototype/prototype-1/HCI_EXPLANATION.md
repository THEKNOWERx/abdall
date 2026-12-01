# Prototype I: Screen-by-Screen HCI Explanation — CAMPUS ONE

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Project:** CAMPUS ONE – Smart Student Services Kiosk  

This document explains how each of the five connected screens in Prototype I applies the seven required HCI principles—**Usability, Consistency, Navigation, Learnability, Emotional Experience, Attention, and Memory**—alongside touchscreen **Accessibility**.

---

## Cross-Screen Structural Consistency & Accessibility

- **Consistency & Navigation:** Screens 2–5 share a fixed `96px` Deep Navy Top Utility Bar (branding, `Simulate Timeout`, `English | العربية` toggle, `Home`, `End Session`), while transactional Screens 3–5 share an `84px` 3-step Progress Stepper and a `108px` Bottom Action Dock (`Back` / `Cancel` at the start edge, primary CTA at the end edge).
- **Accessibility:** Interactive buttons maintain `>= 52px–76px` heights with `16px+` spacing, high WCAG AA/AAA text contrast, plain-language labels, non-color-only icons, and automatic `LTR` (`English`) <-> `RTL` (`العربية`) layout mirroring.

---

## Screen 1: Welcome Screen (`#screen-1`)

- **Attention & Learnability:** Uses a clean hero card on a calm Navy-and-Light-Gray canvas with one dominant **Start** CTA and three preview chips showing what the kiosk offers before the user begins.
- **Emotional Experience & Privacy:** Explicitly reassures approaching students that no personal data is displayed on the idle screen and that sessions reset automatically.
- **Accessibility:** Places the `English | العربية` language switcher prominently at top-right/top-left so users can pick their preferred language before entering any task.

---

## Screen 2: Services Menu (`#screen-2`)

- **Memory (Recognition Over Recall):** Displays all three university services side by side with clear icons, headings, and plain-language descriptions so students recognize the task they need without memorizing department codes.
- **Usability & Error Prevention:** Uses a 3-column grid with `28px` gutters between large cards to prevent accidental mis-taps on adjacent services.
- **Navigation:** Includes a clear **Back to Welcome** dock control and non-dead-end Scope Preview modals for *Tuition Fees Information* and *Request Tracking*.

---

## Screen 3: Student Verification (`#screen-3`)

- **Usability & Motor Accessibility:** Pairs the Student ID field with a large `3x4` **Touchscreen Numeric Keypad** (`82px`-tall keys) so users never struggle with a tiny on-screen QWERTY keyboard.
- **Memory & Learnability:** States the exact format (`8 digits`) upfront and provides clickable **Demonstration Student Records** chips for quick evaluation, while keeping numeric keypad layout standard `LTR` even in Arabic mode.
- **Emotional Experience & Error Recovery:** Reserves a fixed `60px` inline validation slot below the input so error messages (*empty ID*, *format mismatch*, *unrecognized demo ID*) appear calmly without layout jumps and without erasing entered digits. Includes a privacy mask toggle for public hallway comfort.

---

## Screen 4: Request Review (`#screen-4`)

- **Memory Reduction:** Automatically displays verified **Sample Demonstration Data** (Name, ID, Academic Program, Semester, Enrollment Status) so the student verifies rather than re-types personal details.
- **Accidental Submission Prevention:** Separates **Back / Cancel** (start edge) from **Confirm Request** (end edge), defaults to a calm **Summary Review** mode so users don't accidentally tap options while scanning, and gates cancellation behind a confirmation modal.
- **Navigation & Flexibility:** Going **Back** to Screen 3 preserves the Student ID; tapping **Edit Details** opens large option tiles for Purpose, Certificate Language, and Delivery Method, with completeness validation before submission.

---

## Screen 5: Success Screen (`#screen-5`)

- **Emotional Experience:** Delivers unmistakable positive feedback via an accessible green confirmation banner (`#ECFDF5` / `#166534`), checkmark emblem, and a high-contrast boxed **Demonstration Reference Number** (`DEMO-C1-2026-XXXX`).
- **Attention & Memory:** Summarizes all confirmed choices alongside the expected next step (e.g., kiosk tray pickup vs. registrar desk vs. email PDF) so the student leaves knowing exactly what happens next.
- **Navigation & Privacy:** Removes the backward step (preventing accidental duplicate submissions) and offers two clear exits: **Return to Home** (Services Menu) or **End Session & Clear Screen** (resets completely to Screen 1).
