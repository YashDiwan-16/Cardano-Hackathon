import React, { useState, useEffect } from 'react';
import { StyleSheet, View, StatusBar, ActivityIndicator, Text } from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import { SafeAreaView as SafeAreaViewContext } from 'react-native-safe-area-context';
import { WalletConnection } from './components/WalletConnection';
import { WalletHeader } from './components/WalletHeader';
import { Dashboard } from './components/Dashboard';
import { BottomNavigation, TabType } from './components/BottomNavigation';
import { CardanoAgent } from './components/CardanoAgent';
import { Medaa1GoalManager } from './components/Medaa1GoalManager';
import { Medaa2TokenDashboard } from './components/Medaa2TokenDashboard';
import { Medaa3CharityManager } from './components/Medaa3CharityManager';
import { MarketplaceHub } from './components/MarketplaceHub';
import { LiquidityPoolDashboard } from './components/LiquidityPoolDashboard';
import { VaultManager } from './components/VaultManager';
import { WalletInfo } from './types/cardano';
import { initializeRDMServices, getRDMServices, RDMServiceContainer } from './services/agentInitializer';
import { WalletService } from './services/walletService';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [wallet, setWallet] = useState<WalletInfo | null>(null);
  const [rdmServices, setRdmServices] = useState<RDMServiceContainer | null>(null);
  const [initializing, setInitializing] = useState(false);

  useEffect(() => {
    // Check for existing wallet connection on mount
    const checkWallet = async () => {
      const connectedWallet = await WalletService.getConnectedWallet();
      if (connectedWallet) {
        setWallet(connectedWallet);
      }
    };
    checkWallet();
  }, []);

  useEffect(() => {
    // Initialize RDM services when wallet is connected
    if (wallet && !rdmServices && !initializing) {
      initializeServices();
    }
  }, [wallet]);

  const initializeServices = async () => {
    setInitializing(true);
    try {
      const services = await initializeRDMServices();
      setRdmServices(services);
    } catch (error) {
      console.error('Failed to initialize RDM services:', error);
    } finally {
      setInitializing(false);
    }
  };

  const handleWalletConnected = (walletInfo: WalletInfo) => {
    console.log('Wallet connected:', walletInfo);
    setWallet(walletInfo);
    // After wallet connects, show dashboard
    setActiveTab('home');
  };

  const handleWalletDisconnected = () => {
    setWallet(null);
    setRdmServices(null);
    setActiveTab('home');
  };

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const handleDashboardNavigate = (screen: string) => {
    // Map dashboard navigation to bottom nav tabs
    switch (screen) {
      case 'goals':
        setActiveTab('goals');
        break;
      case 'marketplace':
        setActiveTab('marketplace');
        break;
      case 'lp':
        setActiveTab('lp');
        break;
      case 'vault':
        // Vault is in profile section for now
        setActiveTab('profile');
        break;
      case 'ai':
        // AI coach navigation - for now, just log (could add AI tab later)
        console.log('Navigate to AI coach');
        break;
    }
  };

  const renderContent = () => {
    // Show wallet connection screen if not connected
    if (!wallet) {
      return <WalletConnection onWalletConnected={handleWalletConnected} />;
    }

    // Show loading state while initializing
    if (initializing || !rdmServices) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0033AD" />
          <Text style={styles.loadingText}>Initializing RDM Agents...</Text>
        </View>
      );
    }

    // Render content based on active tab
    switch (activeTab) {
      case 'home':
        return <Dashboard onNavigate={handleDashboardNavigate} />;
      case 'goals':
        return (
          <Medaa1GoalManager
            agent={rdmServices.medaa1Agent}
            tokenService={rdmServices.tokenService}
            onNavigate={handleDashboardNavigate}
          />
        );
      case 'marketplace':
        return <MarketplaceHub onNavigate={handleDashboardNavigate} />;
      case 'lp':
        // LP is now in MarketplaceHub, but keeping for backward compatibility
        return <LiquidityPoolDashboard onNavigate={handleDashboardNavigate} />;
      case 'profile':
        // Profile tab shows vault manager (for now)
        return <VaultManager onNavigate={handleDashboardNavigate} />;
      default:
        return <Dashboard onNavigate={handleDashboardNavigate} />;
    }
  };

  return (
    <SafeAreaViewContext style={styles.container}>
      <ExpoStatusBar style="auto" />
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header with Wallet Balance */}
      {wallet && <WalletHeader wallet={wallet} onDisconnect={handleWalletDisconnected} />}

      {/* Main Content */}
      <View style={styles.content}>
        {renderContent()}
      </View>

      {/* Bottom Navigation (only show when wallet is connected) */}
      {wallet && rdmServices && (
        <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
      )}
    </SafeAreaViewContext>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
});
