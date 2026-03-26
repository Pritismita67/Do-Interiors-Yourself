import Navbar from '@/components/Navbar';
import Script from 'next/script';
import './globals.css';

export const metadata = {
  title: 'DIY Interiors',
  description: 'Professional design. Your execution. Your budget.',
  icons: {
    icon: '/bgimg.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RYFGLNVF90"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RYFGLNVF90');
          `}
        </Script>

        {/* Hide Gupshup widget on mobile */}
        <style>{`
          @media (max-width: 768px) {
            body > div:last-of-type,
            body > iframe,
            div[style*="position: fixed"],
            div[style*="position:fixed"],
            iframe[src*="gupshup"],
            div[id*="gs"],
            div[class*="gs-"],
            #gs-sdk,
            #gupshup,
            .gs-widget,
            .gs-container {
              display: none !important;
              visibility: hidden !important;
              opacity: 0 !important;
              pointer-events: none !important;
            }
          }
        `}</style>
      </head>
      <body>
        <Navbar />
        {children}

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "DIY Interiors",
              "url": "https://dointeriorsyourself.com",
              "logo": "https://dointeriorsyourself.com/bgimg.png",
              "description": "DIY Interiors provides online interior design plans, templates, and consultations so homeowners can execute confidently at their own pace.",
              "sameAs": [
                "https://www.instagram.com/diyhousetalks?igsh=MW8wZ3l4NDY5aWVzbw==",
                "https://www.linkedin.com/in/kanupriya-gupta-interiors?utm_source=share_via&utm_content=profile&utm_medium=member_android",
                "https://wa.me/message/DAP4KDMXAEYOO1?text=Hello"
              ]
            })
          }}
        />

        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "DIY Interiors",
              "url": "https://dointeriorsyourself.com",
              "inLanguage": "en-IN"
            })
          }}
        />

        {/* Gupshup Widget */}
        <Script
          id="gupshup-widget"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if (window.innerWidth > 768) {
                var script = document.createElement('script');
                script.id = 'gs-sdk';
                script.src = 'https://web-widget.gupshup.io/v3/demo/static/js/sdk.js';
                script.setAttribute('appId', '9817d92b-2eae-4e62-bf25-3b5266563193');
                script.setAttribute('ref', 'ar');
                document.body.appendChild(script);
              }
            `
          }}
        />

      </body>
    </html>
  );
}