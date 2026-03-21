interface TokenProgressProps {
  totalTokens: number;
  tokensSold: number;
  pricePerToken: number;
  yieldPercent: number;
}

export default function TokenProgress({
  totalTokens,
  tokensSold,
  pricePerToken,
  yieldPercent,
}: TokenProgressProps) {
  const percentSold = (tokensSold / totalTokens) * 100;
  const tokensAvailable = totalTokens - tokensSold;

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
      {/* Header */}
      <div className="mb-6">
        <h3 className="font-display text-2xl font-bold text-gray-900 mb-2">
          Tokenomics
        </h3>
        <p className="text-gray-600">
          Real-time token distribution and yield information
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-xs text-gray-600 font-medium">TOKENS SOLD</p>
          <p className="text-2xl font-bold text-green-700">
            {tokensSold.toLocaleString()}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {percentSold.toFixed(1)}% of supply
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 font-medium">TOKENS AVAILABLE</p>
          <p className="text-2xl font-bold text-orange-600">
            {tokensAvailable.toLocaleString()}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {(100 - percentSold).toFixed(1)}% remaining
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <p className="text-sm font-semibold text-gray-700">
            Allocation Progress
          </p>
          <p className="text-sm text-gray-600">{percentSold.toFixed(1)}%</p>
        </div>
        <div className="w-full bg-gray-300 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all"
            style={{ width: `${percentSold}%` }}
          />
        </div>
      </div>

      {/* Additional Info */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-300">
        <div>
          <p className="text-xs text-gray-600 font-medium">PRICE PER TOKEN</p>
          <p className="text-xl font-bold text-gray-900">
            ₱{pricePerToken.toFixed(0)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 font-medium">ANNUAL YIELD</p>
          <p className="text-xl font-bold text-green-700">
            {yieldPercent.toFixed(1)}%
          </p>
        </div>
      </div>
    </div>
  );
}
