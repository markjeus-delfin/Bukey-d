import { defineChain } from "viem";

// Base network chain ID
export const BASE_CHAIN_ID = 8453;

// Base Mainnet - Chain ID 8453
export const baseChain = defineChain({
  id: BASE_CHAIN_ID,
  name: "Base",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://mainnet.base.org"] },
  },
  blockExplorers: {
    default: { name: "BaseScan", url: "https://basescan.org" },
  },
  testnet: false,
});

// Supported chains array - currently Base only
export const supportedChains = [baseChain] as const;
