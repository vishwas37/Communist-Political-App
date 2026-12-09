# MEGA PROMPT: CPIML Liberation — Official Mobile Application

## 1. Role & Objective

Act as a Principal Mobile App Architect and Senior UI/UX Designer. Your task is to build a production-ready, **uber-clean, modern, and high-craft mobile application** for the **Communist Party of India (Marxist-Leninist) Liberation (CPIML)** and its affiliated mass organizations.

The app should feel like a blend of a premier modern editorial publication (like *The New York Times* or *Substack*), a sleek fintech/membership pass app (like *Apple Wallet* or *Linear*), and the **ultra-fluid, 120Hz, gesture-driven responsiveness of the newly updated X app**.

**Important Scope Note:** All authentication (Login/Sign Up), Wallet pass generation, and data feeds should be **fully built out in the UI with realistic mock data and interactive states**, structured cleanly so a real backend can be plugged in later. Nothing needs a live server right now, but every button, transition, modal, and flow must feel real, instantaneous, and butter-smooth.

## 2. Tech Stack & Architecture

* **Framework:** React Native with Expo (TypeScript) — *or Flutter if preferred, but default to Expo Router + TypeScript with the React Native New Architecture (Fabric + TurboModules) enabled.*
* **Styling:** NativeWind (Tailwind CSS for React Native) or clean StyleSheet architecture with a centralized theme token file.
* **High-Performance Lists:** `@shopify/flash-list` (mandatory for all Dispatches, Newsletter, Events, and Community feeds to guarantee zero-jank 120fps scrolling).
* **Animations & Gestures:** `react-native-reanimated` (v3+), `react-native-gesture-handler`, and `react-native-svg` (critical for X-app level fluidity, custom spring physics, and the Grok-style loading animation).
* **Images:** `expo-image` with blurhash/memory-disk caching for instant, flicker-free media rendering.
* **Icons:** `lucide-react-native` (crisp, minimalist stroke icons) paired with custom SVG brand marks.
* **Navigation:** Bottom Tab Bar (5 core tabs) + Native Stack navigation with full-screen swipe-back gestures for Auth, Article Reader, Affiliated Orgs Directory, and Membership Card modal.

## 3. X-App Level Smoothness & 120Hz Motion Architecture (CRITICAL)

The app's tactile feel and frame pacing must rival the **newly updated X app**—snappy, weightless, and completely free of UI thread bottlenecks:

* **UI-Thread Only Animations:** Every scroll-linked header, tab indicator, modal sheet, and card press must run strictly on the native UI thread via Reanimated worklets (`useAnimatedScrollHandler`, `useSharedValue`, `withSpring`). Never animate layout properties on the JS thread.
* **Collapsible & Translucent Chrome:** Just like the updated X app, top navigation headers and the bottom tab bar should smoothly collapse/fade on downward scroll to maximize reading space, and immediately glide back into view on slight upward scroll, using subtle frosted-glass blur (`expo-blur`).
* **Interactive Gesture-Driven Navigation:**
  * Smooth, interruptible edge-swipe to go back from any Dispatch, Newsletter issue, or Community thread.
  * Swipeable horizontal tab views (e.g., swiping between `All India`, `My State`, `Study Groups`, and `Affiliated Orgs` in the Community tab, or `ML Update` and `Liberation` in the Newsletter tab) with a live-tracking animated red underline indicator.
  * Velocity-sensitive bottom sheets (`@gorhom/bottom-sheet`) for the Apple/Google Wallet preview and the "New Ground Report" composer.
* **Optimistic UI & Instant Feedback:** Tapping "Solidarity", "Bookmark", "RSVP", or "Follow Org" must update the UI *instantly* with a crisp spring-bounce micro-animation and subtle haptic tick (`expo-haptics` Light/Medium impact)—zero perceived latency.
* **Zero-Jank Media & Pull-to-Refresh:** Custom elastic pull-to-refresh physics that seamlessly reveals and spins the Grok-style loader without layout jumps.

## 4. Visual Identity & Design System ("Uber-Clean Communist Red")

The aesthetic must reject cluttered, outdated political portal designs. Aim for **Swiss-grid minimalism meets revolutionary boldness**.

* **Color Palette:**
  * **Primary Revolutionary Red:** `#C8102E` (Primary CTAs, active tabs, editorial accents, membership card base).
  * **Deep Crimson:** `#8B0000` (Gradients, pressed states, dark-mode accents).
  * **Canvas White:** `#FFFFFF` (Primary background for extreme clarity).
  * **Editorial Off-White / Paper:** `#F7F7F5` (Card backgrounds, newsletter reading mode).
  * **Ink Black:** `#111111` (Primary typography — high contrast, crisp).
  * **Slate Gray:** `#555555` (Metadata, timestamps, secondary labels).
  * **Hairline Border:** `#E5E5E5` (Subtle 1px dividers).
