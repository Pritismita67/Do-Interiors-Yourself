import '../globals.css';
import Footer from "@/components/Footer";
import Five from "./Five";
import Four from "./Four";
import Guidance from "./Guidance";
import Led from "./Led";
import One from "./One";
import Unique from "./Unique";
import Vision from "./Vision";

export const metadata = {
  metadataBase: new URL("https://dointeriorsyourself.com"),
  title: "Online Interior Design Consultation in India | Custom Room Design Plans | DIY Interiors",
  description:
    "Work 1:1 with an online interior designer to get personalized 2D layouts, 3D visuals, moodboards and a shopping list. No site visits. You execute at your pace.",
  alternates: {
    canonical: "https://dointeriorsyourself.com/custom-design",
  },
  openGraph: {
    title: "Online Interior Design Consultation | DIY Interiors",
    description:
      "1:1 custom room design plans online. Get 2D layout, 3D visuals, moodboard and shopping list.",
    url: "https://dointeriorsyourself.com/custom-design",
    type: "website",
    images: [
      {
        url: "/og-custom.webp",
        width: 1200,
        height: 630,
        alt: "Online Interior Design Consultation | DIY Interiors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Interior Design Consultation | DIY Interiors",
    description:
      "Personalized room design plan online. No site visits. Execute at your pace.",
    images: ["/og-custom.webp"],
  },
};

export default function CustomDesign() {
  return (
    <>
      <Unique />
      <Led />
      <One />
      <Guidance />
      <Four />
      <Five />
      <Vision />
      <Footer />

      {/* Service Schema - Custom Design Consultation */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Custom Online Interior Design Consultation",
            "serviceType": "Online interior design consultation",
            "provider": {
              "@type": "Organization",
              "name": "DIY Interiors",
              "url": "https://dointeriorsyourself.com"
            },
            "areaServed": "IN",
            "url": "https://dointeriorsyourself.com/custom-design",
            "description": "One-on-one online interior design consultation including 2D layouts, 3D visuals, moodboards, shopping lists and execution guidance."
          })
        }}
      />
    </>
  );
}