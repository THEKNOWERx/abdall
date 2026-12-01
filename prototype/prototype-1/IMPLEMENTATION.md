# Prototype I: Implementation Description — CAMPUS ONE

**Course:** Human-Computer Interaction (Course Code: 503221)  
**Semester:** First 2026/2027  
**Project:** CAMPUS ONE – Smart Student Services Kiosk  
**Artifact Location:** `prototype/prototype-1/`  

---

## 1. Technical Overview

**Prototype I** is a lightweight, client-side interactive browser prototype built with **vanilla HTML5, CSS3, and JavaScript (ES6)**—with zero backend services, no database, and no live university authentication. Because Figma MCP integration is not connected in this environment, the interactive browser approach provides an accurate, clickable `1920x1080` kiosk simulation that runs directly in any modern desktop or touchscreen browser.

### Files in `prototype/prototype-1/`
- **[index.html](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/index.html):** Single-page semantic structure containing the persistent top utility bar, 3-step progress stepper, the five connected primary screens (`screen-1` through `screen-5`), and accessible modal dialogs.
- **[styles.css](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/styles.css):** Visual styling aligned with the CAMPUS ONE Design System (`#0B1F3A` Deep Navy, `#FFFFFF` Crisp White, `#F4F6F9` Light Gray, `#1D4ED8` Professional Blue, semantic status tokens), using CSS logical properties (`padding-inline`, `margin-inline`, `inset-inline-end`) for automatic `LTR` / `RTL` mirroring on a `1920x1080` reference canvas.
- **[app.js](file:///c:/Users/user/Desktop/abdall/prototype/prototype-1/app.js):** State-driven interaction controller handling navigation, bilingual English/Arabic switching, touchscreen numeric keypad input, validation rules, inline editing on Screen 4, demonstration reference generation, confirmation modals, and inactivity timeout simulation.

---

## 2. Demonstration Data & Scope Boundaries

- **Sample Student Records (`DEMO_STUDENTS`):** Two clearly labeled demonstration profiles (`20240158` — Layla Mansour, and `20230419` — Omar Al-Khatib) simulate record lookup without connecting to a real Student Information System.
- **Five Connected Primary Screens:** The prototype implements the full end-to-end **Student Enrollment Certificate** flow across Screens 1–5. Selecting *Tuition Fees Information* or *Request Tracking* on Screen 2 opens a non-dead-end **Scope Preview Modal** showing clearly labeled sample data and a shortcut to the primary flow.
- **Demonstration Reference Number:** Confirming on Screen 4 generates a non-persistent reference code formatted as `DEMO-C1-2026-XXXX` solely for prototype demonstration.
