import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "PHRA HUB â€” à¸¨à¸¹à¸™à¸¢à¹Œà¸£à¸§à¸¡à¸žà¸£à¸°à¹€à¸„à¸£à¸·à¹ˆà¸­à¸‡à¸„à¸±à¸”à¸ªà¸£à¸£", template: "%s | PHRA HUB" },
  description: "Marketplace à¸žà¸£à¸°à¹€à¸„à¸£à¸·à¹ˆà¸­à¸‡ à¸žà¸£à¸°à¸šà¸¹à¸Šà¸² à¹à¸¥à¸°à¸§à¸±à¸•à¸–à¸¸à¸¡à¸‡à¸„à¸¥ à¸ˆà¸²à¸à¸£à¹‰à¸²à¸™à¸„à¹‰à¸²à¸—à¸µà¹ˆà¸œà¹ˆà¸²à¸™à¸à¸²à¸£à¸•à¸£à¸§à¸ˆà¸ªà¸­à¸š",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body>{children}</body></html>;
}

