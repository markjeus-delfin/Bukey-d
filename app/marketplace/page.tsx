import FarmCard from "@/components/FarmCard";
import { mockFarms } from "@/lib/mockData";

export default function Marketplace() {
  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold mb-2">
            Farm Marketplace
          </h1>
          <p className="text-green-100 text-lg">
            Discover verified Philippine agricultural investments.{" "}
            {mockFarms.length} farms available.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-2 flex-wrap">
              <button className="px-4 py-2 rounded-full bg-green-700 text-white font-medium text-sm hover:bg-green-800 transition-colors">
                All Farms
              </button>
              <button className="px-4 py-2 rounded-full bg-gray-200 text-gray-700 font-medium text-sm hover:bg-gray-300 transition-colors">
                High Yield
              </button>
              <button className="px-4 py-2 rounded-full bg-gray-200 text-gray-700 font-medium text-sm hover:bg-gray-300 transition-colors">
                Low Risk
              </button>
            </div>
            <div className="text-sm text-gray-600">
              Showing {mockFarms.length} farms
            </div>
          </div>
        </div>
      </div>

      {/* Farms Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockFarms.map((farm) => (
            <FarmCard
              key={farm.id}
              id={farm.id}
              name={farm.name}
              location={farm.location}
              yieldPercent={farm.yieldPercent}
              pricePerToken={farm.pricePerToken}
              availableShares={farm.availableShares}
              totalShares={farm.totalShares}
              imageUrl={farm.imageUrl}
              riskLevel={farm.riskLevel}
            />
          ))}
        </div>

        {/* Empty State */}
        {mockFarms.length === 0 && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4">🌾</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No farms available
            </h2>
            <p className="text-gray-600">
              Check back soon for new investment opportunities
            </p>
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="bg-gray-50 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">📊 Diversify</h3>
              <p className="text-gray-600 text-sm">
                Spread your investment across multiple farms and crops to reduce
                risk.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">✓ Verified</h3>
              <p className="text-gray-600 text-sm">
                All farms are verified by third-party inspectors and on-chain
                attestations.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">💰 Transparent</h3>
              <p className="text-gray-600 text-sm">
                Real-time payout tracking and historical performance data for
                each farm.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
