# Technical Architecture Specification: AI Business Operating System (AI Business OS)

This document establishes the detailed production-ready technical architecture, folder organization, data schemas, API routes, and integration patterns for the **AI Business OS** SaaS platform. 

---

## 1. Folder Structure (Next.js 15 App Router Style)

To ensure high modularity, scalability, and adherence to Clean Architecture principles, the repository is organized using a **Feature-First / Domain-Driven** directory structure:

```
/
├── /docs                         # Technical specifications and documentation
├── /public                       # Static assets (logos, illustrations)
├── /src
│    ├── /app                     # Next.js 15 App Router pages & server routes
│    │    ├── (marketing)         # Landing page, pricing, and FAQ routes
│    │    │    ├── page.tsx
│    │    │    └── pricing/page.tsx
│    │    ├── (auth)              # Passwordless OTP, register, login routes
│    │    │    ├── login/page.tsx
│    │    │    └── register/page.tsx
│    │    ├── (dashboard)         # Logged-in admin and merchant dashboard views
│    │    │    ├── dashboard/page.tsx
│    │    │    ├── dashboard/coach/page.tsx
│    │    │    ├── dashboard/marketing/page.tsx
│    │    │    ├── dashboard/sales/page.tsx
│    │    │    ├── dashboard/tasks/page.tsx
│    │    │    └── dashboard/settings/page.tsx
│    │    ├── /api                # Secured API endpoints
│    │    │    ├── auth/route.ts
│    │    │    ├── subscription/route.ts
│    │    │    └── ai/chat/route.ts
│    │    ├── layout.tsx
│    │    └── providers.tsx       # State, Theme, and Analytics providers
│    ├── /components              # Shared components (atomic, UI, layouts)
│    │    ├── /ui                 # Primitive shadcn/ui components (buttons, input)
│    │    ├── /layouts            # Header, Sidebar, Footer components
│    │    └── /dashboard          # Dashboard-specific composite components
│    ├── /core                    # Core framework layer
│    │    ├── /config             # Environment, feature flags, constants
│    │    └── /middleware         # Request verification, session checking
│    ├── /domain                  # Domain layer (pure logic, interfaces, types)
│    │    ├── /models             # Domain entities (User, Chat, Subscription)
│    │    ├── /repositories       # Repository interfaces (abstract definitions)
│    │    └── /services           # Domain service definitions (AI, Payment)
│    ├── /data                    # Data layer (implementations, clients)
│    │    ├── /clients            # DB, API, Firebase clients
│    │    ├── /repositories       # Concrete implementation of repository layer
│    │    └── /services           # Concrete AI providers and Payment APIs
│    └── /hooks                   # Custom React context hooks (useAuth, useChat)
├── .env.example                  # Environment configuration template
├── firestore.rules               # Highly secure Firestore access rules
├── package.json                  # Managed app dependencies
├── tailwind.config.ts            # Visual themes and responsive classes
└── tsconfig.json                 # Strict type safety setup
```

---

## 2. Component Structure

We employ an **Atomic & Composite Component Architecture** to prevent file bloat and promote maximum reuse:

1.  **Primitives (`src/components/ui`)**: Highly performant, unstyled or Tailwind-styled interactive components controlled via shadcn/ui.
2.  **Slices (`src/components/layouts`)**: Structural shells such as the collapsible `Sidebar`, context-sensitive `Header`, and floating quick-action `DashboardDrawer`.
3.  **Containers (`src/components/dashboard`)**: State-connected components that bind logical streams (e.g. `ChatWindow` containing `MessageBubble`, `ChatInput`, and `AgentSelector`).

---

## 3. App Router Structure

The App Router handles both server-side rendered layouts and high-speed client-interactive client panels:

```
/src/app
│
├── (marketing)
│    ├── page.tsx                             # Premium Landing Page with CTA
│    ├── pricing/page.tsx                     # Tier comparison & local payment cards
│    └── layout.tsx                           # Global header and marketing footer
│
├── (auth)
│    ├── login/page.tsx                       # OTP & Phone identifier authentication
│    ├── register/page.tsx                    # Catch business metadata (Onboarding)
│    └── layout.tsx                           # Centered authorization panels
│
└── (dashboard)
     ├── dashboard/page.tsx                   # Aggregated merchant workspace
     ├── dashboard/coach/page.tsx             # Interactive Business Coach Agent
     ├── dashboard/marketing/page.tsx         # Ad copy and content generator screen
     ├── dashboard/sales/page.tsx             # Script creator & Objection handlers
     ├── dashboard/tasks/page.tsx             # Strategic AI-generated checklist
     ├── dashboard/settings/page.tsx          # Carrier billing audit & user settings
     └── layout.tsx                           # Collapsible left sidebar shell
```

