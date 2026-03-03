import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'DIY Interiors',
  description: 'Professional design. Your execution. Your budget.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "DIY Interiors",
              "url": "https://dointeriorsyourself.com",
              "logo": "https://dointeriorsyourself.com/logo.png"
            })
          }}
        />
      </body>
    </html>
  );
}