# 📱 Smart Bachat - App Design Brief for Google Stitch

## App Overview

**Smart Bachat** is a personal finance management app for the Indian market that helps users track expenses, set savings goals, and get AI-powered financial advice. The app connects to bank accounts via India's Account Aggregator framework to automatically categorize transactions.

**Target Audience:** Young to middle-aged Indian professionals who want to manage their finances better.

**Key Features:**
- Automatic expense categorization from bank transactions
- Savings goals with AI predictions
- AI Financial Coach for personalized advice
- Gamification (streaks, badges, levels)
- Dark/Light theme support

---

## Brand Identity

### Color Palette

| Color | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| **Primary (Green)** | `#2e7d32` | `#4caf50` | Headers, buttons, positive indicators |
| **Primary Dark** | `#1b5e20` | `#2e7d32` | Pressed states, gradients |
| **Secondary (Blue)** | `#034a67` | `#5ba3c0` | Text headers, accents |
| **Accent/Gold** | `#f1c40f` | `#ffd54f` | AI features, badges, highlights |
| **Background** | `#f8fafc` | `#0f172a` | Main background |
| **Card Background** | `#ffffff` | `#1e293b` | Cards, surfaces |
| **Text Primary** | `#1e293b` | `#f1f5f9` | Main text |
| **Text Secondary** | `#475569` | `#cbd5e1` | Subtitles |
| **Text Muted** | `#94a3b8` | `#64748b` | Hints, timestamps |
| **Success** | `#22c55e` | `#4ade80` | Income, positive changes |
| **Error** | `#ef4444` | `#f87171` | Expenses, errors |
| **Warning** | `#f59e0b` | `#fbbf24` | Warnings |

### Typography
- **Headings:** 16-24px, semi-bold to bold
- **Body:** 14px, regular
- **Captions:** 10-12px, regular
- **Currency values:** Bold, colored based on credit/debit

### Icons
- Using **lucide-react-native** icon library
- Icon style: Outlined/linear, 2px stroke
- Standard sizes: 16px (small), 20px (medium), 24px (large)

---

## Screen Descriptions

### 1. 🌊 Splash Screen

**Purpose:** Initial loading screen shown when app launches

**Layout:**
```
┌─────────────────────────────────┐
│                                 │
│          [Animated Logo]        │
│            🌿 (leaf)            │
│        with orbiting circle     │
│                                 │
│         Smart Bachat            │
│   Your Trusted Savings Partner  │
│                                 │
│         ● ● ● (bouncing)        │
│                                 │
│   AI-Powered Smart Savings      │
│      Secure & Private           │
└─────────────────────────────────┘
```

**Design Elements:**
- Full-screen green background (`#2e7d32`)
- Centered logo with animated orbiting circle
- App name in large white text
- Tagline in smaller white text
- Three bouncing loading dots (yellow `#f1c40f`)
- Bottom tagline with shield icon

**Animations:**
- Logo has a spinning orbit animation
- Loading dots bounce sequentially

---

### 2. 🔐 Login Screen

**Purpose:** User authentication with email/mobile and password

**Layout:**
```
┌─────────────────────────────────┐
│     ┌───────┐                   │
│     │  💰   │ (logo circle)     │
│     └───────┘                   │
│                                 │
│       Welcome Back!             │
│   Sign in to continue saving    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 📧 Email or Mobile      │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 🔒 Password        👁️   │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │       Log In            │    │
│  └─────────────────────────┘    │
│                                 │
│  Don't have an account?         │
│  Sign Up                        │
└─────────────────────────────────┘
```

**Design Elements:**
- Light gray background (`#f8f8f8`)
- Centered emoji logo in green circle
- White card container with rounded corners
- Input fields with icons (Mail, Lock)
- Password visibility toggle (Eye icon)
- Primary green button for login
- Link to registration screen
- Error messages shown above form in red

---

### 3. 📝 Register Screen

**Purpose:** New user registration form

**Layout:**
```
┌─────────────────────────────────┐
│     ┌───────┐                   │
│     │  🎯   │                   │
│     └───────┘                   │
│                                 │
│      Create Account             │
│   Start your savings journey    │
│                                 │
│  ┌──────────┐ ┌──────────┐      │
│  │ First    │ │ Last     │      │
│  └──────────┘ └──────────┘      │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 📧 Email Address        │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 📱 Mobile Number        │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 🔒 Password             │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 🔒 Confirm Password     │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │    Create Account       │    │
│  └─────────────────────────┘    │
│                                 │
│  Already have an account?       │
│  Log In                         │
└─────────────────────────────────┘
```

