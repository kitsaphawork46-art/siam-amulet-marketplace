import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "SIAM AMULET — ศูนย์รวมพระเครื่องคัดสรร", template: "%s | SIAM AMULET" },
  description: "Marketplace พระเครื่อง พระบูชา และวัตถุมงคล จากร้านค้าที่ผ่านการตรวจสอบ",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}
