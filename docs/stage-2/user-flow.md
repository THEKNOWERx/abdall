# Stage 2: User Flow & Interaction Flowchart — CAMPUS ONE

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Project Title:** CAMPUS ONE – Smart Student Services Kiosk  
**Primary Flow:** Student Enrollment Certificate Request (Screens 1 to 5)  

---

## 1. End-to-End User Flow Overview

The CAMPUS ONE interaction flow follows a predictable, shallow **five-screen linear progression** anchored around a central Services Menu, with safe branching for language selection, input validation, editing, cancellation, and inactivity timeout recovery.

### 1.1 Primary Scenario Step-by-Step Flow

1. **Entry — Screen 1: Welcome Screen (Idle / Attract State)**
   - System displays CAMPUS ONE branding, brief service overview, `English / العربية` language selector, and **Start** button.
   - *Decision:* User optionally switches language (re-rendering interface in LTR English or RTL Arabic), then taps **Start**.
   - *Transition:* Proceeds to **Screen 2: Services Menu**.

2. **Service Selection — Screen 2: Services Menu**
   - System displays the three core services:
     - **Certificate Request** *(Primary Scenario Path)*
     - **Tuition Fees** *(Secondary Service Path)*
     - **Request Tracking** *(Secondary Service Path)*
   - *Decision:* User taps **Certificate Request** (or taps **Back / Exit** to return to Screen 1).
   - *Transition:* Sets active service context to `Enrollment Certificate` and proceeds to **Screen 3: Student Verification** (Step 1 of 3).

3. **Identity Verification — Screen 3: Student Verification (Step 1 of 3)**
   - System presents clear instructions, a Student ID input field with numeric keypad affordance, and a **Continue** button.
   - User enters their Student ID and taps **Continue**.
   - *Decision Gate 1 (Input Validation):*
     - **Empty ID:** Inline alert prompts user to enter a Student ID; focus remains on Screen 3 without clearing UI context.
     - **Invalid Sample ID / Format Mismatch:** Inline error explains expected format or sample ID mismatch; user corrects input and retries.
     - **Valid Sample ID:** System loads the corresponding sample student record and proceeds to **Screen 4: Request Review** (Step 2 of 3).
   - *Alternative Actions:* User may tap **Back** (returns to Screen 2) or **Cancel / Home** (discards entry and returns to Screen 2 or resets to Screen 1).

4. **Review & Configuration — Screen 4: Request Review (Step 2 of 3)**
   - System displays:
     - **Sample Student Information** (clearly labeled as sample demonstration data: Name, Student ID, Major/Program, Academic Status).
     - **Certificate Request Details** (Certificate Type, Certificate Language, Delivery Method, plus editable selection controls or **Edit** action).
   - *Decision Gate 2 (Review Action):*
     - **User taps Edit:** Opens inline edit controls (or returns to editable field state) to modify certificate options (e.g., Purpose, Certificate Language, or Delivery Method) or change Student ID, while preserving already-valid data.
     - **User taps Back:** Returns to Screen 3 with Student ID preserved for correction if needed.
     - **User taps Cancel:** Triggers cancellation confirmation prompt; if confirmed, clears session data and returns to Screen 1 or Screen 2.
     - **User taps Confirm (after completeness check):** Validates that required certificate details are selected (if incomplete, highlights missing selection inline); once complete, generates a demonstration Reference Number and proceeds to **Screen 5: Success Screen** (Step 3 of 3).

5. **Completion & Safe Exit — Screen 5: Success Screen (Step 3 of 3)**
   - System displays confirmation banner, generated demonstration Reference Number (e.g., `DEMO-C1-2026-0481`), full Request Summary, and next-step guidance.
   - *Decision Gate 3 (Post-Completion Action):*
     - **Return to Home (Services Menu):** Keeps or resets verified session depending on security rule (recommended: clears sensitive certificate draft and returns to Screen 2 for another service, or offers **End Session** to return cleanly to Screen 1).
     - **End Session / Sign Out:** Immediately wipes all sample session data and returns to **Screen 1: Welcome Screen**.
     - **Inactivity Timeout:** After idle period without touch, displays countdown prompt (*Extend Session* vs. *End Session*); if no response, clears session and resets to Screen 1.

---

## 2. Global Background Flows (Cross-Screen)