**Validation:**
- Email format validation
- Minimum 6 character password
- Password confirmation match
- Mobile number validation

---

### 4. 🔗 Consent Screen

**Purpose:** Bank account connection via Account Aggregator framework

**Layout:**
```
┌─────────────────────────────────┐
│          🔗                     │
│    Connect Your Bank            │
│   Link accounts securely        │
│                                 │
│  ┌─────────┐ ┌─────────┐        │
│  │  🔒     │ │  📊     │        │
│  │ Secure  │ │ Auto-   │        │
│  │ RBI-    │ │ catego- │        │
│  │ approved│ │ rization│        │
│  └─────────┘ └─────────┘        │
│  ┌─────────┐ ┌─────────┐        │
│  │  ⚡     │ │  💡     │        │
│  │Real-time│ │ Smart   │        │
│  │  Sync   │ │ Tips    │        │
│  └─────────┘ └─────────┘        │
│                                 │
│  ┌─────────────────────────┐    │
│  │ +91 │ Mobile Number     │    │
│  └─────────────────────────┘    │
│                                 │
│  🔒 RBI-approved & secure       │
│                                 │
│  ┌─────────────────────────┐    │
│  │   Connect Bank Account   │   │
│  └─────────────────────────┘    │
│                                 │
│  [Check Status] [Skip for now]  │
└─────────────────────────────────┘
```

**Features:**
- 2x2 grid of benefit cards with icons
- Mobile number input with +91 country code
- Security badge/note
- Primary action button
- Secondary "Check Status" button (blue `#1976d2`)
- Skip option for later

---

### 5. 🏠 Dashboard (Home Tab)

**Purpose:** Main financial overview screen

**Layout:**
```
┌─────────────────────────────────┐
│  [HEADER: Smart Bachat logo]    │
├─────────────────────────────────┤
│  ┌─────────────────────────┐    │
│  │ 💡 AI Smart Nudge       │    │
│  │ "You've spent 15% less  │    │
│  │  on food this week!"    │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ Total Balance           │    │
│  │ ₹1,45,280               │    │
│  │ ▲ ₹12,500 this month    │    │
│  │ [HDFC ●] [SBI ○] [ICICI]│    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 🎯 Savings Goal         │    │
│  │ Emergency Fund          │    │
│  │ ████████░░░░ 65%        │    │
│  │ ₹65,000 / ₹1,00,000     │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌───┐ ┌───┐ ┌───┐              │
│  │🔥 │ │🏆 │ │⭐ │              │
│  │12 │ │ 5 │ │ 3 │ Gamification │
│  │day│ │bad│ │act│              │
│  └───┘ └───┘ └───┘              │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 📈 Forecast This Month  │    │
│  │ Expected: ₹85,000       │    │
│  │ Predicted: ₹42,000      │    │
│  │ Net Savings: ₹43,000    │    │
│  └─────────────────────────┘    │
│                                 │
│  Recent Transactions            │
│  [All][Food][Shopping][Bills]   │
│  ─────────────────────────────  │
│  │ 🛒 Amazon        -₹1,200 │   │
│  │ 💳 Salary       +₹85,000 │   │
│  └─────────────────────────────┘│
├─────────────────────────────────┤
│ [🏠][📊][🎯][💬][⋯]  Tab Bar   │
└─────────────────────────────────┘
```

**Key Components:**
1. **AI Nudge Card** - Yellow background, sparkle icon, actionable tip
2. **Balance Card** - Total balance, monthly change indicator, bank account pills
3. **Savings Goal Card** - Progress bar, percentage, current/target amounts
4. **Gamification Row** - Streak (fire icon), Badges (trophy), Active Challenges
5. **Forecast Card** - Income prediction, expense prediction, net savings
6. **Alerts Section** - Warnings/tips with dismiss option
7. **Recent Transactions** - Category filter chips, transaction list

**Interactions:**
- Pull-to-refresh
- Category chip filtering
- Tap transaction for details

---

### 6. 💰 Expenses Tab

**Purpose:** Category breakdown and all transactions with pagination

