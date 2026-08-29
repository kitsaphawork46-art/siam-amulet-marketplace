import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { ProductsExplorer } from "@/components/ProductsExplorer";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = { title: "ค้นหาพระเครื่อง" };
export default function ProductsPage() { return <><SiteHeader/><main><ProductsExplorer/></main><Footer/></>; }
