import '../styles/globals.css';
import type { Metadata } from 'next';
import { Providers } from './providers';

export const metadata: Metadata = {
  metadataBase: new URL('https://ailifeos.com'),
  title: {
    default: 'AI Life OS - Personal AI Life Manager',
    template: '%s | AI Life OS'
  },
  description: 'AI-first personal life manager with smart planning, analytics, and coaching.',
  openGraph: {
    type: 'website',
    title: 'AI Life OS',
    description: 'Personal AI Life Manager for daily planning and growth.',
    url: 'https://ailifeos.com',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'AI Life OS' }]
  },
  alternates: {
    canonical: '/'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
