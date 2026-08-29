"use client";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useState } from "react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(images[0]);
  const gallery = images.length > 1 ? [...images, images[0], images[1]] : [images[0], images[0], images[0]];
  return <div><div className="group relative aspect-square overflow-hidden rounded-2xl border border-[#e3ddd3] bg-[#f4efe7]"><Image src={active} alt={name} fill priority className="object-cover transition duration-500 group-hover:scale-105"/><button aria-label="ขยายรูปภาพ" className="focus-ring absolute bottom-4 right-4 grid size-11 place-items-center rounded-full bg-white/90 shadow"><Maximize2 size={18}/></button></div><div className="mt-3 grid grid-cols-4 gap-3">{gallery.slice(0,4).map((image,i) => <button key={`${image}-${i}`} onClick={() => setActive(image)} className={`focus-ring relative aspect-square overflow-hidden rounded-xl border-2 ${active === image && i < 2 ? "border-[#c69b3c]" : "border-transparent"}`}><Image src={image} alt={`${name} ภาพที่ ${i+1}`} fill className="object-cover"/></button>)}</div></div>;
}
