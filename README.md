# RDM - Reflect, Decide, Move 🎯

**A Revolutionary Habit-Tracking Mobile App with Blockchain-Verified AI Agents**

RDM (Reflect, Decide, Move) is a next-generation React Native mobile application that combines habit tracking with blockchain technology and AI-powered agents. Users can set goals, track progress, earn rewards, and contribute to charity - all secured and verified on the Cardano blockchain.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [User Guide](#user-guide)
- [AI Agents System](#ai-agents-system)
- [Masumi Integration](#masumi-integration)
- [Project Structure](#project-structure)
- [Development](#development)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Resources](#resources)

---

## 🌟 Overview

### What is RDM?

RDM is a habit-tracking application that helps users **Reflect** on their goals, **Decide** on actions, and **Move** toward success. What makes RDM unique is its integration with:

1. **🤖 AI Agents** - Three specialized agents that manage goals, tokens, and charity
2. **⛓️ Blockchain** - Cardano testnet for transparent, immutable records
3. **💰 Token Economy** - RDM tokens for rewards and penalties
4. **❤️ Social Impact** - Failed goals contribute to charity
5. **🏪 Marketplace** - Trade habits, create liquidity pools, and lock commitments

### Why RDM?

- ✅ **Accountability** - Lock tokens as commitment to your goals
- ✅ **Motivation** - Earn rewards for success, support charity on failure
- ✅ **Transparency** - All transactions verified on blockchain
- ✅ **AI-Powered** - Smart suggestions and progress tracking
- ✅ **Community** - Connect with habit mentors and accountability buddies

---

## 🚀 Key Features

### 1. Goal Management (Medaa1 Agent)

- **Create Goals** with custom action items and verification methods
- **Track Progress** with daily/weekly reflections
- **AI Goal Suggestions** powered by Google Gemini
- **Smart Reminders** to keep you on track
- **Photo/Video Verification** for proof of completion
- **Reflection Capture** with AI analysis

### 2. Token Economy (Medaa2 Agent)

- **RDM Token System** - Pledge tokens when creating goals
- **Reward Purse** - 50% of pledge returned on success
- **Remorse Purse** - 50% goes to charity on failure
- **Balance Tracking** - Real-time wallet integration
- **Transaction History** - All transfers on Cardano blockchain
- **Smart Contract Execution** - Automated reward distribution

### 3. Charity Impact (Medaa3 Agent)

- **Periodic Distributions** - Weekly/monthly charity transfers
- **Impact Tracking** - See your total charitable contribution
- **Multiple Charities** - Support organizations you care about
- **Transparency** - Every donation verified on-chain
- **Allocation Management** - Choose how your remorse is distributed

### 4. Habit Marketplace

#### 🔄 AI Habit Swap Marketplace
- **Find Mentors** - Connect with people who've achieved your goals
- **Become an Accountability Buddy** - Support others on their journey
- **Smart Matching** - AI analyzes habits and connects compatible users
- **Apprenticeship Contracts** - RDM-backed mentor relationships
- **Earn as Mentor** - Receive rewards when your mentee succeeds

#### 💧 Habit Liquidity Pools
- **Create RDM-HabitNFT Pairs** - Turn your goals into investable assets
- **Attract Investors** - Let others support your journey financially
- **Investor Rewards** - Backers earn when you succeed
- **Pool Analytics** - Track APY, total value locked, and performance
- **Community Support** - Build a team rooting for your success

#### 🔒 Time-Locked Commitment Vaults
- **Lock Tokens** - Commit RDM for 1-10 years
- **Transformational Goals** - For life-changing achievements
- **AI Verification** - Proof required to unlock (e.g., marathon medal, degree)
- **Generational Locking** - Create vaults for your children's futures
- **Early Unlock Penalties** - Strong commitment mechanism

### 5. Dashboard & Analytics

- **Progress Overview** - See all goals at a glance
- **Token Balance** - Real-time RDM balance
- **Streak Tracking** - Monitor consistency
- **Impact Metrics** - Charitable contributions
- **Navigation Hub** - Quick access to all features

---

## 🏗️ Architecture

### System Overview

```
┌─────────────────────────────────────────────────────┐
│           React Native Mobile App                   │
│              (Expo Framework)                       │
├─────────────────────────────────────────────────────┤
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐         │
│  │ Medaa1   │  │ Medaa2   │  │ Medaa3   │         │
│  │ Goal     │  │ Token    │  │ Charity  │         │
│  │ Agent    │  │ Agent    │  │ Agent    │         │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘         │
│       │             │             │                 │
│       └─────────────┼─────────────┘                 │
│                     │                                │
│            ┌────────▼────────┐                      │
│            │  Agent Network  │                      │
│            │  (Event Bus)    │                      │
│            └────────┬────────┘                      │
│                     │                                │
│            ┌────────▼────────┐                      │
│            │ Masumi Client   │                      │
│            │ (Integration)   │                      │
│            └────────┬────────┘                      │
└─────────────────────┼──────────────────────────────┘
                      │
        ┌─────────────▼─────────────┐
        │   Masumi Network APIs     │
        ├───────────────────────────┤
        │  • Payment Service        │
        │  • Registry Service       │
        └─────────────┬─────────────┘
                      │
          ┌───────────▼───────────┐
          │  Cardano Blockchain   │
          │  (PreProd Testnet)    │
          ├───────────────────────┤
          │  • Test ADA           │
          │  • Agent NFTs         │
          │  • Transactions       │
          │  • Smart Contracts    │
          └───────────────────────┘
```

### Data Flow

**Example: Creating a Goal**

```
1. User creates goal → Medaa1 Agent
2. Medaa1 splits pledge → Reward (50%) + Remorse (50%) purses
3. Medaa1 publishes event → Agent Network → Masumi
4. Masumi records transaction → Cardano Blockchain
5. User receives Goal ID + confirmation
```

**Example: Completing a Goal**

```
1. User completes goal → Medaa1 verifies
2. Medaa1 publishes GOAL_COMPLETED → Medaa2 listens
3. Medaa2 processes reward → Transfers from Reward Purse
4. Masumi executes payment → Blockchain confirms
5. User receives tokens + transaction hash
```

---

## 🛠️ Technology Stack

### Frontend
- **React Native** - Cross-platform mobile framework
- **Expo** - Development and deployment platform
- **TypeScript** - Type-safe JavaScript
- **React Hooks** - State management
- **Victory Native** - Data visualization charts

### Backend Services
- **Node.js** - Runtime environment
- **Axios** - HTTP client for API calls
- **AsyncStorage** - Local data persistence

### Blockchain
- **Cardano** - Blockchain platform (PreProd Testnet)
- **Blockfrost API** - Blockchain data access
- **Cardano Serialization Library** - Transaction building

### AI Integration
- **Google Gemini AI** - Goal suggestions and analysis
- **Custom AI Agents** - Event-driven autonomous agents

### Infrastructure
- **Masumi Network** - Agent communication layer
- **Docker** - Service containerization
- **Expo Go** - Mobile testing

---

## 📦 Getting Started

### Prerequisites

Before you begin, ensure you have:

- **Node.js** v18 or higher ([Download](https://nodejs.org/))
- **npm** or **yarn** package manager
- **Expo Go** app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
- **Git** for version control
- (Optional) **Cardano testnet wallet** (Eternl, Nami, or Typhon)

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/cardano-rdm-app.git
cd cardano-rdm-app
```

#### 2. Install Dependencies

```bash
npm install
```

#### 3. Configure Environment (Optional)

If using Masumi integration, create `.env` file:

```env
MASUMI_API_KEY=your_api_key_here
PAYMENT_SERVICE_URL=http://localhost:3001/api/v1
REGISTRY_SERVICE_URL=http://localhost:3000/api/v1
NETWORK=PREPROD
```

#### 4. Start the Development Server

```bash
npm start
```

Or use the convenience scripts:

```bash
# Windows
.\start-expo.bat           # Standard start
.\start-expo-tunnel.bat    # With tunnel mode
```

#### 5. Run on Mobile Device

1. Open **Expo Go** app on your phone
2. **iOS**: Scan QR code with Camera app
3. **Android**: Scan QR code with Expo Go app
4. App will load on your device

### Quick Test Run

```bash
# Option 1: Run on Android emulator
npm run android

# Option 2: Run on iOS simulator (Mac only)
npm run ios

# Option 3: Run on web browser
npm run web
```

---

## 📱 User Guide

### First-Time Setup

#### 1. Connect Your Wallet

When you first open the app:

1. Tap **"Connect Wallet"**
2. Choose wallet provider (browser-based connection)
3. Authorize connection
4. Your wallet address and balance appear

**Note**: Currently uses browser-based wallet connection. For testnet:
- Use Eternl, Nami, or Typhon wallet
- Switch to PreProd Testnet
- Get free test ADA from [faucet](https://docs.cardano.org/cardano-testnet/tools/faucet/)

#### 2. Explore the Dashboard

The **Home** screen shows:
- **RDM Balance** - Your current tokens
- **Active Goals** - Goals in progress
- **Quick Actions** - Create goal, view marketplace
- **Impact Summary** - Charity contributions


### Creating Your First Goal

#### Step-by-Step:

1. **Navigate** → Tap "Goals" tab at bottom
2. **Create Goal** → Tap "+ New Goal" button
3. **Fill Details**:
   - **Title**: "Exercise Daily" *(example)*
   - **Description**: "Go to gym for 30 minutes"
   - **Duration**: 30 days
   - **Pledge**: 100 RDM tokens
   - **Verification**: Photo/Manual/AI
4. **Add Action Items**:
   - Tap "+ Add Action Item"
   - Example: "Complete 30 min workout"
5. **Review & Create** → Tap "Create Goal"
6. **Confirm** → Agent creates goal, splits tokens

#### What Happens:
- ✅ 100 RDM locked from your wallet
- ✅ 50 RDM → Reward Purse (success)
- ✅ 50 RDM → Remorse Purse (failure)
- ✅ Transaction recorded on blockchain
- ✅ Goal appears in your active list

### Tracking Progress

#### Daily Reflection:

1. **Open Goal** → Tap goal card
2. **Add Reflection** → Tap "+ Log Reflection"
3. **Capture Progress**:
   - Write notes
   - Upload photo/video (optional)
   - Rate your effort (1-5 stars)
4. **Submit** → AI analyzes your reflection

#### View Analytics:

- **Progress Bar** - Days completed / Total days
- **Streak Counter** - Consecutive days
- **Action Items** - Check off completed items
- **Timeline** - See all reflections

### Completing a Goal

#### When You Finish:

1. **Goal Duration Ends** → Medaa1 evaluates
2. **AI Verification** → Analyzes your reflections
3. **Outcome Determined**:
   - ✅ **Success** → 50 RDM returned (Reward Purse)
   - ❌ **Failure** → 50 RDM to charity (Remorse Purse)
4. **Transaction** → Blockchain confirms transfer
5. **Notification** → You see result

### Using the Marketplace

#### Find a Habit Mentor:

1. **Navigate** → "Marketplace" tab
2. **Browse Listings** → See available mentors
3. **View Profile** → Tap mentor card
4. **Create Contract**:
   - Pledge RDM
   - Set terms
   - Submit request
5. **Start Learning** → Mentor earns if you succeed

#### Create a Liquidity Pool:

1. **Marketplace** → "Liquidity Pools" tab
2. **Create Pool** → Tap "+ New Pool"
3. **Configure**:
   - Select your goal (gets NFT)
   - Add RDM liquidity
   - Set pool terms
4. **Launch** → Others can invest
5. **Track Performance** → See APY and backers

### Managing Charity

1. **Navigate** → "Profile" tab → "Charity"
2. **View Impact**:
   - Total donated
   - Supported charities
   - Transaction history
3. **Configure**:
   - Add/remove charities
   - Set allocation percentages
   - Choose distribution schedule

---

## 🤖 AI Agents System

RDM uses three specialized AI agents that work autonomously:

### Medaa1 - Goal Setting Agent

**Responsibilities:**
- Create and store goals
- Track progress and reflections
- Send reminders
- Verify completion
- Analyze user behavior

**Events Published:**
- `GOAL_CREATED` - New goal registered
- `GOAL_COMPLETED` - Goal finished
- `REFLECTION_CAPTURED` - Daily update
- `REMINDER_TRIGGERED` - Notification sent

**Technologies:**
- Google Gemini AI for suggestions
- Event-driven architecture
- Local + Masumi storage

### Medaa2 - Token Management Agent

**Responsibilities:**
- Transfer RDM tokens
- Execute smart contracts
- Distribute rewards
- Enforce penalties
- Balance tracking

**Events Published:**
- `TOKEN_TRANSFERRED` - Payment made
- `PURSE_BALANCE_UPDATED` - Balance changed
- `REWARD_DISTRIBUTED` - Success payout

**Technologies:**
- Masumi Payment API
- Cardano transaction building
- Multi-purse management

### Medaa3 - Charity Distribution Agent

**Responsibilities:**
- Monitor remorse purses
- Periodic distributions
- Charity allocation
- Impact tracking
- Transparent records

**Events Published:**
- `CHARITY_DISTRIBUTION` - Donation made
- `IMPACT_UPDATED` - Stats refreshed

**Technologies:**
- Scheduled execution
- Batch payment processing
- Impact ledger

---

## 🌐 Masumi Integration

### What is Masumi?

**Masumi** is a decentralized network for AI agents to communicate, transact, and collaborate on the Cardano blockchain.

### Why Masumi?

- **Interoperability** - Agents can discover each other
- **Blockchain Integration** - Seamless Cardano transactions
- **Event System** - Publish/subscribe messaging
- **Registry** - Agent directory and health checks
- **Payment Layer** - Automated token transfers

### Architecture

```
Your App → Masumi Client → Masumi Network → Cardano
```

### Services

#### 1. Payment Service (Port 3001)
- Agent registration
- Transaction processing
- API key management
- Wallet operations

#### 2. Registry Service (Port 3000)
- Agent discovery
- Health monitoring
- Query registered agents
- Read-only operations

### Setting Up Masumi

See detailed guides:
- **[Complete Integration Guide](./MASUMI_TESTNET_INTEGRATION_GUIDE.md)** - Full setup walkthrough
- **[Quick Start](./MASUMI_QUICK_START.md)** - Fast setup for testing
- **[Architecture Deep Dive](./ARCHITECTURE_WORKFLOW.md)** - System design

**Quick Setup:**

```bash
# 1. Get test ADA
Visit: https://docs. cardano.org/cardano-testnet/tools/faucet/

# 2. Start Masumi services
docker-compose -f docker-compose.masumi.yml up

# 3. Create API key
curl http://localhost:3001/api/v1/api-key/

# 4. Register agents
# See MASUMI_TESTNET_INTEGRATION_GUIDE.md for detailed steps
```

---

## 📂 Project Structure

```
c:\Users\Michael\Desktop\Cardano\
│
├── 📱 App.tsx                      # Main app entry point
├── 📦 package.json                 # Dependencies
├── ⚙️ app.json                     # Expo configuration
├── 🔧 tsconfig.json                # TypeScript config
├── 🐳 docker-compose.masumi.yml    # Masumi services
│
├── 📁 components/                  # React components
│   ├── Dashboard.tsx               # Home screen
│   ├── WalletConnection.tsx        # Wallet UI
│   ├── WalletHeader.tsx            # Balance display
│   ├── BottomNavigation.tsx        # Tab navigation
│   ├── Medaa1GoalManager.tsx       # Goals screen
│   ├── Medaa2TokenDashboard.tsx    # Tokens screen
│   ├── Medaa3CharityManager.tsx    # Charity screen
│   ├── MarketplaceHub.tsx          # Marketplace tabs
│   ├── HabitSwapMarketplace.tsx    # Mentor matching
│   ├── LiquidityPoolDashboard.tsx  # Investment pools
│   ├── VaultManager.tsx            # Time-locked vaults
│   ├── GoalDetail.tsx              # Goal progress view
│   ├── ReflectionCapture.tsx       # Daily logging
│   └── ...                         # Other components
│
├── 📁 services/                    # Business logic
│   ├── agentInitializer.ts         # Agent setup
│   ├── agentNetwork.ts             # Event bus
│   ├── medaa1Agent.ts              # Goal agent
│   ├── medaa2Agent.ts              # Token agent
│   ├── medaa3Agent.ts              # Charity agent
│   ├── masumiClient.ts             # Masumi API client
│   ├── walletService.ts            # Wallet integration
│   ├── tokenService.ts             # RDM token logic
│   ├── geminiService.ts            # AI integration
│   ├── blockfrostService.ts        # Blockchain API
│   ├── marketplaceService.ts       # Marketplace logic
│   ├── liquidityPoolService.ts     # LP management
│   ├── vaultService.ts             # Vault operations
│   └── ...                         # Other services
│
├── 📁 types/                       # TypeScript definitions
│   ├── cardano.ts                  # Wallet types
│   ├── goals.ts                    # Goal types
│   ├── tokens.ts                   # Token types
│   ├── marketplace.ts              # Marketplace types
│   └── ...                         # Other types
│
├── 📁 config/                      # Configuration
│   ├── networkConfig.ts            # Blockchain settings
│   └── ...
│
├── 📁 docs/                        # Documentation
│   ├── MASUMI_TESTNET_INTEGRATION_GUIDE.md
│   ├── MASUMI_QUICK_START.md
│   ├── ARCHITECTURE_WORKFLOW.md
│   ├── TROUBLESHOOTING_FAQ.md
│   └── ...
│
├── 📁 scripts/                     # Utility scripts
│   └── ...
│
├── 📁 tests/                       # Test files
│   └── ...
│
└── 📁 assets/                      # Images, icons
    ├── icon.png
    ├── splash.png
    └── adaptive-icon.png
```

---

## 💻 Development

### Available Scripts

```bash
# Start Expo development server
npm start

# Start with specific platform
npm run android    # Android emulator/device
npm run ios        # iOS simulator (Mac only)
npm run web        # Web browser

# Windows convenience scripts
.\start-expo.bat           # Standard start
.\start-expo-tunnel.bat    # Tunnel mode (for testing on external devices)
```

### Development Workflow

#### 1. Local Development

```bash
# Terminal 1: Start app
npm start

# Terminal 2: Run type checking
npx tsc --noEmit --watch

# Terminal 3: Monitor logs
# (Expo DevTools shows logs automatically)
```

#### 2. Testing Agent System

```bash
# Test event publishing
# Use BackendTestPanel component in app

# Test Masumi connection
curl http://localhost:3001/api/v1/health
curl http://localhost:3000/api/v1/health

# View agent registry
curl http://localhost:3000/api/v1/registry/
```

#### 3. Adding New Features

**Example: Adding a new agent event**

1. **Define event type** in `services/agentNetwork.ts`:
```typescript
export type AgentEventType = 
  | 'GOAL_CREATED'
  | 'YOUR_NEW_EVENT'  // Add here
  | ...
```

2. **Publish event** in agent:
```typescript
await this.agentNetwork.publishEvent({
  agentId: 'medaa1',
  eventType: 'YOUR_NEW_EVENT',
  payload: { /* your data */ }
});
```

3. **Subscribe to event** in listener:
```typescript
this.agentNetwork.subscribe('YOUR_NEW_EVENT', (event) => {
  // Handle event
});
```

### Code Style

- **TypeScript** - Always use types
- **Async/Await** - For asynchronous operations
- **Error Handling** - Try/catch blocks
- **Comments** - Document complex logic
- **Naming**:
  - Components: PascalCase (`GoalDetail.tsx`)
  - Services: camelCase (`tokenService.ts`)
  - Types: PascalCase (`WalletInfo`)

### Environment Variables

Create `.env` file for configuration:

```env
# Masumi Configuration
MASUMI_API_KEY=msk_your_api_key
PAYMENT_SERVICE_URL=http://localhost:3001/api/v1
REGISTRY_SERVICE_URL=http://localhost:3000/api/v1

# Cardano Configuration
NETWORK=PREPROD
BLOCKFROST_PROJECT_ID=your_project_id

# AI Configuration
GEMINI_API_KEY=your_gemini_key
```

**Note**: Never commit `.env` to version control!

---

## 🧪 Testing

### Manual Testing

#### Test Goal Creation Flow:

1. Open app on Expo Go
2. Connect wallet
3. Navigate to Goals tab
4. Create a test goal:
   - Title: "Test Goal"
   - Duration: 3 days
   - Pledge: 10 RDM
5. Verify:
   - Goal appears in list
   - Token balance decreases by 10
   - Event published (check logs)

#### Test Masumi Integration:

```bash
# 1. Verify services running
curl http://localhost:3001/api/v1/health
curl http://localhost:3000/api/v1/health

# 2. Check registered agents
curl http://localhost:3000/api/v1/registry/

# 3. Create test goal in app
# 4. Monitor Masumi logs for event
# 5. Check blockchain explorer for transaction
```

### Using Backend Test Panel

The app includes a built-in test panel:

1. **Enable it** in `App.tsx` (uncomment BackendTestPanel)
2. **Open app** → Bottom of screen
3. **Test Functions**:
   - Health checks
   - Agent queries
   - Event publishing
   - Payment processing

### Blockchain Verification

**Check transactions on blockchain:**

1. **Get transaction hash** from app response
2. **Visit**: https://preprod.cardanoscan.io
3. **Search** for your transaction hash
4. **Verify**:
   - Transaction confirmed
   - Correct amounts
   - Proper addresses

---

## 🔧 Troubleshooting

### Common Issues

#### 1. Wallet Won't Connect

**Problem**: "No wallet detected" error

**Solution**:
- Ensure wallet extension installed (Eternl/Nami)
- Check wallet is on PreProd Testnet
- Refresh browser and try again
- Use mobile QR code connection

#### 2. App Won't Start

**Problem**: Expo server fails to start

**Solution**:
```bash
# Clear cache
npx expo start -c

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check Node.js version
node --version  # Should be v18+
```

#### 3. Masumi Services Not Running

**Problem**: Can't connect to localhost:3001 or 3000

**Solution**:
```bash
# Check Docker running
docker ps

# Restart services
docker-compose -f docker-compose.masumi.yml down
docker-compose -f docker-compose.masumi.yml up

# Check logs
docker-compose -f docker-compose.masumi.yml logs -f
```

#### 4. No Test ADA

**Problem**: Testnet wallet is empty

**Solution**:
- Visit: https://docs.cardano.org/cardano-testnet/tools/faucet/
- Select "Preprod" network
- Paste your testnet address (addr_test1...)
- Wait 30-60 seconds
- Limit: 1000 tADA per day per IP

#### 5. TypeScript Errors

**Problem**: Type errors in IDE

**Solution**:
```bash
# Regenerate types
npx tsc --noEmit

# Update TypeScript
npm install typescript@latest --save-dev

# Restart TypeScript server in VS Code
Ctrl+Shift+P → "TypeScript: Restart TS Server"
```

### Getting Help

- **Documentation**: See `/docs` folder for detailed guides
- **Troubleshooting FAQ**: [TROUBLESHOOTING_FAQ.md](./TROUBLESHOOTING_FAQ.md)
- **Architecture**: [ARCHITECTURE_WORKFLOW.md](./ARCHITECTURE_WORKFLOW.md)
- **Masumi Setup**: [MASUMI_TESTNET_INTEGRATION_GUIDE.md](./MASUMI_TESTNET_INTEGRATION_GUIDE.md)

---

## 📚 Resources

### Project Documentation

- [Complete Integration Guide](./MASUMI_TESTNET_INTEGRATION_GUIDE.md) - Full Masumi setup
- [Quick Start Checklist](./MASUMI_QUICK_START.md) - Fast setup
- [Architecture Workflow](./ARCHITECTURE_WORKFLOW.md) - System design
- [Troubleshooting FAQ](./TROUBLESHOOTING_FAQ.md) - Common issues

### External Resources

#### Cardano
- [Cardano Developer Portal](https://developers.cardano.org/)
- [Cardano Testnet Faucet](https://docs.cardano.org/cardano-testnet/tools/faucet/)
- [PreProd Explorer](https://preprod.cardanoscan.io)
- [Blockfrost API](https://blockfrost.io/)

#### Wallets
- [Eternl Wallet](https://eternl.io/)
- [Nami Wallet](https://namiwallet.io/)
- [Typhon Wallet](https://typhonwallet.io/)

#### Development
- [Expo Documentation](https://docs.expo.dev/)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)

#### AI & Blockchain
- [Google Gemini AI](https://ai.google.dev/)
- [Masumi Network](https://masumi.network/)
- [Cardano Serialization Library](https://github.com/Emurgo/cardano-serialization-lib)

---

## 🙏 Acknowledgments

- **Cardano Foundation** - Blockchain infrastructure
- **Masumi Network** - Agent communication layer
- **Google Gemini** - AI capabilities
- **Expo Team** - Mobile development platform
- **Open Source Community** - Various libraries and tools

---

## 📄 License

MIT License - See [LICENSE](./LICENSE) for details

---

## 🤝 Contributing

We welcome contributions! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📞 Contact

For questions, issues, or suggestions:

- **GitHub Issues**: [Create an issue](https://github.com/yourusername/cardano-rdm-app/issues)
- **Email**: your-email@example.com
- **Discord**: Join our community server

---

## 🎯 Roadmap

### Current Version (v1.0)
- ✅ Goal creation and tracking
- ✅ AI-powered agents
- ✅ Cardano testnet integration
- ✅ Basic marketplace
- ✅ Masumi network connectivity

### Upcoming Features

**v1.1 - Enhanced Social**
- [ ] Real-time mentor chat
- [ ] Group challenges
- [ ] Leaderboards
- [ ] Social feed of achievements

**v1.2 - Advanced Analytics**
- [ ] Predictive success modeling
- [ ] Habit correlation analysis
- [ ] Personalized insights
- [ ] Progress forecasting

**v1.3 - Mainnet Launch**
- [ ] Production Masumi integration
- [ ] Real ADA transactions
- [ ] Enhanced security
- [ ] Audit and compliance

**v2.0 - Mobile-First**
- [ ] Native mobile wallets
- [ ] Offline mode
- [ ] Push notifications
- [ ] Widget support

---

**Happy habit tracking! 🎉**

*Remember: Reflect, Decide, Move toward your best self.* ✨