---

## 4. Firebase Collections

The system models its entities in **Cloud Firestore** using an optimized hybrid model designed for speed, low query counts, and structured nested updates.

```
/users (Collection)
  └─ [uid] (Document)
       ├─ /business_profiles (Sub-collection)
       │    └─ [profileId] (Document)
       ├─ /tasks (Sub-collection)
       │    └─ [taskId] (Document)
       ├─ /notifications (Sub-collection)
       │    └─ [notificationId] (Document)
       └─ /settings (Sub-collection)
            └─ [settingId] (Document)

/subscriptions (Collection)
  └─ [subscriptionId] (Document)

/chat_history (Collection)
  └─ [chatId] (Document)
       └─ /messages (Sub-collection)
            └─ [messageId] (Document)

/ai_sessions (Collection)
  └─ [sessionId] (Document)

/feedback (Collection)
  └─ [feedbackId] (Document)

/analytics (Collection)
  └─ [analyticsId] (Document)

/admin_logs (Collection)
  └─ [logId] (Document)
```

---

## 5. Firestore Database Schema

### Users Collection (`/users/{uid}`)
```typescript
interface UserDocument {
  uid: string;
  phone: string;
  email?: string;
  displayName?: string;
  createdAt: FieldValue; // Firestore ServerTimestamp
  updatedAt: FieldValue;
  subscriptionStatus: 'inactive' | 'active' | 'pending';
  currentSubscriptionId?: string;
}
```

### Business Profiles Collection (`/users/{uid}/business_profiles/{profileId}`)
```typescript
interface BusinessProfileDocument {
  id: string;
  userId: string;
  businessName: string;
  industry: string;
  targetAudience: string;
  mainGoals: string[];
  monthlyRevenueEstimate?: number;
  description: string;
  createdAt: FieldValue;
}
```

### Subscriptions Collection (`/subscriptions/{subscriptionId}`)
```typescript
interface SubscriptionDocument {
  id: string; // bdapps subscriptionId or reference
  userId: string;
  phone: string;
  status: 'active' | 'inactive' | 'pending' | 'expired' | 'cancelled';
  planId: 'daily_5taka' | 'weekly_25taka' | 'monthly_100taka';
  amount: number;
  currency: 'BDT';
  startedAt: FieldValue;
  expiresAt: FieldValue;
  lastPaymentDate: FieldValue;
  externalTransactionId?: string;
}
```

### Chat History Collection (`/chat_history/{chatId}`)
```typescript
interface ChatHistoryDocument {
  id: string;
  userId: string;
  agentType: 'coach' | 'marketing' | 'sales' | 'analytics';
  title: string;
  createdAt: FieldValue;
  updatedAt: FieldValue;
}

// Sub-collection: `/chat_history/{chatId}/messages/{messageId}`
interface MessageDocument {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: FieldValue;
}
```

### Tasks Collection (`/users/{uid}/tasks/{taskId}`)
```typescript
interface TaskDocument {
  id: string;
  userId: string;
  title: string;
  description?: string;
  isCompleted: boolean;
  dueDate: FieldValue;
  priority: 'low' | 'medium' | 'high';
  aiGenerated: boolean;
  createdAt: FieldValue;
}
```

---

## 6. Authentication Flow

To optimize local onboarding, a passwordless **OTP-driven workflow** is integrated:

1.  **Request Initiation**: User inputs their carrier mobile number (`+8801...`).
2.  **Verification Code**: The server validates the number, calls bdapps SMS API (or triggers Firebase Phone Auth), and stores a secure OTP session record with expiration.
3.  **OTP Validation**: The client posts the code. The backend verifies the session, instantiates the Firebase Auth User, generates an authorization JWT, and configures secure cookie storage.
4.  **Profile Handshake**: The client loads user metadata and checks subscription status immediately.

---

## 7. User Profile Schema
```typescript
interface UserProfile {
  uid: string;
  businessName: string;
  industryCategory: string;
  geographicRegion: 'Dhaka' | 'Chittagong' | 'Sylhet' | 'Rajshahi' | 'Khulna' | 'Barisal' | 'Rangpur' | 'Mymensingh';
  languagePreference: 'bn' | 'en' | 'banglish';
  avatarUrl?: string;
}
```

---

## 8. AI Chat Schema
The chat model uses a strict system prompting architecture tailored for business domains.
*   **System Prompt Injection**: Based on `agentType`, the controller embeds exact operational guidelines (e.g., instructing the *Marketing AI* to format copy with attention grabbers, regional references, and pricing structure).
*   **Session State**: Keeps reference to current system tokens to evaluate and handle maximum limits per user request context.

