# HexaVision - Enterprise Architecture Blueprint

This document details the software architecture, design patterns, state management, resilience strategies, and performance optimizations implemented in **HexaVision**—an enterprise-grade SaaS REST API Integrated Dashboard built with **React 19**, **Vite**, and **Tailwind CSS**.

---

## 1. High-Level System Architecture

HexaVision adopts a **Layered Modular Architecture** with strict separation of concerns across presentation, routing, application state, network abstraction, and persistent mock services.

```mermaid
graph TD
    Client["Client Browser (React 19 + Vite)"] --> Router["React Router DOM v7 (AppRoutes)"]
    Router --> AuthGuard["Route Guards (ProtectedRoute / PublicRoute)"]
    
    subgraph Core Application Layers
        AuthCtx["AuthContext (JWT State & Session)"]
        TableHook["useTableState Hook (useReducer)"]
        FetchHook["useFetch Hook (AbortController + Async State)"]
    end
    
    AuthGuard --> AuthCtx
    Router --> Layouts["Layout Shells (DashboardLayout / AuthLayout)"]
    
    Layouts --> Pages["Enterprise Pages (Dashboard, Users, Products, Analytics, Reports, Profile, Settings)"]
    Pages --> Components["UI Components (Table, Card, Modal, Input, Select, Badge, Avatar)"]
    Pages --> TableHook
    Pages --> FetchHook
    
    Pages --> API["Centralized API Service Layer (api.js)"]
    API --> Interceptors["Axios Interceptors (Bearer Token & Global Error Toasting)"]
    Interceptors --> MockEngine["Persistent Mock Engine (mockApi.js + localStorage DB)"]
```

---

## 2. Architectural Design Patterns

HexaVision leverages industry-standard software design patterns to ensure maintainability, scalability, and code reusability:

### 2.1 Container / Presenter Pattern
- **Page Components (Containers)**: Pages such as `Users.jsx`, `Products.jsx`, and `Analytics.jsx` handle data fetching, event orchestration, side effects, and state coordination.
- **UI Components (Presenters)**: Components in `src/components/common` (`Card`, `Button`, `Input`, `Badge`, `Avatar`) and `src/components/data` (`Table`, `Pagination`, `Search`) are purely presentational, stateless or near-stateless, driven entirely by incoming props.

### 2.2 Decorator / Interceptor Pattern (Network Transport Layer)
- Configured via an Axios instance in `src/services/api.js`.
- **Request Interceptor**: Decorates outbound requests by retrieving the simulated JWT Bearer token from `localStorage` (`hv_token`) and injecting it into the `Authorization` HTTP header.
- **Response Interceptor**: Intercepts HTTP errors globally. Maps status codes (`401`, `403`, `404`, `500`) to visual notification toasts via `react-hot-toast` and handles unauthorized session invalidation (`401` -> redirect to `/login`).

### 2.3 Command & Facade Pattern (API Abstraction Layer)
- `src/services/api.js` serves as a unified facade (`authApi`, `userApi`, `productApi`, `analyticsApi`, `reportApi`).
- Decouples UI pages from lower-level transport mechanics. Switching from the mock persistence engine (`mockApi.js`) to a real REST backend requires zero changes in the page or component layers.

### 2.4 State Encapsulation Pattern (`useReducer` Custom Hook)
- Data grid query parameters (page index, limit, search query, role filter, status filter, sort column, sort order) are consolidated in `src/hooks/useTableState.js` using `useReducer`.
- Eliminates state fragmentation and "prop drilling" across pagination, search, and table header components.

---

## 3. Data Flow & Interaction Lifecycle

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant View as Page Component (e.g. Users / Products)
    participant Hook as useTableState (useReducer)
    participant API as API Layer (api.js Facade)
    participant Interceptor as Axios Interceptors
    participant Storage as Mock Engine (mockApi.js + localStorage DB)

    User->>View: Interacts with Search / Filter / Pagination / Header Sort
    View->>Hook: Dispatches Action (SET_SEARCH / SET_SORT / SET_PAGE)
    Hook-->>View: Returns Updated Immutable State Object
    View->>API: Calls userApi.getAll(queryParams)
    API->>Interceptor: Passes Request through Auth Header Decorator
    Interceptor->>Storage: Queries Filtered & Sorted Datasets
    Storage-->>Interceptor: Resolves Paginated Dataset with Metadata
    Interceptor-->>API: Passes Clean Response Object
    API-->>View: Resolves Promise
    View-->>User: Re-renders Data Table & Pagination UI
