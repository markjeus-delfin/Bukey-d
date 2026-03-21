"use client";

export interface ConnectButtonProps {
  onConnect: () => void;
  onDisconnect: () => void;
  address: string | undefined;
  isConnected: boolean;
  label?: string;
  connectLabel?: string;
}

export default function ConnectButton({
  onConnect,
  onDisconnect,
  address,
  isConnected,
  label,
  connectLabel = "Connect Wallet",
}: ConnectButtonProps) {
  if (isConnected && address) {
    return (
      <button
        onClick={onDisconnect}
        className="bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
        title={`Disconnect from ${address}`}
      >
        {address}
      </button>
    );
  }

  return (
    <button
      onClick={onConnect}
      className="bg-green-700 hover:bg-green-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
    >
      {label || connectLabel}
    </button>
  );
}