---

## 9. AI Memory Schema
To support localized context recall without inflating token payloads:
*   **Entity Extraction**: Stores critical details extracted during conversation (e.g. current product line: "Leather Footwear", pricing: "৳1,200") inside a lightweight nested JSON array in the `/users/{uid}/settings/memory` sub-collection.
*   **Context Window**: Merges the top user details with the last five chat turns dynamically on each invocation.

---

## 10. Subscription Schema
The billing state keeps precise sync with mobile provider callbacks:
```typescript
interface SubscriptionState {
  isActive: boolean;
  renewalDate: Date;
  carrierType: 'Robi' | 'Airtel' | 'Teletalk' | 'Other';
  billingInterval: 'daily' | 'weekly' | 'monthly';
  pendingCancellation: boolean;
}
```

---

## 11. API Route Structure (Next.js 15 App Router API)

All endpoints utilize standard HTTP verbs, strict payload parsing, and return clean JSON structures:

*   `POST /api/auth/otp-request` — Standard payload validations, initiates SMS carrier authentication.
*   `POST /api/auth/otp-verify` — Validates code, configures JWT token, responds with session data.
*   `GET /api/subscription/status` — Retrieves authenticated user's billing status directly from DB.
*   `POST /api/subscription/bdapps/callback` — Pure backend webhook. Listens for bdapps notification payloads and processes adjustments to subscriptions.
*   `POST /api/ai/chat/stream` — Streaming chat proxy. Connects to Groq SDK, checks system authentication, validates subscription status, and pipes tokens dynamically.

---

## 12. Service Layer

The Service Layer coordinates state transitions across boundaries without binding directly to implementation libraries.
*   `AuthService`: Abstract methods for user creation, credential validation, and secure session management.
*   `BillingService`: Coordinates interface calls to the mobile gateway and checks internal subscription parameters.
*   `AIService`: Prepares contexts, processes system prompts, and handles connection pipelines to selected underlying model gateways.

---

## 13. Repository Layer

Decoupled Repository interfaces map Firestore transactions to system domain entities:
*   `UserRepository`: Handles reading and writing `/users` details, updating metadata safely.
*   `ChatRepository`: Records conversation records, streams, and deletes historical transcripts.
*   `TaskRepository`: Standard CRUD methods for strategic checklist collections.

---

## 14. AI Provider Layer (Multi-Provider Strategy)

To enforce strict modularity and prevent vendor lock-in, the system leverages an **Abstract Factory & Adapter Pattern**:

```
                  ┌───────────────────────┐
                  │      AIService        │
                  └───────────┬───────────┘
                              │
               (Interacts via clean interface)
                              │
                              ▼
                  ┌───────────────────────┐
                  │    IAIProviderFactory │
                  └───────────┬───────────┘
                              │
             ┌────────────────┼────────────────┐
             ▼                ▼                ▼
     ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
     │ GroqAdapter  │ │GeminiAdapter │ │OpenAIAdapter │
     └──────┬───────┘ └──────┬───────┘ └──────┬───────┘
            │                │                │
            ▼                ▼                ▼
       (Groq API)      (Gemini SDK)     (OpenAI API)
```

The unified interface is defined as follows:

```typescript
interface IAIProvider {
  generateText(prompt: string, options?: AIAgentOptions): Promise<string>;
  generateStream(prompt: string, options?: AIAgentOptions): Promise<ReadableStream>;
}

interface AIAgentOptions {
  systemPrompt?: string;
  temperature?: number;
  maxTokens?: number;
  conversationHistory?: Array<{ role: string; content: string }>;
}
```

By initializing `GroqAdapter` at launch, we can seamlessly swap the entire platform to `GeminiAdapter`, `OpenAIAdapter`, or `ClaudeAdapter` in the configuration files without changing any UI or route handling code.

---

## 15. Environment Variables

The server checks all secret credentials at boot time, preventing operational execution if key elements are undefined.

```env
# .env.example
# App base config
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Firebase Config (Shared)
NEXT_PUBLIC_FIREBASE_API_KEY=""
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=""
NEXT_PUBLIC_FIREBASE_PROJECT_ID=""
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=""
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=""
NEXT_PUBLIC_FIREBASE_APP_ID=""

# Firebase Admin (Server-only Secrets)
FIREBASE_CLIENT_EMAIL=""
FIREBASE_PRIVATE_KEY=""

# AI Provider Keys (Server-only Secrets)
GROQ_API_KEY=""
GEMINI_API_KEY=""

# bdapps Carrier Payments API (Server-only Secrets)
BDAPPS_APPLICATION_ID=""
BDAPPS_PASSWORD=""
BDAPPS_API_BASE_URL="https://api.bdapps.com"
```

