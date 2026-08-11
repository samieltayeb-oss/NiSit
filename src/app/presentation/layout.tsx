import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nisit Care Homes — Digital Experience Redesign Presentation',
  description: 'Internal presentation: redesign strategy and new digital experience for Nisit Care Homes Inc.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function PresentationLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
