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
  title: "Living Room Design Templates Online | Interior Layout Plans | DIY Interiors",
  description: "Download ready-made interior design templates with 2D layouts, 3D views and shopping lists. Affordable room design plans for easy self-execution.",
  alternates: {
    canonical: "https://dointeriorsyourself.com/templates",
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