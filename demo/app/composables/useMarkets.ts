import type { Market } from '#shared/types/market'

const MOCK_MARKETS: Market[] = [
  {
    id: 'btc-100k-2026',
    title: 'Will BTC exceed $100K before end of 2026?',
    category: 'Crypto',
    yesPrice: 0.68,
    noPrice: 0.32,
    volume: 4_280_000,
    liquidity: 1_200_000,
    endDate: '2026-12-31',
    resolved: false,
  },
  {
    id: 'eth-merge-pos',
    title: 'Will ETH staking APY stay above 3% in Q3 2026?',
    category: 'Crypto',
    yesPrice: 0.54,
    noPrice: 0.46,
    volume: 1_850_000,
    liquidity: 620_000,
    endDate: '2026-09-30',
    resolved: false,
  },
  {
    id: 'fed-rate-cut-q3',
    title: 'Will the Fed cut rates at least once in Q3 2026?',
    category: 'Economics',
    yesPrice: 0.41,
    noPrice: 0.59,
    volume: 3_100_000,
    liquidity: 980_000,
    endDate: '2026-09-30',
    resolved: false,
  },
  {
    id: 'ai-gpt5-release',
    title: 'Will OpenAI release GPT-5 before Sep 2026?',
    category: 'Technology',
    yesPrice: 0.77,
    noPrice: 0.23,
    volume: 2_450_000,
    liquidity: 780_000,
    endDate: '2026-08-31',
    resolved: false,
  },
  {
    id: 'taiwan-election-kmt',
    title: 'Will KMT win 2026 local elections majority?',
    category: 'Politics',
    yesPrice: 0.33,
    noPrice: 0.67,
    volume: 900_000,
    liquidity: 310_000,
    endDate: '2026-11-30',
    resolved: false,
  },
  {
    id: 'sol-200-q2',
    title: 'Will SOL price exceed $200 by end of Q2 2026?',
    category: 'Crypto',
    yesPrice: 0.59,
    noPrice: 0.41,
    volume: 1_200_000,
    liquidity: 420_000,
    endDate: '2026-06-30',
    resolved: true,
    outcome: 'YES',
  },
]

export function useMarkets() {
  const markets = MOCK_MARKETS

  function getMarket(id: string) {
    return markets.find((m) => m.id === id)
  }

  return { markets, getMarket }
}
