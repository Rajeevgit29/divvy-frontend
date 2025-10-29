import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import MotionWrapper from "@/components/common/motion-wrapper";
import { MOCK_PROFILE_CLAIMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

const statusColors: { [key: string]: string } = {
  Active: 'border-blue-500/50 text-blue-500',
  Funded: 'border-green-500/50 text-green-500',
  Released: 'border-gray-500/50 text-gray-500',
};

const roleColors: { [key: string]: string } = {
    Contributor: 'border-cyan-500/50 text-cyan-500',
    Lender: 'border-violet-500/50 text-violet-500',
};

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-16">
        <MotionWrapper>
            <header className="text-center mb-12">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl font-headline">
                    My Profile
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                    A summary of your past activities on Pay-Later DAO.
                </p>
            </header>
        </MotionWrapper>

        <MotionWrapper className="w-full">
            <Card className="glass-card">
              <Table>
                <TableCaption>A list of your recent claims.</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Claim ID</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>DAO Name</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_PROFILE_CLAIMS.map((claim) => (
                    <TableRow key={claim.id}>
                      <TableCell className="font-medium">{claim.id}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={cn(statusColors[claim.status])}>
                            {claim.status}
                        </Badge>
                      </TableCell>
                       <TableCell>
                        <Badge variant="outline" className={cn(roleColors[claim.role])}>
                            {claim.role}
                        </Badge>
                      </TableCell>
                      <TableCell>{claim.date}</TableCell>
                      <TableCell>{claim.daoName}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
        </MotionWrapper>
    </div>
  );
}
