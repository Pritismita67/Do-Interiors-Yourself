import '../globals.css';
import Footer from "@/components/Footer";
import Depth from "./Depth";
import Ground from "./Ground";
import Imp from "./Imp";
import Seven from "./Seven";
import Space from "./Space";
import Wisdom from "./Wisdom";

export const metadata = {
  title: "Online Vastu Consultation for Homes in India | Modern Practical Approach | DIY Interiors",
  description: "Get professional online Vastu consultation for your home. Practical spatial corrections and interior-aligned guidance without superstition.",
  alternates: {
    canonical: "https://dointeriorsyourself.com/vastu",
  },
  openGraph: {
    title: "Online Vastu Consultation for Homes | DIY Interiors",
    description: "Modern, practical Vastu consultation delivered online. Integrated with interior design planning.",
    url: "https://dointeriorsyourself.com/vastu",
    type: "website",
    images: [
      {
        url: "https://dointeriorsyourself.com/og-vastu.webp",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Vastu Consultation | DIY Interiors",
    description: "Practical Vastu guidance integrated with modern interior design.",
    images: ["https://dointeriorsyourself.com/og-vastu.webp"],
  },
};

export default function Vastu() {
  return (
    <>
      <Wisdom />
      <Space />
      <Ground />
      <Depth />
      <Imp />
      <Seven />
      <Footer />

      {/* Service Schema - Vastu Consultation */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Online Vastu Consultation",
            "serviceType": "Vastu consultation",
            "provider": {
              "@type": "Organization",
              "name": "DIY Interiors",
              "url": "https://dointeriorsyourself.com"
            },
            "areaServed": "IN",
            "url": "https://dointeriorsyourself.com/vastu",
            "description": "Practical, modern Vastu guidance focused on spatial alignment and functional flow, without superstition."
          })
        }}
      />
    </>
  );
}