**Layout:**
```
┌─────────────────────────────────┐
│  [HEADER: Smart Bachat logo]    │
├─────────────────────────────────┤
│  ┌─────────────────────────┐    │
│  │ This Month    [-₹42,500]│    │
│  │ Total Spent   ₹42,500   │    │
│  └─────────────────────────┘    │
│                                 │
│  Category Breakdown             │
│  ┌─────────────────────────┐    │
│  │ 🍴 FOOD          >      │    │
│  │    ₹12,500 • 45 txns    │    │
│  │ ████████████░░░░░░░░    │    │
│  └─────────────────────────┘    │
│  ┌─────────────────────────┐    │
│  │ 🛍️ SHOPPING       >      │    │
│  │    ₹8,200 • 12 txns     │    │
│  │ ████████░░░░░░░░░░░░    │    │
│  └─────────────────────────┘    │
│  ┌─────────────────────────┐    │
│  │ ⋯ OTHER           >      │    │
│  │    ₹5,000 • 354 txns    │    │
│  │ █████░░░░░░░░░░░░░      │    │
│  └─────────────────────────┘    │
│                                 │
│  All Transactions               │
│  Showing 1-20 of 600            │
│  Per page: [20][50][100]        │
│  ┌─────────────────────────┐    │
│  │ ↓ Amazon       -₹1,200  │    │
│  │   SHOPPING • UPI        │    │
│  │   15 Jan, 10:30 AM      │    │
│  └─────────────────────────┘    │
│                                 │
│  ← [1] [2] [3] ... [30] →       │
├─────────────────────────────────┤
│ [🏠][📊][🎯][💬][⋯]  Tab Bar   │
└─────────────────────────────────┘
```

**Category Cards:**
- Icon with colored background (category-specific colors)
- Category name + chevron for navigation
- Spent amount + transaction count
- Progress bar showing percentage of total spend

**Category Icons & Colors:**

| Category | Icon | Color |
|----------|------|-------|
| FOOD/DINING | UtensilsCrossed | `#FF6B6B` |
| SHOPPING | ShoppingBag | `#26A69A` |
| TRANSPORT | Car | `#42A5F5` |
| ENTERTAINMENT | Film | `#AB47BC` |
| HEALTH | Heart | `#EF5350` |
| BILLS/UTILITIES | Receipt | `#5C6BC0` |
| TRAVEL | Plane | `#29B6F6` |
| EDUCATION | GraduationCap | `#66BB6A` |
| GROCERIES | ShoppingCart | `#8BC34A` |
| OTHER | MoreHorizontal | `#9E9E9E` |

**Pagination:**
- Page size selector (20, 50, 100)
- Page numbers with ellipsis for large page counts
- Previous/Next arrows

---

### 7. 📋 Category Transactions (Sub-screen)

**Purpose:** Detailed transaction list for a specific category

**Layout:**
```
┌─────────────────────────────────┐
│  ← [CATEGORY ICON] FOOD         │
│     Category Transactions       │
├─────────────────────────────────┤
│  ┌─────────────────────────┐    │
│  │ Total Spent │ Total Inc │    │
│  │  ₹12,500   │   ₹500    │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 🔍 Search transactions...│    │
│  └─────────────────────────┘    │
│                                 │
│  [All][Today][7 Days][Month]    │
│                                 │
│  ▼ Today (5)          -₹1,200   │
│  ┌─────────────────────────┐    │
│  │ ↓ Swiggy      -₹450     │    │
│  │   UPI • 15 Jan 2025     │    │
│  │ ↓ Zomato      -₹320     │    │
│  │   UPI • 15 Jan 2025     │    │
│  └─────────────────────────┘    │
│                                 │
│  ▼ Yesterday (8)      -₹2,100   │
│  ┌─────────────────────────┐    │
│  │ ↓ McDonald's   -₹280    │    │
│  │   CARD • 14 Jan 2025    │    │
│  └─────────────────────────┘    │
│                                 │
│  ▶ Last 7 Days (42)   -₹5,600   │
│  ▶ This Month (120)   -₹12,500  │
│  ▶ Older (150)        -₹18,400  │
│                                 │
├─────────────────────────────────┤
│ [🏠][📊][🎯][💬][⋯]  Tab Bar   │
└─────────────────────────────────┘
```

