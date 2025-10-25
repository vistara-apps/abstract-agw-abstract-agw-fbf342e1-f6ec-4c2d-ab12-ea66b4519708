'use client';

import { useAccount } from 'wagmi';
import { Header } from '@/components/Header';
import { MintingCard } from '@/components/MintingCard';
import { StatsSection } from '@/components/StatsSection';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  const { isConnected } = useAccount();

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-green-500">
            X402 Fair Mint DApp
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A secure and fair token distribution platform leveraging X402 (Proof of Work) 
            and Abstract Global Wallet. Mint tokens fairly without bot manipulation.
          </p>
        </div>

        {isConnected && <StatsSection />}
        
        <div className="max-w-2xl mx-auto">
          <MintingCard />
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
            <div className="text-green-500 mb-4">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Bot Prevention</h3>
            <p className="text-gray-400">
              X402 Proof of Work ensures fair distribution by preventing automated bot attacks
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
            <div className="text-blue-500 mb-4">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Gasless Minting</h3>
            <p className="text-gray-400">
              Abstract Global Wallet enables gasless transactions for seamless user experience
            </p>
          </div>

          <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
            <div className="text-red-500 mb-4">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2">Secure & Fair</h3>
            <p className="text-gray-400">
              Dynamic difficulty adjustment ensures equitable token distribution for all users
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
