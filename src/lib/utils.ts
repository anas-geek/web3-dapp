import { formatUnits } from 'viem'


export function formatAmount(raw: bigint, decimals: number, maxFrac = 6) {
    const s = formatUnits(raw, decimals)
    const [i, f = ''] = s.split('.')
    return f.length ? `${i}.${f.slice(0, maxFrac)}` : i
}


export function explorerUrl(chainId: number, txHash?: `0x${string}`, address?: `0x${string}`) {
    const byChain: Record<number, string> = {
        1: 'https://etherscan.io',
        11155111: 'https://sepolia.etherscan.io',
        137: 'https://polygonscan.com',
    }
    const base = byChain[chainId] || ''
    if (!base) return ''
    if (txHash) return `${base}/tx/${txHash}`
    if (address) return `${base}/address/${address}`
    return base
}