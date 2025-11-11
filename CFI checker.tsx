import React, { useState } from 'react';
import { Calculator, Users, Coins, DollarSign } from 'lucide-react';

export default function CFIAirdropCalculator() {
  const [credits, setCredits] = useState('');
  
  // Constants
  const TOTAL_SUPPLY = 1000000000; // 1B tokens
  const CAMPAIGN_PERCENTAGE = 0.10; // 10%
  const CAMPAIGN_ALLOCATION = TOTAL_SUPPLY * CAMPAIGN_PERCENTAGE; // 100M tokens
  const TOTAL_PARTICIPANTS = 17900;
  const TOP_HOLDER_CREDITS = 73500;
  const TOKEN_PRICE = 0.04; // $0.04 per CFI
  
  // Calculate estimated allocation
  const calculateAllocation = () => {
    const userCredits = parseFloat(credits);
    if (!userCredits || userCredits <= 0) return null;
    
    // All 17,900 participants get rewards
    // Simple proportional distribution
    const totalCreditsEstimate = TOP_HOLDER_CREDITS * (TOTAL_PARTICIPANTS / 100); // Rough estimate
    const userShare = userCredits / totalCreditsEstimate;
    const estimatedTokens = CAMPAIGN_ALLOCATION * userShare;
    const usdValue = estimatedTokens * TOKEN_PRICE;
    
    return {
      tokens: estimatedTokens,
      percentage: (estimatedTokens / TOTAL_SUPPLY) * 100,
      usdValue: usdValue,
      note: 'Proportional distribution among all 17,900 participants'
    };
  };
  
  const result = calculateAllocation();
  
  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 2,
      minimumFractionDigits: 0
    }).format(num);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
            <Coins className="w-5 h-5 text-yellow-300" />
            <span className="text-yellow-300 font-semibold">Season 1</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">$CFI Airdrop Calculator</h1>
          <p className="text-purple-200">Check your potential token allocation</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="text-purple-200 text-sm mb-1">Campaign Allocation</div>
            <div className="text-white text-2xl font-bold">100M $CFI</div>
            <div className="text-purple-300 text-xs">10% of total supply</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="text-purple-200 text-sm mb-1">Total Participants</div>
            <div className="text-white text-2xl font-bold">17,900</div>
            <div className="text-purple-300 text-xs">Active in campaign</div>
          </div>
        </div>

        {/* Calculator Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-2xl">
          <div className="flex items-center gap-2 mb-6">
            <Calculator className="w-6 h-6 text-purple-300" />
            <h2 className="text-xl font-semibold text-white">Calculate Your Allocation</h2>
          </div>

          {/* Credits Input */}
          <div className="mb-6">
            <label className="block text-purple-200 text-sm font-medium mb-2">
              Your Credits
            </label>
            <input
              type="number"
              value={credits}
              onChange={(e) => setCredits(e.target.value)}
              placeholder="Enter your credits"
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-purple-300 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50"
            />
            <div className="text-purple-300 text-xs mt-2">
              Highest holder: {formatNumber(TOP_HOLDER_CREDITS)} credits
            </div>
          </div>

          {/* Results */}
          {result && (
            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-6 border border-purple-400/30">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-300" />
                Estimated Allocation
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Tokens</span>
                  <span className="text-white text-2xl font-bold">
                    {formatNumber(result.tokens)} $CFI
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-2 px-4 bg-green-500/20 rounded-lg border border-green-400/30">
                  <span className="text-green-200 flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    USD Value
                  </span>
                  <span className="text-green-300 text-xl font-bold">
                    ${formatNumber(result.usdValue)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">% of Total Supply</span>
                  <span className="text-purple-100 font-semibold">
                    {result.percentage.toFixed(6)}%
                  </span>
                </div>
                
                <div className="pt-3 border-t border-white/20">
                  <p className="text-purple-200 text-xs">
                    ℹ️ {result.note}
                  </p>
                  <p className="text-purple-300 text-xs mt-1">
                    Based on current price: ${TOKEN_PRICE.toFixed(2)} per $CFI
                  </p>
                </div>
              </div>
            </div>
          )}

          {!result && (
            <div className="text-center py-8 text-purple-300">
              Enter your credits to see your estimated allocation
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div className="mt-6 text-center text-purple-300 text-sm">
          <p>⚠️ This is an estimation tool. Actual allocations may vary based on final distribution mechanics.</p>
        </div>
      </div>
    </div>
  );
}