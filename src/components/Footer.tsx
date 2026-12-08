import Link from "next/link";
import { shop } from "@/lib/config";
import { CardIcon, HeartIcon, TruckIcon } from "./icons";

export function InfoBlocks() {
  const items = [
    { icon: TruckIcon, title: "Доставка", text: `По всей России курьером и в пункты выдачи. Бесплатно от ${shop.freeDeliveryFrom.toLocaleString("ru-RU")} ₽, иначе ${shop.deliveryPrice} ₽.` },
    { icon: CardIcon, title: "Оплата", text: "Наличными или картой при получении. После заказа менеджер свяжется с вами для подтверждения." },
    { icon: HeartIcon, title: "Качество", text: "Каждое изделие печатаем и проверяем вручную. Если что-то не так — обменяем или вернём деньги." },
  ];
  return (
    <section id="info" className="mx-auto mt-16 max-w-7xl scroll-mt-24 px-5 sm:mt-20 sm:px-8">
      <h2 className="text-3xl font-black sm:text-4xl">Доставка и оплата</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-[2rem] bg-brand-light p-6">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand text-white"><Icon className="h-7 w-7" /></div>
            <h3 className="mt-4 text-xl font-extrabold">{title}</h3>
            <p className="mt-2 font-medium text-gray-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="contacts" className="mt-20 bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-3xl font-black text-white">{shop.name}</p>
          <p className="mt-3 max-w-sm font-medium text-white/70">{shop.tagline}. Небольшая мастерская, которая печатает игрушки и декор с вниманием к деталям.</p>
        </div>
        <div>
          <p className="font-extrabold">Контакты</p>
          <ul className="mt-3 space-y-2 font-medium text-white/70">
            <li><a href={`tel:${shop.phone.replace(/[^\d+]/g, "")}`} className="hover:text-white">{shop.phone}</a></li>
            <li><a href={`mailto:${shop.email}`} className="hover:text-white">{shop.email}</a></li>
            <li><a href={shop.telegram} target="_blank" rel="noreferrer" className="hover:text-white">Telegram</a></li>
            <li>{shop.city}</li>
            <li>{shop.workHours}</li>
          </ul>
        </div>
        <div>
          <p className="font-extrabold">Покупателям</p>
          <ul className="mt-3 space-y-2 font-medium text-white/70">
            <li><Link href="/#catalog" className="hover:text-white">Каталог</Link></li>
            <li><Link href="/#info" className="hover:text-white">Доставка и оплата</Link></li>
            <li><Link href="/cart" className="hover:text-white">Корзина</Link></li>
            <li><Link href="/admin" className="hover:text-white">Вход для администратора</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm font-medium text-white/50">
        © {new Date().getFullYear()} {shop.name}. Все права защищены.
      </div>
    </footer>
  );
}
