# Masumi Integration - Quick Start Guide

**5-minute setup checklist for Masumi services integration**

## Prerequisites

- [ ] Node.js 18+ installed
- [ ] Docker Desktop installed (optional, for Docker approach)
- [ ] PostgreSQL installed (or use Docker)
- [ ] Blockfrost API key: `preprodHdxaAUbZjQOeUD8YCt421BV4E19zvEno`

## Quick Setup (Backend)

### Step 1: Clone Repositories
```bash
cd C:\Users\Michael\Desktop
git clone https://github.com/masumi-network/masumi-payment-service.git
git clone https://github.com/masumi-network/masumi-registry-service.git
```

### Step 2: Install Dependencies
```bash
cd masumi-payment-service
npm install

cd ../masumi-registry-service
npm install
```

### Step 3: Configure Environment

**Payment Service** (`masumi-payment-service/.env`):
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/masumi_payment?schema=public"
ENCRYPTION_KEY="12345678901234567890123456789012"
BLOCKFROST_API_KEY_PREPROD="preprodHdxaAUbZjQOeUD8YCt421BV4E19zvEno"
PORT=3001
```

**Registry Service** (`masumi-registry-service/.env`):
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/masumi_registry?schema=public"
BLOCKFROST_API_KEY_PREPROD="preprodHdxaAUbZjQOeUD8YCt421BV4E19zvEno"
PORT=3000
PAYMENT_SERVICE_URL="http://localhost:3001/api/v1"
```

### Step 4: Setup Database
```bash
# Payment Service
cd masumi-payment-service
npm run prisma:generate
npm run prisma:migrate

# Registry Service
cd ../masumi-registry-service
npm run prisma:generate
npm run prisma:migrate
```

### Step 5: Start Services
```bash
# Terminal 1 - Payment Service
cd masumi-payment-service
npm run dev

# Terminal 2 - Registry Service
cd masumi-registry-service
npm run dev
```

### Step 6: Verify Services
```bash
# Test health endpoints
curl http://localhost:3001/api/v1/health
curl http://localhost:3000/api/v1/health

# Get API key
curl http://localhost:3001/api/v1/api-key/
```

## Quick Setup (Docker)

### Step 1: Start Services
```bash
cd C:\Users\Michael\Desktop\Cardano
docker-compose -f docker-compose.masumi.yml up -d
```

### Step 2: Verify Services
```bash
docker-compose -f docker-compose.masumi.yml ps
docker-compose -f docker-compose.masumi.yml logs -f
```

## Mobile App Configuration

### Step 1: Add to `.env` file
```env
MASUMI_PAYMENT_SERVICE_URL=http://localhost:3001/api/v1
MASUMI_REGISTRY_SERVICE_URL=http://localhost:3000/api/v1
MASUMI_NETWORK=PREPROD
BLOCKFROST_TESTNET_KEY=preprodHdxaAUbZjQOeUD8YCt421BV4E19zvEno
```

### Step 2: Get API Key
After services start, get your API key:
```bash
curl http://localhost:3001/api/v1/api-key/
```

Add to `.env`:
```env
MASUMI_API_KEY=<your_api_key_here>
```

### Step 3: For Mobile Device Access

**Option A: Use your computer's IP address**
```env
MASUMI_PAYMENT_SERVICE_URL=http://192.168.1.100:3001/api/v1
MASUMI_REGISTRY_SERVICE_URL=http://192.168.1.100:3000/api/v1
```

**Option B: Use ngrok tunnel**
```bash
ngrok http 3001
ngrok http 3000
```

## Register Agents

```bash
# Use the API key from Step 2
export MASUMI_API_KEY="msk_..."

# Register Medaa1 Agent
curl -X POST http://localhost:3001/api/v1/registry \
  -H "Content-Type: application/json" \
  -H "token: $MASUMI_API_KEY" \
  -d '{
    "agentName": "RDM-Medaa1-GoalAgent",
    "description": "Goal creation and tracking agent",
    "version": "1.0.0",
    "capabilities": ["goal_creation", "progress_tracking"],
    "endpoint": "https://your-endpoint.com/api/medaa1",
    "walletVkey": "addr_test1...",
    "network": "PREPROD"
  }'
```

## Common Issues

- **Port already in use**: Change PORT in .env files
- **Database connection failed**: Check PostgreSQL is running
- **API key not working**: Regenerate with `/api/v1/api-key/`
- **Mobile can't connect**: Use IP address or ngrok tunnel

## Next Steps

See full documentation:
- `MASUMI_MOBILE_INTEGRATION_GUIDE.md` - Complete integration guide
- `docs/MASUMI_BACKEND_SETUP.md` - Detailed backend setup
- `docs/MASUMI_DOCKER_SETUP.md` - Docker setup guide

