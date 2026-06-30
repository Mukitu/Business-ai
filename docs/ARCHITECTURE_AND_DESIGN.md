# AI Business Operating System (AI Business OS)
## System Architecture & UI/UX Product Design Specification

This master specification documents the complete structural blueprints, technical architecture, and visual design layouts for **AI Business OS**, a localized, production-ready SaaS suite designed specifically to empower Bangladeshi SMEs, Facebook Commerce (F-Commerce) sellers, shop owners, and freelancers.

---

## Part 1: Comprehensive System Architecture

### 1. Product Vision
To democratize enterprise-grade intelligence for over 7.8 million cottage, micro, small, and medium enterprises (CMSMEs) in Bangladesh. By transforming complex operations into a frictionless, unified dashboard powered by specialized AI Agents, businesses can scale local marketing, automate sales scripts, gain deep financial insights, and obtain 24/7 business coaching customized for the local market context (cultural nuances, language, bKash/Nagad integrations, and bdapps infrastructure).

### 2. User Personas
*   **Persona A: "Sultana, F-Commerce Fashion Seller" (Dhaka)**
    *   *Need*: Needs constant social media captions, product mockups, and customer reply scripts in Romanized Bangla (Banglish) and pure Bangla to manage 100+ daily Facebook inbox queries.
    *   *Frustration*: Spends 6 hours a day manually replying to comments and writing repetitive marketing copy instead of managing inventory.
*   **Persona B: "Kamal, Corner Shop Owner (Mudikhana)" (Chittagong)**
    *   *Need*: Simplified analytics to track daily sales, project weekly inventory, and identify cash flow bottlenecks.
    *   *Frustration*: Traditional ERPs or accounting software are too expensive, complex, and require desktop machines.
*   **Persona C: "Abrar, Tech Freelancer / Agency Owner" (Sylhet)**
    *   *Need*: Highly polished proposals, legal agreements, and direct client invoice tracking templates.
    *   *Frustration*: Lacks formal business background; struggles to price services competitively and handle client negotiations.

### 3. Problems Being Solved
1.  **The Communication Gap**: Local businesses lack dedicated copywriters or customer support staff, leading to high response latency and lost conversions on platforms like Facebook and WhatsApp.
2.  **No Practical Data Analytics**: Small shop owners cannot afford complex BI tools; they manage inventory based on gut feeling, leading to capital lock-up.
3.  **Lack of Specialized Mentorship**: Business courses or agency consultants are prohibitively expensive for early-stage entrepreneurs in Bangladesh.
4.  **Complex Subscription Barriers**: Global SaaS tools require international credit cards. AI Business OS bypasses this by leveraging local mobile carrier billing via the **bdapps Subscription API** (bKash, Nagad, Airtime Balance).

### 4. Complete User Journey
1.  **Discovery**: High-performance, SEO-optimized landing page loads. User reads testimonials from local merchants and views a demonstration video of specialized AI Agents.
2.  **Subscription Trigger**: User clicks "Subscribe for ৳5/day" or similar plans.
3.  **SMS OTP Verification**: Redirected to bdapps carrier verification (or native in-app input) to authorize charges directly on their mobile balance or digital wallet.
4.  **Onboarding**: 3-step high-fidelity wizard captures Business Name, Industry/Category, Main Goals (e.g., "Generate Leads", "Track Expenses"), and Target Audience.
5.  **Dashboard Entry**: Unlocked core dashboard featuring localized health scores, daily action plans, and quick-access AI Agent modules.
6.  **Daily Operations**: Daily task updates, creation of marketing materials, chatting with the Business Coach, and reviewing cash flow charts.

### 5. Core Features
*   **Specialized AI Agents**: Dedicated chat environments pre-prompted and fine-tuned for specialized business domains.
*   **Dynamic Task Planner**: Auto-generates weekly milestones based on business goals and maps them to simple, checkable daily checklists.
*   **Responsive Localized Chat**: Supports English, pure Bangla, and Romanized Bangla (Banglish) with fast streaming.
*   **Local PDF Exporter**: Direct generation of customized business invoice templates, social media flyers, and formal marketing copy.

