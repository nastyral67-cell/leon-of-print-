# LEON OF PRINT — frontend demo

This is a browser-only visual prototype, not a production ecommerce backend.

## Included
- Ukrainian / English interface switcher.
- LEON BLANK, LEON PRINT, LEON DESIGN and a separate hand-painted apparel category shortcut.
- Customer-facing Reviews shortcut and published photo-review section.
- LEON DESIGN mockup editor for T-shirts, hoodies and mugs.
- Default apparel print area: 35 cm wide × 45 cm high. The base width and height can be adjusted in Admin → Production timing; the mockup slider scales the displayed dimensions.
- Demo admin UI for inventory, sizes, colors, production lead times and review moderation.

## Demo limitations
- Admin data is stored only in the current browser's localStorage.
- Product inventory is not shared across devices or customers.
- Reviews are demo-managed in the browser; customer submissions and server-side photo storage are not connected.
- Payments, shipping labels, customer accounts and order processing require a production backend and provider integrations.
- Do not use the demo account switcher with real customer data.

## Publish on Netlify
Deploy the contents of this folder (or upload the ZIP) as a static site.


## Оновлення головного екрана
- Додано рекламний візуал `leon-hero-campaign.png`: чоловік у худі та дві жінки у футболках із різними принтами, на фірмових кружках.
- Зображення підключено до hero-блоку; для мобільних екранів налаштовано вертикальне відображення без обрізання моделей і кружок.
- Щоб опублікувати оновлення, завантажте в Netlify вміст папки `leon-of-print` або ZIP-архів.

## Оплата передоплати (WayForPay)
Кошик → «Перейти до оформлення» → форма (ім’я, телефон, email, доставка) → оплата передоплати на сторінці WayForPay. Залишок клієнт сплачує при отриманні.

**Як це працює**
- Замовлення (контакти, доставка, склад кошика) записується через Netlify Forms (форма `order`): Netlify → Forms.
- Платіж підписує серверна функція `netlify/functions/create-payment.js`. Секретний ключ зберігається лише в змінних середовища Netlify, у коді сайту його немає.
- `wfp-callback.js` приймає від WayForPay підтвердження оплати й перевіряє підпис. `wfp-return.js` повертає клієнта на сайт.

**Налаштування**
1. Зареєструйте мерчант у WayForPay і вкажіть домен сайту.
2. Netlify → Site configuration → Environment variables:
   - `WFP_MERCHANT_ACCOUNT` — логін мерчанта;
   - `WFP_SECRET` — секретний ключ мерчанта;
   - `WFP_DOMAIN` — домен, зареєстрований у WayForPay (необов’язково);
   - `PREPAY_UAH` — сума передоплати в грн (за замовчуванням 250).
3. Публікуйте сайт через Git або Netlify CLI (`netlify deploy --prod`), щоб підхопилися функції та форма. Перетягування лише статичних файлів у Netlify Drop функції може не розгорнути.
4. Тестуйте у тестовому режимі WayForPay до запуску.

**Обмеження**
- Сума передоплати береться з `PREPAY_UAH` (або вся сума, якщо кошик дешевший). Ціни в кошику проти підміни не перевіряються, тому склад і суму замовлення звіряйте вручну перед відправкою.
- Статус оплати дивіться в кабінеті WayForPay або в логах функцій Netlify. Автоматичного оновлення статусу замовлення на сайті немає.

## Google Maps: підказки міста й адреси
У формі оформлення поля «Місто» та «Відділення або адреса» підказують варіанти через Google Places (нова версія API). Під полем адреси є посилання «Перевірити адресу на карті», воно працює й без ключа; посилання на карту також потрапляє у запис замовлення (поле `mapLink`).

**Як увімкнути підказки**
1. Google Cloud Console → створіть проєкт і підключіть платіжний акаунт (Google дає безкоштовний місячний ліміт).
2. Увімкніть **Maps JavaScript API** та **Places API (New)**.
3. Створіть API-ключ і в «Application restrictions» обмежте його за HTTP referrer (ваш домен, наприклад `https://leonofprint.com/*`). У «API restrictions» залиште тільки ці два API.
4. Вставте ключ у файл `config.js`: `googleMapsKey: "AIza..."` і опублікуйте сайт.

Без ключа поля працюють як звичайні текстові, а підказки просто не з’являються. Для міжнародної доставки підказки не обмежуються Україною.

## Вхід користувачів і прихований вхід адміністратора

