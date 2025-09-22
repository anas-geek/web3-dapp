'use client'

import { useEffect, useState } from 'react'
import {
  useAccount,
  useChainId,
  useSendTransaction,
  useWaitForTransactionReceipt,
  useWriteContract,
  useBalance,
} from 'wagmi'
import { isAddress, getAddress, parseEther, parseUnits } from 'viem'
import { TOKENS, type TokenMeta } from '@/lib/tokens'
import { erc20Abi } from '@/lib/erc20'

type Mode = 'native' | 'erc20'

export default function AssetTransfer() {
  const { address: from } = useAccount()
  const chainId = useChainId()
  const { refetch: refetchNativeBalance } = useBalance({ address: from })



  const [mode, setMode] = useState<Mode>('native')
  const [to, setTo] = useState('')
  const [amount, setAmount] = useState('')
  const list = TOKENS[chainId] || []
  const [token, setToken] = useState<TokenMeta | null>(list[0] ?? null)

  // Native send
  const {
    sendTransaction,
    data: nativeHash,
    isPending: nativePending,
    error: nativeError,
  } = useSendTransaction()

  const {
    isLoading: nativeWaiting,
    isSuccess: nativeSuccess,
    error: nativeTxErr,
  } = useWaitForTransactionReceipt({
    hash: nativeHash,
    chainId,
    confirmations: 1,
  })

  // ERC-20 send
  const {
    writeContract,
    data: ercHash,
    isPending: ercPending,
    error: ercError,
  } = useWriteContract()

  const {
    isLoading: ercWaiting,
    isSuccess: ercSuccess,
    error: ercTxErr,
  } = useWaitForTransactionReceipt({
    hash: ercHash,
    chainId: token?.chainId ?? chainId,
    confirmations: 1,
  })

  const commonInvalid =
    !from || !isAddress(to) || !amount || Number(amount) <= 0

  const nativeDisabled = commonInvalid || nativePending
  const ercDisabled =
    commonInvalid ||
    !token ||
    token.chainId !== chainId || // wrong network for the token
    ercPending

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!isAddress(to)) return

    if (mode === 'native') {
      sendTransaction({
        to: getAddress(to),
        value: parseEther(amount), // ETH/MATIC in human units
        chainId,
      })
    } else {
      if (!token) return
      const value = parseUnits(amount, token.decimals)
      writeContract({
        address: token.address,
        abi: erc20Abi,
        functionName: 'transfer',
        args: [getAddress(to), value],
        chainId: token.chainId,
      })
    }
  }

  useEffect(()=>{
    setToken(list[0]);
  },[list])

  useEffect(() => {
    if (nativeSuccess) {
      setTo('')
      setAmount('')
      refetchNativeBalance()
    }
  }, [nativeSuccess, refetchNativeBalance])

  return (
    <div className="space-y-4">
      <div className="inline-flex rounded overflow-hidden">
        <button
          className={`px-3 py-2 ${mode === 'native' ? 'bg-blue-600 text-white' : 'opacity-70'}`}
          onClick={() => {
            setMode('native')
          }}
          type="button"
        >
          Native
        </button>
        <button
          className={`px-3 py-2 ${mode === 'erc20' ? 'bg-blue-600 text-white' : 'opacity-70'}`}
          onClick={() => {
            setMode('erc20')
          }}
          type="button"
        >
          ERC-20
        </button>
      </div>

      {/* ERC-20 token selector (only in ERC-20 mode) */}
      {mode === 'erc20' && (
        <div className="space-y-1">
          <label className="block text-sm">Select token (chain {chainId})</label>
          <select
            className="w-full p-2 border border-blue-50 rounded"
            value={token?.address ?? ''}
            onChange={(e) => {
              const t = list.find(x => x.address === e.target.value)
              setToken(t ?? null)
            }}
          >
            {list.length === 0 && <option value="">(No preset tokens for this chain)</option>}
            {list.map(t => (
              <option key={t.address} value={t.address}>
                {t.symbol} — {t.address.slice(0,6)}…{t.address.slice(-4)}
              </option>
            ))}
          </select>
          {token && token.chainId !== chainId && (
            <div className="text-xs text-red-600">
              Wrong network for {token.symbol}. Switch your wallet to chain {token.chainId}.
            </div>
          )}
        </div>
      )}

      {/* Form */}
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          value={to}
          onChange={(e) => setTo(e.target.value.trim())}
          placeholder="Recipient 0x…"
          className="w-full p-2 border border-blue-50 rounded"
        />

        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value.trim())}
          placeholder={mode === 'native' ? 'Amount (ETH / MATIC)' : `Amount (${token?.symbol ?? 'token'})`}
          className="w-full p-2 border border-blue-50 rounded"
        />

        {!nativeWaiting && !ercWaiting && <button
          disabled={mode === 'native' ? nativeDisabled : ercDisabled}
          className="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
        >
          {(mode === 'native'
            ? nativePending
            : ercPending) ? 'Confirm in wallet…' : 'Send'}
        </button>}
        {(nativeWaiting || ercWaiting) && <button
          disabled={mode === 'native' ? nativeWaiting : ercWaiting}
          className="px-3 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
        >
          {(mode === 'native'
            ? nativeWaiting
            : ercWaiting) ? 'Confirming…' : 'Send'}
        </button>}
      </form>

      {/* Status + errors */}
      {mode === 'native' ? (
        <>
          {nativeError && <div className="text-sm text-red-600">{String(nativeError.message)}</div>}
          {nativeTxErr && <div className="text-sm text-red-600">{String(nativeTxErr.message)}</div>}
          {nativeWaiting && <div className="text-sm text-gray-600">Waiting for confirmations…</div>}
          {nativeSuccess && <div className="text-sm text-green-700">✅ Success! Native sent.</div>}
        </>
      ) : (
        <>
          {ercError && <div className="text-sm text-red-600">{String(ercError.message)}</div>}
          {ercTxErr && <div className="text-sm text-red-600">{String(ercTxErr.message)}</div>}
          {ercWaiting && <div className="text-sm text-gray-600">Waiting for confirmations…</div>}
          {ercSuccess && <div className="text-sm text-green-700">✅ Success! Token sent.</div>}
        </>
      )}
    </div>
  )
}
