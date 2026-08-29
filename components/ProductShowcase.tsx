"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";
import { SectionHead } from "./CategorySection";
import { ProductCard } from "./ProductCard";

const tabs = ["แนะนำ", "มาใหม่", "ยอดนิยม", "ราคาพิเศษ"];

export function ProductShowcase() {
  const [active, setActive] = useState("แนะนำ");
  const shown = active === "มาใหม่" ? products.filter(p => p.badge === "มาใหม่") : active === "ยอดนิยม" ? products.filter(p => p.badge === "ยอดนิยม") : products;
  return <section className="border-y border-[#eee8dd] bg-white py-20"><div className="container-shell"><SectionHead eyebrow="Selected for you" title="พระเครื่องแนะนำ" action={<Link className="focus-ring flex items-center gap-2 rounded py-2 text-sm font-semibold text-[#8b6518] hover:gap-3" href="/products">ดูทั้งหมด <ArrowRight size={17}/></Link>}/><div className="mt-7 flex max-w-full gap-2 overflow-x-auto pb-2" role="tablist">{tabs.map(tab => <button key={tab} role="tab" aria-selected={active === tab} onClick={() => setActive(tab)} className={`focus-ring whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold transition ${active === tab ? "bg-[#211b13] text-white" : "border border-[#e1dbd2] bg-white hover:border-[#c69b3c]"}`}>{tab}</button>)}</div><div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">{shown.slice(0,8).map(product => <ProductCard key={product.id} product={product}/>)}</div></div></section>;
}
