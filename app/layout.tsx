import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Prompt Cost Breakdown Per User | Track AI Costs for SaaS Profitability',
  description: 'Monitor LLM API usage per user to identify unprofitable customers and optimize your AI SaaS pricing. Real-time cost tracking for OpenAI and Anthropic APIs.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0591982b-a956-4d56-9d53-db1a3c40a946"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
