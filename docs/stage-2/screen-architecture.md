# Stage 2: Screen Architecture — CAMPUS ONE (Smart Student Services Kiosk)

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Project Title:** CAMPUS ONE – Smart Student Services Kiosk  
**Scope:** Structural UX Architecture of the Five Connected Kiosk Screens (Pre-Visual Design)  

> **Architectural Scope Note:** This specification defines information hierarchy, structural zones, functional elements, sample data placeholders, and screen transitions. Visual interface development (colors, styling, prototyping screens) is deferred to Stage 3.

---

## 1. Screen Map & Structural Hierarchy

```text
[Screen 1: Welcome Screen]
        |
        v (Tap Start)
[Screen 2: Services Menu]
   |         |          |
   |         |          +--> [Request Tracking Flow (Scope Preview)]
   |         +-------------> [Tuition Fees Flow (Scope Preview)]
   v (Tap Certificate Request)
[Screen 3: Student Verification]  <-- Step 1 of 3
        |
        v (Valid Sample ID -> Continue)
[Screen 4: Request Review]        <-- Step 2 of 3
        |
        v (Complete & Confirm)
[Screen 5: Success Screen]        <-- Step 3 of 3
        |
        +--> Return to Home (Screen 2) / End Session (Screen 1)
```

### Persistent Structural Zones (Screens 2–5)
To maintain **Consistency**, **Navigation** predictability, and **Memory** support across all active screens:
- **Top Utility Bar:** Displays the CAMPUS ONE mini-mark, current context title, `EN | العربية` language switcher, and an explicit **Home / Exit** control.
- **Progress Indicator Bar (Screens 3–5):** Displays a 3-step linear tracker (`1. Verification` -> `2. Review` -> `3. Confirmation`).
- **Primary Content Canvas:** Centered, single-focus interaction area positioned within comfortable standing and seated reach zones.
- **Bottom Action Dock (Screens 3–5):** Consistent placement for secondary navigation (`Back` / `Cancel`) and primary progression (`Continue` / `Confirm` / `Return to Home`).

---

## 2. Detailed Five-Screen Specifications

### SCREEN 1: Welcome Screen

- **Purpose:** Serve as the neutral idle/attract screen in public campus spaces, clearly communicating what the kiosk does while protecting previous users' privacy.
- **Required Elements:**
  1. **Project Branding:** Prominent **CAMPUS ONE** name, emblem/icon placeholder, and concise subtitle (*"Smart Student Services Kiosk — Fast Self-Service Access"*).
  2. **Service Snapshot (Attention & Learnability Cue):** Brief 3-item visual preview showing the core capabilities (*Enrollment Certificate*, *Tuition Fees*, *Request Tracking*) so students confirm relevance before tapping.
  3. **Language Selection:** Large, clearly labeled segmented toggle (`English` / `العربية`) allowing language selection before starting (with RTL/LTR mirroring applied immediately upon selection).
  4. **Start Button:** High-prominence, full-width primary call-to-action (**"Start"** / **"ابدأ"**) positioned in the lower-middle ergonomic reach zone.
- **Data State:** No personal or sample student data is displayed on Screen 1.
- **Available Transitions:**
  - Tap Language Toggle -> Updates Screen 1 copy and layout direction (`LTR` / `RTL`).
  - Tap **Start** -> Advances to **Screen 2: Services Menu**.

---

### SCREEN 2: Services Menu

- **Purpose:** Act as the central service hub where students choose one of the three core kiosk services using recognition over recall.
- **Required Elements:**
  1. **Top Utility Bar:** CAMPUS ONE header, `EN | العربية` switcher, and **Exit to Welcome** control.
  2. **Section Prompt:** Simple instructional heading (*"Select a service to begin"*).
  3. **Three Primary Service Cards (Equal Visual Weight & Generous Spacing):**
     - **Card 1 — Student Enrollment Certificate Request** *(Primary Scenario Entry)*: Icon + Title + 1-line summary (*"Request an official proof-of-enrollment letter"*).
     - **Card 2 — Tuition Fees Information**: Icon + Title + 1-line summary (*"Check balance due, fee breakdown, and deadlines"*).
     - **Card 3 — Submitted Requests Tracking**: Icon + Title + 1-line summary (*"View status and pickup updates for active requests"*).
- **HCI & Ergonomic Notes:** Cards are arranged in a single-row or clean grid with wide gutters to eliminate accidental adjacent button clicks.
- **Available Transitions:**
  - Tap **Certificate Request** -> Sets flow context to Enrollment Certificate and advances to **Screen 3: Student Verification**.
  - Tap **Tuition Fees** / **Request Tracking** -> Enters respective service verification/view (documented as sibling flows).
  - Tap **Exit / Back** -> Returns to **Screen 1: Welcome Screen**.

---

### SCREEN 3: Student Verification

