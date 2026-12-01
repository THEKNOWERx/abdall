# Stage 3: Design System — CAMPUS ONE (Smart Student Services Kiosk)

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Brand:** CAMPUS ONE — Smart Student Services Kiosk  
**Tagline:** *One Place. All Your University Services.*  
**Reference Canvas:** `1920 x 1080` Horizontal Touchscreen Kiosk (`16:9` Landscape)  
**Reusable Artifacts:** [tokens.json](file:///c:/Users/user/Desktop/abdall/design-system/tokens.json) | [tokens.css](file:///c:/Users/user/Desktop/abdall/design-system/tokens.css) | [components.css](file:///c:/Users/user/Desktop/abdall/design-system/components.css)

---

## 1. Color Palette (with HEX Values & Verified Contrast)

The color palette expresses modern university authority and calm clarity using **Deep Navy Blue**, **Crisp White**, **Light Gray**, **Professional Blue** interactive accents, and accessible **Success / Warning / Error** semantics.

### 1.1 Brand & Accent Colors

| Token | Role | HEX | Usage |
|---|---|---|---|
| `--c1-navy-950` | Deepest Navy | `#071529` | Pressed dark surfaces, modal backdrop tint |
| `--c1-navy-900` | Primary Deep Navy | `#0B1F3A` | Top utility bar, brand header, high-emphasis titles (`16.52:1` on White) |
| `--c1-navy-800` | Elevated Navy | `#132E54` | Language toggle track & header secondary pills |
| `--c1-blue-600` | Primary Blue Accent | `#1D4ED8` | Primary CTA buttons, active step, focus borders (`6.70:1` with White text) |
| `--c1-blue-700` | Active / Pressed Blue | `#1E40AF` | Pressed primary CTA state & selected tile text (`8.01:1` on `#EFF6FF`) |
| `--c1-blue-100` | Focus Ring Tint | `#DBEAFE` | `4px` touch/focus ring halo |
| `--c1-blue-50` | Soft Accent Surface | `#EFF6FF` | Selected option cards & informational callouts |

### 1.2 Neutral Colors

| Token | Role | HEX | Usage |
|---|---|---|---|
| `--c1-white` | Primary Surface | `#FFFFFF` | Cards, input fields, keypad keys, action dock |
| `--c1-gray-50` | Canvas Background | `#F4F6F9` | Main kiosk screen background (reduces harsh glare) |
| `--c1-gray-100` | Secondary Surface | `#E9EEF5` | Keypad tray, subtle chips, hover state on secondary controls |
| `--c1-gray-200` | Structural Border | `#D0D8E4` | Card borders, section dividers, unselected option tiles |
| `--c1-gray-300` | Muted / Disabled Border | `#94A3B8` | Disabled controls, inactive step connectors |
| `--c1-slate-600` | Secondary Text | `#475569` | Helper text, subtitles, field labels (`7.58:1` on White) |
| `--c1-slate-900` | Primary Text | `#0F172A` | Primary body copy and data values (`17.85:1` on White; `16.49:1` on `#F4F6F9`) |

### 1.3 Semantic Status Colors

| Semantic State | Surface HEX | Border HEX | Text / Icon HEX | Verified Contrast (Text on Surface) |
|---|---|---|---|---|
| **Success** | `#ECFDF5` | `#86EFAC` | `#166534` (solid icon `#15803D`) | `6.77:1` (`5.02:1` solid on White) |
| **Warning / Timeout** | `#FFFBEB` | `#FCD34D` | `#92400E` (solid icon `#B45309`) | `6.84:1` (`5.02:1` solid on White) |
| **Error / Validation** | `#FEF2F2` | `#FCA5A5` | `#991B1B` (solid icon `#B91C1C`) | `7.60:1` (`6.47:1` on White) |
| **Info** | `#EFF6FF` | `#93C5FD` | `#1E40AF` (solid icon `#1D4ED8`) | `8.01:1` (`6.70:1` on White) |

---

## 2. Typography Scale

### 2.1 Bilingual Font Pairing
- **English (Latin):** `'Plus Jakarta Sans'`, fallback `'Inter'`, `'Segoe UI'`, `system-ui`, `sans-serif` — clean geometric-humanist proportions with open counters for arm's-length kiosk legibility (~50–70 cm viewing distance).
- **Arabic (`RTL`):** `'IBM Plex Sans Arabic'`, fallback `'Noto Sans Arabic'`, `Tahoma`, `sans-serif` — balanced stroke weight and baseline alignment matching Latin headings cleanly.
- **Identifiers & Codes:** `'JetBrains Mono'` (or sans-serif with `font-variant-numeric: tabular-nums`) so `0` vs `O` and `1` vs `I` remain unambiguous in Student IDs and demonstration Reference Numbers.

### 2.2 Type Scale (`1920x1080` Reference Canvas)

| Style Token | Size | Line Height | Weight | Kiosk Usage |
|---|---|---|---|---|
| `Display` | `48px` (`3.0rem`) | `1.15` | `700` (Bold) | Welcome Screen brand title (`CAMPUS ONE`) |
| `H1` | `36px` (`2.25rem`) | `1.20` | `700` (Bold) | Screen titles (*Select a Service*, *Request Submitted*) |
| `H2` | `28px` (`1.75rem`) | `1.25` | `600` (SemiBold) | Service card headings, keypad digits, section headers |
| `H3` | `22px` (`1.375rem`) | `1.35` | `600` (SemiBold) | Card titles (*Sample Student Information*, *Request Summary*) |
| `Body Large` | `20px` (`1.25rem`) | `1.50` | `400` / `500` | Primary instructions, confirmation explanations |
| `Body` | `18px` (`1.125rem`) | `1.50` | `400` (Regular) | Standard labels, form values, alert messages (minimum kiosk body floor) |
| `Button Label` | `18px` (`1.125rem`) | `1.20` | `600` (SemiBold) | Buttons, navigation links, option tiles |
| `Caption / Tag` | `16px` (`1.0rem`) | `1.40` | `500` (Medium) | Step helper tags, sample data badge, language pill |
| `Code / Ref` | `32px` (`2.0rem`) | `1.20` | `700` (Bold) | Student ID input display & demonstration Reference Number |

---

## 3. Spacing System

CAMPUS ONE uses an **8px base spacing unit** (`4px` half-step reserved strictly for tight icon/border alignment) to create calm whitespace and prevent accidental adjacent touch hits.

| Token | Value | Primary Application |
|---|---|---|
| `--c1-space-1` | `4px` | Segmented toggle inner inset, hairline adjustments |
| `--c1-space-2` | `8px` | Label-to-helper-text vertical spacing |
| `--c1-space-3` | `12px` | Icon-to-text gap inside buttons and alerts |
| `--c1-space-4` | `16px` | **Minimum gap** between adjacent touch targets (`--c1-touch-gap`) |
| `--c1-space-6` | `24px` | Grid gutter, form field spacing, card internal element gaps |
| `--c1-space-8` | `32px` | Standard card padding, section spacing |
| `--c1-space-12` | `48px` | Major layout block separation (e.g., heading to card grid) |
| `--c1-space-20` | `80px` | Left/right horizontal safe margin on `1920x1080` canvas |

---

## 4. Grid System (`1920 x 1080` Horizontal Kiosk)

- **Reference Canvas:** `1920px` width × `1080px` height (`16:9` horizontal touchscreen).
- **Columns & Gutters:** **12-column symmetric grid** inside a `1760px` active content container (`80px` horizontal safe margins on both edges), with **`24px` column gutters**.
- **Vertical Banding (1080px total height):**
  1. **Top Utility Bar:** `96px` fixed height (`#0B1F3A` Deep Navy).
  2. **Progress Stepper Bar (Screens 3–5):** `84px` fixed height (`#FFFFFF`).
  3. **Primary Interactive Workspace:** `792px` (on Screens 3–5) or `876px` (on Screen 2) centered content area, keeping primary interactive controls inside the lower-middle **ergonomic reach band** (`y = 320px` to `y = 960px`).
  4. **Bottom Action Dock (Screens 3–5):** `108px` fixed height (`#FFFFFF`, `1px` top border `#D0D8E4`).
- **Typical Column Spans:**
  - **Screen 2 (Services Menu):** 3 equal cards spanning `4 cols` each (`4 + 4 + 4`).
  - **Screen 3 (Student Verification):** Centered `10-col` split (`5 cols` instructions/input/validation + `5 cols` numeric touchscreen keypad).
  - **Screen 4 (Request Review):** Balanced `10-col` or `12-col` split (`5 cols` Sample Student Info + `7 cols` Certificate Options & Summary).
  - **Screen 5 (Success Screen):** Centered `8-col` confirmation card (`2-col` outer breathing margins).

---

## 5. Button Styles

All buttons enforce touch-first sizing (`>= 56px` minimum height; `64px` for primary CTAs) and `12px` corner radius (`--c1-radius-md`).

| Variant | Fill / Border | Text Color | States | Usage |
|---|---|---|---|---|
| **Primary CTA** | Fill `#1D4ED8`, Border `none` | `#FFFFFF` | Pressed `#1E40AF` + `scale(0.985)`; Focus `4px #DBEAFE`; Disabled `#E9EEF5` / `#475569` | *Start*, *Continue*, *Confirm Request*, *Return to Home* |
| **Secondary** | Fill `#FFFFFF`, Border `2px #D0D8E4` | `#0B1F3A` | Pressed `#E9EEF5` + Border `#0B1F3A` | *Back*, *Edit*, *End Session* (on light dock) |
| **Header Utility** | Fill `#132E54`, Border `1.5px rgba(255,255,255,0.25)` | `#FFFFFF` | Pressed `#1E40AF` | Top-bar *Home* and *Sign Out* |
| **Danger / Cancel** | Fill `#FFFFFF`, Border `2px #FCA5A5` | `#991B1B` | Pressed `#FEF2F2` | *Cancel Request* (triggers confirmation on Screen 4) |
| **Keypad Digit** | Fill `#FFFFFF`, Border `2px #D0D8E4` | `#0B1F3A` | `68px` min height, `88px` min width; Pressed `#EFF6FF` + `#1D4ED8` | Numeric ID entry (`0–9`, `Backspace`, `Clear`) |
| **Language Pill** | Track `#132E54`; Active Pill `#FFFFFF` | Active `#0B1F3A`; Inactive `#FFFFFF` | `48px` inner pill height inside `56px` track | `English | العربية` toggle |

---

## 6. Input Field Styles

- **Touch Input Container (Student ID):** `72px` height, `#FFFFFF` fill, `2px solid #D0D8E4`, `12px` radius, `24px` horizontal padding.
- **Typography inside Input:** `32px` Bold tabular numbers (`letter-spacing: 0.08em`) for instant visual verification of digits.
- **Input States:**
  - **Default:** `#D0D8E4` border, placeholder `#475569` (*e.g., Enter 8-digit Student ID*).
  - **Focused / Active Entry:** `2px solid #1D4ED8` + `4px #DBEAFE` halo.
  - **Valid:** `2px solid #15803D` + green check indicator inside trailing edge.
  - **Error:** `2px solid #B91C1C` + `#FEF2F2` fill tint + inline error alert directly below (reserved `56px` slot prevents layout jump).
  - **Read-Only / Verified Field:** `#F4F6F9` surface, `#D0D8E4` border, `#0F172A` text (for sample student record display on Screen 4).

---

## 7. Cards and Containers

- **Standard Content Card (`.c1-card`):** `#FFFFFF` background, `1.5px solid #D0D8E4`, `16px` radius, `32px` padding, soft elevation (`0 4px 16px rgba(11,31,58,0.06)`).
- **Service Menu Card (`.c1-service-card`):** `24px` radius, `32px` padding, `2px solid #D0D8E4`, top icon badge (`64x64px` rounded `#EFF6FF` container with `#1D4ED8` icon), `H2` title, 1-line `#475569` description, and trailing directional arrow (`->` / `<-` mirrored in RTL).
- **Selectable Option Tile (`.c1-option-tile`):** Used on Screen 4 for Certificate Purpose, Language, and Delivery Method. Minimum height `64px`; selected state shifts to `#EFF6FF` fill, `2px solid #1D4ED8` border, `#1E40AF` text, and check icon.
- **Sample Data & Summary Container:** Includes an explicit pill badge (`Sample Demonstration Data`) in `#EFF6FF` / `#1E40AF` so evaluators immediately recognize demonstration records.
- **Confirmation / Timeout Modal:** Centered `640px`-wide `#FFFFFF` card, `24px` radius, `--c1-shadow-modal` over a `rgba(7,21,41,0.55)` backdrop.

---

## 8. Icons

- **Style:** Clean, rounded-cap **outline icons** (`2px` uniform stroke weight) for general UI, paired with **solid/filled icons** inside semantic status badges (success check, error exclamation, warning clock).
- **Size Tokens:**
  - `24px` — Button leading/trailing icons, inline alerts, utility bar controls.
  - `32px` — Stepper checkmarks, option tile indicators.
  - `48px` — Service Menu card feature icons, Success Screen confirmation emblem.
- **Mandatory Icon + Label Rule:** No critical action or status uses an icon alone without a readable text label (e.g., `Back`, `Home`, `Clear`, `Sign Out`).
- **Directional Mirroring:** Navigation arrows (`Back`, `Continue`, service card chevrons) mirror horizontally in `RTL` Arabic mode (`transform: scaleX(-1)`), whereas universal non-directional icons (checkmarks, shield, clock, ID card) do **not** mirror.

---

## 9. Navigation Components

- **Top Utility Bar (`96px`):**
  - *Start Edge:* CAMPUS ONE emblem + wordmark + current screen context.
  - *End Edge:* Persistent `English | العربية` segmented toggle + **Home** button (Screens 3–4) + **End Session** button (Screens 2–5).
- **Bottom Action Dock (`108px`, Screens 3–5):**
  - *Start Edge:* **Back** (`Secondary`) + **Cancel** (`Danger Outline`, Screens 3–4).
  - *End Edge:* Primary progression CTA (**Continue** on Screen 3, **Confirm Request** on Screen 4, **Return to Home** on Screen 5).
- **Consistent Spatial Anchors:** Because Start/End edges map logically via CSS `flex` + `dir="rtl"`, English users always find progression on the right and Back on the left, while Arabic users naturally find progression on the left and Back on the right.

---

## 10. Progress Indicators

- **3-Step Horizontal Stepper (`84px` bar on Screens 3–5):**
  - `Step 1: Student Verification` -> `Step 2: Request Review` -> `Step 3: Confirmation`.
- **Visual Encoding:**
  - **Completed Step:** `#15803D` solid circle with white checkmark + `#166534` bold label.
  - **Active Step:** `#1D4ED8` solid circle with white step number + `#1D4ED8` bold label + subtle bottom active underline (`3px`).
  - **Upcoming Step:** `#FFFFFF` circle with `2px #94A3B8` border + `#475569` regular label.
  - **Connector Line:** `2px` bar between steps (`#15803D` once passed, `#D0D8E4` ahead).

---

## 11. Error and Success Messages

Every feedback message uses **three redundant channels**: semantic tint surface, high-contrast semantic border + solid icon, and concise plain-language copy:

- **Inline Validation Error (Screen 3 / Screen 4):**
  - Surface `#FEF2F2`, Border `2px #FCA5A5`, Text `#991B1B`, Warning/Error icon `#B91C1C`.
  - Placed directly beneath the Student ID field or incomplete option group; explains both cause and fix (*"Please enter your 8-digit Student ID (Example Demo ID: 20240158)."*).
- **Success Confirmation Banner (Screen 5):**
  - Surface `#ECFDF5`, Border `2px #86EFAC`, Text `#166534`, Check-circle icon `#15803D`.
  - Paired with a high-contrast boxed **Demonstration Reference Number** (`#EFF6FF` / `#0B1F3A`, `32px` bold tabular numerals).
- **Inactivity / Cancellation Warning Modal:**
  - Surface `#FFFBEB`, Border `2px #FCD34D`, Text `#92400E`, Clock/Alert icon `#B45309`, displaying live countdown and large **Continue Session** vs. **End Session** buttons.

---

## 12. Accessibility Rules (Mandatory System Baseline)

1. **Contrast Compliance:** All text/surface combinations maintain `>= 4.5:1` WCAG AA minimum (primary text exceeds `15:1`; semantic alerts range from `6.77:1` to `7.60:1`).
2. **Touch Target Minimums:** Interactive controls must be `>= 56px` tall (`64px` primary CTAs, `68px` keypad keys) with `>= 16px` separation.
3. **No Color-Only Signifiers:** Every validation, active selection, and step state combines color with icons, borders, or text labels.
4. **Legible Kiosk Floor:** No interactive or informational copy below `16px`; primary content stays at `18px–20px`+.
5. **Ergonomic Reachability:** Critical interactive elements sit inside the lower `70%` of the `1080px` vertical canvas; the top `96px` bar holds only low-frequency global utilities.
6. **Full Bilingual RTL/LTR Parity:** English and Arabic layouts share identical visual hierarchy, spacing tokens, and component affordances, using logical layout alignment and RTL-safe directional icons.
