import '../globals.css';
import Footer from "@/components/Footer";
import Browse from "./Browse";
import Budget from "./Budget";
import Help from "./Help";
import Kitchen from "./Kitchen";
import Proven from "./Proven";
import Refresh from "./Refresh";
import Yellow from "./Yellow";

export const metadata = {
  title: "Interior Design Templates Online | 2D Layout + 3D + Shopping List | DIY Interiors",
  description:
    "Browse ready-made interior design templates for living rooms and more. Get 2D layouts, 3D visuals, moodboards and shopping lists. Affordable, instant and easy to execute.",
  alternates: {
    canonical: "https://dointeriorsyourself.com/templates",
  },
  openGraph: {
    title: "Interior Design Templates Online | DIY Interiors",
    description:
      "Ready-made room design templates with 2D layout, 3D visuals, moodboard and shopping list.",
    url: "https://dointeriorsyourself.com/templates",
    type: "website",
    images: [
      {
        url: "https://dointeriorsyourself.com/og-templates.webp",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interior Design Templates Online | DIY Interiors",
    description:
      "Ready-made room templates with 2D + 3D + shopping list. Instant and affordable.",
    images: ["https://dointeriorsyourself.com/og-templates.webp"],
  },
};

export default function Templates() {
  return (
   <>
   <Browse />
   <Yellow />
   <Budget />
   <Refresh />
   <Kitchen />
   <Proven />
   <Help />
   <Footer />

   {/* Service Schema - Ready-Made Templates */}
   <script
     type="application/ld+json"
     dangerouslySetInnerHTML={{
       __html: JSON.stringify({
         "@context": "https://schema.org",
         "@type": "Service",
         "name": "Ready-Made Interior Design Templates",
         "serviceType": "Online interior design templates",
         "provider": {
           "@type": "Organization",
           "name": "DIY Interiors",
           "url": "https://dointeriorsyourself.com"
         },
         "areaServed": "IN",
         "url": "https://dointeriorsyourself.com/templates",
         "description": "Ready-made room design templates with 2D layout, 3D visual, moodboard, shopping list, and setup guidance for self-execution."
       })
     }}
   />
   </>
  );
}