import { ArticleSection, CommunityStrip, GuaranteeSection, MastersSection, NewArrivals, StoresSection } from "@/components/HomeSections";
import { CategorySection } from "@/components/CategorySection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { ProductShowcase } from "@/components/ProductShowcase";
import { SiteHeader } from "@/components/SiteHeader";

export default function HomePage() {
  return <><SiteHeader/><main><Hero/><CategorySection/><ProductShowcase/><GuaranteeSection/><StoresSection/><NewArrivals/><MastersSection/><ArticleSection/><CommunityStrip/></main><Footer/></>;
}