### 6. Premium Features
*   **Business Coach AI (Elite)**: Deep-dive business diagnostics, custom strategy generator, and real-time SWOT analysis.
*   **Advanced Analytics Engine**: Financial projection modeling, localized customer behavior insights, and auto-generated monthly financial statements.
*   **Meta Business Automated Copy**: Instant conversion of standard product briefs into highly engaging Facebook/Instagram ads complete with localized emojis, call-to-actions, and structural hooks.

### 7. Free vs. Premium Comparison

| Feature | Free Tier | Premium Tier (bdapps Subscription Required) |
| :--- | :--- | :--- |
| **AI Agents Available** | General Chat Agent | General Coach, Marketing Agent, Sales Agent, Analytics Agent |
| **Daily Message Limit** | 5 messages / day | Unlimited high-speed premium tokens |
| **Analytics Dashboard** | Basic transaction list | Dynamic interactive Recharts visualizers, forecasting, PDF export |
| **Task Planner** | Manual checklists | Auto-generated custom schedules by AI |
| **Support** | Standard Email support | Priority 24/7 localized support WhatsApp channel |

### 8. Subscription Flow (bdapps Integration)
```
Landing Page (Web/App)
      │
      ▼
Click "Subscribe for Premium" (Trigger bdapps API)
      │
      ▼
Check Current Network (Carrier Connection / Wifi)
      │
      ├─► [On Wi-Fi / Alternate] ──► Input Mobile Number ──► Receive SMS OTP ──► Verify OTP
      │
      └─► [On Carrier Data] ───────► Automatic Direct Carrier Billing (DCB) Authorization
      │
      ▼
Callback URL / Webhook Handled on Server
      │
      ▼
Update User Profile Meta (subscriptionStatus: "active", expiresAt: TIMESTAMP)
      │
      ▼
Grant Full Client Access to Specialized AI Routes
```

### 9. Landing Page Structure
*   **Global Navigation**: Logo, Features Link, Pricing Link, FAQ Link, "Login / Register" Button, and primary call-to-action "Subscribe ৳5/Day".
*   **Hero Section**: Bold typographic heading ("The 10-person expert team your business deserves, for the price of a cup of tea"), dynamic live preview screenshot with slick animations, and immediate Mobile Number Subscription Input.
*   **Feature Grid (Bento Style)**: Showcasing real-world use cases (e.g., Kamal generating an invoice, Sultana generating a 10-item social post in seconds).
*   **Why Choose Us (Local Edge)**: Emphasizing Bangla language accuracy, mobile-optimized experience, no credit cards required, and offline-first capabilities.
*   **Testimonial Slider**: Real stories of online shop owners from Dhaka, Chittagong, and Sylhet.
*   **FAQ (Accordion)**: Transparent info regarding billing, canceling anytime via SMS, and data privacy.
*   **Pricing Cards**: High-impact visualization of daily vs. monthly plans.
*   **Footer**: Quick links, regulatory disclosures (approved by bdapps/Robi/Airtel), and developer credits.

### 10. Authentication Flow
*   **Identifier**: Mobile Number (Primary) for local convenience.
*   **Mechanism**: Passwordless OTP login.
*   **Backup**: Google Sign-in / Email password options for desktop SaaS parity.
*   **Persistence**: Secure local token caching with automatic silent refresh.

### 11. Dashboard Layout
*   **Desktop Grid**:
    *   *Left Rail*: Dynamic navigation sidebar (collapsible).
    *   *Top Header*: Live system notifications, business selector dropdown, and profile details.
    *   *Main View Area*: 3-column layout (Left: Business health indicator & dynamic Recharts charts; Center: Recent AI Chats & Daily task checklist; Right: Quick-action widgets for specialized AI generator tasks).
