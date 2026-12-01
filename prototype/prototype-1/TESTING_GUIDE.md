# Prototype I: Testing Guide — CAMPUS ONE

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Location:** `prototype/prototype-1/index.html`  

---

## 1. How to Launch Prototype I

1. Open `prototype/prototype-1/index.html` directly in any modern browser (Chrome, Edge, Firefox), **or** serve the workspace locally (e.g., `python -m http.server 8080` and open `http://localhost:8080/prototype/prototype-1/index.html`).
2. For the intended kiosk view, set the browser window or DevTools viewport to **`1920 x 1080`** (Landscape).

---

## 2. Step-by-Step Test Cases

### Test 1: Primary End-to-End Flow (Happy Path)
1. On **Screen 1 (Welcome)**, tap **Start**. -> Verify transition to **Screen 2 (Services)**.
2. Tap **Student Enrollment Certificate**. -> Verify transition to **Screen 3 (Student Verification)** with `Step 1 of 3` active.
3. Enter **`20240158`** using the on-screen touchscreen keypad (or tap the `20240158` demo chip) and tap **Continue**. -> Verify transition to **Screen 4 (Request Review)** with Layla Mansour's clearly labeled sample data.
4. Tap **Edit Details**, change Purpose to *Bank / Embassy* and Delivery to *Registrar Desk Pickup*, then tap **Done Editing**. -> Verify summary updates accurately.
5. Tap **Confirm Request**. -> Verify transition to **Screen 5 (Success)** displaying a generated `DEMO-C1-2026-XXXX` reference number and matching summary.
6. Tap **Return to Home** -> Verify return to Screen 2; or tap **End Session & Clear Screen** -> Verify full reset to Screen 1.

### Test 2: Secondary Service Cards (Scope Preview)
1. On **Screen 2**, click **Tuition Fees Information**. -> Verify the Scope Preview modal opens with sample fee info and **Close** / **Open Certificate Request** buttons work.
2. On **Screen 2**, click **Request Tracking**. -> Verify the Scope Preview modal opens with sample tracking entries and closes cleanly.

### Test 3: Screen 3 Input Validation (Empty & Invalid Inputs)
1. **Empty ID:** On Screen 3 with an empty field, tap **Continue**. -> Verify inline red error alert prompts for an 8-digit Student ID and blocks Screen 4.
2. **Incomplete / Short ID:** Enter **`1234`** via keypad and tap **Continue**. -> Verify error states Student ID must be 8 digits without wiping `1234`.
3. **Unrecognized Sample ID:** Enter **`99999999`** and tap **Continue**. -> Verify error explains no matching demonstration ID was found and suggests `20240158` / `20230419`.
4. **Privacy Mask & Clear:** Tap the eye icon to toggle masking, `Backspace` to delete one digit, and `Clear` (`X`) to empty the field.

### Test 4: Back Preservation, Incomplete Form & Cancel Safeguard
1. Enter **`20230419`** -> Continue to Screen 4 -> Tap **Back** (or **Change Student ID**). -> Verify Screen 3 still preserves `20230419`.
2. On Screen 4, tap **Edit Details** -> tap **Clear** next to Purpose -> tap **Confirm Request**. -> Verify inline error blocks submission until Purpose is selected again.
3. On Screen 4, tap **Cancel**. -> Verify confirmation modal appears; test **Keep Reviewing** (stays on Screen 4) and **Yes, Cancel Request** (returns to Screen 2).

### Test 5: Bilingual English (`LTR`) & Arabic (`RTL`) Switching
1. Click **العربية** on Screen 1 and across Screens 2–5. -> Verify `dir="rtl"`, Arabic translations, mirrored Back/Continue dock positions, and right-to-left stepper progression while numeric IDs (`20240158`) stay left-to-right.
2. Switch back to **English** mid-flow -> Verify current screen and entered data remain intact.

### Test 6: Inactivity Timeout Simulation
1. Navigate to Screen 3 or Screen 4 and click **Simulate Timeout** in the Top Utility Bar (or remain idle for 60 seconds).
2. Verify the 15-second warning countdown modal opens.
3. Test **Continue Session** (closes modal, preserves current screen/data) and **End Session Now** (or let countdown hit `0`) -> Verify full privacy wipe and return to Screen 1.
