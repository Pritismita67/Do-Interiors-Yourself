import '../globals.css';
import Footer from "@/components/Footer";
import Custom from "./Custom";
import Online from "./Online";
import Path from "./Path";
import Varies from "./Varies";
import Mars from "./Mars";

export const metadata = {
  title: "Online Interior Design Services in India | Templates & Consultation | DIY Interiors",
  description: "Explore online interior design services including ready-made room templates, custom consultations and practical Vastu guidance. Affordable and fully online.",
  alternates: {
    canonical: "https://dointeriorsyourself.com/services",
  },
  openGraph: {
    title: "Online Interior Design Services | DIY Interiors",
    description: "Affordable online interior design services with templates and expert consultation.",
    url: "https://dointeriorsyourself.com/services",
    type: "website",
    images: [
      {
        url: "https://dointeriorsyourself.com/og-services.webp",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Interior Design Services | DIY Interiors",
    description: "Templates, custom design and Vastu guidance delivered online.",
    images: ["https://dointeriorsyourself.com/og-services.webp"],
  },
};

export default function Services() {
  return (
    <>
    <Path />
    <Mars />
    <Custom />
    <Varies />
    <Online />
    <Footer />
    </>
  );
}