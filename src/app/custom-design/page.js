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
  title: "Custom Home interior design | Interior Design Consultant | DIY Interiors",
  description: "Custom and personalised interior design consultation by professional architects and designers, delivering 3D drawings, 2D layouts, moodboards with product references, a dedicated designer, and 30 days WhatsApp support.",
  alternates: {
    canonical: "https://dointeriorsyourself.com/custom-design",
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