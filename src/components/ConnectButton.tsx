'use client'

import { useAccount, useConnect, useDisconnect } from 'wagmi'

export default function ConnectButton() {
  const { address, isConnected } = useAccount()
  const { connect, connectors, isPending } = useConnect()
  const { disconnect } = useDisconnect()

  if (!isConnected) {
    const injected = connectors.find((c) => c.id === 'injected')

    return (
      <div className="flex flex-col justify-center items-center bg-white min-w-[500px] w-[50%] h-[300px] p-5 rounded-lg">
        <h1>🪙 ERC20 Token Transfer</h1>
        <div className='px-5 py-8 bg-blue-50 rounded-lg flex justify-center items-center w-full'>
          <button
            onClick={() => injected && connect({ connector: injected })}
            disabled={!injected || isPending}
            className="p-3 rounded-lg text-white font-bold disabled:opacity-50 text-xl w-full cursor-pointer"
          >
            {isPending ? 'Connecting…' : 'CONNECT METAMASK'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-5">
      <div className='flex flex-col gap-1 text-xs'>
        <p className='font-bold'>My Address</p>
        <span className="text-sm font-mono text-xs">
          {address?.slice(0, 6)}…{address?.slice(-4)}
        </span>
      </div>
      <button onClick={() => disconnect()} className="px-3 py-2 rounded text-white cursor-pointer">
        Disconnect
      </button>
    </div>
  )
}
