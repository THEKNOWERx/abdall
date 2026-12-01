# TECHNICAL ISSUES LOG — CAMPUS ONE Audit

**Audit Scope:** Inspection of `report/`, `prototype/prototype-1/`, `design-system/`, and root workspace files.  
Every issue listed below was directly observed in repository files or command outputs.

---

## 1. Report Build & Formatting Defects

### `TI-01` — Final PDF Lacks Rendered Page Numbers and Running Headers (`FAIL`)
- **Location:** [report/CAMPUS_ONE_Final_Report.pdf](file:///c:/Users/user/Desktop/abdall/report/CAMPUS_ONE_Final_Report.pdf) (12 pages)
- **Evidence:** Direct text extraction via `pypdf.PdfReader` confirmed Pages 1–12 end with body/table text and contain **no** page numbers or running headers. In the generator script (`build_final_report.py`), `display_header_footer=False` was passed to Playwright's `page.pdf(...)`, while Chromium ignores CSS `@page { @top-right / @bottom-center }` margin boxes under that setting.
- **Impact:** Violates the explicit report requirement for **page numbering** in the PDF deliverable (`Check 12`).
- **Required Correction:** Re-generate `CAMPUS_ONE_Final_Report.pdf` with `display_header_footer=True`, supply Chromium `header_template` and `footer_template` HTML using `<span class="pageNumber"></span>` and `<span class="totalPages"></span>`, and re-verify extracted text / rendered pages.

### `TI-02` — DOCX Table of Contents Field Requires Manual Word Update (`PARTIAL`)
- **Location:** [report/CAMPUS_ONE_Final_Report.docx](file:///c:/Users/user/Desktop/abdall/report/CAMPUS_ONE_Final_Report.docx)
- **Evidence:** `python-docx` writes the `TOC \o "1-2" \h \z \u` XML field instruction without pre-computed page numbers, and the fallback TOC summary table lists `Status` rather than page numbers.
- **Impact:** If an evaluator opens `.docx` in a viewer that does not auto-update fields (e.g., Google Docs or Word preview), the TOC field appears blank until right-clicked (`Update Field`).
- **Required Correction:** Open `CAMPUS_ONE_Final_Report.docx` in Microsoft Word, update the TOC field (`Update Entire Table`), and save—or export the authoritative final PDF directly from Word after updating TOC page numbers.

---

## 2. Repository Hygiene & Architecture Issues

### `TI-03` — Untracked `debug.log` in Workspace Root (`PARTIAL`)
- **Location:** [debug.log](file:///c:/Users/user/Desktop/abdall/debug.log) (`1,906` bytes)
- **Evidence:** Direct file read shows Chromium ANGLE/Vulkan/DNS warning lines generated during earlier headless Playwright launches.
- **Impact:** Degrades submission cleanliness under `Check 14` (*"Are all files readable and properly organized?"*).
- **Required Correction:** Delete `debug.log` from the workspace root before packaging final submission (and pass `--disable-gpu` or set working dir / log flags in test scripts so it is not recreated in root).

### `TI-04` — CSS Design Token Duplication in Prototype I (`PARTIAL`)
- **Location:** [design-system/tokens.css](file:///c:/Users/user/Desktop/abdall/design-system/tokens.css), [design-system/components.css](file:///c:/Users/user/Desktop/abdall/design-system/components.css), vs. [prototype/prototype-1/styles.css](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/styles.css)
- **Evidence:** `prototype/prototype-1/styles.css` redeclares `--c1-*` custom properties locally instead of importing `../../design-system/tokens.css`.
- **Impact:** While this makes `prototype/prototype-1/` portable standalone, future token edits in `design-system/tokens.css` will not propagate automatically to Prototype I/II.
- **Required Correction:** In Prototype II (`prototype/prototype-2/`), either import `../../design-system/tokens.css` cleanly or document a build/sync check verifying token parity.

---

## 3. Prototype I Functional & UX Technical Limitations

### `TI-05` — Non-Persistent Demonstration Reference Numbers (`PARTIAL`)
- **Location:** [prototype/prototype-1/app.js](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/app.js) (`handleConfirmRequest` & `#svc-tracking` handler)
- **Evidence:** Submitting on Screen 4 generates `DEMO-C1-2026-XXXX` in `state.lastReference`, but clicking **Return to Home** -> **Request Tracking** displays only two hardcoded rows (`DEMO-C1-2026-0118`, `DEMO-C1-2026-0094`).
- **Impact:** Reduces realism if a user or evaluator tries to verify their newly submitted request under *Request Tracking*.
- **Required Correction:** If testing or scope allows in Prototype II, append the session-submitted reference code to an in-memory demo list (still clearly labeled as session demo data).

### `TI-06` — Asymmetric ID Retention & Narrow-Viewport Overflow (`PARTIAL`)
- **Location:** [prototype/prototype-1/app.js](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/app.js) (`#btn-s3-back`) and [prototype/prototype-1/styles.css](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/styles.css) (`@media (max-width: 1280px)`)
- **Evidence:**
  1. Navigating `Back` from Screen 4 -> Screen 3 preserves `state.studentIdInput`, whereas `Back` from Screen 3 -> Screen 2 clears it immediately.
  2. Below `1280px` viewport width, 2-column and 3-column grids collapse to 1 column (`grid-template-columns: 1fr`), pushing content below `1080px` height and requiring vertical scrolling.
  3. On Screen 4, `#s4-validation-box` reserves `min-height: 60px` even when empty, leaving unused vertical space above the summary cards.
- **Impact:** Minor layout/ergonomic friction on non-Full-HD evaluation laptops and minor whitespace imbalance on Screen 4.
- **Required Correction:** Address Screen 4 empty alert spacing (`min-height: 0` when empty or compact margin) and fluid viewport scaling if confirmed by user testing or Prototype II polish.
