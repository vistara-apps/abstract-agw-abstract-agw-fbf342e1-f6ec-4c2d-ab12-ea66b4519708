'use client';

import { useState, useEffect } from 'react';
import { keccak256, encodePacked } from 'viem';

interface X402ProofGeneratorProps {
  userAddress: `0x${string}`;
  amount: bigint;
  onProofGenerated: (proof: { nonce: bigint; proof: `0x${string}` }) => void;
  onStatusChange: (status: 'idle' | 'generating' | 'complete') => void;
}

export function X402ProofGenerator({
  userAddress,
  amount,
  onProofGenerated,
  onStatusChange,
}: X402ProofGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [difficulty, setDifficulty] = useState(4);

  useEffect(() => {
    setProgress(0);
  }, [amount]);

  const generateProof = async () => {
    setIsGenerating(true);
    onStatusChange('generating');
    setProgress(0);

    try {
      let nonce = 0n;
      let found = false;
      const target = '0'.repeat(difficulty);
      const maxIterations = 1000000;
      const updateInterval = 1000;

      for (let i = 0; i < maxIterations && !found; i++) {
        const hash = keccak256(
          encodePacked(
            ['address', 'uint256', 'uint256'],
            [userAddress, amount, nonce]
          )
        );

        if (hash.startsWith('0x' + target)) {
          found = true;
          const proof = { nonce, proof: hash };
          onProofGenerated(proof);
          onStatusChange('complete');
          setProgress(100);
          break;
        }

        nonce++;

        if (i % updateInterval === 0) {
          setProgress(Math.min((i / maxIterations) * 100, 95));
          await new Promise(resolve => setTimeout(resolve, 0));
        }
      }

      if (!found) {
        throw new Error('Failed to generate proof within iteration limit');
      }
    } catch (error) {
      console.error('Proof generation failed:', error);
      onStatusChange('idle');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-gray-300">X402 Proof of Work</h3>
          <p className="text-xs text-gray-500">Difficulty: {difficulty} leading zeros</p>
        </div>
        <button
          onClick={generateProof}
          disabled={isGenerating}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? 'Generating...' : 'Generate Proof'}
        </button>
      </div>

      {isGenerating && (
        <div className="mt-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400">Computing proof...</span>
            <span className="text-xs text-blue-500 font-semibold">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-500 mt-3">
        X402 prevents bot attacks by requiring computational work before minting
      </p>
    </div>
  );
}
