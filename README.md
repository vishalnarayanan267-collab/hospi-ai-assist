# 🏥 HOSPI-NET

## AI-Powered Emergency Triage & Continuous Care Platform

> **From emergency detection to clinical decision support — connecting patients, doctors, hospitals, ambulances and caregivers through one intelligent healthcare network.**

HOSPI-NET is an AI-assisted healthcare platform designed to improve the way emergency situations and continuous patient care are coordinated.

Instead of functioning as a conventional hospital management system that mainly stores records and displays information, HOSPI-NET focuses on **turning healthcare data into timely, actionable insights**.

The platform combines emergency triage, patient history, continuous health monitoring, hospital coordination and AI-assisted clinical support into a unified workflow.

---

## 🚨 The Problem

During a medical emergency, critical information is often scattered across different systems:

- Patient medical history may not be immediately available.
- Emergency severity may need to be assessed quickly.
- Doctors may lack important context when time is limited.
- Ambulance and hospital coordination can be fragmented.
- Bed availability can change rapidly.
- Family members may not receive timely updates.
- Continuous health data is often separated from clinical workflows.

The problem is therefore not only **"lack of healthcare data."**

The bigger problem is:

> **Getting the right health information to the right person at the right time.**

---

# 💡 Our Solution

HOSPI-NET creates an intelligent healthcare coordination layer around the patient.

Instead of treating AI as a separate chatbot, HOSPI-NET integrates AI into the healthcare workflow.

### Core workflow

Patient Data  
↓  
Voice / Vital / Medical Information  
↓  
AI-Assisted Health Analysis  
↓  
Risk Prioritization  
↓  
Clinical Summary  
↓  
Doctor Validation  
↓  
Emergency Coordination  
↓  
Hospital / Ambulance / Caregiver  
↓  
Continuous Monitoring & Follow-up

This approach transforms HOSPI-NET from a conventional healthcare dashboard into an **AI-assisted healthcare decision-support platform**.

---

# 🧠 What Makes HOSPI-NET Different?

Most traditional healthcare applications focus primarily on:

- Patient records
- Hospital management
- Appointment scheduling
- Billing
- Basic dashboards

HOSPI-NET focuses on what happens **between the data and the action**.

| Traditional Healthcare Software | HOSPI-NET |
|---|---|
| Stores patient information | Converts information into actionable insights |
| Displays patient records | Generates AI-assisted clinical summaries |
| Shows hospital information | Assists with emergency hospital prioritization |
| Separate emergency workflows | Connected emergency coordination |
| Static dashboards | Real-time-style emergency workflow |
| Patient history is manually reviewed | AI assists in summarizing relevant history |
| Monitoring is often isolated | Monitoring feeds into patient context |
| Chatbot as an independent feature | AI integrated directly into healthcare workflows |
| Doctor receives raw information | Doctor receives structured decision support |

### Our key principle

> **AI should assist healthcare professionals, not replace them.**

Every AI-generated recommendation is intended as **decision support**, with clinical validation remaining with qualified healthcare professionals.

---

# 🤖 AI-FIRST DESIGN

AI is not an isolated feature in HOSPI-NET.

It is integrated across the workflow.

### 1. 🚨 AI Emergency Triage

When an emergency is triggered, HOSPI-NET can use available patient information and vital indicators to assist with:

- Risk prioritization
- Emergency severity assessment
- Relevant patient context
- Recommended next actions
- Hospital prioritization support

The goal is to help healthcare teams **prioritize faster**, rather than replace clinical judgment.

---

### 2. 🩺 AI Clinical Assistant

Doctors can receive an AI-generated summary of relevant patient information.

Instead of manually going through multiple sections of a patient's profile, the assistant can organize information such as:

- Patient history
- Current vitals
- Medical timeline
- Relevant records
- Prescriptions
- Emergency context

This helps reduce information overload during time-sensitive situations.

---

### 3. ❤️ Continuous Health Intelligence

HOSPI-NET connects patient monitoring with the broader healthcare workflow.

Health indicators such as:

