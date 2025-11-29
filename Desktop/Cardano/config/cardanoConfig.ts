/**
 * Cardano Blockchain Configuration
 * 
 * Configuration for Blockfrost API and Cardano network settings
 */
export interface CardanoNetworkConfig {
  name: string;
  blockfrostUrl: string;
  networkId: number;
}

export interface CardanoConfig {
  network: 'testnet' | 'mainnet';
  blockfrost: {
    testnet: string;
    mainnet: string;
  };
  networks: {
    testnet: CardanoNetworkConfig;
    mainnet: CardanoNetworkConfig;
  };
  transaction: {
    minUtxo: number; // Minimum ADA in Lovelace (1.5 ADA = 1,500,000 Lovelace)
    estimatedFee: number; // Estimated transaction fee in Lovelace
  };
}

// Get Blockfrost API key from environment or use provided key
const getBlockfrostTestnetKey = (): string => {
  // Use environment variable first, fallback to provided key
  return process.env.BLOCKFROST_TESTNET_KEY || 'preprodHdxaAUbZjQOeUD8YCt421BV4E19zvEno';
};

const getBlockfrostMainnetKey = (): string => {
  return process.env.BLOCKFROST_MAINNET_KEY || '';
};

export const cardanoConfig: CardanoConfig = {
  network: (process.env.CARDANO_NETWORK || 'testnet') as 'testnet' | 'mainnet',
  
  blockfrost: {
    testnet: getBlockfrostTestnetKey(),
    mainnet: getBlockfrostMainnetKey(),
  },
  
  networks: {
    testnet: {
      name: 'preprod',
      blockfrostUrl: 'https://cardano-preprod.blockfrost.io/api/v0',
      networkId: 0, // PreProd testnet network ID
    },
    mainnet: {
      name: 'mainnet',
      blockfrostUrl: 'https://cardano-mainnet.blockfrost.io/api/v0',
      networkId: 1, // Mainnet network ID
    },
  },
  
  transaction: {
    // Minimum ADA required in a UTxO (1.5 ADA recommended)
    minUtxo: 1500000,
    
    // Estimated transaction fee in Lovelace
    estimatedFee: 200000,
  },
};

// Helper function to get current network configuration
export const getCurrentNetworkConfig = (): CardanoNetworkConfig => {
  return cardanoConfig.networks[cardanoConfig.network];
};

// Helper function to get current Blockfrost API key
export const getCurrentBlockfrostKey = (): string => {
  return cardanoConfig.blockfrost[cardanoConfig.network];
};

// Helper function to get current Blockfrost URL
export const getCurrentBlockfrostUrl = (): string => {
  return getCurrentNetworkConfig().blockfrostUrl;
};