*   **Mobile Grid**:
    *   *Bottom Navigation Bar* for high thumb-reach.
    *   *Unified vertical stream* with horizontal sliders for AI quick actions and recent items.

### 12. Navigation Structure
```
App Root
 │
 ├── Landing Screen (Unauthorized / Logged Out)
 ├── Auth Screen (Login, Signup, OTP)
 └── Main Core Shell (Authenticated)
      ├── Bottom / Side Nav Bar
      │    ├── Dashboard (Home)
      │    ├── Specialized Agents Hub (Chat, Marketing, Sales, Coach)
      │    ├── Analytics (Revenue & Inventory)
      │    └── Settings (Profile, Billing, bdapps Status)
      └── Nested Views
           ├── Active Chat Session
           └── Document Exporter Preview
```

### 13. AI Modules
1.  **Marketing AI**: Generates targeted Facebook campaigns, SMS marketing sequences, and custom-styled promotional flyers.
2.  **Sales AI**: Handles cold outreach scripts, handles common objections in negotiation, and writes personalized bKash follow-ups.
3.  **Customer Support AI**: Acts as an operator script simulator, training merchants on how to handle difficult buyers.
4.  **Content AI**: Generates blogs, newsletter entries, and SEO meta tags optimized for Bangladeshi audiences.
5.  **Business Analytics AI**: Decodes numerical transaction records into understandable insights (e.g., "Your cost of goods is rising 12% faster than revenue").
6.  **Finance AI**: Automated invoice creation, tax estimation structures for local NBR guidelines, and micro-loan readiness assessments.
7.  **Business Coach AI**: 24/7 mentor offering localized strategic guidance, growth frameworks, and crisis mitigation plans.

### 14. Database Architecture (Firestore Blueprint)
*   **Collection: `users`**
    *   `uid`: String (Primary Key)
    *   `phone`: String
    *   `email`: String
    *   `businessName`: String
    *   `industry`: String
    *   `createdAt`: Timestamp
    *   `subscriptionStatus`: String ("inactive" | "active" | "pending")
    *   `expiresAt`: Timestamp
*   **Collection: `chats`**
    *   `id`: String
    *   `userId`: String (Indexed)
    *   `agentType`: String ("coach" | "marketing" | "sales" | "analytics")
    *   `title`: String
    *   `updatedAt`: Timestamp
*   **Collection: `messages` (Sub-collection of `chats`)**
    *   `id`: String
    *   `role`: String ("user" | "model")
    *   `text`: String
    *   `timestamp`: Timestamp
*   **Collection: `tasks`**
    *   `id`: String
    *   `userId`: String
    *   `title`: String
    *   `isCompleted`: Boolean
    *   `dueDate`: Timestamp
    *   `priority`: String ("low" | "medium" | "high")

### 15. Backend Architecture
*   **Runtime**: Node.js/Express configured on port 3000 behind Cloud Run proxy.
*   **Framework**: Express with TypeScript, utilizing native ES module resolution via bundled `dist/server.cjs` for high performance.
*   **Static Assets**: Bundled React/Vite served statically from `/dist` on production.
*   **Routing**: Clean separation of `/api/auth`, `/api/subscription/bdapps`, and `/api/ai/*` routes.

### 16. API Architecture
*   `POST /api/auth/login-request`: Takes phone number, triggers OTP sending logic.
*   `POST /api/auth/verify-otp`: Validates OTP code, returns JWT access token.
*   `POST /api/subscription/bdapps/callback`: Handle webhooks from Robi/Airtel/bdapps notifying the application of user charge status.
*   `POST /api/ai/agent-chat`: Process chat payloads, streams token responses from Gemini SDK using server-side keys.
*   `GET /api/dashboard/health-metrics`: Calculated aggregate of user task performance, cash flow, and system recommendation points.

