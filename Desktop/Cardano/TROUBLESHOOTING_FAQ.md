# 🔧 Masumi Integration - Troubleshooting & FAQ

**Complete troubleshooting guide for common issues during Masumi integration**

---

## Table of Contents

1. [Phase 1 Issues - Testnet Setup](#phase-1-issues---testnet-setup)
2. [Phase 2 Issues - Masumi Services](#phase-2-issues---masumi-services)
3. [Phase 3 Issues - Agent Registration](#phase-3-issues---agent-registration)
4. [Phase 4 Issues - Code Integration](#phase-4-issues---code-integration)
5. [Phase 5 Issues - Deployment](#phase-5-issues---deployment)
6. [Phase 6 Issues - Testing](#phase-6-issues---testing)
7. [General Issues](#general-issues)
8. [FAQ](#faq)

---

## Phase 1 Issues - Testnet Setup

### ❌ Issue: Wallet not switching to testnet

**Symptoms:**
- Wallet still shows "Mainnet"
- Address starts with "addr1" instead of "addr_test1"
- Can't get test ADA

**Solutions:**

```
Eternl Wallet:
1. Click "Mainnet" at top of wallet
2. Select "Pre-Production Testnet" from dropdown
3. Wait for wallet to reload (30 seconds)
4. Verify "PreProd" shown at top
5. Check address starts with "addr_test1"

Nami Wallet:
1. Click gear icon (Settings)
2. Scroll to "Network" section
3. Toggle to "Preprod Testnet"
4. Close and reopen wallet
5. Verify network change

If still not working:
- Clear browser cache
- Reinstall wallet extension
- Try different wallet (Typhon/Yoroi)
```

---

### ❌ Issue: Test ADA faucet not working

**Symptoms:**
- Faucet request succeeds but no tokens received
- "Request successful" but wallet balance is 0
- Faucet returns error

**Solutions:**

**Solution 1: Wait longer**
```
- Test ADA can take up to 10 minutes
- Check wallet every 2 minutes
- Refresh wallet balance manually
```

**Solution 2: Verify correct network**
```bash
# Make absolutely sure you're on PreProd
1. Open wallet settings
2. Confirm "PreProd Testnet" or "Pre-Production"
3. NOT "Preview" or "Mainnet"
4. Address MUST start with "addr_test1"
```

**Solution 3: Try alternative faucets**
```
Primary: https://docs.cardano.org/cardano-testnet/tools/faucet/
Alternative 1: https://gimbalabs.com/faucet
Alternative 2: https://builtoncardano.com/faucet

Discord: Ask in #testnet-faucet channel
- Cardano Discord: https://discord.gg/cardano
- Provide your testnet address
- Usually get help within hours
```

**Solution 4: IP rate limiting**
```
If you've requested multiple times:
- Wait 24 hours
- Try from different network/VPN
- Use different browser
- Request smaller amount
```

---

### ❌ Issue: Can't recover wallet with seed phrase

**Symptoms:**
- Seed phrase rejected
- "Invalid recovery phrase"
- Wrong number of words

**Solutions:**

```
1. Verify word count (should be 15 or 24 words)
2. Check for typos in each word
3. Ensure correct word order
4. Use correct wallet app (phrase from Eternl → restore in Eternl)
5. Try BIP39 word list verification tool

If lost:
- If wallet still accessible, create new one
- Transfer any test ADA to new wallet
- Save new recovery phrase CORRECTLY this time
```

---

## Phase 2 Issues - Masumi Services

### ❌ Issue: Cannot clone Masumi repositories

**Symptoms:**
- `git clone` returns 404 error
- "Repository not found"
- Authentication required

**Solutions:**

**If repositories are private:**
```bash
1. Join Masumi Discord: https://discord.gg/masumi
2. Request access to repositories
3. Provide your GitHub username
4. Wait for repository access approval

Alternative:
- Check Masumi documentation site
- Look for alternative installation methods
- Check if npm packages available
```

**If repositories don't exist yet:**
```bash
# Masumi may still be in development
# Create placeholder services for now

mkdir masumi-payment-service masumi-registry-service

# Use mock services until Masumi releases
# Focus on understanding the architecture
# Test with local event bus first
```

---

### ❌ Issue: Services won't start

**Symptoms:**
- `npm run dev` returns error
- Port already in use
- Module not found errors

**Solutions:**

**Solution 1: Port conflicts**
```bash
# Check if ports 3000, 3001 are in use
# Windows:
netstat -ano | findstr :3000
netstat -ano | findstr :3001

# Kill process on port 3000:
taskkill /PID <PID_NUMBER> /F

# Or change ports in .env:
PORT=3002  # for payment service
PORT=3003  # for registry service
```

**Solution 2: Dependencies not installed**
```bash
cd masumi-payment-service
rm -rf node_modules package-lock.json
npm cache clean --force
npm install

cd ../masumi-registry-service
rm -rf node_modules package-lock.json
npm install
```

**Solution 3: Node.js version**
```bash
# Check Node version
node --version

# Must be v18 or higher
# If lower, install latest:
# Download from: https://nodejs.org

# Or use nvm:
nvm install 18
nvm use 18
```

**Solution 4: Missing environment variables**
```bash
# Ensure .env file exists
ls -la .env

# If not, create it:
cp .env.example .env

# Or create manually:
cat > .env << EOF
NETWORK=Preprod
PORT=3001
BLOCKFROST_PROJECT_ID=your_key_here
EOF
```

---

### ❌ Issue: Blockfrost API key not working

**Symptoms:**
- "Invalid API key"
- "Authentication failed"
- Services start but can't query blockchain

**Solutions:**

```bash
# 1. Verify key format
echo $BLOCKFROST_PROJECT_ID
# Should start with "preprod" for testnet
# Example: preprodabcdef1234567890

# 2. Check environment
# Ensure you're using PreProd key, not mainnet
# Login to https://blockfrost.io/dashboard
# Verify project is "PreProd" not "Mainnet"

# 3. Regenerate key if needed
# Go to Blockfrost dashboard
# Delete old project
# Create new "PreProd" project
# Copy new key

# 4. Update .env files
# Update in BOTH services:
# masumi-payment-service/.env
# masumi-registry-service/.env

# 5. Restart services
# Stop both services (Ctrl+C)
# Start them again
```

---

## Phase 3 Issues - Agent Registration

### ❌ Issue: API key creation fails

**Symptoms:**
- `/api-key/` endpoint returns error
- "Service unavailable"
- No API key returned

**Solutions:**

```bash
# 1. Verify Payment Service is running
curl http://localhost:3001/api/v1/health
# Should return: {"status":"ok"}

# 2. Check service logs
# Look in payment service terminal for errors

# 3. Try with verbose curl
curl -v http://localhost:3001/api/v1/api-key/

# 4. Check database connection
# Payment Service may need database
# Verify DB credentials in .env

# 5. Use alternative method
# Some Masumi versions may require:
curl -X POST http://localhost:3001/api/v1/api-key/ \
  -H "Content-Type: application/json" \
  -d '{"name": "test-api-key"}'
```

---

### ❌ Issue: Agent registration fails - insufficient funds

**Symptoms:**
- "Insufficient funds for registration"
- "Minimum 5 ADA required"
- Transaction fails

**Solutions:**

```bash
# 1. Check payment wallet balance
curl -X GET http://localhost:3001/api/v1/payment-source/ \
  -H "token: your_api_key"

# Look for "balance" field
# Must have at least 100000000 lovelace (100 ADA)

# 2. Fund payment wallet
# Get payment wallet address from response
# Send test ADA from your testnet wallet:
#   - Open Eternl wallet
#   - Click "Send"
#   - Paste payment wallet address
#   - Amount: 100 ADA
#   - Confirm transaction
#   - Wait 2-5 minutes for confirmation

# 3. Verify funds received
curl -X GET http://localhost:3001/api/v1/payment-source/ \
  -H "token: your_api_key"
# Balance should now show 100+ ADA

# 4. Retry registration
```

---

### ❌ Issue: Agent NFT not minting

**Symptoms:**
- Registration succeeds but no NFT
- Can't find agent in registry
- No transaction hash returned

**Solutions:**

```bash
# 1. Wait for blockchain confirmation
# NFT minting takes 1-3 minutes on testnet
# Check after 5 minutes

# 2. Query registry
curl http://localhost:3000/api/v1/registry/

# 3. Check transaction on blockchain
# If you got tx hash, check:
# https://preprod.cardanoscan.io/transaction/YOUR_TX_HASH

# 4. Check Blockfrost quota
# Free tier has limits
# Login to Blockfrost dashboard
# Check usage metrics
# Upgrade if needed

# 5. Re-register if needed
# Only if 30+ minutes have passed with no NFT
# Use different agent name
```

---

## Phase 4 Issues - Code Integration

### ❌ Issue: Cannot import Masumi client

**Symptoms:**
- `Cannot find module 'masumiClient'`
- Import errors
- TypeScript errors

**Solutions:**

```bash
# 1. Verify file exists
ls -la services/masumiClient.ts

# 2. Check import path
# In your file:
import { getMasumiClient } from '../services/masumiClient';
# NOT: './masumiClient' (wrong path?)

# 3. Check TypeScript compilation
npm run tsc --noEmit
# Fix any compilation errors

# 4. Restart Metro bundler
# Stop the app (Ctrl+C)
# Clear cache:
npm start -- --reset-cache

# 5. Reinstall dependencies
rm -rf node_modules
npm install
```

---

### ❌ Issue: Axios not installed

**Symptoms:**
- `Cannot find module 'axios'`
- "axios is not defined"

**Solutions:**

```bash
# Install axios
npm install axios

# Install types for TypeScript
npm install --save-dev @types/axios

# Verify installation
npm list axios
# Should show: axios@1.x.x

# Restart your app
npm start
```

---

### ❌ Issue: Health check fails

**Symptoms:**
- `masumiClient.healthCheck()` returns false
- Connection refused errors
- Network errors

**Solutions:**

```bash
# 1. Verify services are running
curl http://localhost:3001/api/v1/health
curl http://localhost:3000/api/v1/health

# 2. Check your configuration
# In masumiConfig.ts:
export const masumiConfig = {
  paymentServiceUrl: 'http://localhost:3001/api/v1', # Correct?
  registryServiceUrl: 'http://localhost:3000/api/v1', # Correct?
  // ...
};

# 3. Test from command line
curl -v http://localhost:3001/api/v1/health

# 4. Check firewall
# Windows Firewall may block localhost
# Add exception for ports 3000, 3001

# 5. Try IP instead of localhost
# Change to '127.0.0.1' instead of 'localhost'
```

---

## Phase 5 Issues - Deployment

### ❌ Issue: ngrok not working

**Symptoms:**
- ngrok command not found
- Tunnel won't start
- URL not accessible

**Solutions:**

```bash
# 1. Install ngrok globally
npm install -g ngrok

# Or download from: https://ngrok.com/download

# 2. Authenticate ngrok
ngrok config add-authtoken YOUR_TOKEN
# Get token from: https://dashboard.ngrok.com/

# 3. Start tunnel
ngrok http 4000

# Should see:
# Forwarding: https://abc123.ngrok.io -> http://localhost:4000

# 4. Test URL
curl https://YOUR_TUNNEL_URL/health

# Alternative: Use localtunnel
npm install -g localtunnel
lt --port 4000
```

---

### ❌ Issue: Agent endpoints not accessible

**Symptoms:**
- Masumi can't reach agent endpoints
- 404 errors on agent calls
- Connection timeout

**Solutions:**

```bash
# 1. Verify agent server is running
curl http://localhost:4000/health
# Should return: {"status":"ok"}

# 2. Test endpoints locally
curl http://localhost:4000/api/medaa1/input_schema

# 3. Verify tunnel/deployment
curl https://YOUR_PUBLIC_URL/health

# 4. Check firewall rules
# If deployed to cloud:
# - Check security groups (AWS)
# - Check firewall rules (GCP/Azure)
# - Ensure port 4000 (or your port) is open

# 5. Update registry endpoints
curl -X PATCH http://localhost:3001/api/v1/registry/YOUR_AGENT_ID \
  -H "token: YOUR_API_KEY" \
  -d '{"endpoint": "https://YOUR_PUBLIC_URL/api/medaa1"}'
```

---

## Phase 6 Issues - Testing

### ❌ Issue: Token transfer not confirming

**Symptoms:**
- Transaction stuck in pending
- No TX hash returned
- Timeout errors

**Solutions:**

```bash
# 1. Wait longer
# Testnet can be slow
# Wait 10-15 minutes before considering failed

# 2. Check transaction status
# If you have TX hash:
curl http://localhost:3001/api/v1/payments/YOUR_TX_HASH

# 3. Check on blockchain
https://preprod.cardanoscan.io/transaction/YOUR_TX_HASH

# 4. Verify payment wallet has funds
curl http://localhost:3001/api/v1/payment-source/ \
  -H "token: YOUR_API_KEY"

# 5. Check Blockfrost status
# May be down or rate limited
# Check: https://status.blockfrost.io/

# 6. Retry transaction
# Only after 30+ minutes of no confirmation
```

---

### ❌ Issue: Goal creation works but no tokens pledged

**Symptoms:**
- Goal created successfully
- But no token pledge recorded
- Purse balances are 0

**Solutions:**

```typescript
// 1. Check your goal creation code
const goal = await services.medaa1Agent.createGoal('user123', {
  title: 'Test Goal',
  category: 'SDG_GoodHealth',
  duration: 7,
  pledgedRDM: 100,  // ✅ Make sure this is included!
  verificationMethod: 'self',
});

// 2. Verify token service is initialized
const services = getRDMServices();
await services.tokenService.initialize();

// 3. Check purse balances
const purses = await services.tokenService.getUserPurses('user123');
console.log('Purses:', purses);

// 4. Check if tokens were actually transferred
// May be mock service still - check tokenService.ts
```

---

## General Issues

### ❌ Issue: "Module not found" errors

**Solutions:**

```bash
# 1. Clear cache
npm start -- --reset-cache

# 2. Reinstall node_modules
rm -rf node_modules package-lock.json
npm install

# 3. Check import paths (TypeScript)
# Make sure paths are correct relative to file

# 4. Restart Metro bundler
# Stop (Ctrl+C)
# Start again: npm start
```

---

### ❌ Issue: TypeScript compilation errors

**Solutions:**

```bash
# 1. Check for syntax errors
npm run tsc --noEmit

# 2. Update TypeScript
npm install --save-dev typescript@latest

# 3. Check tsconfig.json
{
  "compilerOptions": {
    "strict": false,  # ✅ Set to false if too strict
    "esModuleInterop": true,
    "skipLibCheck": true
  }
}

# 4. Install missing types
npm install --save-dev @types/node @types/react
```

---

### ❌ Issue: Out of memory errors

**Solutions:**

```bash
# Increase Node.js memory
export NODE_OPTIONS="--max-old-space-size=4096"

# Or in package.json:
{
  "scripts": {
    "start": "NODE_OPTIONS='--max-old-space-size=4096' expo start"
  }
}
```

---

## FAQ

### Q: How much test ADA do I need?
**A**: Minimum 150 tADA total:
- 50 tADA for payment wallet funding
- 15 tADA for agent registrations (5 per agent × 3)
- 85 tADA for testing transactions

### Q: Can I use Preview testnet instead of PreProd?
**A**: No, use **PreProd** (Pre-Production). Preview has shorter epochs which can cause issues. Most tools expect PreProd.

### Q: How long do transactions take on testnet?
**A**: 
- Fast: 1-2 minutes
- Normal: 2-5 minutes  
- Slow: 5-15 minutes
- If >30 minutes, likely failed

### Q: Can I get more test ADA?
**A**:
- Faucet: Once per 24 hours
- Discord: Ask in community channels
- Multiple wallets: Create multiple wallets for more

### Q: What if I lose my API key?
**A**:
```bash
# Generate new one
curl http://localhost:3001/api/v1/api-key/
# Update in config files
```

### Q: Can I delete and re-register agents?
**A**:
```bash
# Yes, but costs ~5 tADA per registration
curl -X DELETE http://localhost:3001/api/v1/registry/AGENT_ID \
  -H "token: API_KEY"
```

### Q: Do I need to keep services running?
**A**: Yes, as long as you're testing. Services must run for agents to work.

### Q: Can I test without real blockchain?
**A**: Yes, use your existing mock services. Integrate Masumi later.

---

## Emergency Reset Procedure

If everything is broken and you want to start fresh:

```bash
# 1. Stop all services
# Ctrl+C in all terminals

# 2. Clear Masumi data
cd masumi-payment-service
rm -rf node_modules .env
cd ../masumi-registry-service
rm -rf node_modules .env

# 3. Clear your app cache
cd ~/Desktop/Cardano
rm -rf node_modules
npm cache clean --force

# 4. Reset wallet (if needed)
# Create new testnet wallet
# Get new test ADA

# 5. Start from Phase 2
# Follow guide from beginning of Phase 2
```

---

## Getting Help

### Before Asking for Help:

1. ✅ Read relevant troubleshooting section above
2. ✅ Check all services are running
3. ✅ Verify configurations are correct
4. ✅ Try restarting everything
5. ✅ Check logs for error messages

### When Asking for Help:

Provide:
- **What phase** you're on
- **What you tried** (specific steps)
- **Error messages** (full text)
- **Environment** (OS, Node version)
- **Service status** (running/stopped)

### Where to Get Help:

1. **Masumi Discord**: https://discord.gg/masumi
2. **Cardano Stack Exchange**: https://cardano.stackexchange.com
3. **Cardano Forum**: https://forum.cardano.org
4. **GitHub Issues**: Check Masumi repositories

---

## Still Stuck?

If you've tried everything:

1. Take a break (seriously, fresh eyes help)
2. Review the architecture diagram
3. Test each component individually
4. Ask in community (Discord/forums)
5. Consider alternative approaches

---

**Remember: Every error is a learning opportunity! 🚀**

**Most issues can be solved by:**
- Reading error messages carefully
- Checking if services are running
- Verifying configurations
- Restarting services

**You've got this! 💪**
