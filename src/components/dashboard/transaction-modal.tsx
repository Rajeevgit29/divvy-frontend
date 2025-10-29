'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { format } from 'date-fns';
import { useEffect } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useAppStore } from '@/store/store';
import { Calendar as CalendarIcon, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { cn } from '@/lib/utils';
import { Calendar } from '../ui/calendar';

const formSchema = z.object({
  daoAddress: z.string().min(10, { message: 'Must be a valid address.' }),
  amount: z.coerce.number().positive({ message: 'Amount must be positive.' }),
  dueDate: z.date({ required_error: 'Due date is required.' }),
});

type TransactionModalProps = {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
};

const TransactionModal = ({ isOpen, setIsOpen }: TransactionModalProps) => {
  const { mintClaim, txStatus, txHash, error, resetTxStatus } = useAppStore();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      daoAddress: '',
      amount: 0,
    },
  });

  useEffect(() => {
    if (txStatus === 'success' && isOpen) {
      toast({
        title: 'Minting Successful',
        description: `Tx Hash: ${txHash?.slice(0, 10)}...`,
      });
      handleClose();
    } else if (txStatus === 'error' && isOpen) {
      toast({
        variant: 'destructive',
        title: 'Minting Failed',
        description: error,
      });
      resetTxStatus();
    }
  }, [txStatus, txHash, error, isOpen, toast, resetTxStatus]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    await mintClaim(values);
  }

  const handleClose = () => {
    form.reset();
    resetTxStatus();
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="glass-card">
        <DialogHeader>
          <DialogTitle>Mint a New Claim NFT</DialogTitle>
          <DialogDescription>
            Enter the details of the payment claim to mint it as an NFT.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="daoAddress"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>DAO Address</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter DAO contract address" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount (USDC)</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="e.g., 1500" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dueDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Due Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={'outline'}
                          className={cn(
                            'w-full pl-3 text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                          {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={txStatus === 'pending'}>
              {txStatus === 'pending' ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Minting...
                </>
              ) : (
                'Mint NFT'
              )}
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default TransactionModal;
