/**
 * Agent Initializer Service
 * Initializes all agents and services for the RDM system
 */
import { GeminiService } from './geminiService';
import { TokenService } from './tokenService';
import { MockSmartContractService } from './mockSmartContract';
import { Medaa1Agent } from './medaa1Agent';
import { Medaa2Agent } from './medaa2Agent';
import { Medaa3Agent } from './medaa3Agent';
import { MarketplaceService } from './marketplaceService';
import { HabitNFTService } from './habitNFTService';
import { LiquidityPoolService } from './liquidityPoolService';
import { VaultService } from './vaultService';
import { VerificationService } from './verificationService';
import { MediaService } from './mediaService';
import { getMasumiClient } from './masumiClient';
import { getAgentNetwork } from './agentNetwork';

export interface RDMServiceContainer {
  geminiService: GeminiService;
  tokenService: TokenService;
  smartContractService: MockSmartContractService;
  medaa1Agent: Medaa1Agent;
  medaa2Agent: Medaa2Agent;
  medaa3Agent: Medaa3Agent;
  marketplaceService: MarketplaceService;
  habitNFTService: HabitNFTService;
  liquidityPoolService: LiquidityPoolService;
  vaultService: VaultService;
  verificationService: VerificationService;
  mediaService: MediaService;
}

let serviceContainer: RDMServiceContainer | null = null;

/**
 * Initialize all services and agents
 */
export async function initializeRDMServices(): Promise<RDMServiceContainer> {
  if (serviceContainer) {
    return serviceContainer;
  }

  // Initialize core services
  const geminiService = new GeminiService();
  const tokenService = new TokenService();
  const smartContractService = new MockSmartContractService(tokenService);
  const verificationService = new VerificationService();
  const mediaService = new MediaService();

  // Initialize new marketplace/LP/Vault services
  const marketplaceService = new MarketplaceService(geminiService);
  const habitNFTService = new HabitNFTService();
  const liquidityPoolService = new LiquidityPoolService();
  const vaultService = new VaultService(geminiService);

  // Initialize token service
  await tokenService.initialize();

  // Initialize agents with new services
  const medaa1Agent = new Medaa1Agent(
    geminiService,
    tokenService,
    verificationService,
    marketplaceService,
    habitNFTService
  );
  
  const medaa2Agent = new Medaa2Agent(
    tokenService,
    smartContractService,
    undefined, // impactLedger - will use default
    undefined, // badgeService - will use default
    liquidityPoolService,
    vaultService
  );
  
  const medaa3Agent = new Medaa3Agent(tokenService, smartContractService);

  // Initialize all agents
  await Promise.all([
    medaa1Agent.initialize(),
    medaa2Agent.initialize(),
    medaa3Agent.initialize(),
  ]);

  // Initialize Masumi connection (if configured)
  try {
    const masumiClient = getMasumiClient();
    const masumiHealthy = await masumiClient.healthCheck();
    
    if (masumiHealthy) {
      console.log('✅ Masumi network connected successfully');
      
      // Query registered agents from Masumi
      const agents = await masumiClient.queryAgents();
      console.log(`📡 Found ${agents.length} registered agents on Masumi network`);
      
      // Enable Masumi integration in agent network
      const agentNetwork = getAgentNetwork();
      agentNetwork.setMasumiEnabled(true);
      
      // Verify our agents are registered
      const ourAgentNames = ['RDM-Medaa1-GoalAgent', 'RDM-Medaa2-TokenAgent', 'RDM-Medaa3-CharityAgent'];
      const registeredOurAgents = agents.filter(a => ourAgentNames.includes(a.agentName));
      if (registeredOurAgents.length > 0) {
        console.log(`✅ Found ${registeredOurAgents.length} of our agents registered on Masumi`);
      } else {
        console.log('⚠️ No RDM agents found on Masumi network. Register agents using the integration guide.');
      }
    } else {
      console.warn('⚠️ Masumi network unavailable - using local mode only');
      console.warn('   Events will only be published locally, not to Masumi network.');
      const agentNetwork = getAgentNetwork();
      agentNetwork.setMasumiEnabled(false);
    }
  } catch (error) {
    console.error('❌ Error initializing Masumi connection:', error);
    console.warn('   Continuing with local-only mode. Events will not be published to Masumi.');
    const agentNetwork = getAgentNetwork();
    agentNetwork.setMasumiEnabled(false);
  }

  serviceContainer = {
    geminiService,
    tokenService,
    smartContractService,
    medaa1Agent,
    medaa2Agent,
    medaa3Agent,
    marketplaceService,
    habitNFTService,
    liquidityPoolService,
    vaultService,
    verificationService,
    mediaService,
  };

  return serviceContainer;
}

/**
 * Get the service container (must be initialized first)
 */
export function getRDMServices(): RDMServiceContainer {
  if (!serviceContainer) {
    throw new Error('RDM services not initialized. Call initializeRDMServices() first.');
  }
  return serviceContainer;
}

/**
 * Reset services (for testing)
 */
export function resetRDMServices(): void {
  serviceContainer = null;
}

