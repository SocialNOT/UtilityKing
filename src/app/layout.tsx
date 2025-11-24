
'use client';

import { useEffect } from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { ScrollProgressBar } from '@/components/layout/scroll-progress-bar';
import ScrollToTop from '@/components/layout/scroll-to-top';
import { ThemeProvider } from '@/components/shared/theme-provider';
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from '@vercel/analytics/react';
import { FirebaseClientProvider } from '@/firebase';
<<<<<<< HEAD
import StickyCTAFooter from '@/components/shared/sticky-cta-footer';
=======
import StickyComparisonFooter from '@/components/shared/sticky-comparison-footer';
>>>>>>> e825bd6 (i want to create  a sticky footer banner that will lead the visitor to t)

// Metadata is defined here for reference but will not be exported from a client component.
// Next.js will use metadata from the nearest server component parent.
const metadata: Metadata = {
  title: 'UtilityKing',
  description: 'AI-powered utility comparisons to help you save.',
};

function VapiWidgetLoader() {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (document.getElementById('vapi-script') || document.querySelector('vapi-widget')) return;

      const script = document.createElement('script');
      script.id = 'vapi-script';
      script.src = 'https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js';
      script.async = true;
      script.defer = true;
      
      script.onload = () => {
          const widget = document.createElement('vapi-widget');
          widget.setAttribute('public-key', '48b6f337-a89e-4f1c-acd5-4498466d44d1');
          widget.setAttribute('assistant-id', '7bec6ee3-bfbe-45e6-aa21-95a3f32c78ee');
          widget.setAttribute('mode', 'voice');
          widget.setAttribute('theme', 'light');
          widget.setAttribute('base-bg-color', '#ffffff');
          widget.setAttribute('accent-color', '#2bff00');
          widget.setAttribute('cta-button-color', '#ffffff');
          widget.setAttribute('cta-button-text-color', '#000000');
          widget.setAttribute('border-radius', 'large');
          widget.setAttribute('size', 'compact');
          widget.setAttribute('position', 'bottom-right');
          widget.setAttribute('title', 'Slash Bills with UKi');
          widget.setAttribute('start-button-text', 'Start');
          widget.setAttribute('end-button-text', 'End Call');
          widget.setAttribute('cta-subtitle', 'Smart. Fast. Fair. Yours.');
          widget.setAttribute('chat-first-message', 'Hey, How can I help you today?');
          widget.setAttribute('chat-placeholder', 'Type your message...');
          widget.setAttribute('voice-show-transcript', 'true');
          widget.setAttribute('consent-required', 'true');
          widget.setAttribute('consent-title', 'Terms and conditions');
          widget.setAttribute('consent-content', "By clicking 'Agree,' and each time I interact with this AI agent, I consent to the recording, storage, and sharing of my communications with third-party service providers, and as otherwise described in our Terms of Service.");
          widget.setAttribute('consent-storage-key', 'vapi_widget_consent');

          document.body.appendChild(widget);
      };

      document.head.appendChild(script);
    }, 5000); 

    return () => clearTimeout(timer);
  }, []);

  return null;
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>UtilityKing</title>
        <meta name="description" content="AI-powered utility comparisons to help you save." />
      </head>
      <body className={cn(
          'antialiased font-body'
        )}>
        <FirebaseClientProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="theme-arctic"
            enableSystem={false}
            disableTransitionOnChange
          >
            <ScrollProgressBar />
<<<<<<< HEAD
            <div className="pb-28">
              {children}
            </div>
=======
            {children}
            <StickyComparisonFooter />
>>>>>>> e825bd6 (i want to create  a sticky footer banner that will lead the visitor to t)
            <ScrollToTop />
            <Toaster />
            <StickyCTAFooter heroCtaId="hero-cta" />
          </ThemeProvider>
        </FirebaseClientProvider>
        
        <VapiWidgetLoader />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
