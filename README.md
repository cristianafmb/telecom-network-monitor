# Telecom & Device Connectivity Monitor

An enterprise-grade, real-time telemetry and connectivity dashboard built with **Next.js 15 (App Router)**, **TypeScript**, and **React Query v5**, styled with **Tailwind CSS v4**. 

This system simulates a highly scalable monitoring control center designed for telecom infrastructure and fleet management, providing instantaneous data filtering and robust state handling via URL Query Parameters.

## 🚀 Key Architectural Features

* **Polymorphic UI Components:** Built strongly typed, reusable atomic components (such as `Card` and `Select`) using TypeScript generics (`ElementType`) ensuring strict type-safety and HTML semantic flexibility.
* **Synchronous URL State Management:** Applied Next.js navigation hooks (`useSearchParams`, `useRouter`) to synchronize all telemetry filters directly with the browser URL, making any active view entirely shareable and bookmarkable.
* **Advanced Asynchronous Cache Pipeline:** Powered by `@tanstack/react-query` to handle server-state management. Implemented background data fetching synchronization via automatic polling intervals (every 10 seconds) and optimistic visual feedback during manual action mutations.
* **Tailwind v4 Engine Integration:** Configured using the newly optimized Tailwind CSS v4 architecture utilizing standard CSS `@import` pipelines combined with PostCSS preprocessing plugins.

---

## 🛠️ Tech Stack & Requirements

* **Framework:** Next.js (App Router)
* **Language:** TypeScript (Strict Mode)
* **Data Fetching & Cache:** React Query v5
* **Styling:** Tailwind CSS v4 + PostCSS
* **Package Manager:** npm

---

## 📁 Directory Structure

```text
telecom-network-monitor/
├── public/
│   └── network-data.json      # Mock REST API JSON Contract
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout with QueryProvider injection
│   │   ├── page.tsx           # Dashboard workspace viewport
│   │   ├── providers.tsx      # Client-side React Query Provider isolation
│   │   └── globals.css        # Tailwind v4 standard import directives
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Card.tsx       # Highly polymorphic generic wrapper
│   │   │   └── Select.tsx     # Atomic select form component
│   │   ├── DeviceTable.tsx    # Telemetry data stream table with reactive filtering
│   │   ├── FilterSidebar.tsx  # Dynamic URL state controller
│   │   ├── MetricCard.tsx     # Specialized status-variant metric card
│   │   └── MetricsGrid.tsx    # Live data aggregation engine
│   ├── hooks/
│   │   └── useNetworkDevices.ts # Custom React Query hook for data layer consumption
│   └── types/
│   │   └── device.ts          # Strictly defined data models & network contracts
```
---

⚙️ REST API Contract & Mocking Strategy
To guarantee strict separation of concerns between frontend architecture and backend services, data hydration is established over a structured JSON contract. In a local environment, this is read asynchronously via the native fetch API.

## Data Model Schema (/public/network-data.json)
JSON
[
  {
    "id": "device-aveiro-central-01",
    "name": "Gateway Central Aveiro",
    "type": "Gateway",
    "region": "Aveiro",
    "status": "active",
    "metrics": {
      "latencyMs": 14,
      "packetLoss": 0.0,
      "throughputGbps": 4.2
    },
    "security": {
      "protocol": "wpa3-enterprise",
      "certificateStatus": "valid"
    },
    "lastConnected": "2026-06-15T15:30:00Z"
  }
]

## 🧪 Testing Suite

The testing strategy covers both isolated business logic (Unit) and user behavior emulation (E2E/Integration).

* **Unit Testing (Vitest):** Validates pure state aggregation, latency mathematics, and fallback UI skeletons under API failure states.
* **E2E Testing (Playwright):** Validates URL parameter binding, ensuring filters actively prune the network device table without breaking navigation history.

* ** https://telecom-network-monitor.cris-portfolio.pt/ * **

### Running Tests
```bash
# Run unit tests with vitest
npm run test:unit
npx playwright test

# Run End-to-End integration tests
npm run test:e2e

---

##⚡ Getting Started
Clone the repository:

Bash
git clone [https://github.com/your-username/telecom-network-monitor.git](https://github.com/your-username/telecom-network-monitor.git)
cd telecom-network-monitor
Install exact dependencies:

Bash
npm install
Run the local development server:

Bash
npm run dev
Production Build compilation:

Bash
npm run build
npm run start
Open http://localhost:3000 inside your browser to view the application control center.