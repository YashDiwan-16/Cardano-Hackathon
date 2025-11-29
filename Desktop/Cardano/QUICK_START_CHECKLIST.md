# 🚀 Masumi Integration - Quick Start Checklist

Use this checklist to track your progress through the integration process.

---

## Phase 1: Cardano Testnet Setup ⛓️

- [ ] **Install Cardano Wallet** (Eternl/Nami/Typhon)
- [ ] **Switch to PreProd Testnet**
- [ ] **Get Testnet Address** (starts with `addr_test1`)
- [ ] **Request Test ADA from Faucet** (1000 tADA)
- [ ] **Verify Balance** (check wallet shows test ADA)
- [ ] **Save Recovery Phrase** (24 words - CRITICAL!)

**✅ Testnet Address**: `addr_test1_____________________________`  
**✅ Test ADA Balance**: `_______ tADA`

---

## Phase 2: Masumi Services Setup 🛠️

- [ ] **Sign up for Blockfrost** (https://blockfrost.io)
- [ ] **Get PreProd API Key** (starts with `preprod...`)
- [ ] **Clone Payment Service** (`masumi-payment-service`)
- [ ] **Clone Registry Service** (`masumi-registry-service`)
- [ ] **Install Dependencies** (`npm install` in both)
- [ ] **Configure .env files** (add Blockfrost keys)
- [ ] **Start Payment Service** (Port 3001)
- [ ] **Start Registry Service** (Port 3000)
- [ ] **Test Health Endpoints** (both return `status: ok`)

**✅ Blockfrost Key**: `preprod_____________________________`  
**✅ Payment Service**: `http://localhost:3001` ⚪ Running  
**✅ Registry Service**: `http://localhost:3000` ⚪ Running

---

## Phase 3: Agent Registration 🤖

- [ ] **Create Payment API Key**
- [ ] **Get Payment Source Info** (walletVkey)
- [ ] **Fund Payment Wallet** (send 50 tADA)
- [ ] **Register Medaa1** (Goal Agent)
- [ ] **Register Medaa2** (Token Agent)
- [ ] **Register Medaa3** (Charity Agent)
- [ ] **Verify All Agents** (query registry)
- [ ] **Save Agent IDs**

**✅ Payment API Key**: `msk_____________________________`  
**✅ Medaa1 Agent ID**: `agent_medaa1_____________________`  
**✅ Medaa2 Agent ID**: `agent_medaa2_____________________`  
**✅ Medaa3 Agent ID**: `agent_medaa3_____________________`

**Registration Costs**: ~5 tADA per agent × 3 = **15 tADA total**

---

## Phase 4: Code Integration 💻

- [ ] **Install axios** (`npm install axios`)
- [ ] **Create masumiConfig.ts**
- [ ] **Create masumiClient.ts**
- [ ] **Update agentNetwork.ts**
- [ ] **Update agentInitializer.ts**
- [ ] **Test Masumi Connection** (healthCheck)

**✅ Masumi Client**: ⚪ Connected  
**✅ Event Publishing**: ⚪ Working

---

## Phase 5: Agent Server Deployment 🌐

- [ ] **Install Express** (`npm install express`)
- [ ] **Create agentServer.ts**
- [ ] **Implement Agent Endpoints**
- [ ] **Start Agent Server** (Port 4000)
- [ ] **Set Up Tunneling** (ngrok or cloud deployment)
- [ ] **Update Agent Endpoints** in registry
- [ ] **Test Agent Accessibility**

**✅ Agent Server**: `http://localhost:4000` ⚪ Running  
**✅ Public URL**: `https://_____________________________.ngrok.io`

---

## Phase 6: Testing & Verification ✅

- [ ] **Test Goal Creation** (with token pledge)
- [ ] **Test Token Transfer** (Medaa2)
- [ ] **Test Charity Distribution** (Medaa3)
- [ ] **Verify Blockchain Transactions** (PreProd Explorer)
- [ ] **Test Full Integration** (React Native app)
- [ ] **Monitor Agent Events** (Registry Service)

**✅ Test Goal ID**: `goal_____________________________`  
**✅ Test TX Hash**: `_____________________________________`  
**✅ Transaction Status**: ⚪ Confirmed

---

## Verification URLs 🔗

Use these to verify your setup:

### Testnet Resources
- **Faucet**: https://docs.cardano.org/cardano-testnet/tools/faucet/
- **PreProd Explorer**: https://preprod.cardanoscan.io/
- **Blockfrost Dashboard**: https://blockfrost.io/dashboard

### Local Services
- **Payment Service**: http://localhost:3001/api/v1/health
- **Registry Service**: http://localhost:3000/api/v1/health
- **Agent Server**: http://localhost:4000/health

### Test Commands
```bash
# Health Check
curl http://localhost:3001/api/v1/health

# Query Agents
curl http://localhost:3000/api/v1/registry/

# Test Agent Endpoint
curl http://localhost:4000/api/medaa1/input_schema
```

---

## Troubleshooting Quick Fixes 🔧

| Issue | Quick Fix |
|-------|-----------|
| Faucet not working | Try https://gimbalabs.com/faucet |
| Services won't start | Check `npm install` completed |
| Can't connect to services | Verify ports 3000, 3001, 4000 not in use |
| Registration fails | Check payment wallet has 10+ tADA |
| Transaction pending | Wait 10 min, check preprod.cardanoscan.io |
| API key invalid | Generate new: `curl http://localhost:3001/api/v1/api-key/` |

---

## Environment Variables Template 📝

Save this as `.env.masumi`:

```env
# Masumi Configuration
MASUMI_API_KEY=msk_your_api_key_here
MASUMI_PAYMENT_URL=http://localhost:3001/api/v1
MASUMI_REGISTRY_URL=http://localhost:3000/api/v1
MASUMI_NETWORK=PREPROD

# Agent IDs
MEDAA1_AGENT_ID=agent_medaa1_your_id
MEDAA2_AGENT_ID=agent_medaa2_your_id
MEDAA3_AGENT_ID=agent_medaa3_your_id

# Cardano
BLOCKFROST_PROJECT_ID=preprod_your_key_here
CARDANO_NETWORK=preprod

# Agent Server
AGENT_PORT=4000
AGENT_PUBLIC_URL=https://your-url.ngrok.io
```

---

## Progress Tracker 📊

Track your overall progress:

```
Phase 1: Testnet Setup         [    ] 0/6
Phase 2: Masumi Services       [    ] 0/9
Phase 3: Agent Registration    [    ] 0/8
Phase 4: Code Integration      [    ] 0/6
Phase 5: Agent Deployment      [    ] 0/7
Phase 6: Testing               [    ] 0/6

Total Progress:                [    ] 0/42 (0%)
```

Update this as you complete each checkbox!

---

## Success Criteria ✨

You're fully integrated when you can:

1. ✅ Create a goal in your app
2. ✅ See event published to Masumi network
3. ✅ Complete the goal with verification
4. ✅ Trigger token transfer via Medaa2
5. ✅ See transaction confirmed on PreProd Explorer
6. ✅ Query your agent from Masumi Registry
7. ✅ Receive test ADA in your wallet

---

## Next Steps After Integration 🎯

1. **Security**: Add authentication, rate limiting
2. **Monitoring**: Set up error tracking, metrics
3. **Testing**: Write automated tests
4. **Documentation**: Document your agent APIs
5. **Mainnet Prep**: Plan migration from testnet
6. **Community**: Share your progress, get feedback

---

**Good luck with your integration! 🚀**

Questions? Check the main guide: `MASUMI_TESTNET_INTEGRATION_GUIDE.md`
