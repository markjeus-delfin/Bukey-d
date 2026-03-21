"use client";

import Link from "next/link";
import { useState } from "react";
import { useWallet } from "@/lib/wallet/useWallet";
import ConnectButton from "./ConnectButton";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { address, isConnected, truncatedAddress, connect, disconnect } =
    useWallet();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-display text-2xl font-bold text-green-700 hover:text-green-800 transition-colors"
          >
            🌾 BuKey'd
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/marketplace"
              className="text-gray-700 hover:text-green-700 font-medium transition-colors"
            >
              Marketplace
            </Link>
            <Link
              href="/portfolio"
              className="text-gray-700 hover:text-green-700 font-medium transition-colors"
            >
              Portfolio
            </Link>
            <a
              href="#faq"
              className="text-gray-700 hover:text-green-700 font-medium transition-colors"
            >
              FAQ
            </a>
          </div>

          {/* Desktop Connect Button */}
          <div className="hidden md:block">
            <ConnectButton
              onConnect={connect}
              onDisconnect={disconnect}
              address={truncatedAddress}
              isConnected={isConnected}
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/marketplace"
              className="block text-gray-700 hover:text-green-700 font-medium transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Marketplace
            </Link>
            <Link
              href="/portfolio"
              className="block text-gray-700 hover:text-green-700 font-medium transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Portfolio
            </Link>
            <a
              href="#faq"
              className="block text-gray-700 hover:text-green-700 font-medium transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </a>
            <div className="block w-full mt-4">
              <ConnectButton
                onConnect={connect}
                onDisconnect={disconnect}
                address={truncatedAddress}
                isConnected={isConnected}
              />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
