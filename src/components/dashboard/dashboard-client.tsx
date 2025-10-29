'use client';

import { useState } from 'react';
import { PlusCircle, Wallet } from 'lucide-react';

import { useAppStore } from '@/store/store';
import { Button } from '@/components/ui/button';
import WalletConnectButton from '@/components/common/wallet-connect-button';
import ClaimCard from './claim-card';
import TransactionModal from './transaction-modal';
import { Card, CardContent } from '../ui/card';

const DashboardClient = () => {
  const { walletAddress, claimNFTs, txStatus } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const mockBalance = 1250.75;

  if (!walletAddress) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-12 text-center h-[60vh]">
        <Wallet className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-medium">Connect Your Wallet</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Please connect your wallet to view and manage your claims.
        </p>
        <div className="mt-6">
          <WalletConnectButton />
        </div>
      </div>
    );
  }

  return (
    <>
      <TransactionModal isOpen={isModalOpen} setIsOpen={setIsModalOpen} />
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">My Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, here are your active claims.</p>
        </div>
        <div className="flex flex-row md:flex-col items-end gap-2 text-right w-full md:w-auto">
            <Card className="glass-card px-4 py-2">
                <CardContent className="p-0">
                    <p className="text-sm text-muted-foreground">Mock Balance</p>
                    <p className="text-lg font-bold text-primary">{mockBalance.toFixed(2)} USDC</p>
                </CardContent>
            </Card>
            <Button onClick={() => setIsModalOpen(true)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Mint Claim NFT
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {claimNFTs.map((nft) => (
          <ClaimCard key={nft.id} nft={nft} />
        ))}
      </div>
    </>
  );
};

export default DashboardClient;
