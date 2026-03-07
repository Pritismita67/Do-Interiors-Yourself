import '../globals.css';
import Footer from "@/components/Footer";
import List from "./List";
import Shopping from "./Shopping";
import Happy from "./Happy";
import Nine from "./Nine";
import Ten from "./Ten";
import Alen from "./Alen";
import Crew from "./Crew";
import Twelve from "./Twelve";
import Twenty from "./Twenty";

export const metadata = {
  title: "Free Interior Design Guide | Room Planning Checklist + Layout Tips | DIY Interiors",
  description:
    "Get a free interior design guide to plan your room like a pro. Learn layout basics, furniture placement, lighting rules and budgeting—before you spend money.",
  alternates: {
    canonical: "https://dointeriorsyourself.com/free-guide",
  },
  openGraph: {
    title: "Free Interior Design Guide | DIY Interiors",
    description:
      "Free guide to plan your room: layout, furniture placement, lighting and budgeting tips.",
    url: "https://dointeriorsyourself.com/free-guide",
    type: "website",
    images: [
      {
        url: "https://dointeriorsyourself.com/og-free-guide.webp",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Interior Design Guide | DIY Interiors",
    description:
      "Free room planning guide with layout, lighting and budgeting tips.",
    images: ["https://dointeriorsyourself.com/og-free-guide.webp"],
  },
};

export default function FreeGuide() {
  return (
    <>
    {/* <Shopping /> */}
    <Happy />
    {/* <List /> */}
    <Nine />
    <Ten />
    <Alen />
    <Crew />
    <Twelve />
    <Twenty />
    <Footer />
    </>
  );
}