### 17. AI Service Layer
Uses the modern `@google/genai` TypeScript SDK server-side:
*   **Client Initialization**: Lazy-loaded inside endpoint handlers to prevent crash loops on missing keys.
*   **System Prompt Orchestration**: Custom-tailored system instructions based on the selected `agentType` (e.g. inject local market rules for the Sales Agent, syntax constraints for the Document Agent).
*   **Context Compression**: Truncates and formats older message histories dynamically before model input to fit within context envelopes while minimizing token cost.

### 18. State Management Architecture
*   **Pattern**: Single Source of Truth with unidirectional data flow.
*   **Mechanism**: Custom React Context Providers paired with optimized local hooks, separating state concerns (Auth, Chat, Tasks, Billing) cleanly.
*   **Performance Optimization**: Memoized select-selectors to eliminate extraneous component re-renders.

### 19. Folder Structure
```
/
├── /docs                       # Technical specification documentation
├── /src
│    ├── /components            # Atomic design elements (buttons, cards, inputs)
│    ├── /contexts              # State management providers (AuthContext, ChatContext)
│    ├── /views                 # Core screens and dynamic page components
│    ├── /services              # API integration clients (AI client, backend API fetchers)
│    ├── /types                 # Shared TypeScript interfaces & enums
│    ├── App.tsx                # Client entry-point router
│    ├── index.css              # Global styles & Tailwind variables
│    └── main.tsx               # DOM mounter
├── .env.example                # Structured template for keys
├── server.ts                   # Compliant Express backend entry point
├── package.json                # Project dependencies and script declarations
└── tsconfig.json               # Type-safe compilation instructions
```

### 20. Clean Architecture Layers
1.  **Data Layer**: Contains API fetch calls, Firestore integration schemas, and local caches (local storage utilities).
2.  **Domain Layer (Repository)**: Abstracts authentication mechanisms and AI data fetching interfaces behind clean definitions, decoupling framework logic.
3.  **Presentation Layer**: Pure UI Views, Atomic Components, Responsive Layout Shells, and visual animation files.

### 21. Security Architecture
*   **No Client API Keys**: No Gemini, third-party, or DB secret keys ever reach the client browser.
*   **JWT Authorization**: All secured API requests to `/api/ai/*` and `/api/dashboard/*` require a verified JWT bearer token in headers.
*   **Input Sanitization**: Server-side payload validation using robust schema rules to neutralize injection attacks.

### 22. Error Handling Strategy
*   **Error Boundaries**: High-level visual catch boundaries prevent total app crash.
*   **Server Fail-safes**: Express routes wrapped in standard try-catch blocks returning consistent `{ success: false, error: "Friendly message" }` JSON structures.
*   **AI Fallbacks**: Gracefully notifies user when token limits are reached or models return empty outputs, suggesting structured retries.

### 23. Offline Strategy
*   **Data Resiliency**: User inputs to chats and forms are updated in localized memory immediately.
*   **Queue Mechanics**: If connection drops, task updates are queued locally and automatically pushed to the cloud once network connectivity is re-established.

### 24. Caching Strategy
*   **State Caching**: Holds core user configurations, dashboard metric aggregates, and recent chats directly in persistent `localStorage`.
*   **Asset Cache**: Native Vite assets compiled with immutable hashing strategies for long-term client-side browser caching.

### 25. Scalability Plan
*   **Stateless Server**: The Express API layer runs with zero local session storage, allowing immediate horizontal scaling across multiple Cloud Run instances.
*   **Read-Optimized DB**: Firestore index mappings engineered specifically to handle millions of concurrent documents under low latency.

### 26. Deployment Plan
*   **Client & Server**: Bundled and deployed as a single optimized Docker container on Google Cloud Run.
*   **Static Distribution**: Integrated CDN layer for super-fast asset delivery directly to local ISP backbones in Bangladesh.

### 27. Future Roadmap
*   **Phase 1**: Release specialized AI Agents and core Task Planner. Integrate bdapps API billing directly.
*   **Phase 2**: Add offline-first PDF invoice generated templates. Add customized local language visual social generators.
*   **Phase 3**: Launch direct integration with Facebook Graph API for automated chat replies.

