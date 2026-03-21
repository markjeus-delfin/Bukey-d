import Link from "next/link";
import { use } from "react";
import TokenProgress from "@/components/TokenProgress";
import AttestationItem from "@/components/AttestationItem";
import { getFarmById, getAttestationsByFarmId } from "@/lib/mockData";
import { notFound } from "next/navigation";

export default function FarmDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Unwrap params using React.use() for async params
  const { id } = use(params);
  const farmId = id;

  const farm = getFarmById(farmId);
  const attestations = getAttestationsByFarmId(farmId);

  if (!farm) {
    notFound();
  }

  const percentSold =
    (farm.tokenomics.tokensSold / farm.tokenomics.totalTokens) * 100;

  return (
    <div>
      {/* Hero Section with Image */}
      <div className="relative h-96 w-full bg-gray-200">
        <img
          src={farm.imageUrl}
          alt={`${farm.name} - ${farm.location}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
          <div className="w-full p-8 text-white">
            <div className="flex items-center gap-2 mb-2">
              {farm.riskLevel === "low" && <span className="text-2xl">🟢</span>}
              {farm.riskLevel === "medium" && (
                <span className="text-2xl">🟡</span>
              )}
              {farm.riskLevel === "high" && (
                <span className="text-2xl">🔴</span>
              )}
              <span className="font-semibold capitalize">
                {farm.riskLevel} Risk
              </span>
            </div>
            <h1 className="font-display text-5xl font-bold">{farm.name}</h1>
            <p className="text-xl text-gray-100">{farm.location}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Description and Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-600 font-medium">FARM SIZE</p>
                <p className="text-lg font-bold text-gray-900">
                  {farm.farmSize}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-600 font-medium">CROP TYPE</p>
                <p className="text-lg font-bold text-gray-900">
                  {farm.cropType}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <p className="text-xs text-gray-600 font-medium">
                  HARVEST SEASON
                </p>
                <p className="text-lg font-bold text-gray-900">
                  {farm.harvestSchedule}
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-xs text-green-600 font-medium">
                  ANNUAL YIELD
                </p>
                <p className="text-lg font-bold text-green-700">
                  {farm.yieldPercent.toFixed(1)}%
                </p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-3">
                About This Farm
              </h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {farm.description}
              </p>
            </div>

            {/* Tokenomics Section */}
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                Tokenomics
              </h2>
              <TokenProgress
                totalTokens={farm.tokenomics.totalTokens}
                tokensSold={farm.tokenomics.tokensSold}
                pricePerToken={farm.pricePerToken}
                yieldPercent={farm.yieldPercent}
              />
            </div>

            {/* Payout Information */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-semibold text-blue-900 mb-4">
                Harvest Payout Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-blue-600 font-medium">
                    LAST PAYOUT
                  </p>
                  <p className="text-lg font-bold text-blue-900">
                    ₱{farm.tokenomics.payout.amount.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-blue-600 font-medium">SCHEDULE</p>
                  <p className="text-lg font-bold text-blue-900">
                    {farm.tokenomics.payout.schedule}
                  </p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-blue-600 font-medium">LAST PAID</p>
                  <p className="text-base text-blue-900">
                    {farm.tokenomics.payout.lastPaidOut}
                  </p>
                </div>
              </div>
            </div>

            {/* Attestations */}
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
                Farm Attestations ({attestations.length})
              </h2>
              <div className="space-y-4">
                {attestations.map((attestation) => (
                  <AttestationItem
                    key={attestation.id}
                    attestation={attestation}
                  />
                ))}
              </div>
              {attestations.length === 0 && (
                <div className="text-center py-8 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-gray-600">
                    No attestations yet. Check back soon!
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Investment Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 bg-white border border-gray-200 rounded-lg shadow-lg p-6">
              <h3 className="font-display text-2xl font-bold text-gray-900 mb-6">
                Invest Now
              </h3>

              {/* Price Display */}
              <div className="mb-6 pb-6 border-b border-gray-200">
                <p className="text-xs text-gray-600 font-medium">
                  PRICE PER SHARE
                </p>
                <p className="text-4xl font-bold text-gray-900">
                  ₱{farm.pricePerToken}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  {farm.availableShares} shares available
                </p>
              </div>

              {/* Allocation Progress */}
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <p className="text-sm font-medium text-gray-700">Allocated</p>
                  <p className="text-sm font-medium text-gray-700">
                    {percentSold.toFixed(0)}%
                  </p>
                </div>
                <div className="w-full bg-gray-300 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full transition-all"
                    style={{ width: `${percentSold}%` }}
                  />
                </div>
              </div>

              {/* Investment Amount Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Shares
                </label>
                <input
                  type="number"
                  min="1"
                  max={farm.availableShares}
                  defaultValue="10"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-600 mt-2">Minimum 1 share</p>
              </div>

              {/* Total Cost */}
              <div className="mb-6 pb-6 border-b border-gray-200 bg-gray-50 p-4 rounded-lg">
                <p className="text-xs text-gray-600 font-medium">TOTAL COST</p>
                <p className="text-3xl font-bold text-gray-900">
                  ₱{(farm.pricePerToken * 10).toLocaleString()}
                </p>
                <p className="text-xs text-gray-600 mt-2">For 10 shares</p>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <button className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition-colors">
                  Buy Shares Now
                </button>
                <Link
                  href="/onboard"
                  className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 rounded-lg transition-colors text-center"
                >
                  Connect Wallet First
                </Link>
              </div>

              {/* Security Badge */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <span>🔐</span>
                  <span>Blockchain verified & insured</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Farms */}
      <div className="bg-gray-50 py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
            Similar Farms
          </h2>
          <div className="text-center py-8">
            <p className="text-gray-600 mb-4">
              Check out other investment opportunities
            </p>
            <Link
              href="/marketplace"
              className="inline-block bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
            >
              View All Farms
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
