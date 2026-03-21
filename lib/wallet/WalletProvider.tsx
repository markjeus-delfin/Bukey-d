"use client";

import { ReactNode } from "react";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http } from "viem";
import { createConfig } from "wagmi";
import { coinbaseWallet, injected } from "@wagmi/connectors";
import { baseChain, supportedChains } from "./chains";

// Create wagmi config with Coinbase Smart Wallet and injected connectors
const config = createConfig({
  chains: supportedChains,
  connectors: [
    injected(),
    coinbaseWallet({
      appName: "BuKey'd",
    }),
  ],
  transports: {
    [baseChain.id]: http("https://mainnet.base.org"),
  },
});

// Create React Query client
const queryClient = new QueryClient();

export function WalletProvider({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
