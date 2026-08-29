export interface Seller {
  name: string;
  location: string;
  rating: number;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  temple: string;
  master: string;
  year: number;
  material: string;
  price: number;
  images: string[];
  description: string;
  certificate: boolean;
  seller: Seller;
  rating: number;
  favoriteCount: number;
  badge?: "มาใหม่" | "ยอดนิยม" | "รับประกัน" | "หายาก";
}
