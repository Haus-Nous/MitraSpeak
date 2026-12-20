import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AccessibilityProvider } from '@/components/ui/AccessibilityProvider';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import InstallPrompt from '@/components/InstallPrompt';

export const viewport: Viewport = {
  themeColor: '#00A8B5',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'BoloEnglish AI — Senior-Friendly & Accessible English Learning Platform',
  description: 'Interactive English language learning tailored for adults, mothers, and seniors with One-Tap flow and Aarti Didi voice mentor.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'BoloEnglish AI',
  },
  icons: {
    icon: '/icon-192.png',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <AccessibilityProvider>
          <InstallPrompt />
          <Navbar />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-32 sm:pb-36">
            {children}
          </main>
          <BottomNav />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                if ('serviceWorker' in navigator) {
                  window.addEventListener('load', function() {
                    navigator.serviceWorker.register('/sw.js').catch(function(e) {
                      console.log('SW register note:', e);
                    });
                  });
                }
              `,
            }}
          />
          <footer className="border-t-2 border-ink-900/10 bg-cream-200/50 py-8 mb-24 text-center text-sm text-ink-900/70">
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="font-bold">
                &copy; {new Date().getFullYear()} MitraSpeak &bull; BoloEnglish AI. Designed for Universal Accessibility &amp; Joyful Learning.
              </p>
              <div className="flex items-center gap-3 text-xs font-black">
                <span className="inline-block px-3.5 py-1.5 bg-sunshine-300 text-ink-900 rounded-full border border-ink-900/15">
                  WCAG 2.2 AA Compliant
                </span>
                <span className="inline-block px-3.5 py-1.5 bg-lavender-100 text-cobalt-700 rounded-full border border-cobalt-200">
                  Speech AI Studio
                </span>
              </div>
            </div>
          </footer>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
