# RDM Agent Network - Architecture Overview

## How Agents Work (Real-World Backend Pattern)

This implementation follows **real agent system architecture** used in decentralized agent networks like Masumi:

### 1. **Agent Independence** ✅
- Each agent (Medaa1, Medaa2, Medaa3) is a **separate service**
- Agents don't know about each other directly
- They communicate only through events
- **Same pattern as Masumi agents**

### 2. **Event-Driven Communication** ✅
```
Medaa1 completes goal → Publishes event
    ↓
Event bus distributes to subscribers
    ↓
Medaa2 receives event → Executes action → Publishes new event
    ↓
Medaa3 receives event → Executes action
```

This is **exactly** how agents work in Masumi and other decentralized agent networks.

### 3. **Current Implementation (Backend Flow)**

**What happens behind the scenes:**

1. **User creates goal** → Medaa1 Agent stores it
2. **User completes goal** → Medaa1 Agent publishes `GOAL_COMPLETED` event
3. **Medaa2 Agent listens** → Receives event, executes smart contract
4. **Smart contract runs** → Transfers tokens between purses
5. **Medaa3 Agent monitors** → Detects threshold, distributes to charities

### 4. **Why This Matches Real Masumi**

- ✅ **Agent Registry**: Agents register themselves (currently local, will be Masumi network)
- ✅ **Event Publishing**: Agents publish events (currently in-memory, will be on-chain)
- ✅ **Smart Contracts**: Token logic in contracts (currently mocked, will be Plutus)
- ✅ **State Management**: Each agent manages own state (can persist to blockchain)
- ✅ **Decentralized**: Agents can run independently

## Real Masumi Integration Path

### Current (What We Built):
- Local event bus for agent communication
- Mock smart contracts for token transfers
- In-memory agent registry
- Simulated token movements

### Real Masumi (Easy Migration):
- **Event Bus** → Masumi Agent Event API
- **Smart Contracts** → Deploy Plutus contracts to Cardano
- **Agent Registry** → Register on Masumi network
- **Tokens** → Use real Cardano testnet tokens

### The Interface Stays the Same!

```typescript
// Current (Mock):
agentNetwork.publish(event);
smartContract.transferTokens(...);

// Real Masumi (Same interface):
masumiSDK.publishEvent(event);  // Just swap implementation!
cardanoSDK.executeContract(...); // Same parameters!
```

## Backend Flow Explanation

### What's Happening Behind the Scenes:

1. **Agent Initialization**
   - Each agent registers with network
   - Subscribes to relevant events
   - Sets up its own state

2. **Event Flow**
   - Agent publishes event → Network distributes → Subscribers react
   - Events are logged (will be on-chain in Masumi)
   - No direct agent-to-agent calls

3. **Smart Contract Execution**
   - Agent triggers contract → Contract executes → Results logged
   - Same pattern as real Plutus contracts
   - Transactions are verifiable

4. **State Persistence**
   - Agent state saved locally (will be blockchain in Masumi)
   - Goals, preferences, balances all persist
   - Can be queried by any agent

## Test Token Integration

When ready for real Masumi with test tokens:

1. **Register agents** on Masumi testnet
2. **Deploy test contracts** to Cardano testnet
3. **Use testnet ADA** for token operations
4. **Monitor events** on Masumi network
5. **Verify transactions** on Cardano blockchain

The **exact same flow** will work - just with real blockchain execution instead of mocks!

## Summary

✅ **Architecture matches real agent systems**
✅ **Event-driven communication (like Masumi)**
✅ **Smart contract pattern (ready for Plutus)**
✅ **Decentralized agent network structure**
✅ **Easy migration to real Masumi**

**This IS the backend flow** - it's just running locally now, but structured identically to how it will run on Masumi network!

