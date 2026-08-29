"use client";
import Link from "next/link";
import { Heart, MessageCircle, ShoppingBag } from "lucide-react";
import { useState } from "react";

export function ProductActions() { const [liked,setLiked] = useState(false); return <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_auto]"><Link href="/cart" className="gold-button"><ShoppingBag size={18}/>เพิ่มลงตะกร้า</Link><button onClick={()=>setLiked(!liked)} aria-pressed={liked} className="outline-button !px-4"><Heart size={18} className={liked ? "fill-[#b78622] text-[#b78622]" : ""}/><span className="sm:hidden">รายการโปรด</span></button><button className="outline-button sm:col-span-2"><MessageCircle size={18}/>สอบถามร้านค้า</button></div>; }