**Покупці (Supabase Auth)**
Реєстрація, вхід, «Забули пароль?», вхід через Google (за бажанням), профіль (ім’я, телефон). Дані з профілю підставляються у форму оформлення замовлення.
1. Створіть проєкт на supabase.com (безкоштовний тариф підходить).
2. Authentication → URL Configuration: у «Site URL» вкажіть адресу сайту, у «Redirect URLs» додайте її ж (інакше посилання з листів не повернуть на сайт).
3. Authentication → Providers → Email: залиште «Confirm email» увімкненим. За бажанням у Providers увімкніть Google.
4. Project Settings → API: скопіюйте «Project URL» та ключ «anon public» у `config.js` (`supabaseUrl`, `supabaseAnonKey`). Цей ключ публічний, секретні ключі (`service_role`) у сайт не вставляйте.
5. Для входу через Google поставте `googleLogin: true`.
Поки ключів немає, у кабінеті показується повідомлення, що вхід тимчасово недоступний, а замовлення оформлюються без реєстрації.

**Адміністратор**
- Кнопки адмінки на сайті більше немає. Вхід: відкрийте `https://ваш-сайт/#leon-admin` (назву можна змінити в `config.js`, параметр `adminHash`). Адреса одразу зникає з рядка браузера.
- Пароль перевіряє сервер (`netlify/functions/admin-auth.js`). У Netlify → Environment variables додайте `ADMIN_PASSWORD` (довгий унікальний пароль). Необов’язково: `ADMIN_SECRET` (будь-який довгий випадковий рядок для підпису сесії).
- Після входу видається сесійний cookie (HttpOnly, 8 годин). Після 5 невдалих спроб вхід блокується на 15 хвилин.
- Без `ADMIN_PASSWORD` вхід адміністратора не працює (показується повідомлення про налаштування).

**Важливо:** захищений лише вхід у панель. Самі дані адмінки (товари, склад, відгуки) поки що зберігаються в браузері (`localStorage`) і не видні іншим відвідувачам. Щоб зміни бачили всі покупці, потрібна база даних, наприклад таблиці Supabase.


## Замовлення з власним дизайном і адмін-панель
Покупець у «LEON DESIGN» наносить принт на грудь, спину та/або рукави (можна кілька зон), натискає «Додати в замовлення» і оформлює замовлення як зазвичай.
В адмін-панелі (вхід `#leon-admin`) → «Замовлення» для кожного замовлення видно: контакти й доставку, склад, колір виробу й принта, **кожну зону нанесення з розміром принта в см** та **окреме фото-макет для кожної зони** (його можна відкрити й завантажити), а також **оригінальний файл принта**, який завантажив покупець.

**Як це працює технічно**
- Замовлення й файли зберігаються в Netlify Blobs (`netlify/functions/save-order.mjs`). Список і файли віддає тільки адміністратору `admin-orders.mjs` (перевіряє сесію адміна).
- Для цього в корені репозиторію має бути файл `package.json` (Netlify сам встановить залежність при публікації).
- Збереження замовлення працює лише для замовлень, створених через `create-payment` (підписаний токен), тому потрібен налаштований WayForPay (`WFP_SECRET`).
- Ціна власного дизайну задається в `config.js`: `customPrices` (за один принт) і `extraZoneFee` (доплата за кожну наступну зону).
- Копія замовлення (без картинок) також надходить у Netlify Forms (можна ввімкнути сповіщення на пошту).
- Замовлення створюється до переходу на оплату, тому в списку можуть бути й ті, хто не завершив оплату. Статус оплати дивіться в кабінеті WayForPay за номером замовлення.


## Нові блоки сторінки та налаштування
- **Розмір і кількість:** у конструкторі та в кошику (XS–XXL, 1–99 шт.). Без розміру одяг оформити не можна. Розмір і кількість видно в адмін-панелі в замовленні.
- **Ціни, галерея, догляд, оплата й доставка, питання з пошуком** працюють без додаткових налаштувань. Галерея за замовчуванням показує 3D-приклади макетів.
- У `config.js` можна вказати: `contactEmail` (ваша пошта для клієнтів), `telegramUrl`, `productionDays`, `gallery` (ваші фото робіт: `[{ src: "photo1.jpg", type: "tee", title: "Назва" }]`, файли кладіть у корінь репозиторію).
- Блок «Потрібен великий тираж…» з’являється, лише коли вказано `contactEmail` або `telegramUrl`.
