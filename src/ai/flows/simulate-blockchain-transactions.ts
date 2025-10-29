'use server';

/**
 * @fileOverview A tool for generating realistic simulated Solana transaction hashes.
 *
 * - simulateTransactionHash - A function that simulates a Solana transaction and returns a hash.
 * - SimulateTransactionInput - The input type for the simulateTransactionHash function.
 * - SimulateTransactionOutput - The return type for the simulateTransactionHash function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SimulateTransactionInputSchema = z.object({
  transactionType: z.string().describe('The type of transaction being simulated (e.g., mint, deposit, fund, repay, release).'),
  transactionStatus: z.string().describe('The status of the transaction (e.g., pending, success, failure).'),
  transactionAmount: z.number().optional().describe('The amount involved in the transaction, if applicable.'),
  daoName: z.string().optional().describe('The name of the DAO involved in the transaction, if applicable.'),
});
export type SimulateTransactionInput = z.infer<typeof SimulateTransactionInputSchema>;

const SimulateTransactionOutputSchema = z.object({
  transactionHash: z.string().describe('A simulated Solana transaction hash.'),
  validatorNodes: z.array(z.string()).describe('A list of simulated Solana validator nodes that have validated the transaction.'),
});
export type SimulateTransactionOutput = z.infer<typeof SimulateTransactionOutputSchema>;

export async function simulateTransactionHash(input: SimulateTransactionInput): Promise<SimulateTransactionOutput> {
  return simulateTransactionFlow(input);
}

const simulateTransactionPrompt = ai.definePrompt({
  name: 'simulateTransactionPrompt',
  input: { schema: SimulateTransactionInputSchema },
  output: { schema: SimulateTransactionOutputSchema },
  prompt: `You are a Solana blockchain transaction simulator. Given the transaction type, status, and other parameters, you will generate a realistic-looking Solana transaction hash and a list of validator nodes that have validated the transaction.

Transaction Type: {{{transactionType}}}
Transaction Status: {{{transactionStatus}}}
Transaction Amount: {{transactionAmount}}
DAO Name: {{{daoName}}}

Based on the transaction type and status, decide which validator nodes would be involved in validating this transaction. For a successful transaction, include a larger number of validators. For a pending or failed transaction, include a smaller, more random set of validators.

Always simulate at least 3 validator nodes. Example validator node names: 'SolanaValidatorNode1', 'SolanaValidatorNode2', 'SolanaValidatorNode3'.

Ensure the transaction hash is a random 64 character string.

Return the transaction hash and validator nodes in the output schema format.
`,
});

const simulateTransactionFlow = ai.defineFlow(
  {
    name: 'simulateTransactionFlow',
    inputSchema: SimulateTransactionInputSchema,
    outputSchema: SimulateTransactionOutputSchema,
  },
  async (input) => {
    const { output } = await simulateTransactionPrompt(input);
    return output!;
  }
);
