'use client';

import { create } from 'zustand';
import { type ClaimNFT, type ClaimStatus, type ClaimAction } from '@/types';
import { MOCK_NFTS } from '@/lib/constants';
import { simulateTransactionHash, type SimulateTransactionInput } from '@/ai/flows/simulate-blockchain-transactions';
import { format } from 'date-fns';

type TxStatus = 'idle' | 'pending' | 'success' | 'error';

type AppState = {
  walletAddress: string | null;
  claimNFTs: ClaimNFT[];
  txStatus: TxStatus;
  txHash: string | null;
  error: string | null;
  setWalletAddress: (address: string) => void;
  disconnectWallet: () => void;
  mintClaim: (data: { daoAddress: string; amount: number; dueDate: Date }) => Promise<string | undefined>;
  performAction: (nftId: string, action: ClaimAction) => Promise<string | undefined>;
  resetTxStatus: () => void;
};

// This is a mock wallet address
const MOCK_WALLET_ADDRESS = '5rA8ZkR6TBEU1x8aV2R1jZ9eQ9fL9kP4bA7vY3X2wE1o';

export const useAppStore = create<AppState>((set, get) => ({
  walletAddress: null,
  claimNFTs: MOCK_NFTS,
  txStatus: 'idle',
  txHash: null,
  error: null,
  setWalletAddress: () => set({ walletAddress: MOCK_WALLET_ADDRESS }),
  disconnectWallet: () => set({ walletAddress: null }),
  
  mintClaim: async (data) => {
    set({ txStatus: 'pending', txHash: null, error: null });
    try {
      const input: SimulateTransactionInput = {
        transactionType: 'mint',
        transactionStatus: 'success',
        transactionAmount: data.amount,
        daoName: 'New DAO Claim',
      };
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      const result = await simulateTransactionHash(input);

      const newClaim: ClaimNFT = {
        id: `NFT${Math.floor(Math.random() * 900) + 100}`,
        daoName: `DAO ${data.daoAddress.substring(0, 6)}...`,
        daoAddress: data.daoAddress,
        amount: data.amount,
        dueDate: format(data.dueDate, 'yyyy-MM-dd'),
        status: 'Unclaimed',
      };

      set((state) => ({
        txStatus: 'success',
        txHash: result.transactionHash,
        claimNFTs: [newClaim, ...state.claimNFTs],
      }));
      return result.transactionHash;

    } catch (e) {
      const errorMsg = e instanceof Error ? e.message : 'An unknown error occurred.';
      set({ txStatus: 'error', error: `Minting failed: ${errorMsg}`, txHash: null });
    }
  },

  performAction: async (nftId: string, action: ClaimAction) => {
    set({ txStatus: 'pending', txHash: null, error: null });
    const nft = get().claimNFTs.find(n => n.id === nftId);
    if (!nft) {
        set({ txStatus: 'error', error: 'NFT not found.', txHash: null });
        return;
    }
    
    try {
        const input: SimulateTransactionInput = {
            transactionType: action,
            transactionStatus: 'success',
            transactionAmount: nft.amount,
            daoName: nft.daoName,
        };
        await new Promise(resolve => setTimeout(resolve, 1500));
        const result = await simulateTransactionHash(input);

        let newStatus: ClaimStatus = nft.status;
        switch (action) {
            case 'deposit': newStatus = 'Deposited'; break;
            case 'fund': newStatus = 'Funded'; break;
            case 'repay': newStatus = 'Repaid'; break;
            case 'release': newStatus = 'Released'; break;
        }

        set(state => ({
            txStatus: 'success',
            txHash: result.transactionHash,
            claimNFTs: state.claimNFTs.map(n => n.id === nftId ? {...n, status: newStatus} : n),
        }));
        return result.transactionHash;

    } catch(e) {
        const errorMsg = e instanceof Error ? e.message : 'An unknown error occurred.';
        set({ txStatus: 'error', error: `Action '${action}' failed: ${errorMsg}`, txHash: null });
    }
  },

  resetTxStatus: () => set({ txStatus: 'idle', txHash: null, error: null }),
}));
