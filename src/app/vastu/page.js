import '../globals.css';
import Footer from "@/components/Footer";
import Depth from "./Depth";
import Ground from "./Ground";
import Imp from "./Imp";
import Seven from "./Seven";
import Space from "./Space";
import Wisdom from "./Wisdom";

export const metadata = {
  title: "Vatu Check | Vastu Remedies for home | DIY Interiors",
  description: "Affordable online home Vastu check with practical, scientific, fear-free remedies.",
  alternates: {
    canonical: "https://dointeriorsyourself.com/vastu",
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
    </>
  );
}