'use client'

import { useAccount, useReadContract, useChainId } from 'wagmi'
import { erc20Abi } from '@/lib/erc20'
import { formatUnits } from 'viem'
import { TOKENS } from '@/lib/tokens'

export default function BalanceCard() {
  const { address } = useAccount()
  const chainId = useChainId()
  const tokenDai = TOKENS[chainId][0] || []
  const tokenUsdc = TOKENS[chainId][1] || []


  const { data:dataDai, isFetching:isFetchingDai } = useReadContract({
    address: tokenDai?.address,
    abi: erc20Abi,
    functionName: 'balanceOf',
    chainId,
    args: address && tokenDai ? [address] : undefined,
    query: { enabled: !!address && !!tokenDai },
  }) as { data: bigint | undefined; isFetching: boolean }

  const { data:dataUsdc, isFetching:isFetchingUsdc } = useReadContract({
    address: tokenUsdc?.address,
    abi: erc20Abi,
    functionName: 'balanceOf',
    chainId,
    args: address && tokenUsdc ? [address] : undefined,
    query: { enabled: !!address && !!tokenDai },
  }) as { data: bigint | undefined; isFetching: boolean }

  return (
    <div className="">
      <p className="text-sm text-gray-500 font-bold">Balance</p>
      <div className="text-2xl font-semibold">
        {tokenDai && dataDai !== undefined
          ? `${formatUnits(dataDai, tokenDai.decimals)} ${tokenDai.symbol}`
          : '—'}
      </div>
      {isFetchingDai && <div className="text-xs text-gray-500">Refreshing…</div>}
      <div className="text-2xl font-semibold">
        {tokenUsdc && dataUsdc !== undefined
          ? `${formatUnits(dataUsdc, tokenUsdc.decimals)} ${tokenUsdc.symbol}`
          : '—'}
      </div>
      {isFetchingUsdc && <div className="text-xs text-gray-500">Refreshing…</div>}
    </div>
  )
}
