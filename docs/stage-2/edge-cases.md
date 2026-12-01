# Stage 2: Edge Cases & Exception Handling — CAMPUS ONE

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Project Title:** CAMPUS ONE – Smart Student Services Kiosk  

---

## 1. Purpose

Public self-service kiosks operate under real-world interruptions, time pressure, and walk-away behavior. Defining explicit edge cases during interaction architecture ensures **Usability**, **Error Recovery**, **Attention Guidance**, and **User Privacy** are built into the prototype rather than treated as afterthoughts.

---

## 2. Detailed Edge-Case Specifications

### Edge Case 1: Empty Student ID (Screen 3)
- **Trigger:** User taps **Continue** on Screen 3 without entering any digits in the Student ID field.
- **System Detection:** Input length equals `0` (or whitespace only).
- **Expected System Response:**
  - Block navigation to Screen 4.
  - Highlight the Student ID input border in an alert state (paired with an alert icon).
  - Display clear inline message: *"Please enter your 8-digit Student ID to continue."*
  - Keep keypad active and focus ready for immediate entry.
- **Recovery Path:** User taps digits on the numeric keypad; inline error clears automatically as soon as typing begins (or on valid submission).

### Edge Case 2: Invalid Sample Student ID (Screen 3)
- **Trigger:** User enters an incomplete ID (e.g., fewer than 8 digits), non-standard format, or an ID that does not match any demonstration sample record.
- **System Detection:** Input fails format rule (e.g., length != 8 digits) OR does not match the predefined prototype sample ID list (e.g., `20240158`).
- **Expected System Response:**
  - Block navigation to Screen 4 without erasing the user's entered digits.
  - Distinguish the message clearly:
    - *Format error:* *"Student ID must be 8 digits (for example: 20240158)."*
    - *Unrecognized sample ID:* *"We could not find a matching sample student ID. Check your digits or use Demo ID 20240158 for this prototype."*
  - Provide quick `Backspace` and `Clear` controls so fixing one mistyped digit takes a single tap.
- **Recovery Path:** User edits the digit(s) and taps **Continue**, or taps **Back** to return to the Services Menu.

### Edge Case 3: Accidental Button Clicks (Screens 2, 3, 4, 5)
- **Trigger Scenarios:**
  1. User accidentally taps the wrong service card on Screen 2 (e.g., Tuition Fees instead of Certificate Request).
  2. User double-taps **Continue** (Screen 3) or **Confirm** (Screen 4) due to touch latency or impatience.
  3. User brushes **Cancel** or **Home** unintentionally while reviewing on Screen 4.
- **Expected System Response:**
  - *Wrong service card:* Provide immediate, low-friction **Back** control in Screen 3 so switching takes one tap with zero penalty.
  - *Double-tap prevention:* Disable/debounce primary progression buttons immediately after the first valid tap so Screen 4 cannot create duplicate requests or skip screens.
  - *Accidental destructive tap:* Require confirmation dialog when tapping **Cancel** or **Home** on Screen 4 (or **End Session** mid-flow) before discarding selections.
- **Recovery Path:** User either dismisses the confirmation modal (*Keep Editing*) or taps **Back** to return safely.

### Edge Case 4: Incomplete Form / Missing Request Options (Screen 4)
- **Trigger:** User taps **Confirm** on Screen 4 when one or more required certificate request details (e.g., *Certificate Purpose*, *Document Language*, or *Delivery Method*) remain unselected—or after clearing a field during **Edit**.
- **System Detection:** Required request attribute is `null` or unset when **Confirm** is tapped.
- **Expected System Response:**
  - Prevent transition to Screen 5.
  - Scroll/focus attention onto the missing field group with a clear inline prompt (e.g., *"Please select a delivery method before confirming your request."*).
  - Keep all already-selected options and sample student details intact.
- **Recovery Path:** User selects the missing option and taps **Confirm** again to proceed to Screen 5.

### Edge Case 5: User Cancellation (Screens 3 & 4)
- **Trigger:** User decides mid-task not to submit the certificate request (e.g., realizes they forgot which sponsor type is needed or runs out of time before class).
- **Expected System Response:**
  - On **Screen 3:** Tapping **Cancel** clears any entered ID digits and returns directly to **Screen 2: Services Menu** (or **Screen 1** if tapping **End Session**).
  - On **Screen 4:** Tapping **Cancel** opens a safeguard confirmation modal (*"Cancel request and clear your details?"*) with two clear choices:
    - **Keep Reviewing** -> Closes modal and remains on Screen 4.
    - **Yes, Cancel** -> Wipes active request draft and returns to **Screen 2: Services Menu** (with **End Session** also available to return to **Screen 1**).
- **Privacy Note:** Ensure no sample student profile remains pre-loaded after full session cancellation.

### Edge Case 6: Timeout or Inactivity (Screens 2, 3, 4, 5)
- **Trigger:** No touchscreen interaction occurs for a defined idle period while a session is active (for example: **45–60 seconds** on transactional Screens 3–4, or **30 seconds** on Screen 5 after viewing confirmation).
- **Expected System Response (Two-Phase Timeout):**
  1. **Warning Phase (e.g., 15-second visible countdown modal):**
     - Displays an attention-grabbing overlay: *"Are you still there? For your privacy, this session will end in 15 seconds."*
     - Offers two large buttons: **Continue Session** (resets timer and returns to exact current state) and **End Session Now**.
  2. **Expiration Phase (Countdown reaches 0):**
     - Automatically wipes all entered IDs, draft certificate selections, and displayed sample student information.
     - Resets language (or returns to neutral default) and transitions cleanly back to **Screen 1: Welcome Screen**.
- **Recovery Path:** If the user is still present, tapping **Continue Session** restores their screen without losing progress. If the user walked away, automatic reset protects their privacy from the next bystander.

---

## 3. Edge-Case Traceability Matrix

| Edge Case | Primary Screen(s) | System Safeguard | Primary HCI Principle Protected |
|---|---|---|---|
| Empty Student ID | Screen 3 | Non-destructive inline alert + block advance | Usability & Error Recovery |
| Invalid Sample Student ID | Screen 3 | Specific format/demo hint + keep entered digits | Learnability & Emotional Experience |
| Accidental Button Clicks | Screens 2, 3, 4 | Target spacing, tap debouncing, cancel modal | Usability & Error Prevention |
| Incomplete Form | Screen 4 | Inline highlight of missing selection + preserve state | Attention & Memory |
| User Cancellation | Screens 3, 4 | Explicit Cancel with confirmation + state clear | Navigation & Trust |
| Timeout / Inactivity | Screens 2–5 | Countdown prompt -> auto-wipe to Screen 1 | Privacy & Emotional Experience |
