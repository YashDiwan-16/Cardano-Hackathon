/**
 * Network Configuration Service
 * Defines network-specific constants and helper functions for Cardano networks
 */

export type CardanoNetwork = 'mainnet' | 'preprod';

export interface NetworkConfig {
  name: string;
  networkId: CardanoNetwork;
  blockfrostApiUrl: string;
  addressPrefix: string;
  faucetUrl?: string;
}

export const NETWORK_CONFIGS: Record<CardanoNetwork, NetworkConfig> = {
  mainnet: {
    name: 'Mainnet',
    networkId: 'mainnet',
    blockfrostApiUrl: 'https://cardano-mainnet.blockfrost.io/api/v0',
    addressPrefix: 'addr1',
  },
  preprod: {
    name: 'PreProd Testnet',
    networkId: 'preprod',
    blockfrostApiUrl: 'https://cardano-preprod.blockfrost.io/api/v0',
    addressPrefix: 'addr_test1',
    faucetUrl: 'https://docs.cardano.org/cardano-testnet/tools/faucet/',
  },
};

/**
 * Gets the network configuration for a given network
 */
export function getNetworkConfig(network: CardanoNetwork): NetworkConfig {
  return NETWORK_CONFIGS[network];
}

/**
 * Validates if an address matches the expected format for a network
 */
export function validateAddressForNetwork(address: string, network: CardanoNetwork): boolean {
  const config = getNetworkConfig(network);
  return address.startsWith(config.addressPrefix);
}

/**
 * Gets the Blockfrost API key based on network
 * In production, this would fetch from environment variables or secure storage
 */
export function getBlockfrostApiKey(network: CardanoNetwork): string | null {
  // In production, you would:
  // 1. Use environment variables: process.env.BLOCKFROST_MAINNET_API_KEY
  // 2. Or fetch from secure storage
  // For now, return null (will need to be configured)
  return null;
}

/**
 * Gets the default network (PreProd for testing)
 */
export function getDefaultNetwork(): CardanoNetwork {
  return 'preprod';
}


