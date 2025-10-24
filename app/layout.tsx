import type React from "react";
import type {Metadata} from "next";
import './globals.css'
import { Geist, Geist_Mono } from "next/font/google"

export const metadata: Metadata = {
  title: "CSV Chat Agent",
  description: "Ask questions about your CSV data with AI",
};
const _geist = Geist({subsets: ["latin"]});
const _geistMono = Geist_Mono({subsets: ["latin"]});

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
    <head>
      <title></title>
      <script
        dangerouslySetInnerHTML={{
          __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
        }}
      />
    </head>
    <body className={`font-sans antialiased`}>
    {children}
    </body>
    </html>
  );
}
