# HexaVision - REST API Integrated Dashboard

HexaVision is an enterprise-grade SaaS REST API Integrated Dashboard built with **React 19**, **Vite**, **JavaScript**, **Tailwind CSS**, **React Router DOM v6**, **Chart.js**, **React Hook Form**, and **Context API**.

---

## 🚀 Setup Instructions

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **npm**: `v9.0.0` or higher

### Quick Start

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/bhoomash/REST-API-INTEGRATED-DASHBOARD.git
   cd REST-API-INTEGRATED-DASHBOARD
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for Production**:
   ```bash
   npm run build
   ```

5. **Preview Production Build**:
   ```bash
   npm run preview
   ```

---

## 🔑 Demo Credentials (India Region)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `aarav.sharma@hexavision.in` | `password123` |
| **Editor** | `priya.patel@infosys.co.in` | `password123` |

---

## 📋 Assumptions Made

1. **REST API Delegation & Mock Engine Persistence**:
   - In the absence of a live remote backend server, all endpoints (`/users`, `/products`, `/analytics`, `/reports`, `/login`) are managed by a centralized API abstraction layer (`src/services/api.js`) backed by an in-memory & `localStorage` mock engine (`src/services/mockApi.js`).
   - Mock network latency (`300ms - 400ms`) is injected intentionally to validate loading skeletons, spinners, and toast notifications.

2. **Authentication & Session Tokens**:
   - Authentication relies on simulated JWT Bearer tokens signed with `hexavision_secret_signature`. Tokens are stored in `localStorage` under `hv_token` and parsed for 24-hour expiration.

3. **Regional Market Focus (India)**:
   - Financial metrics (Revenue in INR `₹`), enterprise roster (Aarav Sharma, Priya Patel, Rohan Mehta), `+91` contact formats, and regional tech hubs (Bengaluru, Mumbai, Delhi NCR, Hyderabad) assume an Indian enterprise SaaS deployment.

4. **Design System & Aesthetics**:
   - The UI strictly enforces a clean, high-contrast, pure-white corporate SaaS theme (`#ffffff` surfaces, `#0f172a` text/accents, `#cbd5e1` borders). Dark theme modifiers are intentionally omitted in favor of accessible contrast.

---

## 🧠 AI Planning & System Architecture

### 1. Architecture Overview Diagram

```mermaid
graph TD
    Client["Client Browser (React 19 + Vite)"] --> Router["React Router DOM (AppRoutes)"]
    Router --> AuthGuard["Route Guards (ProtectedRoute / PublicRoute)"]
    
    subgraph State Management
        AuthCtx["AuthContext (JWT State & User Session)"]
        TableHook["useTableState Hook (useReducer)"]
    end
    
    AuthGuard --> AuthCtx
    Router --> Layouts["Layout Shells (DashboardLayout / AuthLayout)"]
    
    Layouts --> Pages["Enterprise Pages (Dashboard, Users, Products, Analytics, Reports, Profile, Settings)"]
    Pages --> Components["UI Components (Table, Card, Modal, Input, Select, Badge, Avatar)"]
    Pages --> TableHook
    
    Pages --> API["Centralized API Layer (api.js)"]
    API --> Interceptor["Axios Interceptors (Bearer Token & Global 401/500 Toast Handling)"]
    Interceptor --> MockEngine["Persistent Mock Engine (mockApi.js + localStorage)"]
```

### 2. Data Flow & Interaction Sequence

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant View as Page Component (Users / Products)
    participant Hook as useTableState (useReducer)
    participant API as API Layer (api.js)
    participant Storage as localStorage DB

    User->>View: Interacts with Search / Filter / Pagination / Sort
    View->>Hook: Dispatches Action (SET_SEARCH / SET_SORT)
    Hook-->>View: Returns Computed Query Parameters
    View->>API: Calls userApi.getAll(queryParams)
    API->>Storage: Queries Filtered & Sorted Records
    Storage-->>API: Returns Paginated Dataset
    API-->>View: Resolves Promise with Data & Pagination Metadata
    View-->>User: Renders High-Contrast Data Table
```

### 3. Key React Hooks Utilization Matrix

| React Hook | System Application |
| :--- | :--- |
| **`useReducer`** | Encapsulates table state (search query, page index, sort direction, filter keys) in `useTableState.js`. |
| **`useState`** | Manages local UI states (modal visibility, action loaders, form field values). |
| **`useEffect`** | Syncs API data fetching, token expiration checks, and window event listeners. |
| **`useContext`** | Exposes global authentication state (`useAuth`) across all protected routes. |
| **`useCallback`** | Memoizes API fetchers and event handlers to prevent unnecessary child re-renders. |
| **`useMemo`** | Computes filtered/sorted datasets, chart configurations, and KPI metrics. |
| **`useRef` & `useImperativeHandle`** | Exposes imperative focus methods (`.focus()`, `.select()`) on `Input.jsx` and `Select.jsx`. |
| **`useId`** | Generates accessible, unique HTML element IDs for input elements. |
| **`useTransition` & `useDeferredValue`** | Powers non-blocking live search filtering in `Search.jsx`. |
| **`useLayoutEffect`** | Measures window dimensions synchronously in `useWindowSize.js`. |

---

## 🛠️ Project Structure

```
hypervision/
├── src/
│   ├── components/
│   │   ├── charts/       # Chart.js components (Line, Bar, Pie, Doughnut)
│   │   ├── common/       # Card, Button, Input, Select, Badge, Avatar, Modal, Logo
│   │   ├── data/         # Table, Pagination, Search
│   │   └── layout/       # Navbar, Sidebar, Footer
│   ├── constants/        # Mock datasets (Users, Products, Analytics, Reports)
│   ├── context/          # AuthContext (JWT Authentication engine)
│   ├── hooks/            # Custom hooks (useTableState, useWindowSize)
│   ├── layouts/          # DashboardLayout, AuthLayout
│   ├── pages/            # Dashboard, Users, Products, Analytics, Reports, Profile, Settings, Login, Register, NotFound
│   ├── routes/           # AppRoutes, ProtectedRoute, PublicRoute
│   ├── services/         # api.js (Axios instance), mockApi.js (Mock DB engine)
│   ├── utils/            # formatters, csvExport, storage, jwt
│   ├── App.jsx           # Main App wrapper
│   ├── main.jsx          # DOM entry point
│   └── index.css         # Tailwind CSS directives
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

