# LIFE AID – System Architecture & Design Document

## 1. System Overview

**LIFE AID** is a structured, rule-based emergency first-response and homecare guidance platform. Unlike unstructured conversational AI chatbots that carry dangerous hallucination risks, LIFE AID employs a deterministic clinical rule engine to classify patient risk and deliver verified first-aid instructions.

```text
+-------------------------------------------------------------------------+
|                              USER INTERFACE                             |
|    - Responsive React 18 (Desktop, Tablet, Mobile 320px - 1440px)       |
|    - Web Speech API Audio Narrator (Hands-free emergency readout)       |
|    - Accessibility Suite (High Contrast, Multi-level Text Scaling)     |
+-------------------------------------------------------------------------+
                                    │
                                    │ HTTP / JSON
                                    ▼
+-------------------------------------------------------------------------+
|                           REST API LAYER (Express.js)                   |
|    - GET /api/conditions                  - GET /api/emergency-contacts|
|    - POST /api/assess                     - GET /api/hospitals         |
+-------------------------------------------------------------------------+
                                    │
                  ┌─────────────────┴─────────────────┐
                  ▼                                   ▼
+------------------------------------+  +---------------------------------+
|     DETERMINISTIC RULE ENGINE      |  |       MEDICAL DATA LAYER        |
|  - bleedingRules.js                |  |  - conditions.json              |
|  - burnsRules.js                   |  |  - guidance.json                |
|  - fractureRules.js                |  |  - emergency-config.json        |
|  - faintingRules.js                |  |  - hospitals.json               |
|  - breathingRules.js               |  |                                 |
|  - 7 Additional Condition Modules  |  |                                 |
+------------------------------------+  +---------------------------------+
                  │                                   │
                  └─────────────────┬─────────────────┘
                                    ▼
+-------------------------------------------------------------------------+
|                       STANDARDIZED ASSESSMENT PAYLOAD                    |
|    - Risk Level: LOW / MEDIUM / HIGH                                    |
|    - Matched Rule & Clinical Rationale                                  |
|    - Step-by-Step Numbered Protocols with Action Timers                 |
|    - Do's and Don'ts Matrix                                             |
|    - Red Flag Warnings & Professional Care Recommendation               |
+-------------------------------------------------------------------------+
```

---

## 2. Core Architectural Principles

1. **Deterministic Decision Safety**:
   Medical instructions are never generated dynamically by generative models. Every risk calculation and action recommendation originates from validated rule sets aligned with World Health Organization (WHO), American Heart Association (AHA), and Red Cross standards.

2. **Decoupled Data & Logic**:
   Condition metadata, triage questionnaires, and guidance content reside in structured JSON datasets, completely independent from UI components and backend controllers.

3. **Sub-Second Execution (< 10ms Rule Evaluation)**:
   Rule evaluation is pure mathematical set evaluation with zero latency, ensuring immediate rendering under high-stress emergency situations.

4. **Multi-Channel Delivery (Visual, Interactive, Audio)**:
   Guidance is delivered simultaneously through clear visual cards, interactive checklist items, action timers (e.g. 10-minute pressure countdown, CPR metronome), and native browser audio narration.

---

## 3. Directory Layout

```text
life-aid/
├── backend/
│   ├── src/
│   │   ├── controllers/         # REST API route handlers
│   │   ├── data/                # Medical guidance, conditions, & hospitals
│   │   ├── rules/               # 12 Deterministic rule engines
│   │   ├── routes/              # Express API routers
│   │   ├── utils/               # Sanitizers and input validators
│   │   ├── app.js               # Express app configuration
│   │   └── server.js            # Server entry point
│   ├── tests/                   # Unit, API integration & scenario tests
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/          # Header, Footer, EmergencyBar, Controls
│   │   │   ├── assessment/      # QuestionWizard, QuestionCard, ProgressBar
│   │   │   ├── guidance/        # RiskBadge, ActionSteps, Timers, DosDonts
│   │   │   ├── emergency/       # EmergencyModal, HospitalFinder
│   │   │   └── encyclopedia/    # QuickGuideModal
│   │   ├── context/             # Accessibility & Emergency Contexts
│   │   ├── pages/               # HomePage, AssessmentPage, ResultPage, etc.
│   │   ├── services/            # API client service
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── docs/                        # Complete technical and medical documentation
├── package.json                 # Root script runner
└── README.md
```
