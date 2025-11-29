# Complete Masumi Integration Guide: From Test Tokens to Live Agent

**A Step-by-Step Guide to Connect Real Test Tokens with Masumi Integration and Deploy Your AI Agents**

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Understanding the Architecture](#understanding-the-architecture)
3. [Phase 1: Setting Up Cardano Testnet & Test Tokens](#phase-1-setting-up-cardano-testnet--test-tokens)
4. [Phase 2: Setting Up Masumi Development Environment](#phase-2-setting-up-masumi-development-environment)
5. [Phase 3: Registering Your AI Agents on Masumi](#phase-3-registering-your-ai-agents-on-masumi)
6. [Phase 4: Integrating Masumi with Your Mobile App](#phase-4-integrating-masumi-with-your-mobile-app)
7. [Phase 5: Making Your Agent Live](#phase-5-making-your-agent-live)
8. [Phase 6: Testing with Real Test Tokens](#phase-6-testing-with-real-test-tokens)
9. [Troubleshooting](#troubleshooting)

---

## Overview

### What You'll Achieve

By following this guide, you will:

1. ✅ Set up a Cardano testnet wallet with real test ADA
2. ✅ Configure Masumi Payment Service and Registry Service on localhost
3. ✅ Register your 3 AI agents (Medaa1, Medaa2, Medaa3) on Masumi network
4. ✅ Integrate Masumi APIs into your React Native mobile app
5. ✅ Make your agents live and interactable on the Masumi network
6. ✅ Test real token transactions using test ADA on PreProd testnet
7. ✅ View wallet addresses and transactions in your mobile app

### Timeline

- **Phase 1-2**: 1-2 hours (Setup)
- **Phase 3-4**: 2-3 hours (Integration)
- **Phase 5-6**: 1-2 hours (Testing & Deployment)
- **Total**: 4-7 hours

---

## Understanding the Architecture

### Current Architecture (What You Have Now)

```
┌─────────────────────────────────────────────────────┐
│           Your React Native Mobile App               │
├─────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ Medaa1   │  │ Medaa2   │  │ Medaa3   │          │
│  │ Agent    │  │ Agent    │  │ Agent    │          │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘          │
│       │             │             │                  │
│       └─────────────┼─────────────┘                  │
│                     │                                 │
│             ┌───────▼────────┐                       │
│             │ Local Event    │                       │
│             │ Bus (Memory)   │                       │
│             └────────────────┘                       │
│                                                       │
│  Services:                                           │
│  - TokenService (Mock)                               │
│  - WalletService (Browser-based)                     │
│  - GeminiService (AI)                                │
└─────────────────────────────────────────────────────┘
```

### Target Architecture (After Masumi Integration)

```
┌─────────────────────────────────────────────────────────────────┐
│              Your React Native Mobile App                       │
├─────────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                      │
│  │ Medaa1   │  │ Medaa2   │  │ Medaa3   │                      │
│  │ Agent    │  │ Agent    │  │ Agent    │                      │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘                      │
│       │             │             │                              │
│       └─────────────┼─────────────┘                              │
│                     │                                             │
│             ┌───────▼────────────┐                               │
│             │ Masumi Client      │                               │
│             │ Service            │                               │
│             └──────┬─────────────┘                               │
└────────────────────┼───────────────────────────────────────────┘
                     │
         ┌───────────▼───────────┐
         │  Masumi Services      │
         │  (localhost:3000/3001)│
         ├───────────────────────┤
         │ - Payment Service     │
         │ - Registry Service    │
         └──────┬────────────────┘
                │
    ┌───────────▼────────────┐
    │  Cardano Blockchain     │
    │  (PreProd Testnet)      │
    ├─────────────────────────┤
    │  - Real Test ADA        │
    │  - Agent NFTs           │
    │  - Transactions         │
    │  - Smart Contracts      │
    └─────────────────────────┘
```

---

## Phase 1: Setting Up Cardano Testnet & Test Tokens

### Step 1.1: Install a Cardano Testnet Wallet

You'll need a wallet that supports the Cardano **PreProd Testnet**.

#### Recommended Wallets:

1. **Eternl Wallet** (Best for testnet)
   - Download: https://eternl.io/
   - Supports mobile and browser extension
   - Easy testnet switching

2. **Nami Wallet**
   - Download: https://namiwallet.io/
   - Browser extension only
   - User-friendly interface

3. **Typhon Wallet**
   - Download: https://typhonwallet.io/
   - Full-featured
   - Good for developers

#### Installation Steps (Using Eternl):

```
1. Go to https://eternl.io/
2. Click "Download" → Select your browser (Chrome/Firefox/Brave)
3. Install the extension
4. Click the extension icon
5. Select "Create New Wallet"
6. Save your recovery phrase (24 words) - CRITICAL!
7. Set a spending password
```

### Step 1.2: Switch Wallet to PreProd Testnet

> [!IMPORTANT]
> By default, wallets connect to **Mainnet**. You MUST switch to **PreProd Testnet** for testing.

#### In Eternl Wallet:

```
1. Open Eternl extension
2. Click on "Mainnet" at the top
3. Select "Pre-Production Testnet" from dropdown
4. Wallet will reload on testnet network
5. You'll see "PreProd" indicated at the top
```

#### In Nami Wallet:

```
1. Open Nami
2. Go to Settings (gear icon)
3. Scroll to "Network"
4. Toggle to "Preprod Testnet"
5. Return to main screen
```

### Step 1.3: Get Your Testnet Wallet Address

```
1. In your wallet, click "Receive"
2. Copy your wallet address
3. It should start with: addr_test1...
4. Save this address - you'll need it multiple times
```

**Example Testnet Address Format:**
```
addr_test1qz5g2x8p3w4m9n7v6c5b4a3s2d1f0g9h8j7k6l5m4n3b2c1d0e9f8g7h6j5k4l3m2n1b0c9d8e7f6g5h4j3k2l1m0n9b8
```

### Step 1.4: Get Test ADA from Faucet

> [!NOTE]
> Test ADA has **NO real-world value**. It's free and used only for testing.

#### Official Cardano Testnet Faucet:

**URL**: https://docs.cardano.org/cardano-testnet/tools/faucet/

#### Step-by-Step Process:

```
1. Go to https://docs.cardano.org/cardano-testnet/tools/faucet/
2. Select Environment: "Preprod"
3. Select Action: "Receive test ADA"
4. Paste your testnet address (addr_test1...)
5. Leave "API Key (Optional)" blank
6. Complete the "I'm not a robot" captcha
7. Click "Request funds"
8. Wait 30-60 seconds
```

#### What You'll Receive:

- **Amount**: ~1000 test ADA
- **Limit**: Once per day per IP address
- **Time**: Usually arrives within 1 minute

#### Verify Receipt:

```
1. Open your wallet
2. Check balance
3. You should see 1000 tADA (test ADA)
4. View transaction in wallet history
```

#### Alternative Faucets (if official is down):

- **Gimbalabs**: https://gimbalabs.com/faucet
- **BuildOnCardano**: https://builtoncardano.com/faucet

### Step 1.5: Verify Your Testnet Setup

**Checklist:**

- [ ] Wallet installed
- [ ] Wallet switched to PreProd Testnet
- [ ] Testnet address obtained (starts with addr_test1)
- [ ] Test ADA received (check balance = 1000 tADA)
- [ ] Wallet recovery phrase saved securely

---

## Phase 2: Setting Up Masumi Development Environment

### Step 2.1: Understanding Masumi Services

Masumi network has **two core services** you need to run on localhost:

1. **Payment Service** (Port 3001)
   - Handles wallet management
   - Processes transactions
   - Agent registration
   - API authentication

2. **Registry Service** (Port 3000)
   - Queries registered agents
   - Agent discovery
   - Health checks
   - Read-only operations

### Step 2.2: Clone Masumi Services

Masumi services are available on GitHub and have been cloned:

**Location:**
- Payment Service: `C:\Users\Michael\Desktop\masumi-payment-service`
- Registry Service: `C:\Users\Michael\masumi-registry-service`

**To clone manually (if needed):**

```bash
# Navigate to your development folder
cd C:\Users\Michael\Desktop

# Clone Payment Service
git clone https://github.com/masumi-network/masumi-payment-service.git
cd masumi-payment-service
npm install

# Clone Registry Service (in parent directory)
cd C:\Users\Michael
git clone https://github.com/masumi-network/masumi-registry-service.git
cd masumi-registry-service
npm install
```

### Step 2.3: Configure Environment Variables

#### For Payment Service:

Edit file: `C:\Users\Michael\Desktop\masumi-payment-service\.env`

**Configuration:**
```env
# Network Configuration
NETWORK=Preprod
NODE_ENV=development

# Payment Service Configuration
PORT=3001
API_VERSION=v1

# Database Configuration
DATABASE_URL="postgresql://postgres:password@localhost:5432/masumi_payment?schema=public"

# Encryption Key (32+ characters)
ENCRYPTION_KEY="12345678901234567890123456789012"

# Blockfrost API Configuration
BLOCKFROST_API_KEY_PREPROD="preprodHdxaAUbZjQOeUD8YCt421BV4E19zvEno"
CARDANO_NETWORK=preprod

# Admin Key
ADMIN_KEY="rdm_admin_key_secure_change_me"
```

#### For Registry Service:

Edit file: `C:\Users\Michael\masumi-registry-service\.env`

**Configuration:**
```env
# Network Configuration
NETWORK=Preprod
NODE_ENV=development

# Registry Service Configuration
PORT=3000
API_VERSION=v1

# Database Configuration
DATABASE_URL="postgresql://postgres:password@localhost:5432/masumi_registry?schema=public"

# Blockfrost API Configuration
BLOCKFROST_API_KEY_PREPROD="preprodHdxaAUbZjQOeUD8YCt421BV4E19zvEno"
CARDANO_NETWORK=preprod

# Payment Service Connection
PAYMENT_SERVICE_URL="http://localhost:3001/api/v1"

# Admin Key
ADMIN_KEY="rdm_admin_key_secure_change_me"
```

### Step 2.4: Set Up PostgreSQL Database

Both services require PostgreSQL. You can:

**Option A: Install PostgreSQL locally**
```bash
# Download from: https://www.postgresql.org/download/windows/
# Install PostgreSQL 14+
# Create databases:
createdb masumi_payment
createdb masumi_registry
```

**Option B: Use Docker (recommended)**
```bash
# Start PostgreSQL container
docker run --name masumi-postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_USER=postgres \
  -p 5432:5432 \
  -d postgres:16-alpine
```

### Step 2.5: Run Database Migrations

**Payment Service:**
```bash
cd C:\Users\Michael\Desktop\masumi-payment-service
npm run prisma:generate
npm run prisma:migrate
```

**Registry Service:**
```bash
cd C:\Users\Michael\masumi-registry-service
npm run prisma:generate
npm run prisma:migrate
```

### Step 2.6: Start Masumi Services

#### Using Batch Scripts (Windows):

```bash
cd C:\Users\Michael\Desktop\Cardano
.\scripts\start-masumi-services.bat
```

#### Manual Start:

**Terminal 1 - Payment Service:**
```bash
cd C:\Users\Michael\Desktop\masumi-payment-service
npm run dev
# Should see: "Payment Service running on http://localhost:3001"
```

**Terminal 2 - Registry Service:**
```bash
cd C:\Users\Michael\masumi-registry-service
npm run dev
# Should see: "Registry Service running on http://localhost:3000"
```

### Step 2.7: Verify Services Are Running

**Using Test Script:**
```bash
cd C:\Users\Michael\Desktop\Cardano
node scripts/test-masumi-connection.js
```

**Manual Verification:**
```bash
# Test Payment Service
curl http://localhost:3001/api/v1/health
# Expected: {"status":"ok","service":"payment"}

# Test Registry Service
curl http://localhost:3000/api/v1/health
# Expected: {"status":"ok","service":"registry"}
```

---

## Phase 3: Registering Your AI Agents on Masumi

### Step 3.1: Create Payment API Key

First, you need an API key to authenticate with Masumi:

```bash
# Get your Payment API Key
curl -X GET http://localhost:3001/api/v1/api-key/
```

**Response:**
```json
{
  "apiKey": "msk_1234567890abcdef...",
  "created": "2024-11-26T14:52:24Z"
}
```

**Save this API key!** You'll use it for all subsequent requests.

### Step 3.2: Get Payment Source Information

Before registering agents, get your wallet information:

```bash
curl -X GET http://localhost:3001/api/v1/payment-source/ \
  -H "token: msk_1234567890abcdef..."
```

**Response:**
```json
{
  "paymentSources": [
    {
      "network": "PREPROD",
      "walletVkey": "addr_test1qz5g2x8p3w4m9n7...",
      "balance": 1000000000
    }
  ]
}
```

**Copy the `walletVkey`** - this is needed for registration.

### Step 3.3: Fund Your Payment Wallet

The Payment Service creates a wallet for transactions. You need to fund it:

```bash
# 1. Get the payment wallet address from payment-source response
# 2. Send test ADA from your testnet wallet to this address
# 3. Send at least 50 test ADA (registration costs ~5 ADA)

# You can do this via your wallet UI:
# - Open Eternl wallet
# - Click "Send"
# - Paste payment wallet address
# - Amount: 50 ADA
# - Confirm transaction
```

### Step 3.4: Register Medaa1 Agent (Goal Setting Agent)

Now register your first agent!

```bash
curl -X POST http://localhost:3001/api/v1/registry \
  -H "Content-Type: application/json" \
  -H "token: msk_1234567890abcdef..." \
  -d '{
    "agentName": "RDM-Medaa1-GoalAgent",
    "description": "AI agent for goal creation, tracking, and reflection capture",
    "version": "1.0.0",
    "capabilities": [
      "goal_creation",
      "progress_tracking",
      "reflection_capture",
      "reminder_management",
      "ai_goal_suggestions"
    ],
    "endpoint": "https://your-app-domain.com/api/medaa1",
    "walletVkey": "addr_test1qz5g2x8p3w4m9n7...",
    "network": "PREPROD"
  }'
```

**Response:**
```json
{
  "success": true,
  "agentId": "agent_medaa1_1234567890",
  "nftTxHash": "abc123def456...",
  "registrationCost": 5000000,
  "message": "Agent registered successfully. NFT minted."
}
```

> [!IMPORTANT]
> **Save `agentId`** - This is your agent's unique identifier on Masumi network!

### Step 3.5: Register Medaa2 Agent (Token Management Agent)

```bash
curl -X POST http://localhost:3001/api/v1/registry \
  -H "Content-Type: application/json" \
  -H "token: msk_1234567890abcdef..." \
  -d '{
    "agentName": "RDM-Medaa2-TokenAgent",
    "description": "Handles token transfers, smart contract execution, and reward distribution",
    "version": "1.0.0",
    "capabilities": [
      "token_transfer",
      "smart_contract_execution",
      "reward_distribution",
      "penalty_enforcement",
      "balance_tracking"
    ],
    "endpoint": "https://your-app-domain.com/api/medaa2",
    "walletVkey": "addr_test1qz5g2x8p3w4m9n7...",
    "network": "PREPROD"
  }'
```

**Save the returned `agentId` for Medaa2.**

### Step 3.6: Register Medaa3 Agent (Charity Distribution Agent)

```bash
curl -X POST http://localhost:3001/api/v1/registry \
  -H "Content-Type: application/json" \
  -H "token: msk_1234567890abcdef..." \
  -d '{
    "agentName": "RDM-Medaa3-CharityAgent",
    "description": "Manages periodic charity distributions from reward and remorse purses",
    "version": "1.0.0",
    "capabilities": [
      "charity_distribution",
      "purse_monitoring",
      "allocation_management",
      "impact_tracking"
    ],
    "endpoint": "https://your-app-domain.com/api/medaa3",
    "walletVkey": "addr_test1qz5g2x8p3w4m9n7...",
    "network": "PREPROD"
  }'
```

**Save the returned `agentId` for Medaa3.**

### Step 3.7: Verify Agent Registrations

Check that all agents are registered:

```bash
# Query Registry Service
curl -X GET http://localhost:3000/api/v1/registry/
```

**Response:**
```json
{
  "agents": [
    {
      "agentId": "agent_medaa1_1234567890",
      "agentName": "RDM-Medaa1-GoalAgent",
      "status": "active",
      "nftTokenId": "..."
    },
    {
      "agentId": "agent_medaa2_1234567891",
      "agentName": "RDM-Medaa2-TokenAgent",
      "status": "active",
      "nftTokenId": "..."
    },
    {
      "agentId": "agent_medaa3_1234567892",
      "agentName": "RDM-Medaa3-CharityAgent",
      "status": "active",
      "nftTokenId": "..."
    }
  ]
}
```

---

## Phase 4: Integrating Masumi with Your Mobile App

### Step 4.1: Update Mobile App Configuration

The configuration files have already been created:

- `config/masumiConfig.ts` - Masumi service configuration
- `config/cardanoConfig.ts` - Blockfrost API configuration
- `services/masumiClient.ts` - Masumi API client
- `services/blockfrostService.ts` - Blockfrost API wrapper

### Step 4.2: Update Environment Variables

Update your mobile app's `.env` file with the API key and agent IDs:

```env
# Masumi Configuration
MASUMI_PAYMENT_SERVICE_URL=http://localhost:3001/api/v1
MASUMI_REGISTRY_SERVICE_URL=http://localhost:3000/api/v1
MASUMI_NETWORK=PREPROD
MASUMI_API_KEY=msk_your_api_key_here

# Agent IDs (from registration)
MASUMI_AGENT_ID_MEDAA1=agent_medaa1_1234567890
MASUMI_AGENT_ID_MEDAA2=agent_medaa2_1234567891
MASUMI_AGENT_ID_MEDAA3=agent_medaa3_1234567892

# Blockfrost Configuration
BLOCKFROST_TESTNET_KEY=preprodHdxaAUbZjQOeUD8YCt421BV4E19zvEno
CARDANO_NETWORK=testnet
```

### Step 4.3: Connect Mobile App to Localhost Services

**For Mobile Device Testing:**

Since mobile devices can't access `localhost` directly, you have two options:

**Option A: Use Your Computer's IP Address**

1. Find your computer's local IP:
   ```bash
   # Windows
   ipconfig
   # Look for IPv4 Address (e.g., 192.168.1.100)
   ```

2. Update `.env`:
   ```env
   MASUMI_PAYMENT_SERVICE_URL=http://192.168.1.100:3001/api/v1
   MASUMI_REGISTRY_SERVICE_URL=http://192.168.1.100:3000/api/v1
   ```

3. Make sure Windows Firewall allows connections on ports 3000 and 3001

**Option B: Use ngrok Tunnel**

```bash
# Install ngrok: https://ngrok.com/download
# Start tunnel for Payment Service
ngrok http 3001

# Start tunnel for Registry Service (new terminal)
ngrok http 3000

# Use the ngrok URLs in .env:
# MASUMI_PAYMENT_SERVICE_URL=https://abc123.ngrok.io/api/v1
```

### Step 4.4: Update Wallet Service

The wallet service has been updated to:
- Default to PreProd testnet
- Use Blockfrost API for real balance queries
- Support full wallet address display
- Show network badge (PreProd/Mainnet)

### Step 4.5: Update Wallet Header Component

The WalletHeader component now:
- Shows PreProd testnet indicator
- Displays full wallet address (clickable to copy)
- Fetches real balance from Blockfrost
- Has refresh button
- Shows network badge

---

## Phase 5: Making Your Agent Live

### Step 5.1: Test Masumi Connection from Mobile App

Add this test function to your app:

```typescript
import { getMasumiClient } from './services/masumiClient';

const testMasumiConnection = async () => {
  console.log('Testing Masumi connection...');
  
  const masumiClient = getMasumiClient();
  
  // Test health checks
  const isHealthy = await masumiClient.healthCheck();
  console.log('Masumi services healthy:', isHealthy);
  
  // Test agent query
  const agents = await masumiClient.queryAgents();
  console.log('Registered agents:', agents);
  
  return isHealthy;
};
```

### Step 5.2: Publish Events to Masumi

Update your agent network to publish events:

```typescript
import { getMasumiClient } from './services/masumiClient';
import { masumiConfig } from './config/masumiConfig';

// In your agent network publish method:
const masumiClient = getMasumiClient();

const masumiEvent = {
  eventType: 'GOAL_CREATED',
  agentId: masumiConfig.agentIds.medaa1,
  payload: goalData,
  timestamp: new Date(),
};

await masumiClient.publishEvent(masumiEvent);
```

---

## Phase 6: Testing with Real Test Tokens

### Step 6.1: Connect Wallet in Mobile App

1. Open your mobile app
2. Navigate to wallet connection screen
3. Select PreProd testnet
4. Connect your Eternl wallet (or enter address manually)
5. Verify address is displayed correctly

### Step 6.2: View Real Balance

1. The WalletHeader should show your real test ADA balance
2. Balance is fetched from Blockfrost API
3. Click refresh button to update balance

### Step 6.3: Test Transaction Viewing

Transactions will be visible through:
- Blockfrost API queries
- Wallet service transaction history
- Transaction hash links to Cardanoscan

---

## Troubleshooting

### Common Issues & Solutions

#### 1. "Cannot connect to Masumi services"

**Problem**: App can't reach localhost:3001 or localhost:3000

**Solutions**:
- Use your computer's IP address instead of localhost
- Check services are running: `curl http://localhost:3001/api/v1/health`
- Check firewall isn't blocking ports 3000, 3001
- Use ngrok tunnel for mobile device access

#### 2. "Agent registration failed"

**Problem**: Registration returns error

**Solutions**:
- Check wallet has sufficient test ADA (need at least 10 tADA)
- Verify Blockfrost API key is correct
- Check Payment Service logs for errors
- Ensure payment wallet is funded

#### 3. "Test ADA not received from faucet"

**Problem**: Faucet request succeeded but no tokens in wallet

**Solutions**:
- Wait 5 minutes (sometimes delayed)
- Check you're on PreProd testnet in wallet
- Verify address starts with "addr_test1"
- Try alternative faucet

#### 4. "Mobile app can't connect to localhost"

**Problem**: Mobile device can't reach services

**Solutions**:
- Use computer's IP address (192.168.1.x)
- Use ngrok tunnel
- Ensure mobile and computer are on same WiFi network
- Check firewall settings

#### 5. "Wallet balance not showing"

**Problem**: Balance shows 0 or error

**Solutions**:
- Verify wallet is connected and address is correct
- Check Blockfrost API key is valid
- Verify address is on PreProd testnet
- Check network connectivity

---

## Summary & Next Steps

### What You've Accomplished ✅

1. ✅ Set up Cardano PreProd testnet wallet
2. ✅ Obtained real test ADA from faucet
3. ✅ Installed and configured Masumi services
4. ✅ Registered 3 AI agents on Masumi network
5. ✅ Integrated Masumi APIs with your React Native app
6. ✅ Connected mobile app to localhost services
7. ✅ Viewed real wallet addresses and balances

### Your Agents Are Now:

- 🌐 **Live on Masumi Network**: Discoverable by other agents
- 🔐 **Blockchain-Verified**: Registered via NFTs on Cardano
- 💰 **Handling Real Test Tokens**: Actual testnet transactions
- 📡 **Accessible via APIs**: HTTP endpoints for interaction
- 🔄 **Event-Driven**: Publishing events to decentralized network

### Next Steps for Production

1. **Deploy Agent Endpoints**: Set up server endpoints for agents
2. **Move to Mainnet**: Switch to mainnet when ready
3. **Security Hardening**: Use environment variables for all secrets
4. **Monitoring**: Set up error tracking and monitoring
5. **Scaling**: Use cloud infrastructure for production

---

**You're now fully integrated with Masumi and ready to build on Cardano! 🚀**

