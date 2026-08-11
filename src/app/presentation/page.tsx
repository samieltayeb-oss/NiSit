import { Metadata } from 'next';
import PresentationClient from './PresentationClient';

export const metadata: Metadata = {
  title: 'Executive Presentation | Nisit Care Homes Inc.',
  description: 'An executive overview of the Nisit Care Homes digital experience.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function PresentationPage() {
  return <PresentationClient />;
}
