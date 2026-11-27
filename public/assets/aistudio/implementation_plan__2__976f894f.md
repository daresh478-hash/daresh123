# JanSahay — Government Schemes in Your Language

A high-contrast, senior-friendly mobile prototype that guides citizens through discovering eligible government welfare schemes, uploading required documents, and tracking applications in Hindi, Tamil, Bengali, Marathi, or English.

---

## User Review & Critical Decisions

> [!IMPORTANT] All key design parameters from Phase 1 have been locked into this plan. Review the confirmed choices below before clicking Proceed.

- **Confirmed Decision 1 — Supported Languages**: Full UI, scheme details, eligibility questions, document checklists, and status timelines translated across **Hindi (`हिन्दी`)**, **Tamil (`தமிழ்`)**, **Bengali (`বাংলা`)**, **Marathi (`मराठी`)**, and **English**.
- **Confirmed Decision 2 — Desktop & Mobile Presentation**: Presented inside an **interactive mobile phone frame on desktop** paired with a companion screen-navigator and Hack4Hack DS-02 design-notes panel (so reviewers can both click through naturally and jump directly to the 4 core screens), while adapting cleanly on real mobile viewports.
- **Confirmed Decision 3 — Visual Direction**: **High-contrast, senior-friendly civic accessibility** featuring extra-large readable typography, $\ge 52\text{px}$ touch targets, AAA-grade text contrast, and optional spoken audio read-aloud for every screen.
- **Confirmed Decision 4 — Eligibility & Document Flow**: **Step-by-step single-question cards** for eligibility followed by an **interactive document upload checklist** with camera/file capture, instant upload preview, and clear completion indicators.

---

## 1. Overview & Core Concept

- **What It Does**: Replaces long, English-only government PDFs and portals with a calm, four-part mobile journey:
  1. **Language-First Welcome & Home**: Immediate native-script language selection (no buried settings menu), plain-language scheme categories, and quick access to existing applications.
  2. **Step-by-Step Eligibility Check**: Four focused, one-question-per-screen cards (Age Group, Occupation/Livelihood, Annual Household Income Band, State/Residence) that match the user to concrete central/state schemes with exact benefit amounts and plain-language rules.
  3. **Guided Document Upload Checklist**: Per-scheme document checklist (e.g., Aadhaar Card, Ration/Income Certificate, Bank Passbook, Land/Age Proof) supporting real local file/photo selection, instant simulated camera snap for quick demoing, upload status feedback, and review before submission.
  4. **Application Status & Timeline Tracker**: Visual milestone tracker showing Submitted, Document Verification, Officer Review, and Benefit Disbursal with exact dates, reference ID, helpline action, and simulated missing-document resolution state.
- **Target Audience / Persona**: First-time smartphone users, rural citizens, and senior citizens (ages 50+) who prefer reading and tapping in their mother tongue with large, unmistakable controls.
- **Key Value**: Cuts form abandonment by breaking complex eligibility rules into 4 simple taps, speaking in the citizen's native script, and giving transparent post-submission tracking.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Language Switch (Always 1 Tap Away)**:
   - On arrival, a prominent native-script language selector (`हिन्दी`, `தமிழ்`, `বাংলা`, `मराठी`, `English`) lets the citizen pick their language in their own script (each button shows the language name in its native script plus a subtle English sub-label).
   - A compact persistent language switcher button in the mobile top bar lets users switch languages at any step without losing form progress or uploaded documents.
2. **Eligibility Check (Guided 4-Card Flow)**:
   - Citizen taps **Check My Eligibility** from Home.
   - Progress indicator shows `Step 1 of 4` cleanly at the top.
   - Each step displays one large, clear question with 3–4 full-width option cards (`min-h-[60px]`) with large selection indicators and a bottom-anchored **Back / Next** action bar.
   - Results screen presents **Eligible Schemes** (e.g., *PM-KISAN*, *Ayushman Bharat*, *Indira Gandhi National Old Age Pension*, *Ujjwala Yojana*, *PM Awas Yojana*) with benefit summary, plain-language "Why you qualify" explanation, and a single **Apply Now** button per scheme.
3. **Document Upload (Guided Checklist + Preview)**:
   - Shows required documents for the chosen scheme (e.g. 3–4 items) with clear text status (`Pending`, `Uploaded`, `Needs Attention`).
   - Tapping any document opens a bottom sheet with three accessible options: **Take Photo (Camera Simulation)**, **Choose File from Phone**, or **Use Sample ID (Demo)** so judges/reviewers can test both real file uploads and one-tap flows.
   - Displays uploaded document preview thumbnail, file size, replace/remove controls, and enables **Review & Submit Application** once required items are ready.
