import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, BookOpen, CheckCircle2, History, MessagesSquare, ShieldCheck, Star, Store, Users } from "lucide-react";
import { products } from "@/data/products";
import { SectionHead } from "./CategorySection";
import { ProductCard } from "./ProductCard";

const guarantees = [
  [ShieldCheck, "ตรวจสอบร้านค้าก่อนเปิดขาย", "ยืนยันตัวตนและประวัติร้านค้า เพื่อมาตรฐานของชุมชน"],
  [BadgeCheck, "รองรับใบรับรองพระแท้", "แสดงข้อมูลใบรับรองจากสถาบันที่ตรวจสอบได้"],
  [MessagesSquare, "รีวิวจากผู้เช่าบูชาจริง", "ทุกคะแนนผูกกับคำสั่งซื้อ ลดรีวิวที่ไม่น่าเชื่อถือ"],
  [History, "ประวัติการซื้อขายชัดเจน", "ติดตามสถานะและหลักฐานการทำรายการได้ในบัญชีของคุณ"],
];

export function GuaranteeSection() {
  return <section id="trust" className="relative overflow-hidden bg-[#211b13] py-20 text-white"><div className="thai-pattern absolute inset-0 opacity-10"/><div className="container-shell relative"><SectionHead eyebrow="The Siam Standard" title="มั่นใจทุกการเช่าบูชา" note="เราออกแบบทุกขั้นตอนเพื่อให้คุณได้รับข้อมูลครบถ้วน ก่อนตัดสินใจ"/><div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">{guarantees.map(([Icon,title,detail]) => { const I = Icon as typeof ShieldCheck; return <div key={title as string} className="bg-[#211b13] p-7 transition hover:bg-[#292117]"><I size={26} className="text-[#d4af37]"/><h3 className="mt-5 font-semibold">{title as string}</h3><p className="mt-2 text-sm leading-6 text-[#bcb4a6]">{detail as string}</p></div>; })}</div></div></section>;
}

const stores = [
  ["สยามพุทธศิลป์", "กรุงเทพฯ", "4.9", "128"], ["เรือนพระระฆัง", "นนทบุรี", "4.8", "86"], ["ทักษิณพระเครื่อง", "สงขลา", "4.9", "74"], ["บารมีอีสาน", "นครราชสีมา", "4.7", "112"],
];

export function StoresSection() {
  return <section id="stores" className="container-shell py-20"><SectionHead eyebrow="Verified Sellers" title="ร้านค้าแนะนำ" action={<Link href="/products" className="focus-ring flex items-center gap-2 rounded py-2 text-sm font-semibold text-[#8b6518]">ดูร้านค้าทั้งหมด <ArrowRight size={17}/></Link>}/><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{stores.map(([name,location,rating,count], i) => <article key={name} className="soft-card p-5 transition hover:-translate-y-1 hover:border-[#c69b3c] hover:shadow-lg"><div className="flex items-start justify-between"><span className="grid size-14 place-items-center rounded-full bg-[#f4ead2] text-[#956c18]"><Store size={24}/></span><BadgeCheck className="text-[#b58625]" size={20}/></div><h3 className="mt-5 font-semibold">{name}</h3><p className="mt-1 text-xs text-[#847c70]">{location}</p><div className="mt-4 flex items-center gap-4 text-xs"><span className="flex items-center gap-1 font-semibold"><Star className="fill-[#d4af37] text-[#d4af37]" size={14}/>{rating}</span><span className="text-[#847c70]">{count} รายการ</span></div><Link className="outline-button mt-5 w-full !min-h-10 text-sm" href={`/products?seller=${i}`}>ดูร้านค้า</Link></article>)}</div></section>;
}

const masters = [["หลวงปู่ทวด","/images/amulet-bronze.png"],["หลวงพ่อคูณ","/images/amulet-medal.png"],["หลวงปู่โต๊ะ","/images/amulet-bronze.png"],["หลวงพ่อเงิน","/images/amulet-medal.png"],["หลวงพ่อเดิม","/images/amulet-medal.png"],["หลวงปู่ศุข","/images/amulet-bronze.png"]];

export function MastersSection() {
  return <section className="border-y border-[#eee7dc] bg-[#f7f2e9] py-16"><div className="container-shell"><SectionHead eyebrow="Sacred Masters" title="พระเกจิยอดนิยม"/><div className="mt-9 grid grid-cols-3 gap-5 sm:grid-cols-6">{masters.map(([name,image],i) => <Link href={`/products?master=${encodeURIComponent(name)}`} key={name} className="focus-ring group rounded-xl text-center"><div className="mx-auto aspect-square max-w-32 overflow-hidden rounded-full border-2 border-white bg-white shadow-md outline outline-1 outline-[#d8c79d]"><Image src={image} alt={name} width={200} height={200} className={`size-full object-cover transition duration-500 group-hover:scale-105 ${i % 2 ? "object-top" : ""}`}/></div><h3 className="mt-3 text-xs font-semibold sm:text-sm">{name}</h3></Link>)}</div></div></section>;
}

const articles = [
  ["คู่มือนักสะสม", "วิธีดูพระเครื่องเบื้องต้น เริ่มต้นจากอะไรบ้าง", "ทำความเข้าใจพิมพ์ เนื้อ มวลสาร และธรรมชาติความเก่าอย่างเป็นระบบ", "/images/amulet-somdej.png"],
  ["การดูแล", "เก็บรักษาพระเครื่องอย่างไร ให้คงสภาพเดิม", "แนวทางควบคุมความชื้นและเลือกตลับ เพื่อถนอมพื้นผิวในระยะยาว", "/images/amulet-bronze.png"],
  ["เรื่องเล่า", "รอยศรัทธาและประวัติพระเกจิแห่งลุ่มเจ้าพระยา", "อ่านเรื่องราว พุทธาคม และภูมิปัญญาที่ส่งต่อจากรุ่นสู่รุ่น", "/images/amulet-medal.png"],
];

export function ArticleSection() {
  return <section id="articles" className="container-shell py-20"><SectionHead eyebrow="Journal" title="บทความและความรู้พระเครื่อง" note="เรื่องราวและองค์ความรู้ที่ช่วยให้ทุกการสะสมมีความหมาย"/><div className="mt-9 grid gap-5 md:grid-cols-3">{articles.map(([category,title,desc,image]) => <article key={title} className="group overflow-hidden rounded-2xl border border-[#e5dfd5] bg-white"><div className="relative aspect-[16/10] overflow-hidden"><Image src={image} alt={title} fill className="object-cover transition duration-500 group-hover:scale-105"/></div><div className="p-6"><p className="eyebrow !text-[10px]">{category}</p><h3 className="mt-3 text-lg font-semibold leading-7">{title}</h3><p className="mt-2 line-clamp-2 text-sm leading-6 text-[#7a7266]">{desc}</p><a href="#" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#8b6518]">อ่านต่อ <ArrowRight size={15}/></a></div></article>)}</div></section>;
}

export function NewArrivals() { return <section id="new" className="container-shell py-20"><SectionHead eyebrow="Freshly Listed" title="พระมาใหม่" note="รายการที่เพิ่งผ่านการตรวจสอบและลงประกาศล่าสุด"/><div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">{products.slice(8,12).map(p => <ProductCard key={p.id} product={p}/>)}</div></section>; }

export function CommunityStrip() { return <section className="bg-[#efe2c4] py-8"><div className="container-shell flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left"><div className="flex items-center gap-4"><span className="grid size-12 place-items-center rounded-full bg-white/70"><Users className="text-[#8b6518]"/></span><div><h2 className="font-semibold">ชุมชนที่ขับเคลื่อนด้วยความรู้และความจริงใจ</h2><p className="mt-1 text-sm text-[#6e6250]">ร่วมแบ่งปันประสบการณ์กับนักสะสมกว่า 18,000 คน</p></div></div><Link href="/login" className="outline-button !border-[#bfa567] !bg-white/50">เข้าร่วมชุมชน</Link></div></section>; }
