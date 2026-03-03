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
    </>
  );
}