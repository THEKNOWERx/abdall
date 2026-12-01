# Stage 1: Project Proposal — CAMPUS ONE (Smart Student Services Kiosk)

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Project Title:** CAMPUS ONE – Smart Student Services Kiosk  
**Team Size:** 3 Students  
**Deliverable Stage:** Stage 1 – Project Definition  

---

## 1. Project Overview

### 1.1 System Definition
**CAMPUS ONE** is a conceptual walk-up, touchscreen-based **Smart Student Services Kiosk** designed to provide university students with fast, intuitive, self-service access to routine administrative and financial services across campus. Rather than requiring students to wait in physical office queues or navigate fragmented web portals during urgent on-campus moments, CAMPUS ONE consolidates high-frequency student transactions into a single, accessible public interface.

### 1.2 Core Purpose
The primary purpose of CAMPUS ONE is to apply Human-Computer Interaction (HCI) principles—specifically usability, interface consistency, clear navigation, rapid learnability, low cognitive load, and a positive emotional experience—to streamline routine campus administration. In this project, the system is developed as an interactive, non-programmed UI/UX prototype demonstrating end-to-end user flows for essential student services.

### 1.3 How CAMPUS ONE Improves Access to University Services
CAMPUS ONE is designed to improve service access across four practical dimensions:

1. **Reduced Waiting and Queue Friction:** Routine requests that do not require complex human advising—such as requesting an enrollment certificate or checking a request status—can be completed in a short self-service session without standing in service-desk lines.
2. **24/7 Campus Availability:** Strategically positioned physical kiosks (e.g., in student centers, libraries, or main academic buildings) can offer consistent service access outside standard administrative office hours.
3. **Consolidated Single-Point Access:** Instead of switching between separate portals for registration letters, fee statements, and request tracking, students interact with one unified, task-oriented interface.
4. **Walk-Up Accessibility and Clarity:** Designed specifically for brief, public standing interactions, the interface minimizes reading overhead, uses clear visual feedback, and supports quick session completion and automatic sign-out for privacy.

---

## 2. Project Objectives

The following measurable and realistic objectives guide the design and evaluation of the **CAMPUS ONE** prototype across the project lifecycle (note: target usability thresholds represent design evaluation benchmarks to be tested during later user-testing stages, not pre-existing empirical results):

1. **Task Completion Efficiency:** Design the three core kiosk workflows so that first-time student users can complete a primary task (such as requesting an enrollment certificate) in **under 90 seconds** during usability evaluation sessions, with minimal hesitation.
2. **High First-Time Learnability:** Achieve a **zero-instruction completion rate of at least 85%** among evaluation participants when completing standard tasks without external facilitator guidance, supported by clear visual hierarchy, plain-language labels, and step-by-step progress indicators.
3. **Cognitive Load and Error Reduction:** Minimize attention strain and working-memory demands by limiting choices per screen, using progressive disclosure, and providing clear inline confirmation/error recovery so that critical navigation errors occur in **fewer than 10% of evaluated task attempts**.
4. **Consistent Visual and Interaction System:** Establish and apply a unified design system (typography, color semantics, icon-plus-label pairing, button placement, and navigation controls) with **100% layout and component consistency** across all prototype screens.
5. **Accessibility and Inclusive Design Readiness:** Incorporate touch-target sizing, readable contrast ratios, clear language, and accessibility accommodation controls (such as high-contrast/text-scale options and bilingual toggle placeholders where applicable) aligned with recognized touchscreen accessibility practices.
6. **Positive Emotional Experience and Perceived Trust:** Design transparent status feedback, privacy cues (e.g., automatic session timeout warnings and masked sensitive figures), and reassuring confirmation states to achieve a positive user satisfaction rating (e.g., **above 4.0 out of 5.0** or an equivalent standardized usability score) during prototype evaluation.

---

## 3. Main Kiosk Functions

To maintain focused scope and deep interaction quality, the CAMPUS ONE prototype centers on three core student service functions plus supporting kiosk-level utilities (authentication simulation, language/accessibility controls, and safe session exit).

### 3.1 Student Enrollment Certificate Request
Allows an authenticated student to request an official proof-of-enrollment document directly from the kiosk.
- **Key Capabilities in Prototype:**
  - Select certificate purpose/type (e.g., general enrollment verification, scholarship/sponsor submission, bank/official use) and optional language format.
  - Review pre-populated student academic details (name, student ID, program, current enrollment status) to minimize manual typing and memory recall.
  - Choose delivery method (e.g., immediate kiosk print pickup simulation, official stamped pickup at the registrar desk, or digital PDF sent to university email).
  - Preview summary details before submission and receive a confirmation screen with a unique **Tracking Reference Number** and estimated fulfillment status.

### 3.2 Tuition Fees Information
Provides students with a transparent, scannable overview of their current financial standing and fee breakdown.
- **Key Capabilities in Prototype:**
  - Display high-level summary cards first (current balance due, payment deadline, and account/registration hold status) to support immediate comprehension.
  - Allow drill-down into itemized fee breakdown (tuition, lab/service fees, applied scholarships/discounts, and paid amounts).
  - Show payment instructions and accepted university payment channels (without processing real financial transactions in the prototype).
  - Include a privacy toggle or masked-amount behavior suitable for a public kiosk screen.

### 3.3 Submitted Requests Tracking
Enables students to monitor the real-time progress of administrative requests they have already submitted (whether via the kiosk or another university channel).
- **Key Capabilities in Prototype:**
  - View a clear list of active and recently completed requests with request ID, service type, submission date, and current status badge (e.g., *Submitted*, *Under Review*, *Ready for Pickup*, *Completed*, *Action Required*).
  - Search or filter by request ID or status without needing to memorize exact request codes.
  - Open a detailed step-by-step timeline view showing completed stages, next expected action, pickup location (if applicable), and estimated processing window.

---

## 4. Scope and Limitations

### 4.1 In-Scope (What the Prototype Will Implement)
- **Interactive UI/UX Prototype:** High-fidelity clickable screens built in a dedicated prototyping tool, covering the welcome/idle state, simulated authentication, main service hub, all three core functions, accessibility settings, and session termination/timeout states.
- **Simulated Realistic Data:** Representative placeholder student records, sample fee line items, and sample request statuses to make user walkthroughs and usability testing realistic.
- **HCI-Driven Interaction Design:** Deliberate application of usability, consistency, navigation structure, learnability aids, attention/memory reduction techniques, and emotional/trust-building feedback.
- **Error, Confirmation, and Privacy States:** Designed flows for common edge cases (e.g., invalid input, inactivity timeout warning, session logout confirmation, and empty/no-active-requests states).

### 4.2 Out-of-Scope (What the Prototype Will Not Implement)
- **Production Software Engineering / Coding:** As programming is not required by the assignment, there will be no production backend server, database, or native kiosk hardware driver development.
- **Live University System Integration:** The prototype will not connect to real Student Information Systems (SIS), registrar databases, or live university authentication (SSO/ID card readers).
- **Real Payment Processing or Physical Printing:** Tuition fee payments, payment gateway integration, and actual thermal/document printing hardware actions are represented only through UI simulation and confirmation states.
- **Full Administrative Staff Portal:** Back-office staff approval dashboards and registrar management interfaces are excluded; secondary users are considered only insofar as their service workflows intersect with kiosk outputs and pickup handoffs.
- **Non-Core Campus Services:** Services outside the three main functions (such as course registration/drop-add, academic advising booking, dorm applications, or transcript grade appeals) are out of scope for this prototype.
