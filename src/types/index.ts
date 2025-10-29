export type ClaimStatus = 'Unclaimed' | 'Deposited' | 'Funded' | 'Repaid' | 'Released';

export type ClaimAction = 'deposit' | 'fund' | 'repay' | 'release';

export interface ClaimNFT {
  id: string;
  daoName: string;
  daoAddress: string;
  amount: number;
  dueDate: string;
  status: ClaimStatus;
}
