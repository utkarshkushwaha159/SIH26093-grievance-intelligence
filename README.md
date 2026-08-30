# Adaptive AI Grievance Intelligence Platform (SIH26093)

> **Respond Now. Understand Deeply. Act Proactively.**

An AI-assisted grievance intelligence platform built for **Smart India Hackathon 2026 (Problem Statement SIH26093)**. Designed for citizens, authorized grievance officers, and administrative leaders.

---

## 🌟 Key Differentiators & Core Features

1. **Silent Distress Mode ⭐**
   - Visually distinct, minimal, discreet interface designed for unsafe or high-risk reporting environments.
   - 100% tap-based interaction (`[ I AM SAFE ]`, `[ I FEEL UNSAFE ]`, `[ I NEED HELP ]`, category selector, urgency selector).
   - Prominent **Quick Exit** button that immediately redirects to `google.com` to prevent observation.
   - Built-in transparent privacy disclaimers and confidential handling flags.

2. **Immediate Assistance & Wellbeing Support ⭐**
   - Dynamic urgency & distress detection during voice and text interactions.
   - Immediate safety triage (*"Are you currently in immediate danger?"*) with direct helplines (`112`, `181`, `1930`).
   - Calming, non-patronizing interactive breathing and grounding exercises (*"Breathe in"*, *"Hold"*, *"Breathe out"*).

3. **Case Relationship Graph ⭐**
   - Interactive SVG visual network mapping current grievance cases to related historical records.
   - Highlights semantic match percentages (e.g. `91%`, `87%`, `81%`) and shared factors (jurisdiction overlap, repeated incident timeline, common entity involved).

4. **Explainable Priority & Potential Delay-Risk Intelligence ⭐**
   - Prototype prioritization model decomposing case score (e.g. `87/100`) into transparent factor contributions (High vulnerability indicators `+25`, Threat content `+20`, Related historical cases `+18`, Location pattern `+14`, Workload risk `+10`).
   - Quantified delay risk assessment (`76%`) with actionable administrative interventions (supervisor review, witness statement request, workload rebalancing).

---

## 🧭 Platform Experience Map (28 Routes)

### 🧑 Citizen Experience
- **Home Dashboard**: `/citizen`
- **Report Hub**: `/citizen/report` (Choose Speak, Write, or Report Discreetly)
- **Voice Reporting**: `/citizen/report/voice` (Live Hindi transcript, animated waveform, real-time SVI 82/100)
- **Text Reporting**: `/citizen/report/text` (Conversational intake)
- **Silent Distress Mode**: `/citizen/report/silent` (Tap-based discreet intake & Quick Exit)
- **Immediate Assistance**: `/citizen/assistance` (Safety check & breathing guide)
- **AI Case Preview**: `/citizen/report/preview` (Extracted key facts & authority recommendation)
- **Case Submitted**: `/citizen/report/submitted` (Confirmation with Case ID `NHAA-00421`)
- **My Cases**: `/citizen/cases`
- **Case Tracking Timeline**: `/citizen/cases/:id`
- **Citizen Profile**: `/citizen/profile`
- **Support & FAQs**: `/citizen/support`

### 👮 Officer Portal
- **Officer Login**: `/officer/login`
- **Dashboard**: `/officer` (Caseload metrics & Priority Queue table)
- **Priority Queue**: `/officer/queue`
- **All Cases Directory**: `/officer/cases` (Search, category, priority, region filters)
- **Case Intelligence**: `/officer/cases/:id` (3-column layout: Case Info, AI Brief, Intelligence Panel)
- **Relationship Graph**: `/officer/cases/:id/graph` (Visual SVG node network)
- **Related Cases Deep-Dive**: `/officer/cases/:id/related`
- **Case Action Panel**: `/officer/cases/:id/actions` (Administrative interventions with audit memos)
- **Intelligence Hub**: `/officer/intelligence` (Cluster analysis & high-SVI queues)
- **Officer Analytics**: `/officer/analytics` (SLA performance, workload trends)

### 🛡️ Admin Experience
- **Admin Login**: `/admin/login`
- **System Overview**: `/admin` (System KPIs, 6-month trends, emerging patterns)
- **Trends**: `/admin/trends` (Volume & category charts)
- **Regional Intelligence**: `/admin/regions` (Regional drilldown & category breakdowns)
- **Delay / Risk Analytics**: `/admin/risk` (Department response benchmarks & bottlenecks)
- **National Oversight Registry**: `/admin/cases` (Compliance registry with CSV export)
- **Audit & Security**: `/admin/audit` (Role-Based Access Control & audit logs)

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router with Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (Light-first aesthetic, warm neutrals, calm teal primary)
- **Icons**: Lucide React
- **Charts**: Recharts
- **Typography**: Plus Jakarta Sans, Inter, Noto Sans Devanagari

---

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/utkarshkushwaha159/SIH26093-grievance-intelligence.git
   cd SIH26093-grievance-intelligence
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏆 Smart India Hackathon 2026
- **Problem Statement**: SIH26093 — AI-Powered NHAA Case Intelligence & Real-Time Vulnerability Assessment
- **Philosophy**: *Respond Now. Understand Deeply. Act Proactively.*
