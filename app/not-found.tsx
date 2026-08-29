import Link from "next/link";
import { SearchX } from "lucide-react";
export default function NotFound(){return <main className="grid min-h-screen place-items-center bg-[#fffcf5] p-6 text-center"><div><SearchX className="mx-auto text-[#c69b3c]" size={44}/><h1 className="mt-5 text-3xl font-semibold">ไม่พบหน้าที่คุณค้นหา</h1><p className="mt-2 text-[#776f64]">ลิงก์อาจถูกย้ายหรือรายการนี้ไม่มีอยู่แล้ว</p><Link href="/" className="gold-button mt-6">กลับหน้าแรก</Link></div></main>}
