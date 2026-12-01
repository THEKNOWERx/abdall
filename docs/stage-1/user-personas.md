# Stage 1: Target Users & User Personas — CAMPUS ONE

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Project Title:** CAMPUS ONE – Smart Student Services Kiosk  

---

## 1. Target Users

### 1.1 Primary Users
Primary users are individuals who directly operate the CAMPUS ONE kiosk to complete administrative self-service tasks:
- **Enrolled Undergraduate and Graduate Students:** Full-time and part-time students across all academic years who need enrollment verification documents, tuition fee visibility, or updates on submitted administrative requests.
- **First-Year / Newly Admitted Students:** Students who are unfamiliar with campus office locations, administrative terminology, and university procedures, and therefore depend heavily on intuitive learnability and clear guidance.
- **International, Exchange, and Sponsored Students:** Students who frequently require official enrollment letters (for visas, embassies, housing, or scholarship sponsors) and may benefit from plain language or multilingual interface support.

### 1.2 Secondary Users
Secondary users do not represent the main walk-up audience for routine self-service requests, but they interact with the ecosystem surrounding the kiosk:
- **Registrar and Student Services Staff:** Administrative staff who fulfill requests requiring physical stamping/pickup, handle escalated exceptions (e.g., account holds or disputed fee items), and benefit from reduced routine counter queues.
- **Student Finance / Bursar Staff:** Staff who manage tuition billing rules and respond to payment inquiries triggered when students review fee breakdowns on the kiosk.
- **Campus IT and Facilities Support Personnel:** Staff responsible for monitoring kiosk uptime, paper/printer stock (in a real deployment), and physical accessibility placement.

### 1.3 User Characteristics
- **Age & Digital Familiarity:** Primarily young adults (typically 18–26, with mature/postgraduate students spanning wider age ranges) accustomed to smartphones and touchscreens, though comfort with formal administrative systems varies widely.
- **Context of Use:** Walk-up, standing interaction in semi-public campus corridors, libraries, or student hubs—often conducted **between classes under tight time constraints** (1–3 minutes available).
- **Attention & Cognitive State:** Users may be distracted, carrying backpacks or books, rushing to a lecture, or experiencing moderate anxiety around tuition deadlines and official document timelines.
- **Usage Frequency:** Intermittent/episodic (a few times per semester during peak periods such as registration, tuition due dates, or scholarship/visa renewals), meaning users cannot be expected to memorize complex kiosk workflows between visits.

### 1.4 High-Level User Needs
- Complete routine requests quickly without waiting in administrative queues.
- Recognize required actions immediately without reading lengthy manuals or remembering obscure service codes.
- Verify personal details and preview documents before submitting requests.
- View tuition balances, due dates, and hold indicators clearly and privately.
- Track submitted requests transparently with clear status definitions and next steps.

### 1.5 Potential Accessibility Challenges
Because CAMPUS ONE is a shared physical-digital touchpoint serving an entire university population, the design must account for potential permanent, temporary, and situational accessibility barriers:
- **Visual Challenges:** Low vision, color-vision deficiency (color blindness), light sensitivity, or screen glare in brightly lit campus lobbies. Small fonts or color-only status indicators (e.g., relying solely on red vs. green without text/icons) can exclude users.
- **Motor and Physical Ergonomics Challenges:** Limited fine motor precision, tremors, one-handed operation (e.g., holding a bag or phone, or having a temporary arm injury), or wheelchair use affecting comfortable screen reach height and viewing angle.
- **Cognitive, Attention, and Language Challenges:** Information overload, working-memory strain (e.g., needing to recall reference numbers), reading fatigue, dyslexia, ADHD, or non-native language barriers when faced with bureaucratic terminology.
- **Situational and Environmental Privacy Challenges:** Ambient corridor noise reducing effectiveness of audio-only cues, and nearby bystanders creating privacy concerns when financial balances or personal ID details appear on a large upright screen.

---

## 2. User Personas

