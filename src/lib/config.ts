// Основные настройки магазина. Меняйте тексты и контакты здесь.
export const shop = {
  name: "Pixo Shop",
  tagline: "Фигурки, игрушки и декор, напечатанные на 3D-принтере",
  phone: "+7 (900) 000-00-00",
  email: "hello@example.com",
  telegram: "https://t.me/",
  city: "Москва",
  workHours: "Ежедневно с 10:00 до 20:00",
  currency: "₽",
  freeDeliveryFrom: 2000, // бесплатная доставка от этой суммы
  deliveryPrice: 350, // стоимость доставки, если сумма меньше
};

export function deliveryCost(subtotal: number) {
  if (subtotal <= 0) return 0;
  return subtotal >= shop.freeDeliveryFrom ? 0 : shop.deliveryPrice;
}
