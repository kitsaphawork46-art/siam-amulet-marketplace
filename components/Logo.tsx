import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="focus-ring flex items-center gap-3 rounded-lg" aria-label="PHRA HUB à¸«à¸™à¹‰à¸²à¹à¸£à¸">
      <span className="grid size-10 place-items-center rounded-full border border-[#c69b3c] bg-[#fffcf5] text-[#8b6518] shadow-sm" aria-hidden="true">
        <svg viewBox="0 0 40 40" className="size-7" fill="none"><path d="M20 5c3 5 7 7 7 13 0 6-3 11-7 15-4-4-7-9-7-15 0-6 4-8 7-13Z" stroke="currentColor" strokeWidth="1.5"/><path d="M20 12c-2 4-4 6-4 10 0 3 2 6 4 8m0-18c2 4 4 6 4 10 0 3-2 6-4 8" stroke="currentColor" strokeWidth="1.2"/></svg>
      </span>
      <span className="leading-none"><strong className={`block text-[15px] tracking-[.16em] ${light ? "text-white" : "text-[#201a12]"}`}>PHRA HUB</strong><small className={`mt-1 block text-[10px] tracking-[.08em] ${light ? "text-[#d8c9a4]" : "text-[#8b6518]"}`}>à¸¨à¸¹à¸™à¸¢à¹Œà¸£à¸§à¸¡à¸žà¸£à¸°à¹€à¸„à¸£à¸·à¹ˆà¸­à¸‡</small></span>
    </Link>
  );
}

