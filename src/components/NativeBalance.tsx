'use client'

import { useAccount, useBalance } from 'wagmi'

export default function NativeBalance() {
  const { address } = useAccount()

  const { data, isLoading, error } = useBalance({
    address,
  })

  if (!address) return <div>Connect wallet to see balance</div>
  if (isLoading) return <div>Loading balance…</div>
  if (error) return <div className="text-red-600">Error: {error.message}</div>

  return (
    <div className="rounded">
      <p className="text-sm font-bold">Native Balance</p>
      <div className="text-2xl font-semibold">
        {data?.formatted} {data?.symbol}
      </div>
    </div>
  )
}
