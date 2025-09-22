'use client'
import { createConfig, http, WagmiProvider } from 'wagmi'
import { mainnet, sepolia, polygon } from 'wagmi/chains'
import { injected } from 'wagmi/connectors'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactNode, useState } from 'react'


const chains = [polygon, mainnet, sepolia] as const


export const config = createConfig({
    chains,
    transports: {
        [mainnet.id]: http(process.env.NEXT_PUBLIC_RPC_MAINNET),
        [sepolia.id]: http(process.env.NEXT_PUBLIC_RPC_SEPOLIA),
        [polygon.id]: http(process.env.NEXT_PUBLIC_RPC_POLYGON),
    },
    connectors: [
        injected({ shimDisconnect: true }),
    ],
})


export function Providers({ children }: { children: ReactNode }) {
    const [queryClient] = useState(() => new QueryClient())
    return (
        <WagmiProvider config={config}>
            <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
        </WagmiProvider>
    )
}