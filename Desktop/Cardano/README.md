# Cardano DApp - Expo Go Demo

A basic decentralized application (DApp) for the Cardano blockchain built with React Native, Expo, and TypeScript.

## Features

- ✅ React Native with Expo Go
- ✅ TypeScript support
- ✅ Cardano wallet connection UI
- ✅ Wallet status display
- ✅ Connect/Disconnect functionality

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo Go app installed on your mobile device ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))
- (Optional) A Cardano wallet installed (Nami, Eternl, Flint, etc.)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the Expo development server:
```bash
npm start
```

3. Scan the QR code with:
   - **iOS**: Camera app
   - **Android**: Expo Go app

## Project Structure

```
.
├── App.tsx                 # Main application component
├── components/             # React components
│   └── WalletConnection.tsx # Wallet connection UI
├── services/              # Business logic
│   └── walletService.ts   # Wallet connection service
├── types/                 # TypeScript type definitions
│   └── cardano.ts         # Cardano-related types
├── assets/                # Images and other assets
├── app.json               # Expo configuration
├── package.json           # Dependencies
└── tsconfig.json          # TypeScript configuration
```

## How It Works

This demo application provides a basic structure for connecting to Cardano wallets. The current implementation:

1. Shows a wallet connection interface
2. Attempts to connect to Cardano wallets via deep linking
3. Displays wallet information when connected
4. Allows disconnecting the wallet

### Note on Wallet Integration

The current implementation is a demo that shows the connection flow. For production use, you would need to:

1. **Use a WebView approach**: Load `@cardano-foundation/cardano-connect-with-wallet` in a React Native WebView for web-based wallet connections

2. **Use native wallet SDKs**: Integrate native wallet SDKs that support React Native (if available)

3. **Custom Development Client**: Eject from Expo Go and use a custom development client to support libraries that require native modules (like WebAssembly for Cardano Serialization Library)

## Development

### Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Start on Android emulator/device
- `npm run ios` - Start on iOS simulator/device
- `npm run web` - Start web version

## Next Steps

To extend this demo into a full DApp:

1. Integrate actual Cardano wallet libraries
2. Add transaction signing capabilities
3. Implement balance fetching from Cardano blockchain
4. Add NFT viewing/management
5. Create token transfer functionality
6. Integrate with Cardano smart contracts

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Cardano Developer Portal](https://developers.cardano.org/)
- [Cardano Connect with Wallet](https://github.com/cardano-foundation/cardano-connect-with-wallet)
- [Cardano Serialization Library](https://github.com/Emurgo/cardano-serialization-lib)

## License

MIT

