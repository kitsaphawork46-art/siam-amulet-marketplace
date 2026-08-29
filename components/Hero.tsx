import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Search, ShieldCheck, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#eee6d8] bg-[#fbf7ef]">
      <div className="thai-pattern absolute inset-0 opacity-40" />
      <div className="container-shell relative grid min-h-[650px] items-center gap-12 py-16 lg:grid-cols-[1.06fr_.94fr] lg:py-20">
        <div className="fade-up relative z-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dfc888] bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#7b5a17]"><ShieldCheck size={15}/> คัดสรรและตรวจสอบร้านค้าทุกร้าน</div>
          <h1 className="text-balance text-[clamp(2.6rem,6vw,5.2rem)] font-semibold leading-[1.06] tracking-[-.055em] text-[#211c15]">ค้นหาพระเครื่องแท้<br/><span className="font-light italic text-[#a67c00]">ที่ใช่สำหรับคุณ</span></h1>
          <p className="mt-6 max-w-xl text-[17px] leading-8 text-[#70685b]">ศูนย์รวมพระเครื่อง พระบูชา เหรียญ และวัตถุมงคล จากร้านค้าที่น่าเชื่อถือ พร้อมข้อมูลชัดเจนในทุกการเช่าบูชา</p>
          <form action="/products" className="mt-8 max-w-2xl rounded-2xl border border-[#e3d9ca] bg-white p-2 shadow-[0_18px_55px_rgba(72,52,17,.11)]">
            <div className="flex items-center gap-3 px-3"><Search className="shrink-0 text-[#a67c00]" size={21}/><input name="q" aria-label="ค้นหาพระเครื่อง" className="min-w-0 flex-1 py-4 outline-none placeholder:text-[#9a9388]" placeholder="ค้นหาชื่อพระ รุ่น วัด หรือปีที่สร้าง..."/><button className="gold-button hidden sm:inline-flex" type="submit">ค้นหา</button></div>
            <div className="grid border-t border-[#eee9e1] sm:grid-cols-3">
              {["ทุกหมวดหมู่","ทุกช่วงราคา","ทุกจังหวัด / ร้านค้า"].map((label) => <button type="button" key={label} className="focus-ring flex items-center justify-between border-b border-[#eee9e1] px-4 py-3 text-left text-xs text-[#686055] last:border-0 hover:text-[#8b6518] sm:border-b-0 sm:border-r sm:last:border-r-0">{label}<ChevronDown size={14}/></button>)}
            </div>
            <button className="gold-button mt-2 w-full sm:hidden" type="submit">ค้นหา</button>
          </form>
          <div className="mt-6 flex flex-wrap gap-3"><Link href="/products" className="gold-button">เลือกชมพระเครื่อง</Link><Link href="/seller/add-product" className="outline-button">ลงขายพระ</Link></div>
          <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#5f574c]"><span><strong className="text-[#29231c]">2,500+</strong> รายการคัดสรร</span><span><strong className="text-[#29231c]">180+</strong> ร้านค้ายืนยันตัวตน</span><span><strong className="text-[#29231c]">4.9/5</strong> ความพึงพอใจ</span></div>
        </div>
        <div className="relative mx-auto w-full max-w-[530px]">
          <div className="absolute -inset-6 rounded-[40%] bg-[#d4af37]/10 blur-3xl"/>
          <div className="relative overflow-hidden rounded-[180px_180px_24px_24px] border border-[#d5b660]/55 bg-[#281d12] p-2 shadow-[0_32px_80px_rgba(42,29,13,.25)]">
            <Image src="/images/hero-amulets.png" width={1024} height={1536} priority alt="พระเครื่องสามองค์บนแท่นหินในบรรยากาศพิพิธภัณฑ์" className="aspect-[4/5] w-full rounded-[174px_174px_19px_19px] object-cover"/>
            <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-xl border border-white/20 bg-[#1c150e]/76 p-4 text-white backdrop-blur-md"><div><p className="text-[10px] tracking-[.13em] text-[#d7bd79]">CURATED PIECE</p><p className="mt-1 font-medium">พระพุทธชินราช พิมพ์ใหญ่</p></div><Sparkles className="text-[#d4af37]" size={22}/></div>
          </div>
        </div>
      </div>
    </section>
  );
}