- Heart rate
- SpO₂
- Blood pressure
- Temperature
- ECG-related data

can be visualized and interpreted within the patient context.

The long-term vision is to identify changes in health patterns and surface potentially important signals before they become critical.

---

### 4. 🎙️ Voice-Based Healthcare

Healthcare interaction should not always depend on typing.

HOSPI-NET is designed with voice-first interaction in mind to support:

- Symptom reporting
- Emergency communication
- Healthcare queries
- Accessibility
- Multilingual interaction

This can be particularly useful when a patient is unable to type or when rapid communication is required.

---

### 5. 🚑 Intelligent Emergency Coordination

An emergency is not solved by identifying risk alone.

HOSPI-NET connects the emergency workflow across:

**Patient → Emergency Team → Ambulance → Hospital → Doctor → Caregiver**

The platform can provide a coordinated view of:

- Emergency status
- Ambulance information
- Hospital availability
- Bed availability
- Patient information
- Emergency timeline
- Caregiver notifications

---

### 6. 🔐 Privacy-Aware Healthcare Architecture

Healthcare information is highly sensitive.

HOSPI-NET is designed with privacy as a core architectural principle.

The platform's future privacy architecture can incorporate techniques such as:

- Controlled data access
- Role-based visibility
- Data masking
- Privacy-aware AI processing
- Secure authentication
- Minimal exposure of sensitive information

The objective is:

> **Use healthcare data intelligently without unnecessarily exposing it.**

---

# 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │       PATIENT       │
                    └──────────┬──────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
              ▼                ▼                ▼
        Medical Data       Vital Data       Voice Input
              │                │                │
              └────────────────┼────────────────┘
                               ▼
                    ┌─────────────────────┐
                    │    AI HEALTH        │
                    │     ANALYSIS        │
                    └──────────┬──────────┘
                               ▼
                    ┌─────────────────────┐
                    │  RISK PRIORITIZATION│
                    └──────────┬──────────┘
                               ▼
                    ┌─────────────────────┐
                    │ AI CLINICAL SUMMARY │
                    └──────────┬──────────┘
                               ▼
                    ┌─────────────────────┐
                    │  DOCTOR VALIDATION  │
                    └──────────┬──────────┘
                               ▼
              ┌────────────────┼────────────────┐
              │                │                │
              ▼                ▼                ▼
         Ambulance         Hospital          Caregiver
              │                │                │
              └────────────────┼────────────────┘
                               ▼
                    ┌─────────────────────┐
                    │ CONTINUOUS MONITORING│
                    └─────────────────────┘

---

## Prototype implementation status — December 2026

The hosted demonstration is a **frontend prototype**. The current experience includes:

- Command dashboard and emergency simulation
- Hospital directory, facility details and bed-capacity views
- Ambulance route simulation and dispatcher workspace
- Doctor directory, doctor workspace and hospital administration workspace
- Patient profile, medical records, wearable-data visualisation and reports
- AI assistant with predefined demonstration responses
- Notifications, emergency timeline, contacts, settings and support

**Important demonstration boundaries**

- Patient identities, records, vital readings, hospital capacity, doctors, ambulance positions, ETAs and AI recommendations are synthetic sample data.
- SOS, ambulance assignment, bed reservation, doctor notification and timeline actions update local prototype state only. They do not contact emergency services, clinicians or hospitals.
- No live wearable sensor, GPS tracking, hospital feed, ABHA/ABDM connection, ambulance dispatch API or production AI model is connected.
- Role workspaces now show role-specific navigation and frontend route restrictions for patient, doctor, hospital admin, dispatcher, ambulance driver and system administrator demo views.\n- The role selector is a demonstration control, not a login. These client-side restrictions can be bypassed and do not protect data or API endpoints. Production use still requires authenticated accounts, server-side authorization, patient-to-doctor assignment checks, audit logging and database-level row access policies.
- Do not enter real patient information or use this prototype to make clinical decisions.

The production build is checked by the GitHub Actions workflow in `.github/workflows/ci.yml`.
