"use client";

import { useCallback, useMemo } from "react";
import { useAccount, useConnect, useDisconnect, useSwitchChain } from "wagmi";
import { BASE_CHAIN_ID } from "./chains";

export interface UseWalletReturn {
  address: string | undefined;
  isConnected: boolean;
  truncatedAddress: string | undefined;
  connect: () => void;
  disconnect: () => void;
  chainError: string | undefined;
}

export function useWallet(): UseWalletReturn {
  const { address, isConnected, chainId } = useAccount();
  const { connect, connectors, isPending: isConnecting } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();

  // Determine if we're on the correct chain
  const isCorrectChain = useMemo(() => chainId === BASE_CHAIN_ID, [chainId]);

  // Chain error message
  const chainError = useMemo(() => {
    if (!isConnected) return undefined;
    if (!isCorrectChain) return "Please switch to Base network";
    return undefined;
  }, [isConnected, isCorrectChain]);

  // Handle connect - open wallet modal
  const handleConnect = useCallback(() => {
    // Find first available connector (prefer coinbaseWallet)
    const coinbaseConnector = connectors.find(
      (c) => c.name === "Coinbase Wallet",
    );
    const connector = coinbaseConnector || connectors[0];

    if (connector) {
      connect(
        { connector },
        {
          onSuccess: async () => {
            // Switch to Base if not on correct chain
            if (!isCorrectChain && switchChain) {
              try {
                switchChain({ chainId: BASE_CHAIN_ID });
              } catch (err) {
                console.error("Failed to switch chain:", err);
              }
            }
          },
        },
      );
    }
  }, [connect, connectors, isCorrectChain, switchChain]);

  // Truncate address: first 6 + last 4 chars
  const truncatedAddress = useMemo(() => {
    if (!address) return undefined;
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }, [address]);

  return {
    address,
    isConnected,
    truncatedAddress,
    connect: handleConnect,
    disconnect,
    chainError,
  };
}