**Features:**
- Dynamic header with category icon and back button
- Summary card with total spent/income
- Search bar with debounced search
- Date filter chips (All, Today, 7 Days, Month)
- Collapsible date groups (Today, Yesterday, Last 7 Days, This Month, Older)
- Transaction count badge on group headers
- Group total amount (red for expenses, green for income)

---

### 8. 🎯 Goals Tab

**Purpose:** Savings goals tracking and management

**Layout:**
```
┌─────────────────────────────────┐
│  Savings Goals        [+Add]    │
│  Track your financial goals     │
├─────────────────────────────────┤
│  ┌─────────────────────────┐    │
│  │ 💡 AI Suggestion        │    │
│  │ Save ₹3,200 extra by    │    │
│  │ reducing dining out     │    │
│  │ [Apply to Goals]        │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ Total Progress    [53%] │    │
│  │ Saved: ₹1,35,000        │    │
│  │ Goal:  ₹2,55,000        │    │
│  │ ████████████░░░░░░░░    │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 🛡️ Emergency Fund  65%   │    │
│  │    Safety Net • Dec 2025│    │
│  │ ████████████░░░░░░░░    │    │
│  │ ₹45,000 / ₹1,00,000     │    │
│  │ ┌─────────────────────┐ │    │
│  │ │📈 On track for Nov  │ │    │
│  │ └─────────────────────┘ │    │
│  │ [+ Add ₹5,000 (Suggested)]   │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ ✈️ Vacation to Goa  56%  │    │
│  │    Travel • Jan 2026    │    │
│  │ ████████░░░░░░░░░░░░    │    │
│  │ ₹28,000 / ₹50,000       │    │
│  │ [+ Add ₹3,500 (Suggested)]   │
│  └─────────────────────────┘    │
├─────────────────────────────────┤
│ [🏠][📊][🎯][💬][⋯]  Tab Bar   │
└─────────────────────────────────┘
```

**Goal Card Elements:**
- Emoji icon in green circle
- Goal name + percentage
- Category badge + deadline with calendar icon
- Progress bar
- Current/target amounts
- AI prediction box (yellow background)
- Add suggested amount button (blue)

**Add Goal Modal:**
- Goal name input
- Target amount input (with ₹ prefix)
- Target date input
- Create Goal button

---

### 9. 💬 Coach Tab (AI Financial Coach)

**Purpose:** Chat interface for AI-powered financial advice

**Layout:**
```
┌─────────────────────────────────┐
│  ┌──────┐ AI Financial Coach    │
│  │ ✨   │ ● Online & Ready      │
│  └──────┘                       │
├─────────────────────────────────┤
│  Quick actions:                 │
│  [📈 Save more][📊 Analyze]     │
│  [🎯 Goal suggestions]          │
├─────────────────────────────────┤
│                                 │
│  ┌─────────────────────────┐    │
│  │ ✨ AI Coach              │    │
│  │ Hello! I'm your AI      │    │
│  │ Financial Coach.        │    │
│  │              10:00 AM   │    │
│  └─────────────────────────┘    │
│                                 │
│          ┌─────────────────┐    │
│          │ How can I save  │    │
│          │ more?           │    │
│          │       10:01 AM  │    │
│          └─────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ ✨ AI Coach              │    │
│  │ Based on your spending: │    │
│  │ 1. 🍔 Food: ₹8,420     │    │
│  │    → Cook at home       │    │
│  │ 2. 🛒 Shopping: Wait    │    │
│  │    24hrs before buying  │    │
│  │ Potential: ₹4,700/mo    │    │
│  │              10:02 AM   │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ 💡 Today's Tip:         │    │
│  │ Automate your savings!  │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────┐ [➤]   │
│  │ Ask me anything...   │       │
│  └─────────────────────┘        │
├─────────────────────────────────┤
│ [🏠][📊][🎯][💬][⋯]  Tab Bar   │
└─────────────────────────────────┘
```

**Design Elements:**
- Header with sparkle icon in green circle, "Online" indicator with green dot
- Quick action chips (horizontal scroll)
- Chat bubbles:
  - AI messages: Gray background (`#e8e8e8`), left-aligned, AI label with sparkle
  - User messages: Green background (`#2e7d32`), right-aligned, white text
- Timestamps on all messages
- Daily tip card (yellow background)
- Input field with send button

