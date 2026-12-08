-- Демонстрационные товары. Выполните ПОСЛЕ schema.sql (необязательно).
-- Картинки лежат в папке public/products проекта.

insert into public.categories (name, slug, sort_order) values
  ('Статуэтки', 'figurki', 1),
  ('Для дома', 'dlya-doma', 2),
  ('Игрушки', 'igrushki', 3),
  ('Брелоки', 'breloki', 4),
  ('Головоломки', 'golovolomki', 5)
on conflict (slug) do nothing;

insert into public.products (slug, name, description, price, old_price, category_id, images, is_popular, is_new, is_active, popularity, created_at) values
  ('sekretnaya-figurka', 'Секретная фигурка-сюрприз', 'Коробка с сюрпризом: внутри одна из 12 шарнирных фигурок нашей коллекции. Какая именно — узнаете только при распаковке! Отличный подарок для коллекционеров и детей.

Материал: PLA-пластик. Высота фигурки: 8–12 см.', 300, 1000, (select id from public.categories where slug = 'figurki'), array['/products/mystery.svg'], false, false, true, 140, '2026-10-31T00:00:00.000Z'),
  ('osminog-sharnirnyy', 'Осьминог шарнирный', 'Мягко двигающиеся щупальца из десятков сегментов — его невозможно выпустить из рук. Печатается целиком, без сборки, все шарниры подвижны сразу.

Длина: 18 см. Цвета: красный, синий, жёлтый.', 300, 650, (select id from public.categories where slug = 'igrushki'), array['/products/octopus-red.svg', '/products/octopus-blue.svg', '/products/octopus-yellow.svg'], true, false, true, 320, '2026-10-01T00:00:00.000Z'),
  ('drakon-sharnirnyy', 'Дракон шарнирный', 'Гибкий дракон с крыльями и подвижным хвостом. Каждый позвонок вращается, поэтому дракона можно сворачивать кольцом и ставить в любые позы.

Длина: 32 см. Материал: PLA.', 750, 1250, (select id from public.categories where slug = 'igrushki'), array['/products/dragon-blue.svg', '/products/dragon-green.svg'], true, false, true, 260, '2026-10-16T00:00:00.000Z'),
  ('kot-astronavt', 'Кот-астронавт', 'Рыжий исследователь космоса в прозрачном шлеме. Расписан вручную, стоит на столе устойчиво. Подойдёт для рабочего места или полки с коллекцией.

Высота: 14 см.', 600, 1300, (select id from public.categories where slug = 'figurki'), array['/products/cat-astronaut.svg'], false, true, true, 90, '2026-11-27T00:00:00.000Z'),
  ('vaza-volna', 'Ваза «Волна»', 'Декоративная ваза с рельефом в виде волн. Отлично смотрится с сухоцветами. Внутри есть водонепроницаемая вставка для живых цветов.

Высота: 22 см. Цвета: белый, розовый.', 890, null, (select id from public.categories where slug = 'dlya-doma'), array['/products/vase-wave.svg', '/products/vase-wave-pink.svg'], false, true, true, 70, '2026-11-25T00:00:00.000Z'),
  ('kashpo-ulybka', 'Кашпо «Улыбка»', 'Небольшое кашпо с милым лицом для суккулентов и кактусов. Есть дренажное отверстие и поддон.

Диаметр: 10 см.', 450, 590, (select id from public.categories where slug = 'dlya-doma'), array['/products/planter-hedgehog.svg'], false, false, true, 110, '2026-11-10T00:00:00.000Z'),
  ('nochnik-luna', 'Ночник «Луна»', 'Тёплый мягкий свет и рельеф лунных кратеров. Работает от USB-C, есть три уровня яркости. Подставка из натурального дерева.

Диаметр шара: 15 см.', 1290, null, (select id from public.categories where slug = 'dlya-doma'), array['/products/lamp-moon.svg'], true, false, true, 210, '2026-09-21T00:00:00.000Z'),
  ('brelok-zvezda', 'Брелок «Звезда»', 'Яркий брелок-звёздочка на металлическом кольце. Лёгкий и прочный.

Размер: 5 см.', 150, null, (select id from public.categories where slug = 'breloki'), array['/products/keychain-star.svg'], false, false, true, 60, '2026-09-11T00:00:00.000Z'),
  ('brelok-serdce', 'Брелок «Сердце»', 'Милый брелок-сердечко — маленький подарок без повода.

Размер: 5 см.', 150, 200, (select id from public.categories where slug = 'breloki'), array['/products/keychain-heart.svg'], false, true, true, 40, '2026-11-28T00:00:00.000Z'),
  ('robot-bip', 'Робот «Бип»', 'Робот с подвижными руками и головой. Собирается из 9 деталей без клея — отличный набор для ребёнка от 6 лет.

Высота: 16 см.', 990, null, (select id from public.categories where slug = 'igrushki'), array['/products/robot.svg'], false, true, true, 55, '2026-11-29T00:00:00.000Z'),
  ('dinozavrik-reks', 'Динозаврик Рекс', 'Добродушный динозавр с шипами на спине. Две расцветки на выбор.

Высота: 11 см.', 550, 700, (select id from public.categories where slug = 'igrushki'), array['/products/dino.svg', '/products/dino-purple.svg'], false, false, true, 130, '2026-11-05T00:00:00.000Z'),
  ('golovolomka-kub', 'Головоломка «Куб»', 'Классическая головоломка 3×3 с мягким вращением граней. Подходит и новичкам, и опытным спидкуберам.

Размер: 5,7 см.', 390, null, (select id from public.categories where slug = 'golovolomki'), array['/products/cube-puzzle.svg'], true, false, true, 190, '2026-10-11T00:00:00.000Z'),
  ('sova-mudrec', 'Сова-мудрец', 'Статуэтка совы на ветке — символ мудрости и хороший подарок учителю.

Высота: 13 см.', 700, null, (select id from public.categories where slug = 'figurki'), array['/products/owl.svg'], false, false, true, 75, '2026-10-26T00:00:00.000Z')
on conflict (slug) do nothing;

