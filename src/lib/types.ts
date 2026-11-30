export type Gender = "mujer" | "hombre";

export type Colorway = {
  n: string;
  hex: string;
  imgs: string[];
};

export type Product = {
  id: string;
  name: string;
  brand: "Alo Yoga" | "lululemon" | string;
  category: string;
  categoryLabel: string;
  gender: Gender;
  price: number;
  desc: string;
  official: string;
  official_bottom?: string;
  set_pieces?: string[];
  colors: Colorway[];
  /** Optional override; if omitted, activity is inferred from name/brand/category. */
  activity?: ActivitySlug;
  /** Optional override; if omitted, sizes follow category and brand. */
  sizes?: string[];
};

export type CartItem = {
  id: string;
  color: string;
  size: string;
  qty: number;
};

export type OrderCustomer = {
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
};

export type StoredOrder = {
  id: string;
  createdAt: string;
  items: CartItem[];
  customer: OrderCustomer;
  total: number;
};

export type ActivitySlug = "pilates" | "gym" | "tennis" | "everyday";