---

### 10. ⋯ More Tab (Settings & Profile)

**Purpose:** User profile, settings, achievements, and app preferences

**Layout:**
```
┌─────────────────────────────────┐
│  ┌──────────────────────────┐   │
│  │ 👤  Rahul Sharma         │   │
│  │     rahul@email.com      │   │
│  │     🏆 Level 8 🔥 12 Days│   │
│  │     [Edit Profile]       │   │
│  └──────────────────────────┘   │
│                                 │
│  Manage Profiles                │
│  ┌──────────────────────────┐   │
│  │ 👤 Personal    ₹45,280 > │   │
│  │    [Active]              │   │
│  └──────────────────────────┘   │
│  ┌──────────────────────────┐   │
│  │ 👥 Joint      ₹1,28,500> │   │
│  └──────────────────────────┘   │
│  [+ Add New Profile]            │
│                                 │
│  🏆 Achievements & Badges       │
│  ┌──────────────────────────┐   │
│  │ 🌅  📊  🎯  💰  🔥       │   │
│  │ Early Budget Goal Smart  │   │
│  │ Bird Master Crusher     │   │
│  │ ─────────────────────── │   │
│  │ 5 of 8 badges earned    │   │
│  │ [View All Achievements] │   │
│  └──────────────────────────┘   │
│                                 │
│  Insights & Reports             │
│  ┌──────────────────────────┐   │
│  │ 📊 Monthly Report      > │   │
│  │ 📄 Export Statements   > │   │
│  └──────────────────────────┘   │
│                                 │
│  Settings                       │
│  ┌──────────────────────────┐   │
│  │ ☀️ Appearance            │   │
│  │ [Light][Dark][System]    │   │
│  │ ─────────────────────── │   │
│  │ 🔔 Notifications    [●] │   │
│  │ 🛡️ Data Privacy       > │   │
│  │ ⚙️ App Settings       > │   │
│  └──────────────────────────┘   │
│                                 │
│  ┌──────────────────────────┐   │
│  │ 🛡️ Your Data is Safe     │   │
│  │ All data processed       │   │
│  │ locally on your device   │   │
│  └──────────────────────────┘   │
│                                 │
│  SmartBachat v1.0.0            │
│  Privacy Policy • Terms        │
├─────────────────────────────────┤
│ [🏠][📊][🎯][💬][⋯]  Tab Bar   │
└─────────────────────────────────┘
```

**Key Sections:**
1. **Profile Card** - Avatar, name, email, level badge, streak badge
2. **Profile Manager** - Multiple profile switching (Personal, Joint, Business)
3. **Achievements** - Badge grid (earned = gold, locked = gray/faded)
4. **Reports** - Monthly reports, export statements
5. **Settings** - Theme toggle (3 options), notifications switch, privacy, app settings
6. **Privacy Notice** - Data security message
7. **Footer** - App version, legal links

---

### 11. ⏳ Loading Screen

**Purpose:** Full-screen loading state

**Layout:**
```
┌─────────────────────────────────┐
│                                 │
│           [Logo]                │
│                                 │
│         ◯ (spinning)            │
│                                 │
│         Loading...              │
│        Please wait...           │
│                                 │
│         ● ● ●                   │
│      (pulsing dots)             │
│    green blue yellow            │
│                                 │
└─────────────────────────────────┘
```

**Design:**
- Light background (`#f8fafc`)
- Logo at top
- Spinning circular loader (green border)
- Loading text + subtitle
- Three pulsing dots in brand colors (green, blue, yellow)

---

### 12. ❌ Error Screen

**Purpose:** Error state display with retry options

**Types:**
1. **Network Error** - WifiOff icon, blue (`#034a67`)
2. **Server Error** - ServerCrash icon, red (`#e74c3c`)
3. **General Error** - AlertCircle icon, orange (`#f39c12`)

**Layout:**
```
┌─────────────────────────────────┐
│                                 │
│         ┌───────┐               │
│         │ ⚠️    │               │
│         └───────┘               │
│                                 │
│    Oops! Something Went Wrong   │
│                                 │
│    An unexpected error occurred.│
│    Please try again.            │
│                                 │
│    ┌─────────────────────────┐  │
│    │    🔄 Try Again         │  │
│    └─────────────────────────┘  │
│                                 │
│    ┌─────────────────────────┐  │
│    │    🏠 Go to Home        │  │
│    └─────────────────────────┘  │
│                                 │
│    Still having trouble?        │
│    Contact Support              │
│                                 │
└─────────────────────────────────┘
```

