import Navbar from '@/components/Navbar';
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

      </body>
    </html>
  );
}