export type TokenMeta = {
  address: `0x${string}`
  symbol: string
  decimals: number
  chainId: number
}

export const TOKENS: Record<number, TokenMeta[]> = {
  // --- Ethereum Sepolia testnet ---
  11155111: [
    {
      address: '0xFF34B3d4Aee8ddCd6F9AFFFB6Fe49bD371b8a357', // DAI (test)
      symbol: 'DAI',
      decimals: 18,
      chainId: 11155111,
    },
    {
      address: '0x94a9D9AC8a22534E3FaCa9F4e7F2E2cf85d5E4C8', // USDC (test)
      symbol: 'USDC',
      decimals: 6,
      chainId: 11155111,
    },
  ],

  // --- Polygon mainnet ---
  137: [
    {
      address: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063', // DAI
      symbol: 'DAI',
      decimals: 18,
      chainId: 137,
    },
    {
      address: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174', // USDC
      symbol: 'USDC',
      decimals: 6,
      chainId: 137,
    },
  ],

  // --- Ethereum mainnet ---
  1: [
    {
      address: '0x6B175474E89094C44Da98b954EedeAC495271d0F', // DAI
      symbol: 'DAI',
      decimals: 18,
      chainId: 1,
    },
    {
      address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', // USDC
      symbol: 'USDC',
      decimals: 6,
      chainId: 1,
    },
  ],
}