---

## Part 2: High-Fidelity UI/UX & Product Design

### 1. Splash Screen
*   **Purpose**: Immediate load feedback, presenting a premium, polished brand entrance.
*   **Components**: Clean, minimalist vector icon, glowing background orb, dynamic micro-animated loading indicator, and subtle branding text "AI Business OS for CMSMEs".
*   **Layout**: Balanced, absolute screen-centered grid with generous negative space.
*   **Buttons**: None.
*   **Navigation**: Dynamic timed auto-transition to Onboarding or Dashboard depending on auth tokens in local memory.
*   **User Interaction**: Highly responsive loading indicators that animate seamlessly.
*   **Empty State**: Not applicable.
*   **Loading State**: Spinning localized loader or glowing pulse animation.
*   **Error State**: Standard fall-back network error warning toast with manual Retry button if cache fails.
*   **Success State**: Elegant fade-out to Welcome/Onboarding screen.

### 2. Onboarding Screens (3 Slides)
*   **Purpose**: Introduce key business value propositions and capture business profile metadata.
*   **Components**: Dynamic illustrative cards, slider status bars, input forms (Business Name, Industry selection, primary operational challenge).
*   **Layout**: Centered-container deck layout with side-to-side transitions.
*   **Buttons**: "Next", "Back", "Skip", and "Launch Application".
*   **Navigation**: Incremental slide transitions; last slide routes directly to Dashboard or Auth Screen.
*   **User Interaction**: Highly responsive selection buttons with visual hover states and smooth ripple effects.
*   **Empty State**: Inputs default to smart placeholders (e.g., "e.g., Sultana's Boutique").
*   **Loading State**: Instant visual saving indicator when transitioning settings.
*   **Error State**: Local validation banners highlighting empty fields.
*   **Success State**: Smooth transition to the dashboard.

### 3. Welcome Screen
*   **Purpose**: Transition the user between basic onboarding and system registration.
*   **Components**: Bold, modern logo, tagline ("The operating system for your business"), key summaries.
*   **Layout**: Centered typographic presentation over an ambient soft grey gradient background.
*   **Buttons**: "Get Started (Subscribe)", "Log In (Existing Users)".
*   **Navigation**: Redirection to Registration or Login pages.
*   **User Interaction**: Interactive button hover animations.
*   **Empty State** / **Loading State** / **Error State**: Elegant fallback layout.
*   **Success State**: Instant routing transitions.

### 4. Landing Page
*   **Purpose**: Explain the system, drive conversion, capture SEO, and display clear, localized monetization structures.
*   **Components**: Hero banner, Features Showcase, Benefits Breakdown, Customer Testimonials, Pricing matrix, FAQ Accordion.
*   **Layout**: Desktop fluid modular stack, responsive to mobile browsers.
*   **Buttons**: "Start Free Trial", "Subscribe ৳5/Day", "Talk to Support".
*   **Navigation**: Scroll-to anchors; direct redirect paths to Registration and Auth.
*   **User Interaction**: Expanding accordions, sliding testimonials, hover states on pricing tiers.
*   **Empty State** / **Loading State** / **Error State**: Optimized fallback static screens.
*   **Success State**: Standard success toast on newsletter signup or form submission.

### 5. Pricing Screen
*   **Purpose**: Clear cost transparency, highlighting value and direct local payment modes.
*   **Components**: High-impact comparison tables, carrier icons (Robi, Airtel, Teletalk), refund policies, pricing cards.
*   **Layout**: Side-by-side bento layout on desktop; vertical stack on mobile.
*   **Buttons**: "Subscribe Daily (৳5)", "Subscribe Weekly (৳25)", "Subscribe Monthly (৳100)".
*   **Navigation**: Redirects to Subscription Screen with selected plan context.
*   **User Interaction**: Interactive toggle between Daily and Monthly billing displays.
*   **Empty State** / **Loading State** / **Error State**: Adaptive network status updates.
*   **Success State**: Redirection to transaction success views.

