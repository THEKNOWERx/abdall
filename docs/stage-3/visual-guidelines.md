# Stage 3: Visual & Bilingual Guidelines — CAMPUS ONE

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Brand:** CAMPUS ONE — Smart Student Services Kiosk  
**Tagline:** *One Place. All Your University Services.*  
**Reference Canvas:** `1920 x 1080` Landscape Touchscreen  

---

## 1. Brand Expression & Visual Principles

CAMPUS ONE's visual identity is built around **institutional trust, calm clarity, and speed**:

1. **Minimalist University Technology:** Large areas of soft neutral canvas (`#F4F6F9`) paired with crisp white cards (`#FFFFFF`) and anchored by a Deep Navy header (`#0B1F3A`) keep visual noise near zero.
2. **One Focus Per Screen:** Avoid decorative hero imagery, multi-panel dashboards, or competing calls to action. Each screen presents one clear decision path.
3. **Glare-Resistant Contrast:** Campus lobbies often feature overhead fluorescent light or sunlight. High-contrast typography (`#0F172A` on `#FFFFFF`) and `1.5px–2px` defined borders (`#D0D8E4`) preserve depth without relying on delicate drop shadows alone.
4. **Touch-First Affordances:** Buttons, service cards, and option tiles look unmistakably tappable through generous height (`>= 56px`), clear borders/fills, and subtle scale feedback on press.

---

## 2. Screen-by-Screen Visual Blueprint (`1920 x 1080`)

| Screen | Visual Composition & Hierarchy | Key Visual Anchors |
|---|---|---|
| **Screen 1: Welcome Screen** | Centered hero branding over subtle Deep Navy / Soft Gray split or elevated white welcome card; top utility strip holds `English \| العربية` toggle. | `CAMPUS ONE` Display title (`48px`), Tagline (*"One Place. All Your University Services."*), 3 clean service preview chips, and oversized Primary **Start** CTA (`72px` height). |
| **Screen 2: Services Menu** | `96px` Navy Top Bar + centered `H1` prompt (*"How can we help you today?"*) + 3 equal-width (`4-col`) Service Cards in a single horizontal row. | Generous `24px` gutters; `48px` icons inside `#EFF6FF` badges; clear title + 1-line summary + trailing arrow. |
| **Screen 3: Student Verification** | Top Bar + `84px` Stepper (`Step 1 of 3`) + 2-column split: Left (`5 cols`) instructions, `72px` Student ID input, inline validation slot, and demo hint; Right (`5 cols`) `3 x 4` touchscreen numeric keypad. | Dedicated `56px` reserved validation area prevents keypad shifting when an error appears. Bottom Dock holds **Back** / **Cancel** on start edge and **Continue** on end edge. |
| **Screen 4: Request Review** | Top Bar + `84px` Stepper (`Step 2 of 3`) + 2-column layout: Left (`5 cols`) read-only **Sample Student Information** card; Right (`7 cols`) **Certificate Request Details** with large selectable option tiles and inline **Edit** affordance. | Explicit `Sample Demonstration Data` pill badge on student card; clear visual separation between secondary **Back / Cancel / Edit** and primary **Confirm Request**. |
| **Screen 5: Success Screen** | Top Bar + `84px` Stepper (`Step 3 of 3` all green) + centered `8-col` Confirmation Card with `#ECFDF5` success header, boxed Demonstration Reference Number (`32px` tabular numerals), and concise summary table. | Bottom Dock / card footer pairs Primary **Return to Home** with high-visibility **End Session** button to guarantee privacy-safe exit. |

---

## 3. Responsive & Scaling Guidelines

While `1920 x 1080` (landscape `16:9`) is the primary kiosk reference canvas:
- **Fluid Container Scaling (`1280 x 720` to `1920 x 1080`):** Use `rem`-based typography coupled with percentage/grid spans inside a `max-width: 1920px` shell so layouts adapt cleanly across common HD (`1366 x 768`, `1280 x 720`) and Full HD kiosk panels without horizontal scrolling.
- **Preserved Touch Floors:** Even on smaller laptop/evaluation viewports used during course demonstrations, **never shrink interactive controls below `48px`** (`56px+` recommended).
- **Keyboard-Free Kiosk Priority:** Rely on the built-in touchscreen numeric keypad on Screen 3 rather than assuming an external physical keyboard or OS virtual keyboard overlay (which could obscure Bottom Action Dock buttons).

