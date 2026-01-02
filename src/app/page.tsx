// import { use } from "react";
// import { getHomepageData } from "@/src/lib/data/homepage";

// import HomePageClient from "../components/home/home";

// export const dynamic = "force-dynamic";

// export default function Home() {
//   const data = use(getHomepageData());
//   return <HomePageClient {...data} />;
// }


import { getHomepageData } from "@/src/lib/data/homepage";
import HomePageClient from "../components/home/home";

export default async function Home() {
  const data = await getHomepageData();
  return <HomePageClient {...data} />;
}
