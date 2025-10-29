'use client';

import { useAppStore } from '@/store/store';
import { Button } from '@/components/ui/button';
import { LogIn, LogOut } from 'lucide-react';

const WalletConnectButton = () => {
  const { walletAddress, setWalletAddress, disconnectWallet } = useAppStore();

  const handleConnect = () => {
    setWalletAddress();
  };

  const handleDisconnect = () => {
    disconnectWallet();
  };

  if (walletAddress) {
    return (
      <Button onClick={handleDisconnect} variant="outline">
        <span className="hidden sm:inline">{`${walletAddress.slice(0, 4)}...${walletAddress.slice(-4)}`}</span>
        <span className="sm:hidden">Disconnect</span>
        <LogOut className="ml-2 h-4 w-4" />
      </Button>
    );
  }

  return (
    <Button onClick={handleConnect}>
      <span>Connect Wallet</span>
      <LogIn className="ml-2 h-4 w-4" />
    </Button>
  );
};

export default WalletConnectButton;
