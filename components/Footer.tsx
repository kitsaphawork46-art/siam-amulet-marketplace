import Link from "next/link";
import { AtSign, Globe2, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[#201a12] text-[#eee8dc]">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div><Logo light/><p className="mt-5 max-w-sm text-sm leading-7 text-[#bdb4a4]">à¸žà¸·à¹‰à¸™à¸—à¸µà¹ˆà¸à¸¥à¸²à¸‡à¸ªà¸³à¸«à¸£à¸±à¸šà¸„à¸™à¸£à¸±à¸à¸žà¸£à¸°à¹€à¸„à¸£à¸·à¹ˆà¸­à¸‡ à¸„à¸±à¸”à¸ªà¸£à¸£à¸£à¹‰à¸²à¸™à¸„à¸¸à¸“à¸ à¸²à¸ž à¹‚à¸›à¸£à¹ˆà¸‡à¹ƒà¸ªà¸—à¸¸à¸à¸‚à¹‰à¸­à¸¡à¸¹à¸¥ à¹à¸¥à¸°à¹€à¸„à¸²à¸£à¸žà¸„à¸¸à¸“à¸„à¹ˆà¸²à¸‚à¸­à¸‡à¸§à¸±à¸•à¸–à¸¸à¸¡à¸‡à¸„à¸¥à¸—à¸¸à¸à¸Šà¸´à¹‰à¸™</p></div>
        <FooterLinks title="à¹€à¸¡à¸™à¸¹" links={[["à¸«à¸™à¹‰à¸²à¹à¸£à¸","/"],["à¸žà¸£à¸°à¹€à¸„à¸£à¸·à¹ˆà¸­à¸‡","/products"],["à¸£à¹‰à¸²à¸™à¸„à¹‰à¸²","/#stores"],["à¸šà¸—à¸„à¸§à¸²à¸¡","/#articles"]]}/>
        <FooterLinks title="à¸Šà¹ˆà¸§à¸¢à¹€à¸«à¸¥à¸·à¸­" links={[["à¸§à¸´à¸˜à¸µà¸ªà¸±à¹ˆà¸‡à¸‹à¸·à¹‰à¸­","/cart"],["à¸§à¸´à¸˜à¸µà¸¥à¸‡à¸‚à¸²à¸¢","/seller/add-product"],["à¸„à¸³à¸–à¸²à¸¡à¸—à¸µà¹ˆà¸žà¸šà¸šà¹ˆà¸­à¸¢","/#trust"],["à¸•à¸´à¸”à¸•à¹ˆà¸­à¹€à¸£à¸²","/#contact"]]}/>
        <div><h3 className="font-semibold text-white">à¸•à¸´à¸”à¸•à¸²à¸¡à¹€à¸£à¸²</h3><div className="mt-4 flex gap-2"><Social label="Facebook"><Globe2 size={18}/></Social><Social label="LINE"><MessageCircle size={18}/></Social><Social label="Instagram"><AtSign size={18}/></Social></div><p className="mt-5 text-xs text-[#8f877a]">à¸ˆà¸±à¸™à¸—à¸£à¹Œâ€“à¹€à¸ªà¸²à¸£à¹Œ 09:00â€“18:00 à¸™.</p></div>
      </div>
      <div className="border-t border-white/10"><div className="container-shell flex flex-col gap-3 py-5 text-xs text-[#9f978a] sm:flex-row sm:items-center sm:justify-between"><span>Â© 2026 PHRA HUB. à¸ªà¸‡à¸§à¸™à¸¥à¸´à¸‚à¸ªà¸´à¸—à¸˜à¸´à¹Œ</span><div className="flex gap-5"><a href="#">à¸™à¹‚à¸¢à¸šà¸²à¸¢à¸„à¸§à¸²à¸¡à¹€à¸›à¹‡à¸™à¸ªà¹ˆà¸§à¸™à¸•à¸±à¸§</a><a href="#">à¸‚à¹‰à¸­à¸à¸³à¸«à¸™à¸”à¸à¸²à¸£à¹ƒà¸Šà¹‰à¸‡à¸²à¸™</a></div></div></div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: string[][] }) {
  return <div><h3 className="font-semibold text-white">{title}</h3><ul className="mt-4 space-y-3 text-sm text-[#bdb4a4]">{links.map(([label,href]) => <li key={label}><Link className="transition hover:text-[#d4af37]" href={href}>{label}</Link></li>)}</ul></div>;
}
function Social({ label, children }: { label: string; children: React.ReactNode }) { return <a href="#" aria-label={label} className="focus-ring grid size-10 place-items-center rounded-full border border-white/15 transition hover:border-[#d4af37] hover:text-[#d4af37]">{children}</a>; }

