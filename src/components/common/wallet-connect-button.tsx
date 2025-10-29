'use client';

import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { useEffect } from 'react';
import { useAppStore } from '@/store/store';

const WalletConnectButton = () => {
  const { wallet, publicKey } = useWallet();
  const { setWalletAddress, disconnectWallet } = useAppStore();

  useEffect(() => {
    if (publicKey) {
      setWalletAddress(publicKey.toBase58());
    } else {
      disconnectWallet();
    }
  }, [publicKey, setWalletAddress, disconnectWallet]);

  return <WalletMultiButton />;
};

export default WalletConnectButton;
