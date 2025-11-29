/**
 * Masumi Network Configuration
 * 
 * Configuration for connecting to Masumi Payment and Registry services
 */
export interface MasumiConfig {
  paymentServiceUrl: string;
  registryServiceUrl: string;
  network: 'PREPROD' | 'MAINNET';
  apiKey: string;
  agentIds: {
    medaa1: string;
    medaa2: string;
    medaa3: string;
  };
}

// Default configuration - will be overridden by environment variables if available
const getConfig = (): MasumiConfig => {
  // In development, services run on localhost
  // For mobile app testing, you need to use your computer's IP address
  // Set MASUMI_HOST_IP environment variable or it will default to your computer's IP
  const isDevelopment = process.env.NODE_ENV !== 'production';
  
  // Get host IP for mobile device access
  // For mobile: Use your computer's IP address (e.g., "10.110.141.10")
  // Default IP for this computer: 10.110.141.10
  // You can override with MASUMI_HOST_IP environment variable
  const defaultHostIp = '10.110.141.10'; // Your computer's IP
  const hostIp = process.env.MASUMI_HOST_IP || defaultHostIp;
  
  return {
    paymentServiceUrl: process.env.MASUMI_PAYMENT_SERVICE_URL || 
      (isDevelopment ? `http://${hostIp}:3001/api/v1` : 'https://payment.masumi.network/api/v1'),
    
    registryServiceUrl: process.env.MASUMI_REGISTRY_SERVICE_URL || 
      (isDevelopment ? `http://${hostIp}:3000/api/v1` : 'https://registry.masumi.network/api/v1'),
    
    network: (process.env.MASUMI_NETWORK || 'PREPROD') as 'PREPROD' | 'MAINNET',
    
    // API key will be obtained after starting Masumi services
    // Use: curl http://localhost:3001/api/v1/api-key/
    apiKey: process.env.MASUMI_API_KEY || '',
    
    // Agent IDs will be obtained after registering agents
    // These are placeholders - update after registration
    agentIds: {
      medaa1: process.env.MASUMI_AGENT_ID_MEDAA1 || '',
      medaa2: process.env.MASUMI_AGENT_ID_MEDAA2 || '',
      medaa3: process.env.MASUMI_AGENT_ID_MEDAA3 || '',
    },
  };
};

export const masumiConfig: MasumiConfig = getConfig();

// Helper function to get base URL without /api/v1
export const getMasumiBaseUrl = (service: 'payment' | 'registry'): string => {
  const config = masumiConfig;
  if (service === 'payment') {
    return config.paymentServiceUrl.replace('/api/v1', '');
  }
  return config.registryServiceUrl.replace('/api/v1', '');
};

