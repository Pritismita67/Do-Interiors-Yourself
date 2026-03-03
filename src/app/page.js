import '../app/globals.css';
import Footer from "@/components/Footer";
import Home from "@/components/Home";
import Made from "@/components/Made";
import Problem from "@/components/Problem";
import Ready from "@/components/Ready";
import Simple from "@/components/Simple";
import Templates from "@/components/Templates";
import Transform from "@/components/Transform";
import What from "@/components/What";
import Mars from "./services/Mars";
import Custom from "./services/Custom";
import Varies from "./services/Varies";

export const metadata = {
  title: "Online Interior Designer in India | Affordable Design Plans | DIY Interiors",
  description: "Get professional interior design plans online. 2D layouts, 3D visuals, shopping lists and expert consultation. No site visits. Affordable and easy to execute.",
  alternates: {
    canonical: "https://dointeriorsyourself.com/",
  },
  openGraph: {
    title: "Online Interior Designer in India | Affordable Design Plans | DIY Interiors",
    description: "Professional interior design plans delivered online. No site visits. Execute at your own pace.",
    url: "https://dointeriorsyourself.com/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Interior Designer in India | DIY Interiors",
    description: "Affordable online interior design consultation and templates.",
  },
};

export default function Page() {
  return <>
  <Home />
  <What />
  <Problem />
  <Simple />
  <Made />
  {/* <Templates /> */}
  <Mars />
  <Custom />
  <Varies />
  {/* <Analysis /> */}
  <Transform />
  <Footer />
  </>
}