---

## 16. Security Rules

*   **API Execution**: All client calls to custom `/api/*` routes are monitored and filtered using JWT authorization headers.
*   **No Browser Keys**: No server keys (Groq, Gemini, or Firebase Admin) are exposed to client-side bundles.

---

## 17. Firestore Rules (`firestore.rules`)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Helper checks
    function isAuthenticated() {
      return request.auth != null;
    }
    
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }

    // Users rules
    match /users/{userId} {
      allow read, write: if isOwner(userId);
      
      match /business_profiles/{profileId} {
        allow read, write: if isOwner(userId);
      }
      
      match /tasks/{taskId} {
        allow read, write: if isOwner(userId);
      }
      
      match /notifications/{notificationId} {
        allow read, write: if isOwner(userId);
      }
      
      match /settings/{settingId} {
        allow read, write: if isOwner(userId);
      }
    }
    
    // Subscriptions rules (Only Server can write, Owner can read)
    match /subscriptions/{subId} {
      allow read: if isAuthenticated() && resource.data.userId == request.auth.uid;
      allow write: if false; // Deny direct client-side modification
    }

    // Chat History rules
    match /chat_history/{chatId} {
      allow read, write: if isAuthenticated() && resource.data.userId == request.auth.uid;
      
      match /messages/{messageId} {
        allow read, write: if isAuthenticated();
      }
    }
    
    // Feedback rules
    match /feedback/{feedbackId} {
      allow create: if isAuthenticated();
      allow read, update, delete: if false; // Deny client read/delete
    }
  }
}
```

---

## 18. API Security

*   **Header Guard**: Blocks requests lacking properly formatted `Authorization: Bearer <token>` schemas.
*   **Payload Sanitation**: Strictly checks JSON properties to block XSS and malicious injection vectors before hitting core service execution files.

---

## 19. Error Handling

*   **Global Boundary**: Next.js 15 `error.tsx` catches UI failures and displays localized recovery layouts.
*   **Structured API Responses**: All endpoints return standard structured payloads:
```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_FUNDS",
    "message": "আপনার অ্যাকাউন্টে পর্যাপ্ত ব্যালেন্স নেই। অনুগ্রহ করে রিচার্জ করুন।"
  }
}
```

---

## 20. Logging

*   **Winston Core**: Production server routes log execution points with standard severity levels (`info`, `warn`, `error`).
*   **PII Masking**: Automatically strips out complete phone numbers, authentication credentials, and API tokens from execution logs before sending data to tracking platforms.

---

## 21. Rate Limiting

To prevent API abuse and secure system execution costs, rate limiting is applied via Middleware:
*   **Free Route Check**: Limit to 100 landing requests/minute per IP address.
*   **AI Route Limit**: Premium users are allowed up to 45 stream chat invocations/minute, with standard block notifications when rate limits are exceeded.

---

## 22. Middleware (`src/core/middleware.ts`)

```typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('session_token');
  const path = request.nextUrl.pathname;

  // Protect Dashboard paths
  if (path.startsWith('/dashboard')) {
    if (!token) {
      // Redirect to Login if unauthorized
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Prevent accessing Login/Register if already authenticated
  if (path.startsWith('/login') || path.startsWith('/register')) {
    if (token) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}
```

---

## 23. Dashboard Architecture

The dashboard is built on an **Asynchronous Stream-Aggregation Architecture**:
*   On load, the dashboard launches parallel, non-blocking fetch routines for metadata aggregates (KPI metrics, Task list status, user settings).
*   Visual cards load independently using Next.js 15 suspense structures, reducing total perceived latency.

---

## 24. Landing Page Architecture

Designed for maximum performance, SEO indexing, and user conversion:
*   **Static Rendering**: Highly optimized static layout, keeping overall client bundle sizes low.
*   **Dynamic Components**: Interactive elements (collapsible FAQs, pricing toggles) are lazy-loaded to optimize initial load speed.

---

## 25. Admin Dashboard Architecture

Dedicated panel for application oversight, completely isolated from normal user scopes:
*   **Access Control**: Scans user records for security status `role: 'admin'`. Blocks layout rendering if unauthorized.
*   **Metrics View**: Displays global user charts, billing records, carrier connection status indicators, and transaction exception logs.

---

## 26. Future Scalability

*   **Container Scaling**: Built for stateless execution, allowing instant vertical and horizontal auto-scaling on Cloud Run / Vercel container grids.
*   **Redis Caching**: Planned integration for quick context-lookup queues once transaction metrics expand.

---
*Technical Architecture End. Prepared for implementation.*
