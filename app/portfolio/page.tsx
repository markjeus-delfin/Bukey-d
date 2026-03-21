"use client";

import { useState } from "react";
import Link from "next/link";
import { mockHoldings } from "@/lib/mockData";

interface Holding {
  id: string;
  farmId: string;
  farmName: string;
  tokenName: string;
  tokensHeld: number;
  pricePerToken: number;
  totalValue: number;
  yieldPercent: number;
  usdcEarned: number;
  lastPayout: string;
  nextPayoutDate: string;
}

export default function Portfolio() {
  const [holdings] = useState<Holding[]>(mockHoldings);

  // Calculate totals
  const totalPortfolioValue = holdings.reduce(
    (sum, h) => sum + h.totalValue,
    0,
  );
  const totalUsdcEarned = holdings.reduce((sum, h) => sum + h.usdcEarned, 0);
  const averageYield =
    holdings.length > 0
      ? holdings.reduce((sum, h) => sum + h.yieldPercent, 0) / holdings.length
      : 0;

  return (
    <div>
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold mb-2">
            Your Portfolio
          </h1>
          <p className="text-green-100 text-lg">
            Track your farm investments and harvest earnings
          </p>
        </div>
      </div>

      {/* Portfolio Summary */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Portfolio Value */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg p-6">
              <p className="text-sm text-green-700 font-medium mb-2">
                PORTFOLIO VALUE
              </p>
              <h3 className="font-display text-3xl font-bold text-green-900 mb-1">
                ₱{totalPortfolioValue.toLocaleString()}
              </h3>
              <p className="text-sm text-green-700">
                {holdings.length} active investments
              </p>
            </div>

            {/* Total USDC Earned */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-6">
              <p className="text-sm text-blue-700 font-medium mb-2">
                USDC EARNED
              </p>
              <h3 className="font-display text-3xl font-bold text-blue-900 mb-1">
                ${totalUsdcEarned.toLocaleString()}
              </h3>
              <p className="text-sm text-blue-700">Lifetime payouts</p>
            </div>

            {/* Average Yield */}
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-lg p-6">
              <p className="text-sm text-amber-700 font-medium mb-2">
                AVG. ANNUAL YIELD
              </p>
              <h3 className="font-display text-3xl font-bold text-amber-900 mb-1">
                {averageYield.toFixed(1)}%
              </h3>
              <p className="text-sm text-amber-700">Across all farms</p>
            </div>

            {/* Next Payout */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 rounded-lg p-6">
              <p className="text-sm text-purple-700 font-medium mb-2">
                NEXT PAYOUT
              </p>
              <h3 className="font-display text-2xl font-bold text-purple-900 mb-1">
                {holdings.length > 0
                  ? new Date(holdings[0].nextPayoutDate).toLocaleDateString()
                  : "N/A"}
              </h3>
              <p className="text-sm text-purple-700">Estimated date</p>
            </div>
          </div>
        </div>
      </div>

      {/* Holdings List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {holdings.length > 0 ? (
          <div>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
              Your Holdings
            </h2>

            {/* Desktop Table */}
            <div className="hidden md:block border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                      FARM
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                      SHARES HELD
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                      VALUE
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                      YIELD
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                      EARNED
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700">
                      ACTIONS
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((holding, idx) => (
                    <tr
                      key={holding.id}
                      className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                        idx === holdings.length - 1 ? "border-b-0" : ""
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {holding.farmName}
                          </p>
                          <p className="text-sm text-gray-600">
                            {holding.tokenName}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-gray-900">
                            {holding.tokensHeld}
                          </p>
                          <p className="text-sm text-gray-600">
                            @ ₱{holding.pricePerToken}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900">
                          ₱{holding.totalValue.toLocaleString()}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-green-700">
                          {holding.yieldPercent.toFixed(1)}%
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-blue-700">
                          ${holding.usdcEarned.toLocaleString()}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-red-600 hover:text-red-800 font-medium text-sm transition-colors">
                          Exit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {holdings.map((holding) => (
                <div
                  key={holding.id}
                  className="bg-white border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {holding.farmName}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {holding.tokenName}
                      </p>
                    </div>
                    <button className="text-red-600 hover:text-red-800 font-medium text-sm transition-colors">
                      Exit
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-600 font-medium">
                        SHARES
                      </p>
                      <p className="text-lg font-bold text-gray-900">
                        {holding.tokensHeld}
                      </p>
                      <p className="text-xs text-gray-600">
                        @ ₱{holding.pricePerToken}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium">VALUE</p>
                      <p className="text-lg font-bold text-gray-900">
                        ₱{holding.totalValue.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium">YIELD</p>
                      <p className="text-lg font-bold text-green-700">
                        {holding.yieldPercent.toFixed(1)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium">
                        EARNED
                      </p>
                      <p className="text-lg font-bold text-blue-700">
                        ${holding.usdcEarned.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-600">
                    <p>Last payout: {holding.lastPayout}</p>
                    <p>Next payout: {holding.nextPayoutDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
            <div className="text-5xl mb-4">🌾</div>
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">
              No Holdings Yet
            </h2>
            <p className="text-gray-600 mb-6">
              Start building your portfolio by investing in farms
            </p>
            <Link
              href="/marketplace"
              className="inline-block bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              Explore Farms
            </Link>
          </div>
        )}
      </div>

      {/* Payout History */}
      {holdings.length > 0 && (
        <div className="bg-gray-50 py-12 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">
              Recent Payouts
            </h2>

            <div className="space-y-3">
              {holdings.map((holding) => (
                <div
                  key={`payout-${holding.id}`}
                  className="bg-white border border-gray-200 rounded-lg p-4 flex justify-between items-center"
                >
                  <div>
                    <p className="font-semibold text-gray-900">
                      {holding.farmName}
                    </p>
                    <p className="text-sm text-gray-600">
                      Paid on {holding.lastPayout}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-700">
                      ${holding.usdcEarned.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-600">
                      {holding.yieldPercent.toFixed(1)}% yield
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="bg-green-50 py-12 border-t border-green-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-4">
            Ready to Expand?
          </h2>
          <p className="text-gray-600 mb-6">
            Diversify your portfolio with more farms
          </p>
          <Link
            href="/marketplace"
            className="inline-block bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
          >
            Browse More Farms
          </Link>
        </div>
      </div>
    </div>
  );
}
