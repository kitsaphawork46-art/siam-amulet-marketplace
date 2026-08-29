"use client";

import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links = [
  ["หน้าแรก", "/"], ["พระเครื่อง", "/products"], ["หมวดหมู่", "/#categories"],
  ["ร้านค้า", "/#stores"], ["พระมาใหม่", "/#new"], ["บทความ", "/#articles"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b transition-all ${scrolled ? "border-[#e7e1d8] bg-white/92 shadow-sm backdrop-blur-xl" : "border-transparent bg-[#fffcf5]/90 backdrop-blur"}`}>
      <div className="container-shell flex h-[76px] items-center justify-between gap-5">
        <Logo />
        <nav className="hidden items-center gap-6 xl:flex" aria-label="เมนูหลัก">
          {links.map(([label, href]) => <Link key={label} href={href} className="focus-ring rounded py-2 text-[13px] font-medium text-[#514b42] transition hover:text-[#8b6518]">{label}</Link>)}
        </nav>
        <div className="hidden items-center gap-1 lg:flex">
          <Link href="/products" aria-label="ค้นหา" className="focus-ring grid size-10 place-items-center rounded-full hover:bg-[#f5f1e8]"><Search size={19}/></Link>
          <button aria-label="รายการโปรด 2 รายการ" className="focus-ring relative grid size-10 place-items-center rounded-full hover:bg-[#f5f1e8]"><Heart size={19}/><span className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-[#c69b3c] text-[9px] font-bold">2</span></button>
          <Link href="/cart" aria-label="ตะกร้าสินค้า" className="focus-ring grid size-10 place-items-center rounded-full hover:bg-[#f5f1e8]"><ShoppingBag size={19}/></Link>
          <Link href="/login" className="focus-ring ml-2 rounded-lg px-3 py-2 text-sm font-semibold hover:text-[#8b6518]">เข้าสู่ระบบ</Link>
          <Link href="/seller/add-product" className="gold-button ml-2 !min-h-10 !px-4 text-sm">ลงขายพระ</Link>
        </div>
        <button onClick={() => setOpen(!open)} className="focus-ring grid size-11 place-items-center rounded-full border border-[#ddd6c9] lg:hidden" aria-label={open ? "ปิดเมนู" : "เปิดเมนู"} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
      </div>
      {open && (
        <div className="border-t border-[#e7e1d8] bg-white px-4 pb-5 lg:hidden">
          <nav className="container-shell grid py-3" aria-label="เมนูมือถือ">
            {links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)} className="border-b border-[#eee9e0] py-3 font-medium">{label}</Link>)}
          </nav>
          <div className="container-shell grid grid-cols-2 gap-3"><Link href="/login" className="outline-button">เข้าสู่ระบบ</Link><Link href="/seller/add-product" className="gold-button">ลงขายพระ</Link></div>
        </div>
      )}
    </header>
  );
}
