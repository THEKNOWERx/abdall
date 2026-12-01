# Stage 2: Navigation & Accessibility Specification — CAMPUS ONE

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Project Title:** CAMPUS ONE – Smart Student Services Kiosk  

---

## Part A: Navigation Design

### 1. Back Navigation
- **Placement & Consistency:** A dedicated **Back** button appears in a fixed bottom-left position (mirrored to bottom-right in Arabic RTL mode) on Screens 3 and 4, and an **Exit / Back to Welcome** control sits in the top utility bar on Screen 2.
- **Screen-by-Screen Behavior:**
  - **Screen 1 (Welcome):** No Back button (root idle state).
  - **Screen 2 (Services Menu):** Back/Exit returns to **Screen 1: Welcome Screen**.
  - **Screen 3 (Student Verification):** Back returns to **Screen 2: Services Menu**. Any partially typed Student ID is cleared for privacy if leaving verification.
  - **Screen 4 (Request Review):** Back returns to **Screen 3: Student Verification** while **preserving the valid Student ID** so the user can edit it without re-entering from scratch.
  - **Screen 5 (Success Screen):** Back is **disabled/removed** after submission to prevent duplicate request submissions via browser-like backward navigation. Users move forward only via **Return to Home** or **End Session**.

### 2. Home Navigation
CAMPUS ONE distinguishes between returning to the **Services Menu (Home Hub)** and ending the kiosk session back to the **Welcome Screen**:
- **Home Button (Top Utility Bar on Screens 3–4):** Navigates back to **Screen 2: Services Menu**.
  - On **Screen 3**, if no sensitive review data is loaded yet, tapping Home returns directly to Screen 2.
  - On **Screen 4**, because a request draft is active, tapping Home triggers a lightweight confirmation prompt (*"Return to Services Menu? Your unsubmitted certificate choices will be discarded."*) to prevent accidental data loss.
- **Return to Home (Screen 5 Primary Action):** Clears the completed request draft and returns cleanly to **Screen 2: Services Menu** so the student can immediately check Tuition Fees or Track Requests if desired.
- **End Session / Sign Out (Persistent Top-Right / Screen 5 Secondary Action):** Completely clears any sample student identity from memory and returns immediately to **Screen 1: Welcome Screen**.

### 3. Progress Indication
To strengthen **Learnability**, orient **Attention**, and reduce **Memory** strain:
- **Structure:** A horizontal 3-step progress bar is fixed directly below the Top Utility Bar across the transactional screens (Screens 3, 4, and 5):
  - **Step 1:** `Student Verification`
  - **Step 2:** `Request Review`
  - **Step 3:** `Confirmation`
- **Visual & Semantic States:**
  - **Completed:** Checkmark icon + solid accent indicator + clear text label.
  - **Active (Current Step):** Highlighted step number + bold label (`Step X of 3`).
  - **Upcoming:** Muted indicator + readable step title so the user knows upfront how short the workflow is.
- **Bilingual Mirroring:** Progress flows left-to-right (`1 -> 2 -> 3`) in English and right-to-left (`1 -> 2 -> 3` from right) in Arabic.

### 4. Error Recovery
Error handling is designed to reassure users (**Emotional Experience**) and keep them on task without losing valid progress:
- **Inline, Non-Destructive Feedback:** Validation messages appear directly beside or beneath the relevant field (e.g., Student ID box on Screen 3 or missing delivery option on Screen 4) without opening jarring full-screen error pages.
- **Preserve Valid Inputs:** If an invalid Student ID is entered, the entered digits remain visible for rapid correction via `Backspace` or `Clear`, rather than silently erasing the field.
- **Actionable Guidance:** Every error message pairs **what went wrong** with **how to fix it** (e.g., *"Student ID must be 8 digits. Example format: 20240158."*).
- **Safe Recovery Options:** All error states keep **Back** and **Cancel** accessible so users are never trapped.

