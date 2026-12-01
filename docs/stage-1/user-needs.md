# Stage 1: User Needs, Main User Tasks & Primary Scenario — CAMPUS ONE

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Project Title:** CAMPUS ONE – Smart Student Services Kiosk  

---

## 1. Core User Needs

The following prioritized user needs establish what students require from CAMPUS ONE to complete routine campus services effectively in a walk-up public environment. *(These needs reflect structured HCI requirements derived from the project scope and will be validated with student participants during Stage 2.)*

### 1.1 Speed and Frictionless Service Access
- **Need:** Complete routine requests (certificate submission, fee check, status check) in a brief walk-up session without multi-level menus or unnecessary form fields.
- **Why It Is Important:** Walk-up kiosks are typically used in transit (e.g., between lectures). If a task takes longer than waiting in a short line or demands excessive typing, users abandon the kiosk and revert to counter queues.

### 1.2 Immediate Learnability and Self-Explanatory Guidance
- **Need:** Understand available services, step progress, and required actions on first use without external assistance or training.
- **Why It Is Important:** Because most students use administrative kiosks only a few times per semester, they behave like perpetual first-time users. High learnability reduces hesitation, abandonment, and errors.

### 1.3 Low Cognitive Load (Recognition Over Recall)
- **Need:** View pre-populated student details, clear option cards, and automatically listed submitted requests rather than memorizing student codes, fee acronyms, or long tracking IDs.
- **Why It Is Important:** Working memory is limited and degrades under time pressure or stress. Minimizing recall demands lowers user error rates and prevents users from leaving the kiosk to search their email for reference numbers.

### 1.4 Transparent Status and Reassuring Feedback
- **Need:** Receive clear, immediate confirmation when actions succeed, explicit plain-language explanations of request stages, and unambiguous fee deadlines.
- **Why It Is Important:** Administrative and financial matters carry high personal stakes (e.g., registration holds, visa deadlines, scholarship proof). Clear feedback builds system trust and reduces anxiety.

### 1.5 Public-Space Privacy and Safe Session Termination
- **Need:** Protect sensitive personal and financial information from shoulder-surfing in public areas, with effortless manual sign-out and reliable inactivity auto-logout.
- **Why It Is Important:** Tuition balances and academic records are sensitive data. If users fear their data could remain visible after they walk away, trust and adoption suffer significantly.

### 1.6 Inclusive Accessibility and Ergonomic Comfort
- **Need:** Interact comfortably regardless of visual acuity, color perception, language fluency, motor precision, or standing/seated posture.
- **Why It Is Important:** A shared university kiosk serves the entire student body. Large touch targets, high contrast, icon-plus-text pairing, and accessible layout geometry ensure equitable usability.

---

## 2. Main User Tasks

Three core user tasks correspond directly to the primary CAMPUS ONE kiosk functions.

---

### Task 1: Request a Student Enrollment Certificate
- **Starting Point:** The student is on the CAMPUS ONE **Home Service Hub** after completing simulated authentication (e.g., tapping student ID card or entering university credentials), where the three main service cards are displayed.
- **User Action:**
  1. Tap the **"Enrollment Certificate"** service card.
  2. Select the certificate purpose (e.g., *General Verification*, *Scholarship / Sponsor*, or *Bank / Embassy*) and preferred language format (e.g., *English* or *Arabic*).
  3. Review the pre-populated student identity and academic enrollment summary (full name, student ID, faculty/program, active term status) without re-typing personal data.
  4. Select the preferred delivery method (e.g., *Print at Kiosk*, *Official Stamped Pickup at Registrar*, or *Send PDF to University Email*).
  5. Review the final request summary and tap **"Confirm & Submit Request"**.
- **Expected Outcome:** The system displays a clear confirmation screen containing a generated **Request Reference Number** (e.g., `REQ-2026-0142`), selected delivery details, estimated fulfillment time/pickup location, and options to return to the Home Hub or **Sign Out**.
- **Success Criteria:**
  - The user locates and initiates the certificate flow on the first attempt without backtracking.
  - All required selections are completed without confusion over terminology or certificate options.
  - The user confirms the summary details and reaches the confirmation screen with a visible reference number and clear next-step instructions (target benchmark for Stage 4 evaluation: completion under 90 seconds with zero critical errors).

---

### Task 2: Check Tuition Fees Information
- **Starting Point:** The student is authenticated and viewing the CAMPUS ONE **Home Service Hub**.
- **User Action:**
  1. Tap the **"Tuition Fees Information"** service card.
  2. View the top-level **Financial Summary** displaying current balance due, payment deadline, and account hold status (with an option to toggle privacy masking if needed).
  3. Tap **"View Fee Breakdown"** to inspect itemized charges (e.g., credit-hour tuition, registration/lab fees, applied scholarships or payments).
  4. Optionally tap **"Payment Methods & Instructions"** to view accepted university payment channels and deadlines.
  5. Return to the Home Hub or tap **"Sign Out"** when finished.
