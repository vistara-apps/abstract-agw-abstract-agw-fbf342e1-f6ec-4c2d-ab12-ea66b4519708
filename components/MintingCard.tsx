'use client';

import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { useState, useEffect } from 'react';
import { parseEther } from 'viem';
import { X402ProofGenerator } from './X402ProofGenerator';

const MINTING_CONTRACT_ADDRESS = '0x0000000000000000000000000000000000000000' as `0x${string}`;

const MINTING_ABI = [
  {
    name: 'mint',
    type: 'function',
    stateMutability: 'payable',
    inputs: [
      { name: 'amount', type: 'uint256' },
      { name: 'nonce', type: 'uint256' },
      { name: 'proof', type: 'bytes32' }
    ],
    outputs: []
  }
] as const;

type MintStatus = 'idle' | 'generating-proof' | 'minting' | 'confirming' | 'success' | 'error';

export function MintingCard() {
  const { address, isConnected } = useAccount();
  const [mintAmount, setMintAmount] = useState('1');
  const [status, setStatus] = useState<MintStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [txHash, setTxHash] = useState<`0x${string}` | undefined>();
  const [proof, setProof] = useState<{ nonce: bigint; proof: `0x${string}` } | null>(null);

  const { writeContract, data: hash, error: writeError } = useWriteContract();
  
  const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
    hash: txHash,
  });

  useEffect(() => {
    if (hash) {
      setTxHash(hash);
      setStatus('confirming');
    }
  }, [hash]);

  useEffect(() => {
    if (isConfirmed) {
      setStatus('success');
      setMintAmount('1');
      setProof(null);
    }
  }, [isConfirmed]);

  useEffect(() => {
    if (writeError) {
      setStatus('error');
      setErrorMessage(writeError.message);
    }
  }, [writeError]);

  const handleProofGenerated = (generatedProof: { nonce: bigint; proof: `0x${string}` }) => {
    setProof(generatedProof);
    setStatus('idle');
  };

  const handleMint = async () => {
    if (!isConnected || !address || !proof) {
      setErrorMessage('Please connect wallet and generate proof first');
      setStatus('error');
      return;
    }

    try {
      setStatus('minting');
      setErrorMessage('');

      const amount = BigInt(mintAmount);
      const mintPrice = parseEther('0.001');
      const totalValue = mintPrice * amount;

      writeContract({
        address: MINTING_CONTRACT_ADDRESS,
        abi: MINTING_ABI,
        functionName: 'mint',
        args: [amount, proof.nonce, proof.proof],
        value: totalValue,
      });
    } catch (error) {
      setStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Minting failed');
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'generating-proof':
      case 'minting':
      case 'confirming':
        return 'text-blue-500';
      case 'success':
        return 'text-green-500';
      case 'error':
        return 'text-red-500';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'generating-proof':
        return 'Generating X402 Proof...';
      case 'minting':
        return 'Submitting Transaction...';
      case 'confirming':
        return 'Confirming Transaction...';
      case 'success':
        return 'Mint Successful!';
      case 'error':
        return 'Mint Failed';
      default:
        return 'Ready to Mint';
    }
  };

  if (!isConnected) {
    return (
      <div className="bg-gray-900 rounded-lg p-8 border border-gray-800 text-center">
        <div className="text-gray-400 mb-4">
          <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold mb-2">Connect Your Wallet</h3>
        <p className="text-gray-400">
          Connect your Abstract Global Wallet to start minting tokens
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-lg p-8 border border-gray-800">
      <h2 className="text-2xl font-bold mb-6">Mint Tokens</h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-300">
            Amount to Mint
          </label>
          <input
            type="number"
            min="1"
            max="10"
            value={mintAmount}
            onChange={(e) => setMintAmount(e.target.value)}
            disabled={status !== 'idle'}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
            placeholder="Enter amount (1-10)"
          />
          <p className="text-sm text-gray-400 mt-2">
            Price: 0.001 ETH per token
          </p>
        </div>

        <X402ProofGenerator
          userAddress={address}
          amount={BigInt(mintAmount)}
          onProofGenerated={handleProofGenerated}
          onStatusChange={(newStatus) => {
            if (newStatus === 'generating') {
              setStatus('generating-proof');
            }
          }}
        />

        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Status:</span>
            <span className={`text-sm font-semibold ${getStatusColor()}`}>
              {getStatusText()}
            </span>
          </div>
          
          {(status === 'minting' || status === 'confirming') && (
            <div className="mt-3">
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full animate-pulse" style={{ width: '60%' }}></div>
              </div>
            </div>
          )}

          {status === 'success' && txHash && (
            <a
              href={`https://explorer.testnet.abs.xyz/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-green-500 hover:text-green-400 mt-2 inline-block"
            >
              View on Explorer →
            </a>
          )}

          {status === 'error' && errorMessage && (
            <p className="text-sm text-red-500 mt-2">{errorMessage}</p>
          )}
        </div>

        <button
          onClick={handleMint}
          disabled={!proof || status !== 'idle'}
          className="w-full bg-green-500 text-black px-6 py-4 rounded-lg font-bold text-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-green-500"
        >
          {status === 'idle' && proof ? 'Mint Tokens' : 'Generate Proof First'}
        </button>

        <p className="text-xs text-gray-500 text-center">
          Transactions are gasless with Abstract Global Wallet
        </p>
      </div>
    </div>
  );
}
