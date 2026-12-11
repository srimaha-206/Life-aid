# LIFE AID – Test Strategy & Verification Documentation

## 1. Testing Strategy

LIFE AID enforces a strict multi-layer testing pyramid:
1. **Unit Testing**: 100% deterministic test coverage for all 12 rule modules across LOW, MEDIUM, and HIGH triage outcomes.
2. **API Integration Testing**: Supertest validation of all REST endpoints, status codes, sanitization, and error responses.
3. **Scenario Matrix Testing**: 15 clinical scenarios simulating real-world patient presentations.

---

## 2. Test Execution

From `life-aid/backend` directory:
```bash
npm test
```

---

## 3. Test Cases & Clinical Scenarios Matrix

| Test ID | Condition | Inputs / Symptoms | Expected Risk | Matched Action | Status |
|---|---|---|---|---|---|
| **TC01** | Bleeding | Minor surface scrape, controlled | **LOW** | Clean with running water, ointment, bandage | **PASS** |
| **TC02** | Bleeding | Severe spurting blood, shock signs | **HIGH** | Call EMS, continuous maximum direct pressure | **PASS** |
| **TC03** | Burns | Superficial kettle burn, small area | **LOW** | Cool under running water for 15-20 min | **PASS** |
| **TC04** | Burns | Chemical burn on torso | **HIGH** | Call EMS, chemical flush protocol, shock care | **PASS** |
| **TC05** | Fractures | Minor sprain, can bear weight | **LOW** | R.I.C.E. protocol (Rest, Ice, Compression, Elevation) | **PASS** |
| **TC06** | Fractures | Bone pierced skin (Compound) | **HIGH** | Call EMS, sterile moist dressing, zero bone manipulation | **PASS** |
| **TC07** | Fainting | Vasovagal syncope, now alert | **LOW** | Legs elevated 12 inches, loosen clothing | **PASS** |
| **TC08** | Fainting | Unresponsive, not breathing | **HIGH** | Call EMS, START CPR (100-120 BPM), fetch AED | **PASS** |
| **TC09** | Breathing | Choking, clutching neck silently | **HIGH** | 5 Back blows + 5 Abdominal thrusts (Heimlich) | **PASS** |
| **TC10** | Fever | Mild fever (38°C) in adult, alert | **LOW** | Fluid hydration, lightweight clothing, paracetamol | **PASS** |
| **TC11** | Fever | Fever in 2-month-old infant | **HIGH** | Immediate hospital emergency admission | **PASS** |
| **TC12** | Headache | Thunderclap onset, slurred speech | **HIGH** | Call EMS immediately, stroke/hemorrhage protocol | **PASS** |
| **TC13** | Snake Bite | Rapid swelling, ptosis/double vision | **HIGH** | Emergency ICU transport, ASV readiness | **PASS** |
| **TC14** | Stomach | Sharp rigid RLQ pain (Appendicitis) | **HIGH** | Emergency hospital transfer, keep patient fasting | **PASS** |
| **TC15** | Minor Injury | Dog bite on hand, tetanus review | **MEDIUM** | Wash 5 mins with soap, urgent clinic antibiotic check | **PASS** |

---

## 4. UI & Accessibility Verification

- **Keyboard Navigation**: Tested with `Tab`, `Enter`, `Space`, `Escape`.
- **Text Scaling**: Tested across `A` (Normal 16px), `A+` (Large 19px), and `A++` (X-Large 22px).
- **High Contrast**: High contrast CSS overrides verified.
- **Viewport Responsiveness**: Tested at 320px, 375px, 768px, 1024px, 1440px.
