// TypeScript Interfaces for BuKey'd Mock Data
export interface Farm {
  id: string;
  name: string;
  location: string;
  description: string;
  imageUrl: string;
  pricePerToken: number; // In Philippine Peso
  availableShares: number;
  totalShares: number;
  yieldPercent: number; // Annual yield percentage
  cropType: string;
  farmSize: string; // In hectares
  harvestSchedule: string;
  attestationCount: number;
  riskLevel: "low" | "medium" | "high";
  tokenomics: {
    totalTokens: number;
    tokensSold: number;
    payout: {
      amount: number; // In USDC
      schedule: string;
      lastPaidOut: string;
    };
  };
}

export interface Holding {
  id: string;
  farmId: string;
  farmName: string;
  tokenName: string;
  tokensHeld: number;
  pricePerToken: number;
  totalValue: number;
  yieldPercent: number;
  usdcEarned: number;
  lastPayout: string;
  nextPayoutDate: string;
}

export interface Attestation {
  id: string;
  farmId: string;
  timestamp: string;
  type: "harvest" | "inspection" | "payout" | "milestone";
  title: string;
  description: string;
  image?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

// Mock Farm Data
export const mockFarms: Farm[] = [
  {
    id: "farm-001",
    name: "Sunny Mango Orchard",
    location: "Bukidnon, Mindanao",
    description:
      "A 45-hectare mango farm in Bukidnon producing premium Philippine mangoes. Established in 2015, it consistently yields 200 tons annually.",
    imageUrl: "/images/marketplace/mango-orchard.jpg",
    pricePerToken: 150,
    availableShares: 2500,
    totalShares: 5000,
    yieldPercent: 12.5,
    cropType: "Mangoes",
    farmSize: "45 hectares",
    harvestSchedule: "April - June",
    attestationCount: 24,
    riskLevel: "low",
    tokenomics: {
      totalTokens: 5000,
      tokensSold: 2500,
      payout: {
        amount: 15000,
        schedule: "Quarterly",
        lastPaidOut: "2025-12-15",
      },
    },
  },
  {
    id: "farm-002",
    name: "Golden Rice Fields",
    location: "Nueva Ecija, Luzon",
    description:
      "A 60-hectare rice farm utilizing modern irrigation and sustainable farming practices. Produces 800 tons of rice annually.",
    imageUrl: "/images/marketplace/rice-field.jpg",
    pricePerToken: 120,
    availableShares: 3000,
    totalShares: 6000,
    yieldPercent: 10.8,
    cropType: "Rice",
    farmSize: "60 hectares",
    harvestSchedule: "August - November",
    attestationCount: 18,
    riskLevel: "low",
    tokenomics: {
      totalTokens: 6000,
      tokensSold: 3000,
      payout: {
        amount: 12000,
        schedule: "Quarterly",
        lastPaidOut: "2025-12-01",
      },
    },
  },
  {
    id: "farm-003",
    name: "Tropical Coconut Plantation",
    location: "Quezon, Calabarzon",
    description:
      "A 35-hectare coconut plantation producing coconut oil and coconut water. Known for high-quality organic products.",
    imageUrl: "/images/marketplace/coconut-plantation.jpg",
    pricePerToken: 180,
    availableShares: 1800,
    totalShares: 3000,
    yieldPercent: 14.2,
    cropType: "Coconut",
    farmSize: "35 hectares",
    harvestSchedule: "Year-round",
    attestationCount: 32,
    riskLevel: "low",
    tokenomics: {
      totalTokens: 3000,
      tokensSold: 1200,
      payout: {
        amount: 18500,
        schedule: "Monthly",
        lastPaidOut: "2026-02-15",
      },
    },
  },
  {
    id: "farm-004",
    name: "Sunset Pineapple Estate",
    location: "Cotabato, Mindanao",
    description:
      "A 52-hectare pineapple estate using drip irrigation technology. Supplies canned and fresh pineapples to export markets.",
    imageUrl: "/images/marketplace/pineapple-farm.jpg",
    pricePerToken: 135,
    availableShares: 2200,
    totalShares: 4400,
    yieldPercent: 11.5,
    cropType: "Pineapple",
    farmSize: "52 hectares",
    harvestSchedule: "June - September",
    attestationCount: 20,
    riskLevel: "medium",
    tokenomics: {
      totalTokens: 4400,
      tokensSold: 2200,
      payout: {
        amount: 14000,
        schedule: "Quarterly",
        lastPaidOut: "2025-11-30",
      },
    },
  },
  {
    id: "farm-005",
    name: "Heritage Cacao Farm",
    location: "Davao, Mindanao",
    description:
      "A 28-hectare organic cacao farm producing single-origin cacao for premium chocolate makers. Fair-trade certified.",
    imageUrl: "/images/marketplace/cacao-farm.jpg",
    pricePerToken: 220,
    availableShares: 1400,
    totalShares: 2800,
    yieldPercent: 16.0,
    cropType: "Cacao",
    farmSize: "28 hectares",
    harvestSchedule: "March - August",
    attestationCount: 28,
    riskLevel: "medium",
    tokenomics: {
      totalTokens: 2800,
      tokensSold: 1400,
      payout: {
        amount: 22000,
        schedule: "Semi-Annual",
        lastPaidOut: "2025-09-15",
      },
    },
  },
];

// Mock Portfolio Holdings
export const mockHoldings: Holding[] = [
  {
    id: "holding-001",
    farmId: "farm-001",
    farmName: "Sunny Mango Orchard",
    tokenName: "MANGO-001",
    tokensHeld: 500,
    pricePerToken: 150,
    totalValue: 75000,
    yieldPercent: 12.5,
    usdcEarned: 9375,
    lastPayout: "2025-12-15",
    nextPayoutDate: "2026-03-15",
  },
  {
    id: "holding-002",
    farmId: "farm-003",
    farmName: "Tropical Coconut Plantation",
    tokenName: "COCO-001",
    tokensHeld: 300,
    pricePerToken: 180,
    totalValue: 54000,
    yieldPercent: 14.2,
    usdcEarned: 7668,
    lastPayout: "2026-02-15",
    nextPayoutDate: "2026-03-15",
  },
  {
    id: "holding-003",
    farmId: "farm-002",
    farmName: "Golden Rice Fields",
    tokenName: "RICE-001",
    tokensHeld: 800,
    pricePerToken: 120,
    totalValue: 96000,
    yieldPercent: 10.8,
    usdcEarned: 10368,
    lastPayout: "2025-12-01",
    nextPayoutDate: "2026-03-01",
  },
];

// Mock Attestations
export const mockAttestations: Attestation[] = [
  {
    id: "att-001",
    farmId: "farm-001",
    timestamp: "2026-02-15",
    type: "payout",
    title: "Monthly Harvest Payout",
    description:
      "Mango harvest completed. Payout of ₱15,000 distributed to token holders (12.5% annual yield).",
    image: "https://placehold.co/300x200?text=Harvest+Payout",
  },
  {
    id: "att-002",
    farmId: "farm-001",
    timestamp: "2026-02-10",
    type: "inspection",
    title: "Farm Quality Inspection",
    description:
      "Third-party inspection completed. All crops healthy. No issues detected. 98% yield grade.",
    image: "https://placehold.co/300x200?text=Farm+Inspection",
  },
  {
    id: "att-003",
    farmId: "farm-001",
    timestamp: "2026-01-25",
    type: "milestone",
    title: "50% Farm Tokenized",
    description:
      "Farm has reached 50% tokenization milestone. Expansion funding now available.",
    image: "https://placehold.co/300x200?text=Milestone",
  },
  {
    id: "att-004",
    farmId: "farm-003",
    timestamp: "2026-02-18",
    type: "harvest",
    title: "Coconut Oil Production Completed",
    description:
      "Monthly coconut oil production: 12,500 liters. Quality grade: Premium (A+).",
    image: "https://placehold.co/300x200?text=Coconut+Production",
  },
  {
    id: "att-005",
    farmId: "farm-003",
    timestamp: "2026-02-01",
    type: "payout",
    title: "Monthly Payout Distributed",
    description:
      "Monthly payout of ₱18,500 (14.2% annual yield) distributed to coconut token holders.",
    image: "https://placehold.co/300x200?text=Payout",
  },
];

// Mock FAQ Data
export const mockFAQ: FAQItem[] = [
  {
    id: "faq-001",
    question: "What is BuKey'd?",
    answer:
      "BuKey'd is a Real-World Asset (RWA) tokenization platform that allows you to invest in Philippine agricultural land by purchasing tokens (shares) in farms. Each token represents fractional ownership and entitles you to periodic harvest payouts in USDC.",
  },
  {
    id: "faq-002",
    question: "How do I earn money?",
    answer:
      "You earn through harvest payouts. When a farm harvests crops, the proceeds are distributed to token holders proportionally. Payouts are made quarterly or monthly depending on the farm, and are credited to your portfolio in USDC.",
  },
  {
    id: "faq-003",
    question: "What is the minimum investment?",
    answer:
      "The minimum investment varies by farm, but typically starts at ₱2,250 (about 15 tokens at ₱150 per token). Check individual farm cards to see current pricing and availability.",
  },
  {
    id: "faq-004",
    question: "How secure are my investments?",
    answer:
      "Each farm undergoes third-party inspection and attestation. Funds are held in smart contracts on the Base blockchain, ensuring transparency and security. All holdings are registered on-chain and cannot be altered.",
  },
  {
    id: "faq-005",
    question: "Can I sell my tokens?",
    answer:
      "Yes, you can exit your position at any time from your portfolio dashboard. Tokens can be sold back to the platform or to other investors through the secondary market.",
  },
  {
    id: "faq-006",
    question: "What currencies are used?",
    answer:
      "Farm token prices are shown in Philippine Peso (₱) for easy local reference. Harvest payouts are credited as USDC (stablecoin), bridged to your wallet on Base.",
  },
];

// Helper function to get a single farm by ID
export function getFarmById(id: string): Farm | undefined {
  return mockFarms.find((farm) => farm.id === id);
}

// Helper function to get attestations for a farm
export function getAttestationsByFarmId(farmId: string): Attestation[] {
  return mockAttestations.filter((att) => att.farmId === farmId);
}