```

---

## 4. Resilience & Error Handling Architecture

HexaVision enforces multi-layered error handling to prevent application crashes and provide actionable user feedback:

### 4.1 React Error Boundaries
- **Top-Level Wrapper ([ErrorBoundary.jsx](file:///d:/hypervision/src/components/feedback/ErrorBoundary.jsx))**: Encloses the entire routing tree (`<BrowserRouter>`).
- **Graceful Degradation**: Catches uncaught render-time JavaScript exceptions in any component tree and renders an intuitive error recovery screen with a **Reload Application** action button, preventing white-screen crashes.

### 4.2 Network & REST API Error Handling
- **HTTP 401 Unauthorized**: Clears expired token/user storage and forces redirect to `/login`.
- **HTTP 403 Forbidden**: Toast alert informing the user of insufficient permissions.
- **HTTP 404 Not Found**: Toast alert indicating missing server resource.
- **HTTP 500 Internal Server Error**: Toast alert prompting a retry later.

---

## 5. Performance Optimization Strategies

1. **Route-Based Code Splitting (`React.lazy` + `Suspense`)**:
   - All page modules (`Dashboard`, `Users`, `Products`, `Analytics`, `Reports`, `Profile`, `Settings`, `Login`, `Register`) are dynamically imported using `React.lazy()` in `AppRoutes.jsx`.
   - Bundles are chunked dynamically to reduce initial JavaScript payload size (FCP - First Contentful Paint).

2. **Non-Blocking Search Filtering (`useTransition` & `useDeferredValue`)**:
   - Live multi-field filtering in `Search.jsx` uses React 19's `useTransition` and `useDeferredValue` to keep typing inputs responsive while rendering heavy table lists in the background.

3. **In-Flight Request Cancellation (`AbortController`)**:
   - The `useFetch` hook binds an `AbortController` signal to async fetch promises, ensuring in-flight requests abort automatically if a component unmounts mid-request, preventing React state memory leaks.

4. **Memoized Event Handlers & Calculations**:
   - Utilizes `useCallback` for data fetchers and `useMemo` for filtering datasets, chart configs, and KPI aggregations to avoid wasteful re-renders.

---

## 6. Security & Session Telemetry

- **Simulated JWT Authentication**: Auth payloads are signed with `hexavision_secret_signature` ([jwt.js](file:///d:/hypervision/src/utils/jwt.js)) containing user claims (`id`, `email`, `role`, `exp`).
- **Route Access Protection**:
  - `ProtectedRoute.jsx`: Guards dashboard routes; redirects unauthenticated traffic to `/login`.
  - `PublicRoute.jsx`: Prevents logged-in users from accessing `/login` or `/register`, auto-redirecting to `/dashboard`.
- **Session Expiration Guard**: Validates token expiration timestamp on mount and during route navigation.

---

## 7. Project Structure & Directory Organization

```
hypervision/
├── ARCHITECTURE.md       # Enterprise Architecture Blueprint
├── README.md             # Setup, Quick Start & Credentials
├── index.html            # Entry HTML document
├── package.json          # Dependency manifest & scripts
├── vite.config.js        # Vite bundler configuration
└── src/
    ├── assets/           # Static media & image assets
    ├── components/
    │   ├── charts/       # Chart.js visualizers (Line, Bar, Pie, Doughnut)
    │   ├── common/       # UI Primitives (Button, Input, Select, Card, Badge, Avatar, Modal, Logo)
    │   ├── data/         # Data Grid elements (Table, Pagination, Search)
    │   ├── feedback/     # Error Boundary & Loader components
    │   └── layout/       # Navigation Shells (Navbar, Sidebar, Footer)
    ├── constants/        # System endpoints, mock data, and chart configs
    ├── context/          # Global AuthContext & ThemeContext
    ├── hooks/            # Custom hooks (useTableState, useFetch, useWindowSize, useDebounce)
    ├── layouts/          # DashboardLayout & AuthLayout route wrappers
    ├── pages/            # Page Views (Dashboard, Users, Products, Analytics, Reports, Profile, Settings)
    ├── routes/           # Router Engine (AppRoutes, ProtectedRoute, PublicRoute)
    ├── services/         # Centralized API (api.js) & Persistence Engine (mockApi.js)
    └── utils/            # Helper utilities (formatters, csvExport, storage, jwt)
```
