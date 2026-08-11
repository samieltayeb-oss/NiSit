import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Commercial Proposal | NiSit Care Homes Inc.',
  description: 'Executive commercial proposal for NiSit Care Homes Inc. digital transformation.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
}

export default function ProposalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