### 5. Cancellation Behavior
- **Explicit Cancel Action (Screens 3 & 4):** Positioned consistently as a secondary text/outlined action in the bottom action dock, visually separated from the primary **Continue** / **Confirm** button.
- **Confirmation Safeguard on Screen 4:** Tapping **Cancel** while reviewing loaded student data displays a concise modal:
  - *"Cancel this certificate request? Any selections you made will not be saved."*
  - Actions: **Keep Editing** (returns to Screen 4) | **Yes, Cancel Request** (clears draft data and returns to Screen 2, or Screen 1 if full sign-out is selected).
- **Privacy Guarantee:** Confirming cancellation or tapping **End Session** immediately purges displayed sample student details from the active screen state.

---

## Part B: Accessibility & Inclusive Kiosk Design

### 1. Large Touch Targets & Ergonomic Reach
- **Minimum Touch Target Size:** All interactive buttons, keypad digits, language toggles, and service cards must meet or exceed **`48 x 48 dp` (approx. `10–12 mm` physical touch area)**, with primary CTAs and service cards targeting **`56–72 dp` height**.
- **Target Spacing:** Maintain at least **`12–16 dp` spacing** between adjacent clickable controls (especially between `Cancel`/`Back` and `Confirm`, and between Services Menu cards) to prevent mis-taps by users wearing gloves, carrying items, or having motor tremors.
- **Ergonomic Placement:** Place primary interactive zones (Start button, keypad, Review actions) within the lower-to-middle region of the kiosk display so both standing users and wheelchair users can reach comfortably.

### 2. High Contrast & Non-Color-Dependent Cues
- **Contrast Standards:** Maintain at least **4.5:1 contrast** for body text and **3:1 contrast** for large headings, borders, and UI components (targeting **7:1** where feasible to counter ambient campus lobby glare).
- **Color-Blind Safe Semantics:** Never communicate state by color alone. Every validation error, confirmation badge, or active step pairs color with an unmistakable **icon** (checkmark, warning triangle, info badge) and **explicit text label**.

### 3. Readable Typography
- **Arm's-Length Legibility:** Design body text at a minimum equivalent of **18–20 px/sp** for walk-up kiosk viewing distance (~50–70 cm), with headings scaled clearly (`28–36 px/sp`) and critical identifiers (such as the demonstration Reference Number) prominently emphasized.
- **Font Choice & Spacing:** Use clean, humanist sans-serif typefaces with open counters and distinct numerals (`0` vs `O`, `1` vs `I`) for both Latin (English) and Arabic scripts, paired with generous line height (`1.4–1.5x`).
- **Scannability:** Restrict lines to concise lengths and organize information into labeled key-value cards rather than dense paragraphs or tables.

### 4. Simple Language
- **Plain-Language Microcopy:** Replace internal university jargon (e.g., *"Matriculation Attestation Voucher"*) with direct student-centered labels (e.g., *"Enrollment Certificate Request"*).
- **Action-Oriented Controls:** Buttons use specific verb phrases (**"Start"**, **"Continue"**, **"Confirm Request"**, **"Return to Home"**) instead of vague labels like *"OK"* or *"Submit"*.
- **Cognitive Relief:** One instruction per step, keeping explanations concise (typically 1–2 short sentences).

### 5. Arabic and English Language Selection
- **Accessible Switcher:** Available immediately on **Screen 1 (Welcome)** and persistently in the **Top Utility Bar (Screens 2–5)** labeled cleanly in each native script (`English` | `العربية`).
- **Complete Layout Mirroring (LTR <-> RTL):**
  - Selecting **English** sets Left-to-Right (`LTR`) alignment: Back on left, Continue/Confirm on right, left-aligned text.
  - Selecting **Arabic** sets Right-to-Left (`RTL`) alignment: Back on right, Continue/Confirm on left, right-aligned text, and mirrored directional arrows.
- **Locale-Safe Numeric & ID Handling:** Student IDs (`20240158`) and Reference Numbers (`C1-2026-0481`) remain legible left-to-right numeric strings in both languages to avoid digit-reversal confusion.
- **State Preservation:** Switching language mid-flow updates labels immediately **without** erasing an entered Student ID or resetting the current step.
