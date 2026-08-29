"use client";

import { Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function ProductsExplorer() {
  const [drawer, setDrawer] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ทั้งหมด");
  const [certified, setCertified] = useState(false);
  const [sort, setSort] = useState("latest");
  const filtered = useMemo(() => {
    const list = products.filter(p => (category === "ทั้งหมด" || p.category === category) && (!certified || p.certificate) && (`${p.name} ${p.temple} ${p.master}`.toLowerCase().includes(query.toLowerCase())));
    return [...list].sort((a,b) => sort === "low" ? a.price-b.price : sort === "high" ? b.price-a.price : sort === "popular" ? b.favoriteCount-a.favoriteCount : Number(b.id)-Number(a.id));
  }, [query, category, certified, sort]);
  const filterProps = { category, setCategory, certified, setCertified };
  return <div className="container-shell py-10"><div className="mb-8"><p className="eyebrow">Marketplace</p><h1 className="mt-2 text-3xl font-semibold sm:text-4xl">ค้นหาพระเครื่อง</h1><div className="relative mt-6 max-w-2xl"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9a731f]" size={19}/><input value={query} onChange={e => setQuery(e.target.value)} className="focus-ring w-full rounded-xl border border-[#ddd7cc] bg-white py-3.5 pl-12 pr-4 outline-none" placeholder="ค้นหาชื่อพระ รุ่น วัด หรือพระเกจิ..."/></div></div><div className="grid gap-8 lg:grid-cols-[240px_1fr]"><aside className="hidden lg:block"><Filters {...filterProps}/></aside><section><div className="mb-5 flex items-center justify-between gap-3"><p className="text-sm text-[#766f62]">พบ <strong className="text-[#28251f]">{filtered.length}</strong> รายการ</p><div className="flex gap-2"><button onClick={() => setDrawer(true)} className="outline-button !min-h-10 !px-3 lg:hidden"><Filter size={16}/> ตัวกรอง</button><label className="flex items-center gap-2 rounded-lg border border-[#ddd7cc] bg-white px-3 text-sm"><SlidersHorizontal size={15}/><select value={sort} onChange={e => setSort(e.target.value)} className="h-10 bg-transparent outline-none"><option value="latest">ล่าสุด</option><option value="low">ราคาต่ำ → สูง</option><option value="high">ราคาสูง → ต่ำ</option><option value="popular">ยอดนิยม</option></select></label></div></div>{filtered.length ? <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">{filtered.map(p => <ProductCard key={p.id} product={p}/>)}</div> : <div className="soft-card grid min-h-72 place-items-center p-8 text-center"><div><Search className="mx-auto text-[#c69b3c]"/><h2 className="mt-4 font-semibold">ไม่พบรายการที่ค้นหา</h2><p className="mt-2 text-sm text-[#7a7266]">ลองเปลี่ยนคำค้นหาหรือตัวกรองอีกครั้ง</p></div></div>}</section></div>{drawer && <div className="fixed inset-0 z-[60] bg-black/40 lg:hidden" onClick={() => setDrawer(false)}><div className="absolute inset-y-0 left-0 w-[88%] max-w-sm overflow-y-auto bg-[#fffcf5] p-5" onClick={e => e.stopPropagation()}><button onClick={() => setDrawer(false)} className="float-right grid size-10 place-items-center"><X/></button><Filters {...filterProps}/></div></div>}</div>;
}

type FilterProps = { category: string; setCategory: (v:string)=>void; certified: boolean; setCertified: (v:boolean)=>void };
function Filters({ category, setCategory, certified, setCertified }: FilterProps) {
  const cats = ["ทั้งหมด", ...new Set(products.map(p => p.category))];
  return <div><h2 className="text-lg font-semibold">ตัวกรอง</h2><div className="mt-5 border-t border-[#e5dfd5] pt-5"><h3 className="text-sm font-semibold">หมวดหมู่</h3><div className="mt-3 space-y-2">{cats.map(cat => <label key={cat} className="flex cursor-pointer items-center gap-2 text-sm"><input type="radio" name="category" checked={category===cat} onChange={() => setCategory(cat)} className="accent-[#a67c00]"/>{cat}</label>)}</div></div><div className="mt-6 border-t border-[#e5dfd5] pt-5"><h3 className="text-sm font-semibold">ช่วงราคา</h3><div className="mt-3 grid grid-cols-2 gap-2"><input aria-label="ราคาต่ำสุด" className="min-w-0 rounded-lg border border-[#ddd7cc] bg-white p-2 text-xs" placeholder="ต่ำสุด"/><input aria-label="ราคาสูงสุด" className="min-w-0 rounded-lg border border-[#ddd7cc] bg-white p-2 text-xs" placeholder="สูงสุด"/></div></div><label className="mt-6 flex cursor-pointer items-center gap-2 border-t border-[#e5dfd5] pt-5 text-sm"><input type="checkbox" checked={certified} onChange={e => setCertified(e.target.checked)} className="accent-[#a67c00]"/>มีใบรับรองเท่านั้น</label></div>;
}
