import MotionWrapper from "@/components/common/motion-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Edit, GitCommit, HandCoins, KeyRound, Unlock } from "lucide-react";

const steps = [
    {
        icon: <Edit className="h-8 w-8 text-primary" />,
        title: "1. Work Verified by DAO",
        description: "A contributor completes work, and the DAO verifies it on-chain using a cryptographic signature, creating an immutable record.",
    },
    {
        icon: <GitCommit className="h-8 w-8 text-primary" />,
        title: "2. Claim NFT Minted",
        description: "Based on the verified work, a 'Payment Claim' NFT is minted. This NFT represents a legally-binding promise of future payment from the DAO.",
    },
    {
        icon: <HandCoins className="h-8 w-8 text-primary" />,
        title: "3. Contributor Gets Instant Liquidity",
        description: "The contributor deposits the Claim NFT into a Pay-Later DAO vault as collateral and receives an instant USDC advance from liquidity providers.",
    },
    {
        icon: <KeyRound className="h-8 w-8 text-primary" />,
        title: "4. DAO Repays, Lender Reimbursed",
        description: "On the payment due date, the DAO's treasury automatically repays the advance into the vault. The lender is reimbursed their principal plus a small yield.",
    },
    {
        icon: <Unlock className="h-8 w-8 text-primary" />,
        title: "5. Claim Closed Automatically",
        description: "Once the advance is repaid, the Claim NFT is marked as 'Released' and returned to the contributor, closing the cycle. The entire process is automated via smart contracts.",
    }
];

export default function LearnPage() {
    return (
        <div className="container mx-auto px-4 py-16">
            <MotionWrapper>
                <header className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl font-headline">
                        How It Works
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        A step-by-step guide to understanding the Pay-Later DAO lifecycle.
                    </p>
                </header>
            </MotionWrapper>

            <div className="relative">
                <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border/50 hidden md:block" aria-hidden="true"></div>
                
                <div className="space-y-12">
                    {steps.map((step, index) => (
                        <MotionWrapper key={index}>
                            <div className="md:grid md:grid-cols-2 md:gap-12 items-center">
                                <div className={`flex justify-center md:justify-end ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                                    <div className="glass-card p-6 w-full max-w-md">
                                        <div className="flex items-center gap-4">
                                            {step.icon}
                                            <h2 className="text-2xl font-bold">{step.title}</h2>
                                        </div>
                                        <p className="mt-4 text-muted-foreground">{step.description}</p>
                                    </div>
                                </div>
                                <div className={`hidden md:flex justify-center ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
                                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xl border-2 border-primary">
                                        {index + 1}
                                    </div>
                                </div>
                            </div>
                        </MotionWrapper>
                    ))}
                </div>
            </div>
        </div>
    );
}
