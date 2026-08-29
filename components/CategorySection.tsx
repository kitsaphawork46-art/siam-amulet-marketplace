import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const categories = [
  ["พระสมเด็จ", "358 รายการ", "/images/amulet-somdej.png"], ["พระปิดตา", "184 รายการ", "/images/amulet-bronze.png"],
  ["พระกริ่ง", "126 รายการ", "/images/amulet-bronze.png"], ["พระเหรียญ", "542 รายการ", "/images/amulet-medal.png"],
  ["พระบูชา", "98 รายการ", "/images/hero-amulets.png"], ["เครื่องราง", "215 รายการ", "/images/amulet-medal.png"],
  ["พระเกจิ", "306 รายการ", "/images/amulet-bronze.png"], ["พระยอดนิยม", "272 รายการ", "/images/amulet-somdej.png"],
];

export function CategorySection() {
  return <section id="categories" className="container-shell py-20"><SectionHead eyebrow="Curated Categories" title="เลือกชมตามหมวดหมู่" note="ค้นพบพระเครื่องหลากหลายประเภทที่คัดสรรจากร้านค้าชั้นนำ"/><div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">{categories.map(([name,count,image], index) => <Link key={name} href={`/products?category=${encodeURIComponent(name)}`} className="group soft-card focus-ring relative overflow-hidden p-2 transition duration-300 hover:-translate-y-1 hover:border-[#c69b3c] hover:shadow-xl"><div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#f3eee5]"><Image src={image} alt={name} fill sizes="(max-width: 640px) 45vw, 140px" className={`object-cover transition duration-500 group-hover:scale-105 ${index % 3 === 0 ? "object-left" : ""}`}/><span className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-white/90 opacity-0 transition group-hover:opacity-100"><ArrowUpRight size={15}/></span></div><div className="px-1 pb-2 pt-3"><h3 className="text-sm font-semibold">{name}</h3><p className="mt-1 text-[11px] text-[#857d72]">{count}</p></div></Link>)}</div></section>;
}

export function SectionHead({ eyebrow, title, note, action }: { eyebrow: string; title: string; note?: string; action?: React.ReactNode }) {
  return <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="eyebrow">{eyebrow}</p><h2 className="section-title mt-2">{title}</h2>{note && <p className="mt-2 max-w-xl text-sm leading-6 text-[#766f62]">{note}</p>}</div>{action}</div>;
}
