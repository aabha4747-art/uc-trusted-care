# Trusted Care — AI-Native Service Continuity

An AI-powered personal care companion designed to improve customer retention through personalised service continuity, trusted professional matching and intelligent appointment recovery.

Built as part of the NextLeap Product Management Fellowship.

## Problem Statement

How might Urban Company increase the percentage of customers who complete another service within 90 days of their previous completed service?

Trusted Care explores retention through customer trust, convenience, service continuity and genuine customer needs rather than discounts, subscriptions or promotional incentives.

## Proposed Solution

Trusted Care helps customers reconnect with their personal care routines by remembering their preferences, understanding their service requirements and helping them recover disrupted appointments.

The objective is not to maximise bookings indiscriminately, but to reduce avoidable friction when customers genuinely need another service.

## Key Features

| Module | Functionality |
|---|---|
| Overview | Personalised dashboard with service cycles, professional preferences and appointment information |
| Book Services | Explore and combine beauty, grooming and wellness services |
| AI Assistant | Context-aware conversational assistant powered by Google Gemini |
| Professionals | Professional matching based on service eligibility, trust and availability |
| Appointments | Simulated appointment confirmation, cancellation, rescheduling and recovery |
| My Preferences | Persistent customer preferences and personalised service routines |
| AI Activity | Tool execution analytics, response latency, recovery events and manual AI evaluations |
| Settings | Privacy transparency, data export and local data management |

## AI-Native Capabilities

The AI assistant uses function calling to retrieve relevant customer context instead of relying entirely on generated responses.

### Available AI Tools

- `get_customer_preferences` — Retrieves saved customer preferences.
- `get_service_selection` — Retrieves currently selected services.
- `get_professionals` — Retrieves fictional professional profiles and availability.
- `get_appointment_history` — Retrieves simulated appointment history.
- `offer_appointment_recovery` — Generates an interactive recovery workflow for a valid cancelled appointment.

### Appointment Recovery Workflow

1. The customer requests help with a cancelled appointment.
2. The AI retrieves appointment history.
3. The relevant cancelled appointment is identified.
4. The application validates the recovery request.
5. An interactive recovery card presents suitable options.
6. The customer chooses their original professional, an eligible alternative or declines.
7. The appointment is modified locally only after explicit customer confirmation.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Application framework and server-side API |
| React | Interactive user interface |
| TypeScript | Type safety |
| Tailwind CSS | Responsive styling |
| Google Gemini | Generative AI and function calling |
| Lucide React | Interface icons |
| LocalStorage | Customer preferences, appointment history and analytics |
| GitHub | Source code management |
| Vercel | Intended production deployment |

## System Architecture

```text
Customer
    |
    v
Trusted Care Interface
    |
    v
Next.js API Route
    |
    v
Google Gemini AI
    |
    v
Function Calling
    |
    +-- Customer Preferences
    +-- Selected Services
    +-- Professional Profiles
    +-- Appointment History
    +-- Appointment Recovery
    |
    v
Contextual Response / Interactive Action
    |
    v
Customer Confirmation
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Google Gemini API key

### Installation

Clone the repository:

```bash
git clone https://github.com/aabha4747-art/uc-trusted-care.git
cd uc-trusted-care
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

Keep the API key private and never commit environment files to GitHub.

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
npm run start
```

## Success Metrics

### North Star Metric

90-day repeat service completion rate.

### Leading Indicators

- Appointment recovery acceptance
- Cancelled appointment recovery completion
- Repeat service planning
- AI-assisted task completion
- Customer preference utilisation

### AI Performance Metrics

- AI response success rate
- Average response latency
- Function execution frequency
- Recovery workflow interactions
- Manual AI evaluation results

### Guardrail Metrics

- Correct AI tool selection
- No fabricated professional availability
- No unnecessary service nudging
- Professional eligibility validation
- Respect for customer decline
- Explicit confirmation before appointment changes
- Protection of customer privacy

## Responsible AI and Privacy

Trusted Care is designed around customer autonomy and responsible AI usage.

- Customer preferences and appointment records are stored locally in the browser.
- Relevant conversation context is processed through the Gemini API.
- Customers can export or reset their locally stored data.
- The assistant does not make real bookings, process payments or contact professionals.
- Recommendations should respect genuine customer needs and preferences.
- Customers should not provide sensitive personal information.

## Current Limitations

- All professional profiles, service prices and appointment availability are simulated.
- No integration with Urban Company's internal systems.
- No real booking or payment functionality.
- Customer data and analytics are browser-specific.
- AI responses depend on Gemini API availability and usage limits.
- Prototype interaction metrics do not establish actual improvement in 90-day customer retention.

## Future Scope

- Secure customer authentication
- Persistent customer memory across devices
- Improved professional availability matching
- Contextual service reminders with customer consent
- More comprehensive AI evaluation
- Controlled retention experiments
- Integration with authorised service management systems

## Project Status

- Core MVP development — Completed
- AI function calling — Implemented
- Appointment recovery workflow — Implemented
- AI analytics and observability — Implemented
- Production build — Passed
- Public deployment — Pending
- Target-user validation — Pending

## Author

**Aabha**

NextLeap Product Management Fellowship

## Disclaimer

Trusted Care is an independent educational product management prototype. It is not affiliated with, endorsed by or operated by Urban Company. All appointments and professional profiles are fictional and intended solely for demonstration and research purposes.