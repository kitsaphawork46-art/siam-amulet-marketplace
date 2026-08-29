import Link from "next/link";
import { AtSign, Globe2, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[#201a12] text-[#eee8dc]">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div><Logo light/><p className="mt-5 max-w-sm text-sm leading-7 text-[#bdb4a4]">พื้นที่กลางสำหรับคนรักพระเครื่อง คัดสรรร้านคุณภาพ โปร่งใสทุกข้อมูล และเคารพคุณค่าของวัตถุมงคลทุกชิ้น</p></div>
        <FooterLinks title="เมนู" links={[["หน้าแรก","/"],["พระเครื่อง","/products"],["ร้านค้า","/#stores"],["บทความ","/#articles"]]}/>
        <FooterLinks title="ช่วยเหลือ" links={[["วิธีสั่งซื้อ","/cart"],["วิธีลงขาย","/seller/add-product"],["คำถามที่พบบ่อย","/#trust"],["ติดต่อเรา","/#contact"]]}/>
        <div><h3 className="font-semibold text-white">ติดตามเรา</h3><div className="mt-4 flex gap-2"><Social label="Facebook"><Globe2 size={18}/></Social><Social label="LINE"><MessageCircle size={18}/></Social><Social label="Instagram"><AtSign size={18}/></Social></div><p className="mt-5 text-xs text-[#8f877a]">จันทร์–เสาร์ 09:00–18:00 น.</p></div>
      </div>
      <div className="border-t border-white/10"><div className="container-shell flex flex-col gap-3 py-5 text-xs text-[#9f978a] sm:flex-row sm:items-center sm:justify-between"><span>© 2026 SIAM AMULET. สงวนลิขสิทธิ์</span><div className="flex gap-5"><a href="#">นโยบายความเป็นส่วนตัว</a><a href="#">ข้อกำหนดการใช้งาน</a></div></div></div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: string[][] }) {
  return <div><h3 className="font-semibold text-white">{title}</h3><ul className="mt-4 space-y-3 text-sm text-[#bdb4a4]">{links.map(([label,href]) => <li key={label}><Link className="transition hover:text-[#d4af37]" href={href}>{label}</Link></li>)}</ul></div>;
}
function Social({ label, children }: { label: string; children: React.ReactNode }) { return <a href="#" aria-label={label} className="focus-ring grid size-10 place-items-center rounded-full border border-white/15 transition hover:border-[#d4af37] hover:text-[#d4af37]">{children}</a>; }
