"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useWallet } from "@/lib/wallet/useWallet";
import ConnectButton from "@/components/ConnectButton";

export default function Onboard() {
  const { address, isConnected, connect, disconnect } = useWallet();
  const [step, setStep] = useState<"initial" | "complete">("initial");

  // Update step when wallet connection status changes
  useEffect(() => {
    if (isConnected) {
      setStep("complete");
    } else {
      setStep("initial");
    }
  }, [isConnected]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
            Welcome to BuKey'd
          </h1>
          <p className="text-lg text-gray-600">
            Connect your wallet securely to start investing in Philippine farms
          </p>
        </div>

        {/* Connection Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12 border border-gray-100">
          {step === "initial" && (
            <>
              {/* Initial Step */}
              <div className="space-y-8">
                <div className="text-center">
                  <div className="text-6xl mb-4">🔐</div>
                  <h2 className="font-display text-2xl font-bold text-gray-900 mb-2">
                    Connect Your Smart Wallet
                  </h2>
                  <p className="text-gray-600">
                    Use passkey or fingerprint authentication for maximum
                    security
                  </p>
                </div>

                {/* Connection Methods */}
                <div className="space-y-4">
                  {/* Connect Button - Passkey Primary */}
                  <div className="flex justify-center">
                    <div className="w-full max-w-sm">
                      <ConnectButton
                        onConnect={connect}
                        onDisconnect={disconnect}
                        address={address}
                        isConnected={isConnected}
                        connectLabel="Connect with Passkey / FaceID"
                      />
                    </div>
                  </div>

                  {/* Email Option */}
                  <button
                    disabled
                    className="w-full bg-gray-100 text-gray-500 font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-between group cursor-not-allowed opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">📧</span>
                      <div className="text-left">
                        <p className="font-bold">Email</p>
                        <p className="text-sm text-gray-600">Coming soon</p>
                      </div>
                    </div>
                    <span className="text-2xl group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </button>

                  {/* Wallet Connect Option */}
                  <button
                    disabled
                    className="w-full bg-gray-100 text-gray-500 font-semibold py-4 px-6 rounded-lg transition-colors flex items-center justify-between group cursor-not-allowed opacity-50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">👛</span>
                      <div className="text-left">
                        <p className="font-bold">Existing Wallet</p>
                        <p className="text-sm text-gray-600">Coming soon</p>
                      </div>
                    </div>
                    <span className="text-2xl group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </button>
                </div>

                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex gap-3">
                    <span className="text-xl mt-0.5">ℹ️</span>
                    <div className="text-sm text-blue-900">
                      <p className="font-semibold mb-1">
                        What is a smart wallet?
                      </p>
                      <p>
                        A smart wallet simplifies crypto interactions. It uses
                        biometric authentication, eliminates seed phrases, and
                        handles gas fees automatically.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {step === "complete" && (
            <>
              {/* Success Step */}
              <div className="space-y-8 text-center">
                <div>
                  <div className="my-8 flex justify-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center text-4xl animate-bounce">
                      ✓
                    </div>
                  </div>
                  <h2 className="font-display text-3xl font-bold text-gray-900 mb-2">
                    Wallet Connected!
                  </h2>
                  <p className="text-gray-600 mb-2">
                    Your smart wallet is ready to use
                  </p>
                  <p className="text-sm text-gray-600 font-mono bg-gray-50 p-3 rounded-lg break-all">
                    {address}
                  </p>
                </div>

                {/* Next Steps */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-left">
                  <h3 className="font-semibold text-green-900 mb-3">
                    You&rsquo;re all set! Next steps:
                  </h3>
                  <ol className="space-y-2 text-sm text-green-900">
                    <li>✓ Smart wallet activated</li>
                    <li>→ Add payment method (optional)</li>
                    <li>→ Browse and invest in farms</li>
                    <li>→ Start earning harvest payouts</li>
                  </ol>
                </div>

                {/* CTA Buttons */}
                <div className="space-y-3">
                  <Link
                    href="/marketplace"
                    className="block w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors text-center"
                  >
                    Browse Farms
                  </Link>
                  <Link
                    href="/portfolio"
                    className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold py-3 px-6 rounded-lg transition-colors text-center"
                  >
                    View Your Portfolio
                  </Link>
                  <button
                    onClick={disconnect}
                    className="block w-full bg-gray-50 hover:bg-gray-100 text-gray-600 font-semibold py-3 px-6 rounded-lg transition-colors text-center"
                  >
                    Disconnect Wallet
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Security Info */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-3xl mb-2">🔐</div>
            <p className="font-semibold text-gray-900 text-sm">
              End-to-End Encrypted
            </p>
            <p className="text-xs text-gray-600">
              All data encrypted on blockchain
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">✓</div>
            <p className="font-semibold text-gray-900 text-sm">
              Third-Party Audited
            </p>
            <p className="text-xs text-gray-600">Security certified</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">🛡️</div>
            <p className="font-semibold text-gray-900 text-sm">
              Insurance Backed
            </p>
            <p className="text-xs text-gray-600">Funds protected</p>
          </div>
        </div>
      </div>
    </div>
  );
}
