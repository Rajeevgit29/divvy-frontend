'use client';

import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/store';

const WalletConnectButton = () => {
  const { wallet, publicKey } = useWallet();
  const { setWalletAddress, disconnectWallet } = useAppStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (publicKey) {
      setWalletAddress(publicKey.toBase58());
    } else {
      disconnectWallet();
    }
  }, [publicKey, setWalletAddress, disconnectWallet]);

  if (!isClient) {
    return null;
  }

  return <WalletMultiButton />;
};

export default WalletConnectButton;