---

### 13. ✅ Success Screen

**Purpose:** Success confirmation with celebration

**Layout:**
```
┌─────────────────────────────────┐
│    🎉        ✨        🎊       │
│                                 │
│         ┌───────┐               │
│         │  ✓    │               │
│         └───────┘               │
│                                 │
│       Goal Created!             │
│                                 │
│   Your savings goal has been    │
│   created successfully.         │
│                                 │
│    ┌─────────────────────────┐  │
│    │    Continue →           │  │
│    └─────────────────────────┘  │
│                                 │
│    ⭐        🌟        💫       │
└─────────────────────────────────┘
```

**Animations:**
- Check icon scales in with bounce
- Confetti emojis bounce continuously
- Green tinted background

---

### 14. 📭 Empty State

**Purpose:** Placeholder when no data available

**Layout:**
```
┌─────────────────────────────────┐
│                                 │
│         ┌───────┐               │
│         │ [icon]│               │
│         └───────┘               │
│                                 │
│       No Transactions Yet       │
│                                 │
│   Connect your bank account to  │
│   start tracking expenses.      │
│                                 │
│    ┌─────────────────────────┐  │
│    │   Connect Bank Account  │  │
│    └─────────────────────────┘  │
│                                 │
└─────────────────────────────────┘
```

**Design:**
- Circular gray icon container
- Title + description text
- Optional action button (green)

---

## Navigation Flow

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  Splash Screen                                              │
│       │                                                     │
│       ▼                                                     │
│  ┌─────────┐    ┌─────────────┐    ┌──────────────┐        │
│  │ Login   │ ←→ │ Register    │ →  │ Consent      │        │
│  └─────────┘    └─────────────┘    │ (Bank Link)  │        │
│       │                             └──────────────┘        │
│       │                                   │                 │
│       ▼                                   ▼                 │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                    MAIN APP                          │   │
│  │  ┌─────────────────────────────────────────────┐    │   │
│  │  │ [Dynamic Header - changes based on screen]   │    │   │
│  │  └─────────────────────────────────────────────┘    │   │
│  │                                                      │   │
│  │  ┌──────────────────────────────────────────────┐   │   │
│  │  │              CONTENT AREA                     │   │   │
│  │  │                                               │   │   │
│  │  │  Tab Screens:                                │   │   │
│  │  │  • Dashboard (Home)                          │   │   │
│  │  │  • Expenses ──→ CategoryTransactions         │   │   │
│  │  │  • Goals                                     │   │   │
│  │  │  • Coach                                     │   │   │
│  │  │  • More ──→ Screen Previews Demo             │   │   │
│  │  │                                               │   │   │
│  │  └──────────────────────────────────────────────┘   │   │
│  │                                                      │   │
│  │  ┌─────────────────────────────────────────────┐    │   │
│  │  │ [🏠 Home] [📊 Expenses] [🎯 Goals]         │    │   │
│  │  │ [💬 Coach] [⋯ More]          TAB BAR       │    │   │
│  │  └─────────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## Design Requirements Summary

1. **Modern, Clean Design** - Minimalist UI with adequate white space
2. **Rounded Corners** - 8-12px border radius on cards and buttons
3. **Subtle Shadows** - Light elevation on cards
4. **Consistent Spacing** - 8px, 12px, 16px, 24px grid
5. **Dark Mode Support** - All screens should work in both themes
6. **Indian Currency** - Always show ₹ symbol, use Indian number formatting (lakhs/crores)
7. **Accessibility** - Minimum contrast ratios, touch targets 44x44px
8. **Animations** - Smooth transitions, loading states, micro-interactions
9. **Illustrations** - Consider adding illustrations for empty states and onboarding

---

## Additional Notes

- **Framework:** React Native with Expo
- **UI Library:** React Native Paper
- **Icons:** lucide-react-native
- **Theme System:** Custom ThemeContext with light/dark/system modes
- **State Management:** Redux Toolkit
- **Target Platforms:** iOS and Android

---

*Generated for Google Stitch AI Design Tool - Smart Bachat App v1.0.0*