- **Expected Outcome:** The student clearly identifies whether an amount is owed, when payment is due, whether any registration hold exists, and how the total balance is calculated—without needing to perform manual math or navigate external pages.
- **Success Criteria:**
  - The user accurately identifies the current balance due, due date, and hold status within a few seconds of opening the screen.
  - The user can expand/read the itemized breakdown and payment instructions without losing orientation or getting trapped in sub-views.
  - The user exits or returns cleanly while ensuring sensitive balance figures are not left exposed after the session ends.

---

### Task 3: Track a Submitted Request
- **Starting Point:** The student is authenticated and viewing the CAMPUS ONE **Home Service Hub**.
- **User Action:**
  1. Tap the **"Track Submitted Requests"** service card.
  2. Scan the pre-loaded list of the student's recent and active requests (displaying Request ID, document/service name, submission date, and color-plus-text status badge), or use quick status filter chips (e.g., *All*, *In Progress*, *Ready for Pickup*).
  3. Tap the target request (e.g., an earlier Enrollment Certificate request) to open its **Request Details & Progress Timeline**.
  4. Inspect the current stage, completed milestones, estimated completion time, or pickup desk/collection instructions.
  5. Return to the list, Home Hub, or tap **"Sign Out"**.
- **Expected Outcome:** The system presents an unambiguous status timeline showing what stage the request is in, what has been completed, and what action (if any) the student needs to take next.
- **Success Criteria:**
  - The user locates their target request directly from the recognized list without needing to type a memorized tracking number.
  - The user correctly interprets the current request status and next required action (e.g., waiting for review vs. ready for pickup at Registrar Window 2).
  - The user navigates back to the Home Hub or signs out cleanly without confusion.

---

## 3. Primary User Scenario: Requesting a Student Enrollment Certificate

**Focus Function:** Student Enrollment Certificate Request  
**Scenario Subject:** *Layla Mansour (Hypothetical Design Persona A — not a real participant)*  
**Context:** Tuesday, 11:50 AM, in the main Student Center corridor between two lectures. Layla has roughly 10 minutes before her next class starts across campus. Her scholarship sponsor requires an official Student Enrollment Certificate by the end of the week, and the Registrar's physical service desk currently has a visible line.

### Scenario Walkthrough

1. **Approach & Orientation:**  
   Layla spots a **CAMPUS ONE** kiosk near the Student Center entrance. Even from a few steps away, the idle welcome screen clearly displays the CAMPUS ONE identity, a brief summary of the three available services, and an inviting **"Tap Anywhere or Scan Student ID to Start"** prompt, along with visible **Language** and **Accessibility** buttons in a consistent corner zone.

2. **Quick Authentication:**  
   She taps her university ID card on the simulated card reader icon (or selects the quick simulated student login flow). Within a moment, the kiosk transitions smoothly to the **Home Service Hub**, welcoming her by first name and presenting three large, high-contrast cards with recognizable icons and plain-language titles: *Enrollment Certificate*, *Tuition Fees*, and *Track Requests*, plus a prominent **Sign Out** button in the top bar.

3. **Service Selection & Reduced Memory Load:**  
   Layla taps **Enrollment Certificate**. A clean 3-step progress indicator appears at the top (*1. Options -> 2. Review -> 3. Confirmation*), immediately letting her know how short the flow is. Instead of asking her to type her full name, student ID, or major, the system focuses her attention on just two clear choices: **Certificate Purpose** (*Scholarship / Financial Sponsor*) and **Language** (*English*), with large touch-friendly selection tiles.

4. **Delivery Selection & Verification:**  
   Layla taps **Next** to enter Step 2 (*Review & Delivery*). Her pre-filled academic details (Name, Student ID, Program, and Current Term Status: *Active / Enrolled*) are shown in a clean, scannable summary card so she can verify accuracy at a glance. Below it, she chooses **Print at Kiosk Now** (simulated immediate pickup) rather than waiting for desk pickup.

5. **Confirmation & Emotional Reassurance:**  
   She taps **Confirm & Submit Request**. The screen immediately transitions to Step 3 (*Confirmation*), displaying a reassuring green check icon alongside clear text (*"Request Submitted — Printing Your Certificate"*), her **Request Reference Number** (`REQ-2026-0142`), and a brief status indicator showing where to collect the simulated printed page from the kiosk output slot.

6. **Safe Exit & Privacy Protection:**  
   With four minutes still remaining before her next lecture, Layla taps **Sign Out & End Session**. The kiosk confirms that her session data has been cleared and immediately returns to the neutral welcome screen, leaving none of her personal information visible to the next student walking up behind her.
