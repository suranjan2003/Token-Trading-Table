import type { Token } from '@/types'

const TOKENS_DATA: Omit<Token, 'id'>[] = [
  {
    symbol: 'BONK',
    name: 'Bonk',
    price: 0.0000234,
    priceChange24h: 15.42,
    volume24h: 4_250_000,
    marketCap: 1_520_000,
    liquidity: 850_000,
    holders: 12_450,
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
    contractAddress: '0x1234...5678',
    chain: 'SOL',
  },
  {
    symbol: 'PEPE',
    name: 'Pepe Token',
    price: 0.000000234,
    priceChange24h: -8.23,
    volume24h: 8_900_000,
    marketCap: 3_200_000,
    liquidity: 1_200_000,
    holders: 23_800,
    createdAt: Date.now() - 45 * 60 * 1000,
    contractAddress: '0xabcd...efgh',
    chain: 'ETH',
  },
  {
    symbol: 'DOGE2',
    name: 'Doge 2.0',
    price: 0.00156,
    priceChange24h: 42.15,
    volume24h: 15_600_000,
    marketCap: 8_900_000,
    liquidity: 4_500_000,
    holders: 45_600,
    createdAt: Date.now() - 15 * 60 * 1000,
    contractAddress: '0x9876...5432',
    chain: 'BASE',
  },
  {
    symbol: 'MOON',
    name: 'Moon Token',
    price: 0.0234,
    priceChange24h: 125.67,
    volume24h: 24_500_000,
    marketCap: 12_300_000,
    liquidity: 6_700_000,
    holders: 67_890,
    createdAt: Date.now() - 30 * 60 * 1000,
    contractAddress: '0xmoon...1234',
    chain: 'SOL',
  },
  {
    symbol: 'SHIB2',
    name: 'Shiba 2.0',
    price: 0.000045,
    priceChange24h: -12.34,
    volume24h: 6_800_000,
    marketCap: 2_100_000,
    liquidity: 980_000,
    holders: 18_900,
    createdAt: Date.now() - 90 * 60 * 1000,
    contractAddress: '0xshib...5678',
    chain: 'ETH',
  },
]

const MIGRATED_TOKENS: Omit<Token, 'id'>[] = [
  {
    symbol: 'OLDMOON',
    name: 'Old Moon',
    price: 0.0189,
    priceChange24h: 5.23,
    volume24h: 3_400_000,
    marketCap: 5_600_000,
    liquidity: 2_100_000,
    holders: 34_500,
    createdAt: Date.now() - 48 * 60 * 60 * 1000,
    contractAddress: '0xold...moon',
    chain: 'SOL',
    migration: {
      from: '0xold...moon',
      to: '0xnew...moon',
      progress: 100,
      migratedAt: Date.now() - 2 * 60 * 60 * 1000,
    },
  },
  {
    symbol: 'LEGACY',
    name: 'Legacy Token',
    price: 0.456,
    priceChange24h: -2.15,
    volume24h: 1_200_000,
    marketCap: 3_400_000,
    liquidity: 890_000,
    holders: 12_300,
    createdAt: Date.now() - 72 * 60 * 60 * 1000,
    contractAddress: '0xleg...acy',
    chain: 'ETH',
    migration: {
      from: '0xleg...acy',
      to: '0xnew...leg',
      progress: 100,
      migratedAt: Date.now() - 5 * 60 * 60 * 1000,
    },
  },
]

const FINAL_STRETCH_TOKENS: Omit<Token, 'id'>[] = [
  {
    symbol: 'SOON',
    name: 'Soon Token',
    price: 0.0067,
    priceChange24h: 78.92,
    volume24h: 18_900_000,
    marketCap: 9_800_000,
    liquidity: 5_200_000,
    holders: 56_700,
    createdAt: Date.now() - 6 * 60 * 60 * 1000,
    contractAddress: '0xsoon...1234',
    chain: 'BASE',
    migration: {
      from: '0xsoon...1234',
      to: '0xnew...soon',
      progress: 87,
    },
  },
  {
    symbol: 'ALMOST',
    name: 'Almost There',
    price: 0.123,
    priceChange24h: 34.56,
    volume24h: 7_600_000,
    marketCap: 4_500_000,
    liquidity: 2_300_000,
    holders: 28_900,
    createdAt: Date.now() - 12 * 60 * 60 * 1000,
    contractAddress: '0xalm...ost',
    chain: 'SOL',
    migration: {
      from: '0xalm...ost',
      to: '0xnew...alm',
      progress: 92,
    },
  },
]

export function generateMockTokens(count: number = 20): Token[] {
  const tokens: Token[] = []
  const allTokens = [...TOKENS_DATA, ...FINAL_STRETCH_TOKENS, ...MIGRATED_TOKENS]
  
  for (let i = 0; i < count; i++) {
    const template = allTokens[i % allTokens.length]
    tokens.push({
      ...template,
      id: `token-${i + 1}`,
      price: template.price * (0.8 + Math.random() * 0.4),
      priceChange24h: -50 + Math.random() * 200,
      volume24h: template.volume24h * (0.7 + Math.random() * 0.6),
      createdAt: Date.now() - Math.random() * 24 * 60 * 60 * 1000,
    })
  }
  
  return tokens
}

export function getNewPairs(): Token[] {
  return generateMockTokens(15).filter((t) => !t.migration)
}

export function getFinalStretch(): Token[] {
  return generateMockTokens(10).map((t) => ({
    ...t,
    migration: {
      from: t.contractAddress,
      to: `0xnew...${Math.random().toString(36).substring(7)}`,
      progress: 70 + Math.random() * 25,
    },
  }))
}

export function getMigrated(): Token[] {
  return generateMockTokens(10).map((t) => ({
    ...t,
    migration: {
      from: t.contractAddress,
      to: `0xnew...${Math.random().toString(36).substring(7)}`,
      progress: 100,
      migratedAt: Date.now() - Math.random() * 12 * 60 * 60 * 1000,
    },
  }))
}

export async function fetchTokens(category: 'new' | 'final' | 'migrated'): Promise<Token[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 500))
  
  switch (category) {
    case 'new':
      return getNewPairs()
    case 'final':
      return getFinalStretch()
    case 'migrated':
      return getMigrated()
    default:
      return []
  }
}
