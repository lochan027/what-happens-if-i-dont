# What Happens If I Don't?

A consumer-facing AI application that explains the **real, practical consequences** of ignoring everyday responsibilities.

## 🎯 Purpose

- Explain consequences in a calm, factual, non-judgmental way
- NOT a motivational coach, reminder app, therapist, or legal/medical advisor
- Help users understand what actually happens when they ignore bills, taxes, car servicing, legal notices, etc.

## 🏗️ Architecture

### Hybrid LLM Strategy

1. **GROQ (Primary)** - Main reasoning engine that generates structured JSON output
2. **Perplexity (Optional)** - Fact grounding for legal/financial/tax timelines
3. **Mock Fallback** - Realistic mock data when APIs are unavailable

### Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **AI APIs:** Groq SDK, Perplexity API

## 📦 Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Add your API keys to .env.local
# GROQ_API_KEY=your_groq_api_key
# PERPLEXITY_API_KEY=your_perplexity_api_key (optional)
```

## 🚀 Running the App

```bash
# Development mode
npm run dev

# Production build
npm run build
npm start
```

Visit [http://localhost:3000](http://localhost:3000)

## 🔑 API Keys

### Groq (Required for AI analysis)
1. Visit [console.groq.com](https://console.groq.com)
2. Sign up and create an API key
3. Add to `.env.local`: `GROQ_API_KEY=your_key_here`

### Perplexity (Optional for fact-checking)
1. Visit [perplexity.ai/settings/api](https://www.perplexity.ai/settings/api)
2. Generate an API key
3. Add to `.env.local`: `PERPLEXITY_API_KEY=your_key_here`

**Note:** The app works without API keys using mock data for demo purposes.

## 📊 Output Structure

The app generates structured JSON with:

- **Situation Summary** - Neutral paraphrase
- **Timeline** - Staged consequences with likely vs. possible outcomes
- **Point of No Return** - Critical thresholds
- **Cost of Inaction** - Financial and non-financial impacts
- **Cheapest Exit Path** - Concrete action steps
- **Severity Level** - Low | Medium | High | Critical
- **Why This Escalates** - System logic explanation

## 🎨 UI/UX Features

- **Input Screen:** Clean text area with rotating examples
- **Results Dashboard:** Animated sections with:
  - Situation summary (slide-up)
  - Timeline (vertical stages with color intensity)
  - Point-of-No-Return (pulsing highlight)
  - Cost breakdown (count-up animation)
  - Exit path (green checklist with animated checkmarks)
  - Severity meter (smooth fill gauge)
  - Accordion for escalation explanation

## 🧪 Demo Mode

The app includes comprehensive mock data for:
- Hospital bills
- Tax filing
- Car maintenance
- Generic situations

Perfect for hackathon demos without API keys!

## 📁 Project Structure

```
d:/what/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts          # API endpoint (Groq + Perplexity)
│   ├── results/
│   │   └── page.tsx              # Results dashboard
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── components/
│   ├── Accordion.tsx             # Expandable section
│   ├── CostBreakdown.tsx         # Cost display
│   ├── ExitPath.tsx              # Action steps
│   ├── PointOfNoReturn.tsx       # Critical thresholds
│   ├── SeverityMeter.tsx         # Risk gauge
│   └── Timeline.tsx              # Staged consequences
├── lib/
│   ├── analyzeMock.ts            # Mock data fallback
│   └── types.ts                  # TypeScript definitions
├── styles/
│   └── globals.css               # Global styles
└── [config files]
```

## 🎯 Hackathon Judges: Key Features

1. **Hybrid LLM Strategy** - Groq for reasoning + Perplexity for facts
2. **Graceful Degradation** - Works with mock data if APIs fail
3. **Accessibility** - Keyboard navigation, reduced-motion support
4. **Professional UI** - Framer Motion animations, responsive design
5. **Clear Code** - Well-commented, easy to understand workflow

## ⚠️ Disclaimer

This tool provides **informational analysis only** and does not constitute legal, financial, or medical advice. Users should consult appropriate professionals for their specific situations.

