import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Service Status Tracker — Real-time Cloud Outage Monitoring',
  description: 'Monitor AWS, Google Cloud, Azure and more. Get instant alerts when outages hit. Built for DevOps teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="26fa42ba-93bc-4272-bece-287df8016bdb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
