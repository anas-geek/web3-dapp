'use client'
import { useChainId, useSwitchChain } from 'wagmi'
import { mainnet, sepolia, polygon } from 'wagmi/chains'

const CHAIN_OPTIONS = [
  { id: sepolia.id, label: 'Ethereum Sepolia' },
  { id: mainnet.id, label: 'Ethereum Mainnet' },
  { id: polygon.id, label: 'Polygon Mainnet' },
] as const

export default function ChainSelect() {
  const activeChainId = useChainId()
  const { chains, switchChain, isPending, error } = useSwitchChain()

  console.log("CHains: ", chains);

  return (
    <div className="flex items-center gap-4">
      <p className='text-sm font-bold'>Token: </p>
      <select
        className="rounded p-2"
        value={activeChainId}
        onChange={(e) => {
          const id = Number(e.target.value)
          const chain = chains.find(c => c.id === id)
          if (chain) switchChain({ chainId: chain.id })
        }}
        disabled={isPending}
      >
        {CHAIN_OPTIONS.map(c => (
          <option key={c.id} value={c.id}>{c.label}</option>
        ))}
      </select>
      {isPending && <span className="text-sm text-gray-500">Switching…</span>}
      {error && <span className="text-sm text-red-600">{String(error.message)}</span>}
    </div>
  )
}