> **Methodological Disclosure:** The two profiles below are **hypothetical design personas** created for Stage 1 project definition to represent plausible primary user needs, constraints, and contexts of use. They are **not** real interview participants and do **not** reflect collected empirical research data. These personas will be reviewed and refined against real user feedback gathered in Stage 2.

---

### Persona 1: Hypothetical Design Persona — "The Time-Pressed Sophomore"

| Attribute | Hypothetical Profile Details |
|---|---|
| **Persona Label** | **Hypothetical Design Persona A (Not a real participant)** |
| **Fictional Name** | Layla Mansour |
| **Role & Level** | 2nd-Year Undergraduate Student (Computer Information Systems) |
| **Age** | 19 |
| **Tech Comfort** | High with mobile apps and touchscreens; low patience for cluttered legacy web forms |
| **Typical Campus Context** | Frequently moves between buildings with a heavy backpack and only 10 minutes between lectures |

#### Background & Context
Layla receives external financial sponsorship that requires an updated, official Student Enrollment Certificate at the start of every semester. She also checks her tuition balance regularly to confirm that her sponsor's partial payment has been posted before late fees or registration holds apply.

#### Goals
- Request an enrollment certificate between lectures in under two minutes without missing her next class.
- Confirm whether her current tuition balance is cleared or still shows an outstanding amount.
- Receive immediate confirmation that her request was submitted correctly.

#### Potential Pain Points & Frustrations
- Administrative desks are often crowded during the exact midday windows when she is free between classes.
- Navigating multi-tab desktop portals on a small phone screen while walking is slow and error-prone.
- Uncertainty over whether a certificate request is ready for pickup wastes extra trips across campus.

#### HCI & Accessibility Considerations
- Needs large, unmistakable primary action cards on the home screen (high **learnability** and fast **navigation**).
- Needs pre-filled student profile details to avoid typing long IDs or program names on an on-screen keyboard (**memory** reduction).
- Needs a quick privacy-mask option or clear automatic sign-out when stepping away in a busy hallway (**emotional experience** & trust).

---

### Persona 2: Hypothetical Design Persona — "The International Graduate Student"

| Attribute | Hypothetical Profile Details |
|---|---|
| **Persona Label** | **Hypothetical Design Persona B (Not a real participant)** |
| **Fictional Name** | Omar Al-Khatib |
| **Role & Level** | 1st-Year International Master's Student (Engineering Management) |
| **Age** | 25 |
| **Tech Comfort** | Moderate; comfortable with standard apps, cautious with unfamiliar administrative interfaces |
| **Typical Campus Context** | Often visits campus in the late afternoon after lab work or part-time assistantship duties |

#### Background & Context
Omar recently moved to the university and is still learning campus procedures, fee structures, and administrative terminology. He recently submitted an official certificate request for his residency/visa renewal and wants to track whether it is ready for pickup, as well as review an itemized tuition fee breakdown to understand lab and health insurance charges.

#### Goals
- Track the exact status of a previously submitted request without having memorized its long tracking code.
- Understand why his tuition total looks higher than base credit fees through a clear, plain-language itemized view.
- Interact comfortably in the late afternoon when administrative offices may already be closed.

#### Potential Pain Points & Frustrations
- Bureaucratic jargon (abbreviated fee codes or vague statuses like "Pending Processing") causes confusion and anxiety.
- Small text and dense tables strain his eyes, especially under bright lobby lighting.
- Having to remember reference numbers or navigate back and forth across inconsistent screens increases mental effort and risk of abandoning the task.

#### HCI & Accessibility Considerations
- Needs **plain-language labels**, explanatory status timelines (*Submitted -> Under Review -> Ready for Pickup*), and icon-supported cues (**usability**, **consistency**, and **attention** support).
- Needs **selectable text scaling / high-contrast mode** and accessible lower-screen interaction zones for inclusive ergonomic reach.
- Needs **recognition over recall**: a list of his recent requests automatically displayed after sign-in rather than requiring him to type a request ID from memory.