* **Typography:**
  * **Headlines (Editorial):** Bold Serif (e.g., *Playfair Display*, *Newsreader*, or *Merriweather*) for *Liberation* articles and *Political Dispatches* to give journalistic gravitas.
  * **UI & Body:** Clean Geometric Sans-Serif (e.g., *Inter* or *Plus Jakarta Sans*) for navigation, buttons, membership IDs, and community posts.
  * **Monospace:** *JetBrains Mono* or *Space Mono* for Membership ID numbers, dispatch codes, and dates.
* **Actual CPIML Assets Integration:**
  * Create a dedicated `/assets/brand/` directory with clear placeholders and SVG fallbacks for:
    * `cpiml-flag.svg` (Official Red Flag with Hammer & Sickle and White Star / Party emblem).
    * `liberation-masthead.svg` (Official *Liberation* central organ masthead).
    * `ml-update-logo.svg` (Official *ML Update* weekly newsletter header).
    * `/assets/orgs/` folder for the official emblems/logos of all affiliated mass organizations (AISA, AIPWA, AICCTU, RYA, AIKM, AIARLA, JSM, AILAJ).
  * Use authentic terminology throughout the mock data (e.g., *Central Committee*, *ML Update*, *Liberation*, *Red Salute / Lal Salaam*, *Comrade*, *State Committee*, *Branch*).

## 5. Signature Loading Animation (Grok-Inspired)

Replace all default `ActivityIndicator` spinners with a custom, high-FPS vector loader (`<ComradeLoader />`) inspired by **Grok’s sleek new loading animation**:

* **Visual Concept:** A minimalist, kinetic geometric ring/orbital slash. Imagine a crisp circular ring with a sharp diagonal slash or orbiting arc that smoothly morphs, rotates with variable easing (fast-slow-fast cubic-bezier), and pulses subtly.
* **Styling:** Monochrome Ink Black (`#111111`) on light surfaces, or Revolutionary Red (`#C8102E`) / Pure White (`#FFFFFF`) on splash screens and dark buttons.
* **Implementation:** Built with `react-native-svg` and `react-native-reanimated` using `withRepeat`, `withTiming`, and `Easing.bezier` for buttery 60–120fps motion.
* **Usage:** Display on the initial Splash Screen (with the CPIML emblem subtly fading in after), custom elastic pull-to-refresh states, and simulated Auth/Wallet loading states.

## 6. Core Features & Screen-by-Screen Breakdown

### A. Authentication Flow (Mocked & Interactive)

* **Welcome / Splash Screen:** Full-bleed stark white or deep crimson screen featuring the Grok-style loader transitioning smoothly into the CPIML emblem and a clean tagline (*"Organize. Educate. Agitate."*).
* **Login Screen:**
  * Clean inputs for **Membership ID / Phone / Email** and **Password**.
  * "Continue with OTP" toggle (UI only).
  * "Skip to App (Guest Preview)" subtle link for easy testing.
* **Sign Up / Join the Party Screen:**
  * Multi-step clean form: Full Name, Phone Number, State/District Unit selector (e.g., Bihar, Delhi, Karnataka, West Bengal, Tamil Nadu, etc.), **Affiliated Mass Organization selector** (optional multi-select: AISA, AIPWA, RYA, AICCTU, AIKM, etc.), and Password.
  * Submitting triggers the Grok-style loader for 1.5s and transitions smoothly into the main app.

### B. Digital Membership ID & Wallet Integration (Flagship Feature)

Accessible via a dedicated tab or prominent header badge.

* **The Membership Card UI:**
  * A sleek, vertical or horizontal **Revolutionary Red** (`#C8102E` to `#8B0000` subtle gradient) digital card with a faint, watermarked CPIML emblem in the background.
  * **Demo Card Details (Pre-populated for Demo):**
    * Member Photo (circular/rounded square avatar)
    * **Full Name:** `Com. Vishwas Srinivas`
    * **Membership ID (Monospace):** `CPIML-KA-2026-04829`
    * **Unit / State Committee:** `Bengaluru District Committee`
    * **Affiliated Org Badges:** Crisp micro-pills on the card (e.g., `CPIML` • `AISA` / `AICCTU`)
    * **Member Since & Status:** `2022` • `ACTIVE • 2026 RENEWED`
    * Crisp, scannable **QR Code** (generated via `react-native-qrcode-svg` or clean SVG mock) for rally/conference check-ins.
  * **Interactive Touch:** Smooth 3D spring-physics tilt/shimmer effect on drag, and tap-to-flip (180° Y-axis spring rotation) to reveal the Party Pledge / Emergency Unit Contact on the back.
* **Wallet Buttons (Mocked UI):**
  * Official-styled **"Add to Apple Wallet"** button (Black pill with Wallet icon).
  * Official-styled **"Add to Google Wallet"** button (Black/White pill with Google Wallet icon).
  * *Interaction:* Tapping either triggers a velocity-sensitive bottom-sheet modal previewing the pass with a simulated "Pass Added to Wallet" confirmation toast (no real PKPass/JWT backend required yet).

### C. Political Dispatches (Home / Breaking Feed)

