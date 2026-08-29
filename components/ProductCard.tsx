"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Heart, MapPin, Star } from "lucide-react";
import { useState } from "react";
import { formatPrice } from "@/data/products";
import type { Product } from "@/types/product";

export function ProductCard({ product }: { product: Product }) {
  const [favorite, setFavorite] = useState(false);
  return (
    <article className="group soft-card overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-[#c69b3c] hover:shadow-[0_18px_50px_rgba(59,43,15,.12)]">
      <div className="relative aspect-square overflow-hidden bg-[#f5f1e9]">
        <Link href={`/products/${product.id}`} aria-label={`ดู ${product.name}`}><Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-[1.04]"/></Link>
        {product.badge && <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#795816] shadow-sm">{product.badge}</span>}
        <button type="button" onClick={() => setFavorite(!favorite)} aria-label={favorite ? "นำออกจากรายการโปรด" : "เพิ่มในรายการโปรด"} aria-pressed={favorite} className="focus-ring absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 shadow-sm transition hover:scale-105"><Heart size={17} className={favorite ? "fill-[#b78622] text-[#b78622]" : "text-[#4f4940]"}/></button>
      </div>
      <div className="p-4">
        <p className="text-[11px] font-semibold text-[#9a731f]">{product.category} · พ.ศ. {product.year}</p>
        <Link href={`/products/${product.id}`}><h3 className="mt-2 line-clamp-2 min-h-12 font-semibold leading-6 transition group-hover:text-[#8b6518]">{product.name}</h3></Link>
        <p className="mt-1 truncate text-xs text-[#827a6e]">{product.temple}</p>
        <p className="mt-4 text-xl font-bold tracking-tight text-[#9b7017]">{formatPrice(product.price)}</p>
        <div className="mt-4 flex items-center justify-between border-t border-[#eee9e0] pt-3 text-[11px] text-[#746c60]"><span className="flex min-w-0 items-center gap-1 truncate">{product.seller.verified && <BadgeCheck size={14} className="shrink-0 text-[#a67c00]"/>}{product.seller.name}</span><span className="flex items-center gap-1 font-semibold"><Star size={13} className="fill-[#d4af37] text-[#d4af37]"/>{product.rating}</span></div>
        <div className="mt-1 flex items-center gap-1 text-[10px] text-[#9a9389]"><MapPin size={11}/>{product.seller.location}</div>
      </div>
    </article>
  );
}