4. **Application Status Screen (Track & Resolve)**:
   - Displays the newly submitted application (plus realistic pre-seeded active/action-needed applications) with a clear Reference Number (e.g., `JS-2026-48219`), scheme name, and current stage.
   - Vertical milestone timeline with explicit status text + icon pairs (never color-only): *Application Received* → *Documents Verified* → *Block Officer Review* → *Direct Bank Transfer*.
   - Includes a **Needs Attention** demo scenario where one blurry document can be re-uploaded directly from the status screen, demonstrating real error recovery.

### Visual Identity & Theme

- **Aesthetic Direction**: **High-Contrast Senior-Friendly Civic Utility** — uncluttered daylight-legible surfaces inspired by modern public-service passbooks and Indian civic signage, avoiding visual noise, decorative badges, or tiny text.
- **Color Palette & Mood (60-30-10 Discipline)**:
  - *60% Neutral Canvas*: Crisp warm-white paper (`#FAFAF7`) on the mobile screen and deep muted slate (`#0F172A`) on the desktop studio backdrop so the phone frame stands out cleanly.
  - *30% Structural Surfaces*: Pure white elevated cards (`#FFFFFF`) with crisp high-contrast borders (`#CBD5E1` / `#1E293B` active borders) and `#111827` primary ink (`>14:1` contrast ratio).
  - *10% Action & Semantic Accents*: Deep Civic Navy (`#0B2545`) for primary buttons, Warm Saffron (`#C2410C` — darkened for WCAG AAA white-text contrast) for active step highlights and attention alerts, and Deep Forest Green (`#0F5132`) for verified/approved milestones.
- **Typography & Hierarchy**:
  - *Display & UI*: `Plus Jakarta Sans` paired with Noto Sans Devanagari, Tamil, and Bengali webfont fallbacks for crisp rendering across all 5 scripts.
  - *Numeric IDs & Benefit Amounts*: `JetBrains Mono` with `tabular-nums` for reference numbers (`JS-2026-48219`), rupees (`₹6,000 / year`), and dates.
  - *Senior-Friendly Scale*: Minimum `17px–18px` body text, `22px–26px` screen headings, generous line-height (`1.55`), plus an in-app **Text Size (`A / A+`)** toggle that scales copy up to `21px` cleanly without breaking layout.
- **Component Styling & Ergonomics**:
  - Touch targets $\ge 52\text{px}$ height across all buttons, radio cards, and bottom tabs.
  - Sticky mobile top bar (`56px`) and bottom navigation bar (`64px`) stay within the mobile sticky budget while keeping primary CTAs in the natural lower-third thumb zone.
  - Clean unboxed metadata (`·` separators) instead of cluttered pill-badge clusters.
