export interface Airdrop {
  id: string
  slug: string
  name: string
  description: string
  logo: string
  category: "DeFi" | "NFT" | "Gaming" | "Layer2" | "AI" | "Infrastructure"
  reward: string
  requirements: string[]
  status: "active" | "ended" | "upcoming"
  endDate: string
  website: string
  twitter: string
}

export const airdrops: Airdrop[] = [
  {
    id: "3",
    slug: "dapp-radar",
    name: "DappRadar Haunted Hunt",
    description: "Step into the crypt of Web3 and begin the Haunted Hunt. Explore, share your favorite dapps, and prove your courage in this spooky quest of discovery.",
    logo: "/prism-nft-logo.jpg",
    category: "Other",
    reward: "Points, NFTs & Tokens",
    requirements: ["Enter Platform", "Join Quest(s)", "Complete Actions"],
    status: "active",
    endDate: "2025-11-07",
    website: "https://dappradar.com/rewards/quests/category/halloween",
    twitter: "@dappradar",
  },
  {
    id: "2",
    slug: "echo-protocol",
    name: "Echo Protocol",
    description: "Next-generation DeFi platform with AI-powered trading",
    logo: "/echo-protocol-logo.jpg",
    category: "DeFi",
    reward: "5,000 ECHO",
    requirements: ["Hold 100 USDC", "Follow Twitter", "Join Discord"],
    status: "active",
    endDate: "2025-12-31",
    website: "https://echo.protocol",
    twitter: "@echo_protocol",
  },
  {
    id: "1",
    slug: "nexus-finance",
    name: "Nexus Finance",
    description: "Cross-chain liquidity protocol",
    logo: "/nexus-finance-logo.jpg",
    category: "DeFi",
    reward: "2,500 NXS",
    requirements: ["Complete KYC", "Swap on DEX", "Hold for 7 days"],
    status: "active",
    endDate: "2025-11-30",
    website: "https://nexus.finance",
    twitter: "@nexus_finance",
  },
]

export function getAirdropBySlug(slug: string) {
  return airdrops.find((a) => a.slug === slug)
}

export function getAirdropsByStatus(status: string) {
  return airdrops.filter((a) => a.status === status)
}

export function getAirdropsByCategory(category: string) {
  return airdrops.filter((a) => a.category === category)
}
