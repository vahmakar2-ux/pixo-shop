import type { Category, Product } from "./types";

// Демонстрационные данные. Используются, пока не подключена база Supabase.
// Те же товары добавляются в Supabase файлом supabase/seed.sql.

export const demoCategories: Category[] = [
  { id: "c-figures", name: "Статуэтки", slug: "figurki", sort_order: 1 },
  { id: "c-home", name: "Для дома", slug: "dlya-doma", sort_order: 2 },
  { id: "c-toys", name: "Игрушки", slug: "igrushki", sort_order: 3 },
  { id: "c-keychains", name: "Брелоки", slug: "breloki", sort_order: 4 },
  { id: "c-puzzles", name: "Головоломки", slug: "golovolomki", sort_order: 5 },
];

const d = (daysAgo: number) => new Date(Date.UTC(2026, 10, 30) - daysAgo * 86400000).toISOString();

type Seed = Omit<Product, "id" | "is_active" | "created_at"> & { daysAgo: number };

const seed: Seed[] = [
  {
    slug: "sekretnaya-figurka",
    name: "Секретная фигурка-сюрприз",
    description:
      "Коробка с сюрпризом: внутри одна из 12 шарнирных фигурок нашей коллекции. Какая именно — узнаете только при распаковке! Отличный подарок для коллекционеров и детей.\n\nМатериал: PLA-пластик. Высота фигурки: 8–12 см.",
    price: 300, old_price: 1000, category_id: "c-figures",
    images: ["/products/mystery.svg"], is_popular: false, is_new: false, popularity: 140, daysAgo: 30,
  },
  {
    slug: "osminog-sharnirnyy",
    name: "Осьминог шарнирный",
    description:
      "Мягко двигающиеся щупальца из десятков сегментов — его невозможно выпустить из рук. Печатается целиком, без сборки, все шарниры подвижны сразу.\n\nДлина: 18 см. Цвета: красный, синий, жёлтый.",
    price: 300, old_price: 650, category_id: "c-toys",
    images: ["/products/octopus-red.svg", "/products/octopus-blue.svg", "/products/octopus-yellow.svg"],
    is_popular: true, is_new: false, popularity: 320, daysAgo: 60,
  },
  {
    slug: "drakon-sharnirnyy",
    name: "Дракон шарнирный",
    description:
      "Гибкий дракон с крыльями и подвижным хвостом. Каждый позвонок вращается, поэтому дракона можно сворачивать кольцом и ставить в любые позы.\n\nДлина: 32 см. Материал: PLA.",
    price: 750, old_price: 1250, category_id: "c-toys",
    images: ["/products/dragon-blue.svg", "/products/dragon-green.svg"],
    is_popular: true, is_new: false, popularity: 260, daysAgo: 45,
  },
  {
    slug: "kot-astronavt",
    name: "Кот-астронавт",
    description:
      "Рыжий исследователь космоса в прозрачном шлеме. Расписан вручную, стоит на столе устойчиво. Подойдёт для рабочего места или полки с коллекцией.\n\nВысота: 14 см.",
    price: 600, old_price: 1300, category_id: "c-figures",
    images: ["/products/cat-astronaut.svg"], is_popular: false, is_new: true, popularity: 90, daysAgo: 3,
  },
  {
    slug: "vaza-volna",
    name: "Ваза «Волна»",
    description:
      "Декоративная ваза с рельефом в виде волн. Отлично смотрится с сухоцветами. Внутри есть водонепроницаемая вставка для живых цветов.\n\nВысота: 22 см. Цвета: белый, розовый.",
    price: 890, old_price: null, category_id: "c-home",
    images: ["/products/vase-wave.svg", "/products/vase-wave-pink.svg"],
    is_popular: false, is_new: true, popularity: 70, daysAgo: 5,
  },
  {
    slug: "kashpo-ulybka",
    name: "Кашпо «Улыбка»",
    description:
      "Небольшое кашпо с милым лицом для суккулентов и кактусов. Есть дренажное отверстие и поддон.\n\nДиаметр: 10 см.",
    price: 450, old_price: 590, category_id: "c-home",
    images: ["/products/planter-hedgehog.svg"], is_popular: false, is_new: false, popularity: 110, daysAgo: 20,
  },
  {
    slug: "nochnik-luna",
    name: "Ночник «Луна»",
    description:
      "Тёплый мягкий свет и рельеф лунных кратеров. Работает от USB-C, есть три уровня яркости. Подставка из натурального дерева.\n\nДиаметр шара: 15 см.",
    price: 1290, old_price: null, category_id: "c-home",
    images: ["/products/lamp-moon.svg"], is_popular: true, is_new: false, popularity: 210, daysAgo: 70,
  },
  {
    slug: "brelok-zvezda",
    name: "Брелок «Звезда»",
    description: "Яркий брелок-звёздочка на металлическом кольце. Лёгкий и прочный.\n\nРазмер: 5 см.",
    price: 150, old_price: null, category_id: "c-keychains",
    images: ["/products/keychain-star.svg"], is_popular: false, is_new: false, popularity: 60, daysAgo: 80,
  },
  {
    slug: "brelok-serdce",
    name: "Брелок «Сердце»",
    description: "Милый брелок-сердечко — маленький подарок без повода.\n\nРазмер: 5 см.",
    price: 150, old_price: 200, category_id: "c-keychains",
    images: ["/products/keychain-heart.svg"], is_popular: false, is_new: true, popularity: 40, daysAgo: 2,
  },
  {
    slug: "robot-bip",
    name: "Робот «Бип»",
    description:
      "Робот с подвижными руками и головой. Собирается из 9 деталей без клея — отличный набор для ребёнка от 6 лет.\n\nВысота: 16 см.",
    price: 990, old_price: null, category_id: "c-toys",
    images: ["/products/robot.svg"], is_popular: false, is_new: true, popularity: 55, daysAgo: 1,
  },
  {
    slug: "dinozavrik-reks",
    name: "Динозаврик Рекс",
    description: "Добродушный динозавр с шипами на спине. Две расцветки на выбор.\n\nВысота: 11 см.",
    price: 550, old_price: 700, category_id: "c-toys",
    images: ["/products/dino.svg", "/products/dino-purple.svg"],
    is_popular: false, is_new: false, popularity: 130, daysAgo: 25,
  },
  {
    slug: "golovolomka-kub",
    name: "Головоломка «Куб»",
    description:
      "Классическая головоломка 3×3 с мягким вращением граней. Подходит и новичкам, и опытным спидкуберам.\n\nРазмер: 5,7 см.",
    price: 390, old_price: null, category_id: "c-puzzles",
    images: ["/products/cube-puzzle.svg"], is_popular: true, is_new: false, popularity: 190, daysAgo: 50,
  },
  {
    slug: "sova-mudrec",
    name: "Сова-мудрец",
    description: "Статуэтка совы на ветке — символ мудрости и хороший подарок учителю.\n\nВысота: 13 см.",
    price: 700, old_price: null, category_id: "c-figures",
    images: ["/products/owl.svg"], is_popular: false, is_new: false, popularity: 75, daysAgo: 35,
  },
];

export const demoProducts: Product[] = seed.map(({ daysAgo, ...p }, i) => ({
  ...p,
  id: `p-${i + 1}`,
  is_active: true,
  created_at: d(daysAgo),
}));
