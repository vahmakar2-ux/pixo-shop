import type { Metadata } from "next";
import { CheckoutForm } from "./CheckoutForm";

export const metadata: Metadata = { title: "Оформление заказа" };

export default function CheckoutPage() {
  return <CheckoutForm />;
}
