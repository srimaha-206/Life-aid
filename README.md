# LIFE AID – Emergency First Response & Homecare Guidance System

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Architecture: Deterministic Rule Engine](https://img.shields.io/badge/Architecture-Rule--Based-success.svg)](docs/ARCHITECTURE.md)
[![Tests: 100% Passed](https://img.shields.io/badge/Tests-16%2F16%20Passed-brightgreen.svg)](docs/TESTING.md)
[![Frontend: React 18 + Tailwind CSS](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Tailwind-blueviolet.svg)](frontend/)
[![Backend: Node.js + Express](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green.svg)](backend/)

> **“Quick, Clear First-Aid Guidance When You Need It.”**

**LIFE AID** is a responsive web application that helps users obtain immediate, easy-to-understand first-aid and basic homecare guidance for common emergency situations and minor illnesses.

The core decision system is a **100% deterministic, rule-based clinical engine**, strictly preventing artificial hallucinations and delivering verified protocols aligned with WHO, AHA, and Red Cross first-aid standards.

---

## 📑 Table of Contents

1. [Problem Statement & Social Impact](#-problem-statement--social-impact)
2. [Key Features](#-key-features)
3. [System Architecture](#-system-architecture)
4. [Supported Medical Conditions (12)](#-supported-medical-conditions-12)
5. [Technology Stack](#-technology-stack)
6. [Project Structure](#-project-structure)
7. [Installation & Setup](#-installation--setup)
8. [Running the Application](#-running-the-application)
9. [Running the Test Suite](#-running-the-test-suite)
10. [Evaluator 3-Minute Demonstration Script](#-evaluator-3-minute-demonstration-script)
11. [Accessibility Features](#-accessibility-features)
12. [Limitations & Safety Boundaries](#-limitations--safety-boundaries)
13. [Future Scope](#-future-scope)

---

## 🌍 Problem Statement & Social Impact

During acute emergencies (heavy bleeding, burns, choking, fractures, snake bites), witnesses and family members frequently experience **confusion, panic, and lack of verified knowledge**. Misguided folk remedies (e.g. putting butter on burns, applying tourniquets to snake bites, or giving water to unconscious victims) cause severe secondary harm or death before paramedics arrive.

**LIFE AID bridges this critical window** by delivering instant, structured, step-by-step first-aid protocols, interactive pressure/CPR timers, hands-free voice guidance, and 1-click emergency dispatch.

---

## 🌟 Key Features

- 🩺 **Deterministic Rule Engine**: 100% rule-driven risk classification (`LOW`, `MEDIUM`, `HIGH`).
- ⚡ **Rapid 30-Second Triage Wizard**: Condition-specific questions with zero cognitive overload.
- 📋 **Numbered Step-by-Step Action Checklist**: Interactive checkable items.
- ⏱️ **Interactive First-Aid Timers**: Built-in wound pressure countdowns, cold water flush timers, and CPR cadence metronomes (110 BPM).
- 🎙️ **Hands-Free Audio Narrator**: Native browser Web Speech API voice readout for rescuers with occupied hands.
- ⚖️ **Safety Do's and Don'ts Matrix**: Clear green checkmarks vs red contraindications.
- 🚩 **Red Flag Warning Signs**: Critical clinical escalations requiring emergency room care.
- 📞 **Configurable Emergency Dispatch & 1-Click Dialing**: Country profiles (India 112, US 911, UK 999, etc.) with location readout for dispatchers.
- 🏥 **Nearby 24/7 Hospital & Trauma Center Directory**: Geolocation-aware facility finder with direct call and Google Maps routing.
- 📖 **First-Aid Encyclopedia**: Direct lookup mode to browse protocols without answering questions.
- ♿ **Full Accessibility**: High Contrast toggle, multi-level text scaler (`A`, `A+`, `A++`), full keyboard navigation.

---

## 🏗️ System Architecture

```text
User Input / Symptom Selection
             ↓
     Input Validation
             ↓
 Deterministic Rule Engine
             ↓
    Risk Classification (LOW / MEDIUM / HIGH)
             ↓
     Guidance Data Layer
             ↓
 Response Formatter & TTS Dispatch
             ↓
User Interface (Step-by-Step + Timers + Dos/Don'ts)
```

---

## 🩺 Supported Medical Conditions (12)

### Emergency Conditions
1. **Bleeding & Hemorrhage** (Cuts, deep lacerations, arterial bleeding, shock signs)
2. **Burns & Scalds** (Thermal, scalds, chemical, electrical, 1st/2nd/3rd degree)
3. **Fractures & Musculoskeletal Trauma** (Open/compound fractures, severe sprains, dislocations)
4. **Fainting & Unconsciousness** (Syncope recovery, unresponsive patient, CPR protocol)
5. **Breathing Difficulty** (Severe asthma, choking Heimlich maneuver, anaphylaxis EpiPen)
6. **Snake & Venomous Bites** (Venomous fang punctures, immobilization, neurotoxic signs)

### Minor Illness & Homecare
7. **Fever & Temperature Spikes** (Pediatric fever, meningitis signs, viral homecare)
8. **Cough & Respiratory Irritation** (Dry cough, phlegm, hemoptysis red flags)
9. **Cold, Flu & Congestion** (Sinusitis, viral coryza, steam/saline care)
10. **Headache & Migraine** (Tension headache, migraine abortives, thunderclap stroke signs)
11. **Minor Cuts, Scrapes & Abrasions** (Wound cleaning, tetanus review, infection cellulitis)
12. **Stomach Discomfort & Acidity** (Dyspepsia, gastroenteritis ORS, appendicitis signs)

---

## 💻 Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS, Lucide React, Web Speech API.
- **Backend**: Node.js, Express.js, CORS, Express-validator.
- **Testing**: Node Native Test Runner, Supertest (16 automated suites).
- **Data Layer**: Modular JSON schemas (`conditions.json`, `guidance.json`, `emergency-config.json`, `hospitals.json`).

---

## 📁 Project Structure

```text
life-aid/
├── backend/
│   ├── src/
│   │   ├── controllers/      # REST API route handlers
│   │   ├── data/             # Medical guidance, conditions, & hospitals
│   │   ├── rules/            # 12 Deterministic rule engines
│   │   ├── routes/           # Express API routers
│   │   ├── utils/            # Sanitizers and input validators
│   │   ├── app.js            # Express app configuration
│   │   └── server.js         # Server entry point
│   ├── tests/                # Unit, API integration & scenario tests
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/       # UI components (common, assessment, guidance, emergency)
│   │   ├── context/          # Accessibility & Emergency Contexts
│   │   ├── pages/            # Routed views
│   │   ├── services/         # API client service
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── docs/                     # Full technical documentation
└── README.md
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### 1. Clone or Navigate to Project
```bash
cd life-aid
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

---

## ▶️ Running the Application

### Start the Backend API (Terminal 1)
```bash
cd backend
npm run dev
```
*Backend runs on: `http://localhost:5000`*

### Start the Frontend UI (Terminal 2)
```bash
cd frontend
npm run dev
```
*Frontend runs on: `http://localhost:3000` (or `http://localhost:5173`)*

Open your web browser and navigate to `http://localhost:3000`.

---

## 🧪 Running the Test Suite

```bash
cd backend
npm test
```

### Test Suite Output:
- ✔ **Rule Engine Matrix Tests**: 12/12 conditions evaluated across LOW, MEDIUM, HIGH tiers.
- ✔ **API Integration Tests**: All routes (`/health`, `/conditions`, `/assess`, `/hospitals`, etc.) verified.
- ✔ **Scenario Matrix Tests**: 15 clinical patient scenarios verified.

---

## 🎯 Evaluator 3-Minute Demonstration Script

1. **Step 1: Open the Home Page**:
   - Point out the clean emergency visual hierarchy, universal top dispatch bar, and 12 categorized medical conditions.
2. **Step 2: Start an Emergency Assessment**:
   - Click **Bleeding & Hemorrhage** → Select *"Rapidly spurting, pulsing flow"* + *"Uncontrolled"* + *"Dizziness / signs of shock"*.
3. **Step 3: Rule Engine Execution**:
   - Click **Evaluate Risk & Get Guidance**.
   - Show that the system returns **HIGH RISK** with matched rule `RULE_BLEED_001_SEVERE_OR_SHOCK`.
4. **Step 4: Demonstrate Interactive Tools**:
   - Click **Read Instructions Aloud** (Web Speech API speaks steps).
   - Start the **Pressure Hold Timer** with audio synth beeps.
   - Show the **Do's and Don'ts** comparison and **Red Flags** warning box.
5. **Step 5: Demonstrate Emergency Dispatch & Hospital Finder**:
   - Click **CALL 112 NOW** to show the dispatch confirmation modal with GPS location readout.
   - Navigate to **Nearby Hospitals** to show 24/7 ER filters and routing.
6. **Step 6: Accessibility & Responsiveness**:
   - Click **Contrast ON** and **Text: A+** to showcase inclusive design.

---

## ♿ Accessibility Features

- **Text Scaling**: Switch between Normal (16px), Large (19px), and Extra Large (22px).
- **High Contrast Mode**: High contrast dark theme for low-light or visual impairment.
- **Voice Readout**: Browser-native Speech Synthesis for rescuers handling patients.
- **Keyboard Friendly**: Full tab navigation, clear focus rings, and `Cmd/Ctrl + K` global search.
- **Responsive Layout**: Tested from 320px mobile screens to 1440px desktop displays.

---

## ⚠️ Limitations & Safety Boundaries

1. LIFE AID is a **preliminary first-response guidance tool**, not a formal medical diagnosis system.
2. It does not replace emergency medical dispatchers, paramedics, or physician care.
3. In case of cardiac arrest, severe trauma, or airway collapse, always prioritize calling emergency services (112/911).

---

## 🔮 Future Scope

- 🌐 Multi-language translation for regional dialects.
- 📱 Progressive Web App (PWA) offline first-aid cache.
- 📍 Real-time Google Maps Places API hospital routing integration.
- 🤖 Optional AI-assisted symptom intake (as an add-on, without overriding deterministic safety rules).

---

## 📄 License
MIT License. Created for public emergency health awareness and education.
Project status: Development completed; deployment improvements pending.

