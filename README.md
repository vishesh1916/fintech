# AI Voice CFO 🎤💰

> **Your AI CFO you can talk to** — Voice-first financial assistant for Indian small businesses.

A production-grade SaaS web app that helps kirana store owners, freelancers, and small agencies track their finances using natural voice commands in Hindi/Hinglish/English.

## ✨ Features

### Core Features
- **🔐 User Authentication** - Secure login/signup with JWT-based sessions
- **🏪 Business Onboarding** - Select from 16 Indian business types for personalized experience
- **🎤 AI Voice Commands** - Speak naturally: "Aaj 5000 ka sale hua", "2000 kharcha hua rent"
- **⌨️ Manual Entry** - Add transactions using the intuitive form
- **💰 Cash Balance** - Real-time balance tracking with income/expense breakdown
- **📊 Cash Runway** - Know how many days your cash will last at current burn rate
- **🤝 Udhaar Tracking** - Track credit given to customers and collections
- **🤖 AI Insights** - Get actionable, business-specific advice powered by Google Gemini AI
- **📈 What-If Calculator** - Simulate scenarios to plan better
- **📥 Export to CSV** - Download all your data anytime
- **📱 Mobile-First** - Works perfectly on smartphones

### Production Ready
- ✅ User authentication with JWT + httpOnly cookies
- ✅ Real database (SQLite with Prisma)
- ✅ Real AI (Google Gemini 2.0)
- ✅ AI-powered voice command parsing (understands Hindi/Hinglish naturally)
- ✅ Full CRUD operations (Create, Read, Update, Delete transactions)
- ✅ Business-specific categories and suggestions
- ✅ 100% free to use

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite + Prisma ORM
- **AI**: Google Gemini 2.0 Flash API
- **Auth**: JWT + bcrypt
- **Charts**: Recharts
- **Voice**: Web Speech API (browser native)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone and install dependencies:**
   ```bash
   cd ai-voice-cfo
   npm install
   ```

2. **Set up the database:**
   ```bash
   npx prisma db push
   ```

3. **Configure environment:**
   
   The Gemini API key is already configured. To use your own:
   ```bash
   # Edit .env file
   GEMINI_API_KEY="your-gemini-api-key-here"
   JWT_SECRET="your-secret-key"
   ```
   
   Get a Gemini API key from: https://makersuite.google.com/app/apikey

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   - Landing: http://localhost:3000
   - Login: http://localhost:3000/login
   - Main App: http://localhost:3000/app (after login)
   - Dashboard: http://localhost:3000/dashboard

## 📁 Project Structure

```
ai-voice-cfo/
├── prisma/
│   ├── schema.prisma    # Database schema (User + Transaction)
│   ├── seed.ts          # Seed data script
│   └── dev.db           # SQLite database
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── signup/route.ts   # User registration
│   │   │   │   ├── login/route.ts    # User login
│   │   │   │   ├── logout/route.ts   # User logout
│   │   │   │   ├── me/route.ts       # Get current user
│   │   │   │   └── onboard/route.ts  # Business setup
│   │   │   ├── command/route.ts      # AI-powered voice command parsing
│   │   │   ├── advice/route.ts       # AI insights via Gemini
│   │   │   ├── metrics/route.ts      # Financial metrics
│   │   │   ├── transactions/route.ts # CRUD operations
│   │   │   └── export/route.ts       # CSV export
│   │   ├── login/page.tsx            # Login/Signup page
│   │   ├── onboard/page.tsx          # Business type selection
│   │   ├── app/page.tsx              # Main app (authenticated)
│   │   ├── dashboard/page.tsx        # Charts & analytics
│   │   ├── about/page.tsx            # About page
│   │   └── page.tsx                  # Landing page
│   ├── components/
│   │   ├── Cards.tsx                 # Balance, Runway, Udhaar cards
│   │   ├── VoiceButton.tsx           # Mic button component
│   │   ├── TransactionForm.tsx       # Manual transaction entry
│   │   ├── TransactionList.tsx       # Transaction list with edit/delete
│   │   ├── SuggestionChips.tsx       # Quick command suggestions
│   │   └── WhatIfWidget.tsx          # Scenario calculator
│   ├── hooks/
│   │   └── useSpeechRecognition.ts   # Voice input hook
│   └── lib/
│       ├── prisma.ts                 # Prisma client
│       ├── auth.ts                   # Authentication utilities
│       ├── parser.ts                 # AI-powered command parsing
│       ├── metrics.ts                # Financial calculations
│       ├── utils.ts                  # Utility functions
│       └── types.ts                  # TypeScript types
├── .env                              # Environment variables
├── package.json
└── README.md
```

## 🎯 User Flow

1. **Sign Up** → Create account with email/password
2. **Onboard** → Select your business type (Kirana, Restaurant, Salon, etc.)
3. **Main App** → Start tracking finances with voice or manual entry
4. **Dashboard** → View charts and analytics

## 🗣️ Voice Commands (AI-Powered)

The AI understands natural Hindi/Hinglish/English commands:

| Command | Type | What it does |
|---------|------|--------------|
| "Aaj 5000 ka sale hua" | Income | Records ₹5,000 income |
| "2000 kharcha hua rent" | Expense | Records ₹2,000 expense |
| "Ramesh ko 1500 udhaar diya" | Udhaar Given | Records credit given |
| "Suresh ne 2000 wapas kiya" | Udhaar Collected | Records credit collected |
| "Mera balance kitna hai?" | Query | Shows current balance |
| "Cash kab khatam hoga?" | Query | Shows cash runway |
| "Pending udhaar kitna hai?" | Query | Shows outstanding credit |

## 🏪 Supported Business Types

- Kirana / General Store
- Restaurant / Dhaba / Cafe
- Salon / Beauty Parlor
- Medical Store / Pharmacy
- Clothing / Garments
- Electronics / Mobile Shop
- Hardware / Building Materials
- Stationery / Book Shop
- Vegetable / Fruit Vendor
- Dairy / Milk Products
- Bakery / Sweets Shop
- Tailoring / Boutique
- Auto Repair / Garage
- Freelancer / Consultant
- Tuition / Coaching Center
- Other Small Business

## 📊 Financial Logic

### Balance Calculation
```
Balance = Total Income - Total Expense - Udhaar Given + Udhaar Collected
```

### Runway Calculation
```
Daily Burn = Recent 30-day Expenses / Days
Runway = Balance / Daily Burn
```

### Risk Levels
- 🟢 **Green (Healthy)**: > 45 days runway
- 🟡 **Yellow (Caution)**: 15-45 days runway
- 🔴 **Red (Critical)**: < 15 days runway

## 🌐 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import in Vercel
3. Add environment variables:
   - `GEMINI_API_KEY`
   - `JWT_SECRET`
   - `DATABASE_URL="file:./dev.db"`
4. Deploy!

**Note**: For production with multiple users, consider using a hosted database like PlanetScale, Supabase, or Neon instead of SQLite.

## 🔧 Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Reset database
npx prisma db push --force-reset

# Run seed script
npm run db:seed

# Run linter
npm run lint
```

## 🎤 Browser Support for Voice

Voice input works on:
- ✅ Chrome (Desktop & Mobile) - Best support
- ✅ Edge
- ✅ Safari (iOS)
- ⚠️ Firefox (limited support)

For unsupported browsers, users can type commands or use manual entry.

## 📝 License

MIT

---

**Built with ❤️ for Indian small businesses**
