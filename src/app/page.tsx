'use client'
import ConnectButton from '@/components/ConnectButton'
import BalanceCard from '@/components/BalanceCard'
import ChainSelect from '@/components/ChainSelect'
import NativeBalance from '@/components/NativeBalance'
import {useAccount} from 'wagmi'
import AssetTransfer from '@/components/AssetTransfer'


export default function Home() {
  const { isConnected } = useAccount()
  return (
    <div className="flex justify-center items-center w-full h-screen">
    {!isConnected && <ConnectButton />}
    {isConnected && <div className='flex flex-col space-y-6 bg-white px-10 py-15 rounded-lg'>
      <ConnectButton/>
      <ChainSelect/>
      <NativeBalance/>
      <BalanceCard/>
      <AssetTransfer/>
    </div>}
    </div>
  )
}