# X402 Fair Mint DApp

A secure and fair token distribution platform leveraging X402 (Proof of Work) and Abstract Global Wallet.

## Features

- **X402 Proof of Work**: Dynamic difficulty minting that prevents bot attacks
- **Abstract Global Wallet Integration**: Seamless wallet connection with social login support
- **Gasless Transactions**: Native account abstraction for user-friendly experience
- **Real-time Status**: Live transaction tracking and confirmation
- **Fair Distribution**: Equitable token distribution for all participants

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **Abstract Global Wallet** (@abstract-foundation/agw-react)
- **Wagmi v2** for blockchain interactions
- **Viem v2** for Ethereum utilities
- **Tailwind CSS** for styling
- **TypeScript** for type safety

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Network Configuration

- **Chain**: Abstract Testnet
- **Chain ID**: 11124
- **RPC**: https://api.testnet.abs.xyz
- **Explorer**: https://explorer.testnet.abs.xyz

## How It Works

1. **Connect Wallet**: Users connect via Abstract Global Wallet using email, social login, or passkeys
2. **Generate Proof**: X402 Proof of Work is computed client-side to prevent bot attacks
3. **Mint Tokens**: Submit transaction with proof for fair token distribution
4. **Track Status**: Real-time updates on transaction status with explorer links

## Building for Production

```bash
npm run build
npm start
```

## License

MIT License - feel free to use this project for your own token launches!

## Support

For issues and questions:
- Abstract Docs: https://docs.abs.xyz
- AGW Documentation: https://docs.abs.xyz/abstract-global-wallet