- **Language Switching (`EN` <-> `AR`):** Available on Screen 1 and persistent in the top header across Screens 2–5. Preserves current screen state and input while toggling copy and RTL/LTR alignment.
- **Inactivity Timeout Monitor:** Active across Screens 2–5. Triggers an attention-grabbing modal countdown before automatically wiping personal/sample data and returning to Screen 1.
- **Accidental Tap Protection:** Destructive transitions (such as cancelling mid-review) require lightweight confirmation; the **Confirm** action on Screen 4 prevents double-submission by immediately transitioning or locking repeat taps.

---

## 3. Complete Interaction Flowchart (Mermaid)

```mermaid
flowchart TD
    S1["Screen 1: Welcome Screen (Branding, EN/AR Toggle, Start)"]
    LANG{"Switch Language EN / AR?"}
    S2["Screen 2: Services Menu (Certificate, Tuition Fees, Request Tracking)"]
    SVC{"Select Service"}
    OTHER["Other Service Flows (Tuition Fees / Request Tracking)"]

    S3["Screen 3: Student Verification (Step 1 of 3 - Student ID Input)"]
    NAV3{"Action on Screen 3"}
    VAL_ID{"Valid Sample Student ID?"}
    ERR_EMPTY["Show Empty ID Inline Alert"]
    ERR_INVALID["Show Invalid ID Error and Format Hint"]

    S4["Screen 4: Request Review (Step 2 of 3 - Sample Info & Details)"]
    NAV4{"Action on Screen 4"}
    EDIT_MODE["Edit Certificate Options or Student ID"]
    FORM_CHK{"All Required Details Complete?"}
    ERR_INC["Highlight Missing Selection Inline"]

    CANCEL_CONF{"Confirm Cancellation?"}
    WIPE["Clear Session Data"]

    S5["Screen 5: Success Screen (Step 3 of 3 - Demo Reference Number & Summary)"]
    POST_ACT{"Post-Submission Choice"}

    IDLE{"Inactivity Timer Triggered?"}
    WARN["Timeout Countdown Prompt (Extend or End)"]

    S1 --> LANG
    LANG -->|Yes| S1
    LANG -->|Tap Start| S2

    S2 --> SVC
    SVC -->|Enrollment Certificate| S3
    SVC -->|Tuition Fees or Tracking| OTHER
    SVC -->|Exit to Welcome| S1

    S3 --> NAV3
    NAV3 -->|Tap Back or Home| S2
    NAV3 -->|Tap Continue| VAL_ID

    VAL_ID -->|Empty Input| ERR_EMPTY
    ERR_EMPTY --> S3
    VAL_ID -->|Invalid Sample ID| ERR_INVALID
    ERR_INVALID --> S3
    VAL_ID -->|Valid Sample ID| S4

    S4 --> NAV4
    NAV4 -->|Tap Back| S3
    NAV4 -->|Tap Edit| EDIT_MODE
    EDIT_MODE --> S4
    NAV4 -->|Tap Cancel or Home| CANCEL_CONF
    NAV4 -->|Tap Confirm| FORM_CHK

    FORM_CHK -->|Incomplete| ERR_INC
    ERR_INC --> S4
    FORM_CHK -->|Complete| S5

    CANCEL_CONF -->|Stay on Review| S4
    CANCEL_CONF -->|Yes, Cancel| WIPE
    WIPE --> S2

    S5 --> POST_ACT
    POST_ACT -->|Return to Home| S2
    POST_ACT -->|End Session| S1

    S2 -.->|No Touch| IDLE
    S3 -.->|No Touch| IDLE
    S4 -.->|No Touch| IDLE
    S5 -.->|No Touch| IDLE
    IDLE -->|Yes| WARN
    WARN -->|Tap Extend| S2
    WARN -->|Countdown Expires or End| S1
```

---

## 4. Flow Verification Notes

- Every path from Screen 1 through Screen 5 terminates cleanly without dead ends.
- Error states on Screen 3 (`ERR_EMPTY`, `ERR_INVALID`) and Screen 4 (`ERR_INC`) loop back into the same screen non-destructively so users do not lose valid context.
- Privacy-sensitive screens (Screens 3, 4, and 5) are all covered by both manual exit (`Cancel` / `End Session`) and automated inactivity timeout (`WARN -> S1`).