### 6. Subscription Screen (bdapps Portal)
*   **Purpose**: Secure subscription authorization with precise compliance steps.
*   **Components**: Input field for Carrier Phone Number, carrier logo selectors, detailed billing schedule, OTP input panel.
*   **Layout**: Centered secure form panel with visual Trust Icons.
*   **Buttons**: "Confirm & Pay via Carrier Balance", "Verify OTP", "Go Back".
*   **Navigation**: Handles external bdapps redirect callbacks and updates the Auth context state.
*   **User Interaction**: SMS delivery countdown timer, automatic formatting of mobile numbers.
*   **Empty State**: Defaults to standard user number if authenticated.
*   **Loading State**: Displays loading indicators with text: "Contacting Carrier Systems...".
*   **Error State**: High-visibility warning alert indicating billing failure (e.g., "Insufficient balance. Recharge and retry").
*   **Success State**: Success banner with glowing visual checkmark; triggers immediate route transition to Dashboard.

### 7. Login Screen
*   **Purpose**: Direct secure entry pathway for registered business owners.
*   **Components**: Email/Phone inputs, Password fields, alternative social authentication buttons.
*   **Layout**: Minimalist split screen with high-contrast imagery on the left, inputs on the right.
*   **Buttons**: "Log In", "Create Account", "Forgot Password?".
*   **Navigation**: Links to Signup or OTP flows.
*   **User Interaction**: Interactive form fields with live validation.
*   **Empty State** / **Loading State** / **Error State** / **Success State**: Premium standard responses.

### 8. Registration Screen
*   **Purpose**: Create new accounts and capture initial profile criteria.
*   **Components**: Comprehensive form fields, Terms of Service check, password strength indicators.
*   **Layout**: Unified column with scrolling scrollbars.
*   **Buttons**: "Register", "Log in instead".
*   **Navigation**: Transitions to OTP Verification.
*   **User Interaction** / **States**: Interactive checklists with instant verification.

### 9. OTP Verification Screen
*   **Purpose**: Verification of mobile identity for billing security.
*   **Components**: 6-digit number sequence grid, resend timer, action status.
*   **Layout**: Centered panel with high-contrast text.
*   **Buttons**: "Verify", "Resend Code".
*   **Navigation** / **User Interaction**: Auto-focus next field input, auto-submit when full.

### 10. Home Dashboard Screen
*   **Purpose**: The central workspace hub of the business operating system.
*   **Components**: Personalized merchant greeting, KPI metrics panel (daily conversion rate, cash balance), Business Health Gauge, Specialized AI Module buttons, Recent Activity, AI Recommendation banner.
*   **Layout**: Rich desktop bento grid, collapsing into highly optimized vertical scrolls on mobile screens.
*   **Buttons**: "Start New AI Chat", "Create Invoice", "Generate Marketing Campaign".
*   **Navigation**: Main router node links to all system subsystems.
*   **User Interaction**: Interactive charts, metric modal pop-ups, dynamic action drawers.
*   **Empty State**: Custom guides to direct the user to set up their first task or generate their first post.
*   **Loading State**: High-fidelity skeleton screens mimicking card bounds.
*   **Error State**: Banner alert with manual reload option.
*   **Success State**: Flash banners on operational task completions.

### 11. AI Chat Screen
*   **Purpose**: Real-time interface for custom interactions with business agents.
*   **Components**: Multi-agent selector top rail, message stream container, rich attachment drawer, streaming input panel.
*   **Layout**: Sidebar list with split chat pane layout.
*   **Buttons**: "Send", "Attach Brief", "Export Chat to Docs".
*   **Navigation**: Quick jump to other business agents or back to dashboard.
*   **User Interaction**: Smooth auto-scroll to bottom, streaming visual output indicators.
*   **Empty State**: Prompt starters styled as floating action tags (e.g., "Generate a Facebook post for a Eid Sale").
*   **Loading State**: Animated typing or pulsate orb states.
*   **Error State**: Red exclamation line alerts with inline retry buttons.
*   **Success State**: Elegant markdown formatting with styled content blocks.

