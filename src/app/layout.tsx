import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/lib/wagmi";

export const metadata: Metadata = { title: 'ERC-20 dApp', description: 'Pick token • Balance • Transfer' }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
