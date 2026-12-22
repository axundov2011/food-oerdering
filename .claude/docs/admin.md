# Admin panel

`/admin/profile` → `components/admin/panel`. Tab-lar `useState` ilə dəyişir. Hər tab öz məlumatını `useEffect` + `axios` ilə yükləyir.

| Tab | Komponent | API |
|---|---|---|
| Products | `admin/products` | `GET /api/products`, `DELETE /api/products/[id]` |
| `+` düyməsi | `admin/addProduct` | `GET /api/categories`, `POST /api/products` |
| Orders | `admin/orders` | `GET /api/orders?all=1`, `PUT /api/orders/[id]` |
| Category | `admin/category` | `GET`/`POST /api/categories`, `DELETE /api/categories/[id]` |
| Reservations | `admin/reservations` | `GET /api/reservations` |
| Footer | `admin/footer` | `GET`/`PUT /api/footer` |
| Exit | `panel` | `PUT /api/admin` |

Yan panelin və cədvəllərin stili profil ilə ortaqdır: `components/ui/panel.module.scss`, `components/ui/table.module.scss`. 1024 px-dən aşağı hər sətir kartdır.

Yazan və silən bütün API-lər `requireAdmin` ilə başlayır.

## Məhsul

- Sahələr: `title` (60), `desc` (300), `category` (kateqoriyanın **adı**, id deyil), `img`, `prices` (3 qiymət: Small, Medium, Large), `extraOptions: [{ text, price }]`.
- Şəkil: brauzerdə `shrinkImage` ilə 800 px-ə kiçildilir, WebP data URL kimi bazaya yazılır. `productSchema` yalnız PNG, JPEG, WebP data URL qəbul edir. `POST /api/products` limiti 3 MB.
- `Product.toJSON` data URL-i `/api/products/[id]/image` ünvanı ilə əvəz edir, şəkli həmin route verir. Siyahılar belə yüngül qalır.
- Şəkil yoxdursa və ya açılmırsa: `util/productImage.ts` kateqoriyaya görə əvəz şəkil.
- Yeni məhsuldan sonra panel `key`-i dəyişir (`productsVersion`) və siyahı yenidən yüklənir.
- **Məhsulu redaktə etmək mümkün deyil**, yalnız əlavə etmək və silmək.

## Kateqoriya

Yalnız `title`. Məhsullar kateqoriyanı adla saxlayır, ona görə kateqoriyanı silmək məhsullara toxunmur: məhsul köhnə adla qalır. Menyu filtri adları kiçik hərflə müqayisə edir.

## Footer

Bazada tək sənəd. `PUT` `upsert` edir: ilk yadda saxlamada yaradılır. Sənəd yoxdursa sayt `Footer.tsx`-dəki standart mətni göstərir. `socialMedia: [{ icon, link }]`, `icon` Font Awesome adıdır (`SOCIAL_ICONS`).

## Rezervasiya

`POST /api/reservations` hamıya açıqdır (`reservationSchema`). Siyahını yalnız admin görür, tarixə görə azalan sıra ilə. `date` restoranın yerli vaxtı kimi mətn olaraq saxlanır: `"2026-12-31T19:30"`.