### 12. AI Business Coach Screen
*   **Purpose**: Strategy formulation and detailed coaching logs.
*   **Components**: SWOT analysis charts, business plan generator forms, coaching transcripts.
*   **Layout**: Full-width split page with left side control deck and right side strategizing whiteboard.
*   **Buttons**: "Generate SWOT Plan", "Download Action Plan PDF".
*   **User Interaction** / **States**: Premium data entry states and high-performance layout streams.

### 13. Marketing AI Screen
*   **Purpose**: Create campaigns, plan Facebook posts, and design text promos.
*   **Components**: Input parameters (Product type, Mood, Target city), Output visualizer card, Copy-to-clipboard widget.
*   **Layout**: Split screen (Left: Parameter inputs; Right: Live preview canvas).
*   **Buttons**: "Generate Campaign", "Copy Text", "Share to Facebook".
*   **User Interaction** / **States**: Seamless transitions between form submission and content output rendering.

### 14. Sales AI Screen
*   **Purpose**: Objection handling scripts and personalized client follow-up sequences.
*   **Components**: Objections database inputs, negotiation scripts panel, exporter widgets.
*   **Layout**: Structured tabs showing different sales contexts.
*   **Buttons**: "Generate Script", "Copy Objection Handler".

### 15. Content Generator Screen
*   **Purpose**: Localized blog posts, SMS scripts, and landing copy.
*   **Components**: Rich-text preview screens, formatting toggles, prompt suggestions.
*   **Layout**: Word-processor style clean sheet container.
*   **Buttons**: "Create Copy", "Format with AI", "Export to PDF".

### 16. Analytics Dashboard Screen
*   **Purpose**: Visual transaction records and localized behavioral trends.
*   **Components**: Revenue line graphs, Customer retention charts, cost breakdown tables, PDF generator widgets.
*   **Layout**: Structured bento panels styled with deep charcoal tones.
*   **Buttons**: "Generate PDF Statement", "Filter by Date Range".

### 17. Task Planner Screen
*   **Purpose**: Dynamic task list tracking and milestone scheduling.
*   **Components**: Interactive checklist blocks, priority labels, task entry modals.
*   **Layout**: Clean kanban-like lanes or minimal vertical check streams.
*   **Buttons**: "Add Custom Task", "Generate Tasks by AI".

### 18. Notifications Screen
*   **Purpose**: System logs, carrier renewal updates, and strategic tips.
*   **Components**: Dynamic message lists, filter chips, action links.
*   **Layout**: Minimal vertical timeline feed.
*   **Buttons**: "Mark all Read", "Clear History".

### 19. Profile Screen
*   **Purpose**: View and edit basic user parameters and business configurations.
*   **Components**: Profile photo/avatar upload, business metadata forms, industry categorization cards.
*   **Layout**: Centered settings column.
*   **Buttons**: "Save Changes", "Change Password".

### 20. Settings Screen
*   **Purpose**: Complete system customization and developer keys integrations.
*   **Components**: Toggle controls (Language, Dark mode), developer API credentials forms.
*   **Layout**: Double column layout containing localized control sliders.
*   **Buttons**: "Save Global Settings", "Restore Defaults".

### 21. Subscription Management Screen
*   **Purpose**: Self-service billing audits and carrier contract states.
*   **Components**: Live billing indicators, billing history rows, plan modifiers.
*   **Layout**: Clean card layout highlighting current operational tier.
*   **Buttons**: "Cancel Subscription", "Change to Monthly Plan".

### 22. Help & Support Screen
*   **Purpose**: Self-help knowledgebase and direct human support pathways.
*   **Components**: Search bar, accordion FAQ tiles, direct support buttons.
*   **Layout**: Categorized grid of support articles.
*   **Buttons**: "Open WhatsApp Ticket", "Search Articles".

