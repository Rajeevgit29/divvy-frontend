'use client';

import { useToast } from '@/hooks/use-toast';
import { useAppStore } from '@/store/store';
import { type ClaimNFT, type ClaimAction } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Calendar, DollarSign, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ClaimCardProps {
  nft: ClaimNFT;
}

const statusColors: { [key in ClaimNFT['status']]: string } = {
  Unclaimed: 'border-yellow-500/50 text-yellow-500',
  Deposited: 'border-blue-500/50 text-blue-500',
  Funded: 'border-green-500/50 text-green-500',
  Repaid: 'border-purple-500/50 text-purple-500',
  Released: 'border-gray-500/50 text-gray-500',
};

const getAction = (status: ClaimNFT['status']): { label: string, action: ClaimAction } | null => {
    switch (status) {
        case 'Unclaimed': return { label: 'Deposit', action: 'deposit' };
        case 'Deposited': return { label: 'Fund Advance', action: 'fund' };
        case 'Funded': return { label: 'Repay', action: 'repay' };
        case 'Repaid': return { label: 'Release', action: 'release' };
        default: return null;
    }
}

const ClaimCard = ({ nft }: ClaimCardProps) => {
  const { performAction, txStatus, txHash, error, resetTxStatus } = useAppStore();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const actionInfo = getAction(nft.status);

  useEffect(() => {
    if (isProcessing) {
      if (txStatus === 'success') {
        toast({
          title: "Transaction Successful",
          description: `Tx Hash: ${txHash?.slice(0, 10)}...`,
        });
        setIsProcessing(false);
        resetTxStatus();
      } else if (txStatus === 'error') {
        toast({
          variant: "destructive",
          title: "Transaction Failed",
          description: error,
        });
        setIsProcessing(false);
        resetTxStatus();
      }
    }
  }, [txStatus, txHash, error, isProcessing, toast, resetTxStatus]);

  const handleAction = async () => {
    if (!actionInfo) return;
    setIsProcessing(true);
    await performAction(nft.id, actionInfo.action);
  };
  
  const isButtonDisabled = isProcessing || !actionInfo;

  return (
    <Card className="glass-card flex flex-col justify-between">
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle>{nft.daoName}</CardTitle>
            <Badge variant="outline" className={cn(statusColors[nft.status])}>
                {nft.status}
            </Badge>
        </div>
        <p className="text-xs text-muted-foreground pt-1">{nft.daoAddress}</p>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-center gap-2 text-primary">
          <DollarSign className="h-5 w-5" />
          <span className="text-2xl font-bold">{nft.amount} USDC</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground mt-2">
          <Calendar className="h-4 w-4" />
          <span>Due: {nft.dueDate}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          onClick={handleAction} 
          disabled={isButtonDisabled}
        >
          {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isProcessing ? 'Processing...' : (actionInfo ? actionInfo.label : 'Completed')}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ClaimCard;