- **Purpose:** Verify the student's identity before displaying personal academic records or creating a certificate request, using minimal typing and clear error guidance.
- **Step Indicator:** `Step 1 of 3: Student Verification` (Active).
- **Required Elements:**
  1. **Clear Instructions:** Plain-language heading (*"Enter your Student ID"*) and explicit format instruction (*"Enter your 8-digit university ID number to verify your enrollment status"*).
  2. **Prototype Demonstration Hint (Clearly Labeled):** Small non-intrusive helper note for academic evaluation showing valid sample IDs (e.g., `Sample Demo ID: 20240158`).
  3. **Student ID Input Field:** Large, high-contrast input box with clear digit grouping/echo, clear (`X`) button, and optional privacy-mask toggle.
  4. **On-Screen Numeric Keypad:** Large touch-friendly digits (`0–9`), `Backspace`, and `Clear` keys (eliminates need for a full QWERTY keyboard, reducing errors and motor effort).
  5. **Inline Input Validation Area:** Reserved space directly beneath the input field so error messages do not cause jarring layout jumps. Validates:
     - Non-empty input
     - Exact numeric length / format
     - Match against demonstration sample student records
  6. **Navigation & Action Controls:**
     - Secondary: **Back** (returns to Screen 2) and **Cancel** (exits flow).
     - Primary: **Continue** button (advances only when validation succeeds).
- **Available Transitions:**
  - Tap **Continue** with valid sample ID -> Loads matching sample student profile and advances to **Screen 4: Request Review**.
  - Tap **Continue** with empty or invalid ID -> Displays specific inline validation message and stays on Screen 3.
  - Tap **Back** -> Returns to **Screen 2: Services Menu**.

---

### SCREEN 4: Request Review

- **Purpose:** Let the student inspect pre-populated academic data (reducing memory and typing burden), verify or adjust certificate request details, and confirm submission with full confidence.
- **Step Indicator:** `Step 2 of 3: Request Review` (Active; Step 1 marked Complete).
- **Required Elements:**
  1. **Sample Student Information Block (Clearly Labeled as Sample Data):**
     - Explicit banner/tag: `Sample Demonstration Data — For Prototype Review`
     - Read-only verified fields:
       - **Student Name:** `[Sample] Layla Mansour`
       - **Student ID:** `[Sample] 20240158`
       - **Academic Program:** `[Sample] B.Sc. Computer Information Systems`
       - **Enrollment Status:** `[Sample] Active — Enrolled (First 2026/2027)`
  2. **Certificate Request Details Block:**
     - **Service Type:** Student Enrollment Certificate
     - **Certificate Purpose:** Selectable / pre-set option (e.g., *General Verification*, *Scholarship / Sponsor*, *Bank / Embassy*)
     - **Document Language:** Selectable option (*English* / *Arabic*)
     - **Delivery Method:** Selectable option (*Print at Kiosk*, *Registrar Desk Pickup*, *Digital PDF to University Email*)
     - **Completeness Rule:** All required options must have a valid selection before confirmation proceeds.
  3. **Edit and Confirm Actions:**
     - **Edit Action:** Allows switching Student ID (returns to Screen 3 with current draft awareness) or toggling certificate options (Purpose / Language / Delivery) inline without restarting the entire flow.
     - **Cancel Action:** Triggers safe cancellation prompt before discarding review state.
     - **Back Action:** Returns to Screen 3 while preserving entered Student ID.
     - **Confirm Action (Primary CTA):** Generates demonstration Reference Number and submits the request after verifying completeness.
- **Available Transitions:**
  - Tap **Edit** -> Enables inline option modification or navigates back to editable field state.
  - Tap **Confirm** (with complete details) -> Advances to **Screen 5: Success Screen**.
  - Tap **Confirm** (if any required option is unselected) -> Highlights missing field inline without leaving Screen 4.
  - Tap **Back** -> Returns to **Screen 3: Student Verification**.
  - Tap **Cancel** -> Displays confirmation prompt -> Clears draft and returns to **Screen 2: Services Menu** (or **Screen 1** if full exit chosen).

---

### SCREEN 5: Success Screen

- **Purpose:** Deliver unmistakable positive confirmation, provide a demonstration reference number for tracking, summarize what was submitted, and ensure a clean, privacy-safe exit.
- **Step Indicator:** `Step 3 of 3: Confirmation` (All steps marked Complete).
- **Required Elements:**
  1. **Success Message:** High-contrast confirmation icon + clear plain-language headline (*"Enrollment Certificate Request Submitted"*).
  2. **Reference Number (Generated for Demonstration):** Prominent, easy-to-read tracking code clearly labeled for demonstration (e.g., `Reference Number (Demo): C1-2026-0481`), accompanied by a brief note explaining that students can use this code in **Request Tracking** or view it under their active requests list.
  3. **Request Summary Card:** Concise recap of:
     - Sample Student Name & ID (`Layla Mansour — 20240158`)
     - Certificate Purpose & Language (e.g., *Scholarship / Sponsor — English*)
     - Delivery Method & Next Step (e.g., *Kiosk Print Simulation — Ready Now* or *Registrar Window 2 — Est. 1 Business Day*)
     - Timestamp placeholder (`[Demo Timestamp]`)
  4. **Post-Completion Actions:**
     - **Return to Home** (Primary Action): Clears the completed certificate form state and returns to **Screen 2: Services Menu** (or allows ending session cleanly).
     - **End Session / Sign Out** (Secondary High-Visibility Action): Immediately clears all sample student session data and returns to **Screen 1: Welcome Screen**.
- **Available Transitions:**
  - Tap **Return to Home** -> Navigates to **Screen 2: Services Menu**.
  - Tap **End Session** -> Clears all session state and resets to **Screen 1: Welcome Screen**.
  - Inactivity Timer Expires -> Prompts extend/end, then auto-resets to **Screen 1: Welcome Screen**.