### 23. Feedback Screen
*   **Purpose**: Solicit user evaluation and direct improvement recommendations.
*   **Components**: 5-star ranking vectors, text inputs, user concern checkboxes.
*   **Layout**: Compact centered dialog block.
*   **Buttons**: "Submit Feedback", "Dismiss".

### 24. Error Screens (System Errors)
*   **Purpose**: Friendly, clear notification of localized application exceptions.
*   **Components**: Custom modern vector illustrations, error descriptions, action buttons.
*   **Layout**: Large centered layout with deep, clear warnings.
*   **Buttons**: "Reload Application", "Report Issue".

### 25. Empty State Screens
*   **Purpose**: Encourage active system usage when data is empty.
*   **Components**: Illustrative markers, introductory instructions, start guides.
*   **Layout**: Minimalist page-centered grid.
*   **Buttons**: "Get Started", "Import Data".

### 26. Loading Screens
*   **Purpose**: Buffer latency transitions with modern visual elements.
*   **Components**: Spinners, skeleton layout grids, custom status tickers.
*   **Layout**: Matching page bounds.

### 27. Offline Screen
*   **Purpose**: Graceful notice of connection loss.
*   **Components**: Visual warning indicators, instructions for re-establishing connection.
*   **Layout**: Absolute centered box.
*   **Buttons**: "Check Connection", "Run Offline Mode".

### 28. 404 Screen
*   **Purpose**: Guide users back when paths do not exist.
*   **Components**: Bold styling, redirection pointers.
*   **Layout**: Centered typography pairing.
*   **Buttons**: "Return to Dashboard".

### 29. Update Available Screen
*   **Purpose**: Prompt immediate package refresh.
*   **Components**: Update change lists, priority indicators.
*   **Layout**: Actionable modal overlay.
*   **Buttons**: "Update Now", "Later".

30. **Logout Screen**
*   **Purpose**: Safe termination of session credentials.
*   **Components**: Farewell message, security statements.
*   **Layout**: Absolute centered modal with slow background blur.
*   **Buttons**: "Log Out", "Stay Signed In".

---

## Part 3: Visual Design & Theme Guidelines

### Theme: "Metropolitan Slate" (Tailwind CSS 4.0 Standard)
*   **Base Canvas Light**: Background: `#FAFAFA` | Core Cards: `#FFFFFF` | Text: `#18181B` (Slate 900)
*   **Base Canvas Dark**: Background: `#09090B` (Slate 950) | Core Cards: `#18181B` (Slate 900) | Text: `#F4F4F5` (Slate 100)
*   **Accents**: Primary: `#2563EB` (Blue 600) | Secondary: `#10B981` (Emerald 500) | Highlight: `#F59E0B` (Amber 500)
*   **Typography**:
    *   *Display / Headers*: "Inter", ui-sans-serif, bold, tight tracking.
    *   *Code / Meta*: "JetBrains Mono", ui-monospace.

---

## Part 4: Technical Project Roadmap

### Stage 1: Core Foundation (Next Action)
*   Initialize TypeScript file configurations and create all shared type files.
*   Set up state provider contexts (`AuthContext`, `ChatContext`, `TaskContext`).
*   Verify dev environment is responsive and operational.

### Stage 2: Express Server & API Groundwork
*   Configure Express server route patterns (`/api/auth`, `/api/subscription`, `/api/ai`).
*   Establish server-side Gemini SDK interactions using secure environment variables.

### Stage 3: High-Fidelity Views Development
*   Implement Landing Page, Login, and Onboarding screens.
*   Build the Core Dashboard Shell with live charts and lists.
*   Implement the Unified Chat experience.

### Stage 4: Subsystem & Exporters Polish
*   Integrate Task Planner and Analytics views.
*   Implement document generators and offline queue managers.
*   Perform full application verification under linting and compiling commands.

---
*Specification End. Prepared for implementation.*
