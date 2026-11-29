# Standardized Cognitive Assessment & Training Suite

A clinical-grade, psychometrically calibrated cognitive assessment and brain training platform. Designed with a minimal, responsive interface across mobile and desktop viewports, generous typography, and zero subscription paywalls, marketing funnels, or user data harvesting.

**Live Application:** [Standardized Cognitive Assessment — Wechsler Scale Norming](https://youriq.karann.workers.dev/)

---

## Quickstart & Setup Guide

### Prerequisites
* [Node.js](https://nodejs.org/) (version 18.0 or higher)
* [pnpm](https://pnpm.io/) (version 8 or higher)

### 1. Installation

```bash
# Clone the repository
git clone https://github.com/KSB-1789/yourIq.git

# Navigate into the project folder
cd yourIq

# Install project dependencies
pnpm install
```

### 2. Development Server

```bash
pnpm dev
```
Open `http://localhost:5173` in your browser. The Vite development server features Hot Module Replacement (HMR).

### 3. Production Build & Preview

```bash
# Compile TypeScript and bundle assets for production
pnpm run build

# Preview the production build locally
pnpm run preview
```

### 4. Linting & Type Checking

```bash
# Type check TypeScript code
pnpm exec tsc -b

# Fast static linting with Oxlint
pnpm run lint
```

---

## Purpose & Vision

Most commercial cognitive test sites lock unredacted scores behind monthly subscriptions or present elementary puzzles that fail to test high-range cognitive ceilings.

This platform provides:
1. **Clinical Psychometric Rigor**: Calibrated on the Cattell-Horn-Carroll (CHC) theory and Wechsler adult norming standard ($\mu = 100, \sigma = 15$, score range 65–145).
2. **Delayed Interference Testing**: A structured 3-step delayed memory recall framework that tests working memory trace decay under continuous problem-solving load.
3. **100% Open & Client-Side**: All scoring algorithms, item randomization, and history tracking compute locally in your browser with zero trackers or server uploads.

---

## Features

### 1. Progressive Matrix Assessment (3 Phases, 20 Core Items)
* **Phase 1: Abstract & Spatial Logic (Questions 1–8)**: Bivariate Latin square permutations, dual-axis rotational acceleration, 3D net folding with chiral reflections, and centripetal shell stripping.
* **Phase 2: Quantitative Induction & Epistemological Analogies (Questions 9–16)**: Second-order interleaved number series, polynomial delta matrices, and graduate-level conceptual analogies.
* **Phase 3: High-Range Mensa Synthesis (Questions 17–20)**: Ceiling items calibrated for scores above 125 IQ, featuring Boolean line superposition (XOR) with angular drift and modular arithmetic lattices.
* **Dynamic Retesting & Freshness**: Questions are dynamically sampled on each attempt from a tiered pool, and option order ($A, B, C, D$) is randomized each session to prevent rote memorization.
* **Keyboard Navigation**: Press `1`–`4` to select options A–D and `ArrowLeft` / `ArrowRight` to move between items on desktop.

### 2. 3-Step Delayed Memory Recall Protocol
Separate from the 20 cognitive questions, candidates undergo a 3-phase memory interference battery:
* **Step 1 (Verbal Word Trace)**: Commit an evocative vocabulary word (e.g., `LABYRINTH`, `OBSIDIAN`, `SOLSTICE`) to memory before Question 1. Prompted for recall after Question 8 against morphological and semantic distractors.
* **Step 2 (Alphanumeric Trace)**: Commit an alphanumeric sequence (e.g., `8492-BX`, `7319-KT`) before Question 9. Tested after Question 16 against transposition foils.
* **Step 3 (Compound Key Trace)**: Commit a compound identifier (e.g., `COBALT-815`, `PLATINUM-637`) before Question 17. Tested after Question 20 to gauge resistance to retroactive cognitive interference under high-range load.
* Evaluates **Working Memory Retention ($G_{wm}$)** and retention rate (0% to 100%).

### 3. Diagnostic Report & Certificate
* **Wechsler Standard Score ($\mu=100, \sigma=15$)**: Non-linear IRT item weighting with 95% Confidence Intervals ($\pm 6$ points; reliability $r_{xx} \approx 0.91$, $\text{SEM} \approx 4.5$) and deliberate processing-speed adjustments (360s–660s at $\ge 85\%$ weighted accuracy earns up to $+2$ points; $> 1200\text{s}$ applies $-1.5$ points).
* **Interactive Gaussian Normal Distribution**: Visual Bell curve with live marker placement indicating your standing relative to general population thresholds and high-IQ societies (Mensa top 2.2% at 130+).
* **Domain Sub-Scales**: Individual index ratings for Fluid Reasoning ($G_f$), Spatial & Visual Logic ($G_v$), Quantitative Induction ($G_q$), Pattern Speed & Synthesis ($G_s$), and Working Memory Retention ($G_{wm}$).
* **Item-by-Item Solutions**: Complete post-test review with step-by-step logic derivations.
* **Printable Certificate**: Performance certificate ready for print or PDF export with editable candidate name.

### 4. Cognitive Training Gym
Targeted daily drills with specialized normative diagnostic reports:
* **Spatial Memory Grid (Corsi Blocks)**: Train the dorsal visual pathway and spatial coordinate chunking across an expanding 4×4 grid.
* **Working Memory Span (Forward / Reverse)**: Train active central executive manipulation ($G_{wm}$) with forward span and reverse sequence inversion.
* **Mental Rotation Speed (Shepard-Metzler)**: 45-second sprint training 2D/3D rotational symmetry and parietal lobe transformation speed.
* **Pattern Matrix Blitz**: Inductive problem throughput under rapid 45-second clock pressure.

### 5. Persistent Local Storage & Responsive Accessibility
* **Active Assessment Auto-Save**: In-progress assessments continuously synchronize to browser `localStorage`. Pausing, reloading, switching tabs, or closing the browser preserves your question index, answered choices, flagged items, elapsed timer, and memory checkpoint state.
* **Auto-Pause Time Safeguard**: On reload or tab return, the assessment opens in a paused state with a "Resume Assessment" action to protect your timing score from loading delays.
* **Returning Candidate Hub**: Automatically detects saved active sessions for one-click resumption or clean resets, alongside historical score badges and Training Gym personal bests.
* **Responsive & Accessible UI**: Mobile-first navigation bar with dedicated mode switching, fluid SVG matrix scaling down to 320px viewports, `:focus-visible` keyboard rings, and `prefers-reduced-motion` support.
* **100% Privacy-Preserving**: All data remains strictly within local browser storage with zero network tracking, telemetry, or server writes.

---

## Project Structure

```text
src/
├── components/
│   ├── exercises/          # Training Gym hub & 4 cognitive drill modules
│   ├── AboutModal.tsx      # Psychometric methodology & norming modal
│   ├── BellCurveChart.tsx  # Interactive SVG normal distribution curve
│   ├── CertificateModal.tsx# Printable certificate with candidate name
│   ├── ExplanationsReview.tsx # Item-by-item post-test derivations
│   ├── Header.tsx          # Responsive sticky nav & mobile mode switcher
│   ├── HistoryModal.tsx    # Local assessment history manager
│   ├── MatrixSvg.tsx       # Responsive vector matrix cell renderer
│   ├── ResultsScreen.tsx   # Diagnostic report & domain breakdown
│   ├── TestScreen.tsx      # 3-phase assessment & memory checkpoints
│   └── WelcomeScreen.tsx   # Landing overview & interactive blueprint
├── data/
│   └── questions.ts        # Tiered item bank & memory anchor generator
├── types/                  # TypeScript interfaces for test & exercises
├── utils/                  # Scoring (IRT/erf), history, and storage helpers
├── App.tsx                 # Root state, routing, and footer
└── index.css               # Design tokens, base styles, and print rules
```

---

## Tech Stack

* **Framework**: React 19 + TypeScript
* **Build Tool**: Vite 8
* **Styling**: Tailwind CSS v4 + Satoshi Typography
* **Icons**: Lucide React
* **Math / Psychometrics**: Gaussian Error Function (`erf`), Abramowitz & Stegun approximation
* **Linter**: Oxlint (Oxc)

---

## License

MIT License. Designed and maintained for open psychometric access and cognitive research.