* **Purpose:** Urgent Central Committee statements, press releases, and rapid-response political analysis.
* **UI:** High-contrast editorial feed powered by `FlashList`.
  * Top "URGENT DISPATCH" pinned banner in crisp red/black.
  * Clean list of dispatches with category tags (`STATEMENT`, `PRESS RELEASE`, `SOLIDARITY`, `FACT-FINDING`), bold serif headlines, 2-line excerpts, and timestamps.
  * **Reader View:** Tapping opens a distraction-free, ultra-clean reading screen with font-size toggle, share button, and bookmark icon.

### D. Party Newsletter (*ML Update* & *Liberation*)

* **Purpose:** Dedicated reading room for the party's weekly newsletter (*ML Update*) and monthly central organ (*Liberation*).
* **UI:**
  * Swipeable segmented toggle at the top: **ML Update (Weekly)** | **Liberation (Monthly)**.
  * Featured current issue card with cover art/masthead, issue number, and "Read Issue" CTA.
  * Archive list of past editions.
  * Clean "Subscribe to Email Digest" toggle card (mocked optimistic state).

### E. Events & Mobilizations

* **Purpose:** Rallies, conventions, study circles, protests, and public meetings.
* **UI:**
  * Filter pills: `All`, `Rallies`, `Study Circles`, `Conventions`, `Local Unit`, plus organization-specific tags (`AISA`, `AIPWA`, `AICCTU`, `RYA`, etc.).
  * Event Cards displaying a bold date block (e.g., `DEC 18`), event title, location (e.g., *Freedom Park, Bengaluru* or *Jantar Mantar, New Delhi*), and organizer unit/mass org.
  * **Interactive RSVP:** "I'm Attending" toggle button with optimistic spring animation and haptic feedback that updates the attendee count and changes state to a crisp red checkmark, plus a "Share" button.

### F. Community Section ("Comrades") & Affiliated Mass Organizations Hub

* **Purpose:** A clean, distraction-free solidarity space for discussions, ground reports, unit updates, and connecting with CPIML's mass fronts.
* **UI:**
  * Inspired by the fluid micro-blogging layout of the updated X app—zero clutter, instant scrolling, crisp hairlines.
  * Swipeable filter tabs: `All India`, `My State`, `Study Groups`, and **`Affiliated Orgs`**.
  * **Affiliated Mass Organizations Directory (Inside the Community Tab):**
    * A clean, grid-based showcase of CPIML's mass fronts where users can view recent updates, join/follow the front (mocked optimistic toggle), and filter community posts by organization:
      1. **AISA** (*All India Students' Association*) — Student Wing
      2. **AIPWA** (*All India Progressive Women's Association*) — Women's Wing
      3. **RYA** (*Revolutionary Youth Association*) — Youth Wing
      4. **AICCTU** (*All India Central Council of Trade Unions*) — Workers & Trade Unions
      5. **AIKM** (*All India Kisan Mahasabha*) — Farmers & Peasants
      6. **AIARLA** (*All India Agricultural and Rural Labour Association*) — Agricultural & Rural Labourers
      7. **JSM** (*Jan Sanskriti Manch*) — Progressive Cultural & Writers' Front
      8. **AILAJ** (*All India Lawyers' Association for Justice*) — Legal Solidarity Front
  * **Community Feed Cards:** Comrade Name, Unit/Org Badge (e.g., *AISA*, *AIPWA*, *AICCTU*, *Branch Member*), timestamp, text/image ground report, and clean action bar: **Solidarity (Fist/Heart icon with spring pop)**, **Discuss (Comment)**, and **Share**.
  * Floating Action Button (`+`) in Communist Red to open a smooth "New Post / Ground Report" composer modal (mocked submission appends directly to the top of the local state feed).

## 7. Navigation Structure

Use a sleek, minimal 5-tab bottom navigation bar (with subtle frosted-glass translucency and auto-hide/show on scroll) with crisp icons and no cluttered labels (or micro-labels):

1. **Dispatches** (Newspaper / Megaphone icon) — *Default Home*
2. **Newsletter** (BookOpen icon)
3. **Events** (Calendar icon)
4. **Community** (Users / MessageSquare icon) — *Includes Feed & Affiliated Orgs Hub*
5. **ID Card** (CreditCard / Badge icon) — *Quick access to Digital Membership Pass & Profile/Settings*

## 8. Deliverables & Code Quality Standards

1. **Modular File Structure:** Organize cleanly into `/app` (screens), `/components` (reusable UI like `ComradeLoader`, `MembershipCard`, `DispatchCard`, `OrgBadge`), `/constants/theme.ts`, and `/data/mockData.ts`.
2. **Rich, Authentic Mock Data:** Populate all feeds (Dispatches, *ML Update*, Events, Community, and Affiliated Orgs) with realistic, respectful, and politically authentic placeholder content—never use "Lorem Ipsum".
3. **Performance & Micro-interactions:** Enforce UI-thread Reanimated worklets, `FlashList` for all feeds, `expo-image` caching, haptic feedback (`expo-haptics`) on tab switches/wallet actions/solidarity taps, and clean Grok-loader transitions.
4. **Instructions:** Provide a brief `README` section at the end explaining where to drop the official CPIML and mass-organization SVG/PNG assets and how to run the app locally.