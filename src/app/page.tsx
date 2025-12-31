import { use } from "react";
import { getHomepageData } from "@/src/lib/data/homepage";

import HomePageClient from "../components/home/home";

export default function Home() {
  const data = use(getHomepageData());
  return <HomePageClient {...data} />;
}
