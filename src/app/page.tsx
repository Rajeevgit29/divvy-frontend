import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle, GitFork, ShieldAlert, Video } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import MotionWrapper from '@/components/common/motion-wrapper';

const architectureImage = PlaceHolderImages.find(p => p.id === 'architecture-diagram');

const solutionSteps = [
  {
    step: 1,
    title: 'Mint Payment Claim',
    description: 'A DAO mints a Payment Claim NFT representing a future payment for verified contributor work.',
  },
  {
    step: 2,
    title: 'Lock as Collateral',
    description: 'The contributor locks the NFT in a secure vault to get an instant USDC advance.',
  },
  {
    step: 3,
    title: 'Automatic Repayment',
    description: 'When the DAO pays, the lender is automatically reimbursed, and the claim is closed.',
  },
];

const bottlenecks = [
  {
    title: "Fake Work Verification",
    solution: "DAO signatures on-chain verify that the work was completed and approved.",
    icon: <CheckCircle className="h-8 w-8 text-primary" />
  },
  {
    title: "DAO Default Risk",
    solution: "We implement a DAO whitelisting system and an insurance pool to cover potential defaults.",
    icon: <ShieldAlert className="h-8 w-8 text-primary" />
  },
  {
    title: "Off-Chain Payment Complexity",
    solution: "Oracles provide on-chain attestation for payments that occur off-chain.",
    icon: <GitFork className="h-8 w-8 text-primary" />
  }
];

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-24">
      <MotionWrapper>
        <section className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            <span className="block">Unlock Future</span>
            <span className="block text-primary">DAO Income Today</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            Get instant pay for verified DAO work using on-chain payment claims. No more waiting, just immediate liquidity.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/app">Launch App <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/learn">Learn More</Link>
            </Button>
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper>
        <section className="mt-24 sm:mt-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">The Problem</h2>
              <p className="mt-4 text-lg text-muted-foreground">DAO payments are often delayed, manual, and unpredictable. Contributors face cash flow gaps, hindering their ability to commit full-time to DAOs.</p>
            </div>
            <div className="glass-card p-8">
              <h3 className="text-2xl font-semibold text-primary">"I love contributing to DAOs, but I can't wait 30-60 days to get paid."</h3>
              <p className="mt-4 text-muted-foreground">- Every DAO Contributor</p>
            </div>
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper>
        <section className="mt-24 sm:mt-32 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">The Solution</h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Pay-Later DAO transforms future payment promises into liquid assets, giving contributors instant access to capital.</p>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {solutionSteps.map((item) => (
              <Card key={item.step} className="glass-card text-left">
                <CardHeader>
                  <CardTitle className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">{item.step}</span>
                    <span className="text-xl">{item.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper>
        <section className="mt-24 sm:mt-32">
           <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Why Solana?</h2>
              <p className="mt-4 text-lg text-muted-foreground">Solana's high speed, low transaction fees, and robust composability make it the ideal blockchain for building the future of DeFi. Micro-settlements and complex financial instruments become not just possible, but efficient.</p>
            </div>
             <div className="glass-card p-8 text-center">
                <h3 className="text-5xl font-bold text-primary">⚡️</h3>
                <p className="mt-4 text-xl font-semibold">Fast, low-fee, and composable. The perfect trifecta for micro-settlements.</p>
             </div>
          </div>
        </section>
      </MotionWrapper>

      <MotionWrapper>
        <section className="mt-24 sm:mt-32 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Architecture</h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">Our protocol creates a seamless flow of value between DAOs, contributors, and liquidity providers.</p>
          <div className="mt-12">
            {architectureImage && (
              <Image 
                src={architectureImage.imageUrl} 
                alt={architectureImage.description}
                data-ai-hint={architectureImage.imageHint}
                width={1200}
                height={600}
                className="rounded-lg border border-border/30"
              />
            )}
          </div>
        </section>
      </MotionWrapper>
      
      <MotionWrapper>
        <section className="mt-24 sm:mt-32">
          <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl font-headline">Overcoming Bottlenecks</h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-center text-muted-foreground">We've engineered solutions for the key challenges in on-chain financing.</p>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {bottlenecks.map((item, index) => (
              <Card key={index} className="glass-card">
                <CardHeader>
                  <div className="mb-4">{item.icon}</div>
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.solution}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </MotionWrapper>
    </div>
  );
}
