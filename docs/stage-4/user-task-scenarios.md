# Stage 4: User Task Scenarios — CAMPUS ONE Prototype I

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Prototype:** CAMPUS ONE – Smart Student Services Kiosk  

---

## Moderator Briefing Rules (Do Not Lead the User)

1. Read each task prompt aloud exactly as written, or hand the printed prompt card to the participant.
2. **Do not** point to buttons, name internal screen titles, or tell the participant which control to tap unless they ask to give up or request help after attempting the step.
3. If the participant pauses silently, use neutral prompts only:
   - *"What are you looking at right now?"*
   - *"What do you expect to happen if you tap that?"*
4. Reset the prototype to **Screen 1 (Welcome Screen)** before starting Task 1 for each new participant.

---

## Task 1: Find the Student Enrollment Certificate Service

- **Starting Point:** **Screen 1 (Welcome Screen)** in the participant's chosen language (`English` or `العربية`).
- **Task Prompt Given to Participant:**
  > *"Imagine you are on campus between classes and need an official proof-of-enrollment letter for a scholarship sponsor. Starting from this welcome screen, begin a session and locate the service where you can request a Student Enrollment Certificate."*
- **Expected User Actions:**
  1. Optionally toggle `English` / `العربية`.
  2. Tap **Start** on Screen 1.
  3. Scan Screen 2 (Services Menu) and select **Student Enrollment Certificate**.
- **Completion Criteria:** Participant reaches **Screen 3 (Student Verification)** without facilitator guidance on which button or service card to choose.

---

## Task 2: Complete the Certificate Request Using Demonstration Information

- **Starting Point:** **Screen 3 (Student Verification)** (continuing directly from Task 1).
- **Demonstration Info Provided to Participant:**
  > *"For this prototype test, please use the demonstration Student ID `20240158`."* *(Do not tell them whether to use the keypad or demo chip—observe which method they naturally choose.)*
- **Task Prompt Given to Participant:**
  > *"Using demonstration Student ID `20240158`, verify your student record, review your details, set the certificate purpose to Scholarship / Sponsor and delivery to Registrar Desk Pickup (if needed, edit your options), and submit your request."*
- **Expected User Actions:**
  1. Enter `20240158` (via on-screen keypad, keyboard, or demonstration chip) and tap **Continue**.
  2. Inspect the pre-filled sample student summary on Screen 4.
  3. Tap **Edit Details**, select **Scholarship / Sponsor** and **Registrar Desk Pickup**, exit edit mode (or confirm directly), and tap **Confirm Request**.
- **Completion Criteria:** Participant successfully advances from Screen 3 through Screen 4 and submits the request to reach **Screen 5 (Success Screen)**.

---

## Task 3: Find the Request Confirmation and Identify the Reference Number

- **Starting Point:** **Screen 5 (Success Screen)** (immediately after Task 2 submission).
- **Task Prompt Given to Participant:**
  > *"Confirm whether your request succeeded, read aloud the reference number assigned to your request and what your next step is, and then safely close or return the kiosk to its starting state."*
- **Expected User Actions:**
  1. Locate and verify the success confirmation banner on Screen 5.
  2. Read out the generated demonstration Reference Number (`DEMO-C1-2026-XXXX`) and the *Estimated Next Step* shown in the summary.
  3. Tap **End Session & Clear Screen** (or **Return to Home** followed by **End Session**) to ensure no personal data remains visible.
- **Completion Criteria:** Participant accurately states the generated reference number and next pickup/delivery step, and exits cleanly.
