import { type ClaimNFT } from "@/types";
import { Github, Video } from "lucide-react";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/learn", label: "Learn" },
  { href: "/app", label: "Launch App" },
  { href: "/profile", label: "Profile" },
  { href: "/rewards", label: "Rewards" },
];

export const FOOTER_LINKS = [
    { href: "#", label: "GitHub", icon: Github },
    { href: "#", label: "Demo Video", icon: Video },
    { href: "#", label: "Team" },
];

export const MOCK_NFTS: ClaimNFT[] = [
  {
    id: "NFT001",
    daoName: "Merlin DAO",
    daoAddress: "0x123...abc",
    amount: 1500,
    dueDate: "2024-08-15",
    status: "Unclaimed",
  },
  {
    id: "NFT002",
    daoName: "Nexus Protocol",
    daoAddress: "0x456...def",
    amount: 2500,
    dueDate: "2024-09-01",
    status: "Deposited",
  },
  {
    id: "NFT003",
    daoName: "Quantum Core",
    daoAddress: "0x789...ghi",
    amount: 5000,
    dueDate: "2024-08-20",
    status: "Funded",
  },
  {
    id: "NFT004",
    daoName: "Orion Syndicate",
    daoAddress: "0xabc...jkl",
    amount: 800,
    dueDate: "2024-07-30",
    status: "Repaid",
  },
  {
    id: "NFT005",
    daoName: "Hydra Ventures",
    daoAddress: "0xdef...mno",
    amount: 3200,
    dueDate: "2024-09-10",
    status: "Released",
  },
];

export const MOCK_PROFILE_CLAIMS = [
    { id: "C001", status: "Released", role: "Contributor", date: "2024-07-15", daoName: "Hydra Ventures" },
    { id: "C002", status: "Funded", role: "Lender", date: "2024-07-12", daoName: "Quantum Core" },
    { id: "C003", status: "Active", role: "Contributor", date: "2024-07-10", daoName: "Nexus Protocol" },
    { id: "C004", status: "Released", role: "Contributor", date: "2024-06-28", daoName: "Merlin DAO" },
    { id: "C005", status: "Funded", role: "Lender", date: "2024-06-25", daoName: "Orion Syndicate" },
];

export const REWARDS_STATS = {
    totalFunded: 25000,
    averageYield: 3.4,
    totalContributors: 57
}
