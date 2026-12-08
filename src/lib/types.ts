export type Category = {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number; // в рублях
  old_price: number | null;
  category_id: string | null;
  images: string[];
  is_popular: boolean;
  is_new: boolean;
  is_active: boolean;
  popularity: number;
  created_at: string;
};

export type OrderStatus = "new" | "processing" | "shipped" | "completed";

export const ORDER_STATUSES: { value: OrderStatus; label: string }[] = [
  { value: "new", label: "Новый" },
  { value: "processing", label: "В обработке" },
  { value: "shipped", label: "Отправлен" },
  { value: "completed", label: "Завершён" },
];

export type OrderItem = {
  product_id: string;
  name: string;
  price: number;
  qty: number;
  image: string | null;
};

export type Order = {
  id: string;
  number: number;
  customer_name: string;
  phone: string;
  city: string;
  address: string;
  comment: string;
  items: OrderItem[];
  subtotal: number;
  delivery: number;
  total: number;
  status: OrderStatus;
  created_at: string;
};

export type NewOrder = Omit<Order, "id" | "number" | "status" | "created_at">;

export type ProductInput = Omit<Product, "id" | "created_at" | "popularity">;