- **Interactive Feedback & Motion**:
  - Subtle 180ms slide/fade transitions between eligibility cards (`transform` & `opacity` only, respecting `prefers-reduced-motion`).
  - Instant visual confirmation banners on document upload and application submission, plus optional **Listen / Read Aloud** button per screen using browser Speech Synthesis (with graceful silent fallback if voice packs aren't installed).

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1 — Dual-Mode Desktop Frame + Responsive Mobile Canvas**:
  - *Chosen Approach*: On desktop screens (`lg+`), render an interactive 390×844 smartphone frame centered alongside a clean companion panel showing the 4-screen quick-jump index, active user journey state, and a concise 1-page DS-02 Case Study summary. On mobile viewports, render the app edge-to-edge without the bezel.
  - *Why*: Matches the user's request for an interactive mobile phone frame on desktop while keeping the full desktop canvas purposeful and giving Hack4Hack reviewers instant access to both the clickable flow and the case-study rationale.
  - *Alternatives Considered*: A standalone narrow phone floating in blank whitespace (poor desktop spatial balance) or a desktop-only multi-column dashboard (loses mobile thumb-zone authenticity).
- **Decision 2 — Deterministic Client-Side Localization & Eligibility Engine**:
  - *Chosen Approach*: Store structured translations across all 5 languages (`hi`, `ta`, `bn`, `mr`, `en`) and a transparent rule-based eligibility matcher directly in typed client state persisted to `localStorage`.
  - *Why*: Guarantees instantaneous zero-latency language switching mid-flow, works reliably offline or in sandboxes without external translation API keys, and ensures every single label, scheme card, and status update renders accurately in native scripts.
  - *Alternatives Considered*: Calling an external LLM or translation API at runtime (adds latency, failure points, and inconsistent UI terminology).
- **Decision 3 — Hybrid Document Upload (Real File Picker + One-Tap Demo Samples)**:
  - *Chosen Approach*: Support standard `<input type="file" accept="image/*,.pdf">` uploads with instant client-side preview alongside a one-tap "Use Sample Document" camera simulation inside the upload sheet.
  - *Why*: Citizens on phones can attach real photos, while reviewers testing on a desktop without sample IDs handy can still complete and verify the full upload and re-upload workflow smoothly.

---

## 4. Technical Architecture & Data Strategy

### System & Screen Flow Diagram

```
┌──────────────────────────────────────────────────────────────────────┐
│ DESKTOP COMPANION SHELL (Hidden on Mobile Viewports)                 │
│  ┌─────────────────────────┐    ┌─────────────────────────────────┐  │
│  │ Interactive Mobile Frame│    │ Reviewer & Case Study Panel     │  │
│  │ (390 × 844 Touch Canvas)│    │  • Quick Jump: 4 Key Screens    │  │
│  │                         │    │  • Text Size (A / A+) & Audio   │  │
│  │  ┌───────────────────┐  │    │  • DS-02 Problem & Decisions    │  │
│  │  │ Top Bar: Brand +  │  │    │  • Reset Demo State             │  │
│  │  │ [Language Switch] │  │    └─────────────────────────────────┘  │
│  │  ├───────────────────┤  │                                         │
│  │  │ Active Screen:    │  │    STATE & PERSISTENCE LAYER            │
│  │  │ 1. Home & Lang    │◄─┼───►  • Active Language (hi/ta/bn/mr/en) │
│  │  │ 2. Eligibility Q&A│  │      • Eligibility Answers (4 Steps)    │
│  │  │ 3. Doc Checklist  │  │      • Uploaded Docs Map (per scheme)   │
│  │  │ 4. App Status     │  │      • Tracked Applications + Timeline  │
│  │  ├───────────────────┤  │      • localStorage sync                │
│  │  │ Bottom Thumb Nav  │  │                                         │
│  │  └───────────────────┘  │                                         │
│  └─────────────────────────┘                                         │
└──────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **Language Code (`Language`)**: `'hi' | 'ta' | 'bn' | 'mr' | 'en'` — drives every UI string, scheme catalog entry, question card, document name, and timeline label.
- **Eligibility Profile (`EligibilityAnswers`)**: `{ ageGroup, occupation, incomeBand, stateRegion }` — evaluated dynamically against scheme criteria to rank matching schemes and generate localized "Why you are eligible" explanations.
- **Scheme Catalog (`Scheme`)**: Pre-configured Indian welfare schemes (*PM-KISAN Samman Nidhi*, *Ayushman Bharat PM-JAY*, *Indira Gandhi Old Age Pension*, *PM Ujjwala Yojana*, *PM Awas Yojana Gramin*) with localized titles, annual/one-time benefit values, eligibility rules, and required document checklists.
- **Document Item (`UploadedDocument`)**: `{ docId, status: 'pending' | 'uploaded' | 'action_required', fileName, fileSize, previewUrl, uploadedAt }`.
- **Application Record (`ApplicationRecord`)**: `{ referenceId, schemeId, submittedAt, currentStageIndex, documents, timelineSteps[] }` — pre-seeded with two realistic tracked applications (one *In Officer Review* and one *Action Required: Re-upload Bank Passbook*) plus any new applications submitted during the session.

### Interactive Component & State Mapping

- **Language Switcher Modal / Bar**: Clicking any of the 5 native-script language tiles immediately updates `language` state, re-renders all visible labels in place, and persists selection without resetting current form step or uploaded documents.
- **Eligibility Stepper**: Selecting an option card highlights it with a high-contrast border and checkmark, updates `eligibilityAnswers`, and enables **Next**; completing Step 4 transitions to the **Matched Schemes** list with filterable category tabs (`All`, `Pension`, `Health`, `Farming`, `Housing`).
- **Document Upload Sheet**: Tapping a checklist row opens a bottom sheet inside the phone frame; selecting a file (`FileReader` / object URL) or tapping **Capture Sample Photo** marks the document `uploaded`, updates the progress bar (`2 of 3 uploaded`), and unlocks **Submit Application**.
- **Application Status & Re-upload Flow**: Selecting an application opens its chronological timeline; tapping **Re-upload** on a flagged document opens the upload sheet directly, clears the blocker, advances the status to *Re-submitted for Verification*, and displays a clear confirmation banner.
