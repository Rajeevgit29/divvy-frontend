import MotionWrapper from "@/components/common/motion-wrapper";
import AnimatedCounter from "@/components/rewards/animated-counter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { REWARDS_STATS } from "@/lib/constants";
import { DollarSign, Percent, Users } from "lucide-react";

export default function RewardsPage() {
    return (
        <div className="container mx-auto px-4 py-16">
            <MotionWrapper>
                <header className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl font-headline">
                        Platform Rewards
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Track the growth and performance of the Pay-Later DAO ecosystem.
                    </p>
                </header>
            </MotionWrapper>

            <MotionWrapper>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card className="glass-card text-center">
                        <CardHeader>
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                                <DollarSign className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="text-muted-foreground font-medium">Total Funded</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-4xl font-bold">
                                $<AnimatedCounter to={REWARDS_STATS.totalFunded} />
                            </p>
                             <p className="text-sm text-muted-foreground mt-1">USDC</p>
                        </CardContent>
                    </Card>
                    <Card className="glass-card text-center">
                        <CardHeader>
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 mb-4">
                                <Percent className="h-6 w-6 text-accent" />
                            </div>
                            <CardTitle className="text-muted-foreground font-medium">Average Yield</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-4xl font-bold">
                                <AnimatedCounter to={REWARDS_STATS.averageYield} precision={1} />%
                            </p>
                             <p className="text-sm text-muted-foreground mt-1">APY</p>
                        </CardContent>
                    </Card>
                    <Card className="glass-card text-center">
                        <CardHeader>
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-4">
                                <Users className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="text-muted-foreground font-medium">Contributors Funded</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-4xl font-bold">
                                <AnimatedCounter to={REWARDS_STATS.totalContributors} />
                            </p>
                             <p className="text-sm text-muted-foreground mt-1">People</p>
                        </CardContent>
                    </Card>
                </div>
            </MotionWrapper>
        </div>
    );
}