---

## 4. Bilingual Guidelines: English (`LTR`) & Arabic (`RTL`)

CAMPUS ONE treats English and Arabic as equal first-class interfaces, sharing identical design tokens and structural hierarchy.

### 4.1 Layout Direction & Mirroring Rules
- **HTML/Container Attribute:** Switching language toggles `dir="ltr"` (`lang="en"`) and `dir="rtl"` (`lang="ar"`).
- **CSS Logical Properties Only:** Component layouts use `margin-inline`, `padding-inline`, `border-inline-start`, and `text-align: start` (implemented in [components.css](file:///c:/Users/user/Desktop/abdall/design-system/components.css)) so alignment flips automatically without duplicate stylesheets.
- **What Mirrors in Arabic (`RTL`):**
  - Top Utility Bar order (Brand moves to right; Language toggle & Exit move to left).
  - Horizontal 3-step progress bar flows right-to-left (`1 -> 2 -> 3`).
  - Bottom Action Dock flips: **Back / Cancel** sit on the right; **Continue / Confirm** sit on the left.
  - Directional arrows (`Back`, `Continue`, card chevrons) flip horizontally via `.c1-icon-directional`.
- **What Does NOT Mirror in Arabic (`RTL`):**
  - Numeric keypad digit order (`1 2 3` / `4 5 6` / `7 8 9`) remains standard left-to-right phone/ATM convention to prevent muscle-memory errors.
  - Student ID (`20240158`) and Reference Numbers (`C1-2026-0481`) keep `dir="ltr"` / `unicode-bidi: isolate` so digits and prefixes never reverse.
  - Checkmarks, warning triangles, and brand logos remain unflipped.

### 4.2 Approved Bilingual Copy Reference (Core Screens)

| UI Element | English (`EN` — LTR) | Arabic (`AR` — RTL) |
|---|---|---|
| **Brand Subtitle** | Smart Student Services Kiosk | كشك الخدمات الطلابية الذكي |
| **Tagline** | One Place. All Your University Services. | مكان واحد. جميع خدماتك الجامعية. |
| **Start CTA** | Start | ابدأ |
| **Service 1** | Student Enrollment Certificate | شهادة قيد طالب |
| **Service 2** | Tuition Fees Information | معلومات الرسوم الدراسية |
| **Service 3** | Submitted Requests Tracking | متابعة الطلبات المقدمة |
| **Step 1 / 2 / 3** | Verification / Review / Confirmation | التحقق / المراجعة / التأكيد |
| **Student ID Prompt** | Enter your 8-digit Student ID | أدخل رقمك الجامعي المكون من 8 أرقام |
| **Navigation Actions** | Back / Cancel / Continue / Confirm | رجوع / إلغاء / متابعة / تأكيد |
| **Post-Submit Actions** | Return to Home / End Session | العودة للرئيسية / إنهاء الجلسة |

---

## 5. HCI Visual Quality Checklist

| HCI Factor | Visual Enforcement in Design System |
|---|---|
| **Usability** | High-contrast CTAs, `56–72px` touch targets, `16px+` gaps, single primary action per screen. |
| **Consistency** | Shared `96px` Navy header, `84px` Stepper, `108px` Bottom Dock, and unified token palette across all screens. |
| **Navigation** | Always-visible Back/Home/End Session anchors + clear 3-step location awareness. |
| **Learnability** | Icon + plain-language label pairing on every card/button; immediate step progression visibility. |
| **Emotional Experience** | Calm Navy/White aesthetic, reassuring non-punitive error banners, explicit privacy sign-out controls. |
| **Attention & Memory** | Maximum 3 primary cards on Services Menu; pre-populated sample student details on Screen 4; tabular numeric formatting. |

---

## 6. Prototype Boundaries

- All design tokens (`design-system/tokens.json`, `design-system/tokens.css`) and reusable CSS primitives (`design-system/components.css`) strictly support frontend UI/UX prototyping.
- No backend APIs, database connections, payment gateways, or live university Student Information System (SIS) integrations are included.
- Sample student data and demonstration reference numbers must always carry clear prototype labels during design reviews and user testing.
