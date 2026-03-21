import Link from "next/link";
import HowItWorksStep from "@/components/HowItWorksStep";
import FAQAccordion from "@/components/FAQAccordion";
import { mockFAQ, mockFarms } from "@/lib/mockData";

export default function Home() {
  const featuredFarms = mockFarms.slice(0, 3);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-700 via-green-600 to-green-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Invest in Philippine Farms, Earn Real Harvest Payouts
            </h1>
            <p className="text-lg sm:text-xl text-green-100 mb-8 leading-relaxed">
              BuKey'd makes agricultural investing accessible. Own fractional
              shares of verified Philippine farms and receive quarterly harvest
              payouts in USDC. No crypto knowledge required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/marketplace"
                className="bg-white text-green-700 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition-colors"
              >
                Explore Farms
              </Link>
              <Link
                href="/onboard"
                className="border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-green-600 transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Value Props Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Value Prop 1 */}
          <div className="text-center">
            <div className="text-5xl mb-4">🌾</div>
            <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
              Real Assets
            </h3>
            <p className="text-gray-600">
              Own verifiable shares in actual working farms across the
              Philippines. Every investment is backed by real agricultural land
              and crops.
            </p>
          </div>

          {/* Value Prop 2 */}
          <div className="text-center">
            <div className="text-5xl mb-4">💰</div>
            <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
              Harvest Payouts
            </h3>
            <p className="text-gray-600">
              Earn quarterly payouts in USDC when farms harvest. Your returns
              come from real crop sales, not speculation or trading fees.
            </p>
          </div>

          {/* Value Prop 3 */}
          <div className="text-center">
            <div className="text-5xl mb-4">🔐</div>
            <h3 className="font-display text-xl font-bold text-gray-900 mb-2">
              Transparent & Secure
            </h3>
            <p className="text-gray-600">
              Blockchain-verified holdings and on-chain attestations from
              third-party inspectors. Complete transparency from investment to
              payout.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Farms Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-2">
              Featured Farms
            </h2>
            <p className="text-gray-600">
              Start investing with our top-performing agricultural properties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {featuredFarms.map((farm) => (
              <div
                key={farm.id}
                className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-40 bg-gray-200">
                  <img
                    src={farm.imageUrl}
                    alt={farm.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg font-bold text-gray-900">
                    {farm.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{farm.location}</p>
                  <div className="flex justify-between mb-3">
                    <div>
                      <p className="text-xs text-gray-600">Monthly Yield</p>
                      <p className="font-semibold text-green-700">
                        {farm.yieldPercent.toFixed(1)}%
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">Price/Share</p>
                      <p className="font-semibold">₱{farm.pricePerToken}</p>
                    </div>
                  </div>
                  <Link
                    href={`/farm/${farm.id}`}
                    className="w-full block text-center bg-green-700 hover:bg-green-800 text-white font-semibold py-2 rounded-lg transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/marketplace"
              className="inline-block bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
            >
              View All Farms
            </Link>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-2">
            How It Works
          </h2>
          <p className="text-gray-600 text-lg">
            Four simple steps to start investing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <HowItWorksStep
            stepNumber={1}
            icon="👤"
            title="Connect Wallet"
            description="Set up your smart wallet using passkey authentication. No seed phrases needed."
          />
          <HowItWorksStep
            stepNumber={2}
            icon="🔍"
            title="Explore Farms"
            description="Browse verified Philippine farms with detailed tokenomics and yield projections."
          />
          <HowItWorksStep
            stepNumber={3}
            icon="🛍️"
            title="Buy Shares"
            description="Invest in fractional shares starting from just ₱2,250. Tokens transferred instantly."
          />
          <HowItWorksStep
            stepNumber={4}
            icon="💳"
            title="Earn Payouts"
            description="Receive quarterly harvest payouts in USDC directly to your wallet. Transparent and automatic."
          />
        </div>
      </div>

      {/* FAQ Section */}
      <div id="faq" className="bg-gray-50 py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-gray-900 mb-2">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600">
              Everything you need to know about investing with BuKey'd
            </p>
          </div>

          <FAQAccordion items={mockFAQ} />
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-green-700 text-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold mb-4">
            Ready to Start Investing?
          </h2>
          <p className="text-green-100 mb-8 text-lg">
            Join hundreds of Filipinos earning sustainable income from
            agricultural assets.
          </p>
          <Link
            href="/onboard"
            className="inline-block bg-white text-green-700 font-semibold py-3 px-8 rounded-lg hover:bg-green-50 transition-colors"
          >
            Connect Wallet Now
          </Link>
        </div>
      </div>
    </div>
  );
}
