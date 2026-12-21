# Arxitektura

## Qovluqlar

| Qovluq | Harada işləyir | Nə saxlayır |
|---|---|---|
| `app/` | server (səhifələr), `"use client"` olanlar brauzerdə | Səhifələr, `layout.tsx`, `providers.tsx`, `error`/`loading`/`not-found` |
| `pages/api/` | yalnız server | Backend. App Router-ə köçürülmür |
| `components/` | qarışıq | Ekran hissələri. Hook və ya handler olanlar `"use client"` ilə başlayır |
| `models/` | server | Mongoose modelləri: User, Product, Category, Order, Reservation, Footer |
| `schema/` | hər ikisi | Yup sxemləri. Həm formalar, həm API eyni sxemi işlədir |
| `types/` | yalnız kod yazanda | Brauzerə çatan məlumatın tipləri (`Product`, `Order`...). Forma tipləri `schema/`-dadır |
| `redux/` | brauzer | Səbət (`cartSlice`) və `localStorage` sinxronu (`persistCart`), tipli hook-lar (`hooks`) |
| `util/` | çoxu server | Aşağıdakı cədvələ bax |
| `styles/` | | `globals.css` (Tailwind) və `_variables.scss` (SCSS modulları üçün ortaq rənglər) |
| `layout/Layout.tsx` | | Header + səhifə + Footer |
| `scripts/seed.ts` | Node | Nümunə məhsullar |

`@/` layihənin kök qovluğudur (`tsconfig.json`).

## `util/` faylları

| Fayl | Harada işlədilir |
|---|---|
| `dbConnect` | server: Mongo bağlantısı, `global`-da keşlənir |
| `apiHandler` | server: `apiHandler`, `HttpError`, `validate`, `getId`, `toJSON` |
| `auth` | `pages/api` üçün: `requireUser`, `requireAdmin`, `getUserId`, `safeEqual` |
| `authServer` | `app/` server səhifələri üçün: `getCurrentUserId`, `isAdminRequest` |
| `pageData` | server: `getMenuProps()` menyu üçün kateqoriya və məhsullar |
| `constants` | hər ikisi: `SIZES`, `ORDER_STATUSES`, `MAX_QUANTITY`, `formatPrice` |
| `productImage` | hər ikisi: şəkil yoxdursa kateqoriyaya görə əvəz şəkil |
| `shrinkImage` | yalnız brauzer: şəkli 800 px-ə kiçildib data URL edir |
| `getErrorMessage` | brauzer: axios xətasından mesaj çıxarır |

## Səhifə məlumatı necə alır

1. `app/.../page.tsx` (server) bazadan oxuyur: `getMenuProps()` və ya `Model.findById()`.
2. Nəticə `toJSON()`-dan keçir: `ObjectId` və `Date` mətnə çevrilir.
3. Client komponentə props kimi ötürülür (`ProductDetail`, `Cart`, `Profile`).
4. Client komponent dəyişiklikləri `axios` ilə `pages/api/`-yə göndərir.

Bazadan oxuyan və ya girişə baxan hər səhifədə `export const dynamic = "force-dynamic";` var.

## Səhifələr

| Ünvan | Server faylı | Client komponenti | Qoruma |
|---|---|---|---|
| `/` | `app/page.tsx` | `Home` | yox |
| `/menu` | `app/menu/page.tsx` | `products/meniwrapper` | yox |
| `/product/[id]` | `app/product/[id]/page.tsx` | `products/ProductDetail` | səhv id → 404 |
| `/cart` | `app/cart/page.tsx` | `cart` | girişsiz: "LOG IN TO ORDER" |
| `/order/[id]` | `app/order/[id]/page.tsx` | (server) | yalnız sahibi və admin |
| `/reservation` | `app/reservation/page.tsx` | `Reservasion` | yox |
| `/about` | `app/about/page.tsx` | `About` | yox |
| `/auth/login/login` | `app/auth/login/login/page.tsx` | `auth/LoginForm` | girişlidirsə yönləndirir |
| `/auth/register/register` | `app/auth/register/register/page.tsx` | `auth/RegisterForm` | yox |
| `/profile/[id]` | `app/profile/[id]/page.tsx` | `profile` | yalnız öz profili |
| `/admin` | `app/admin/page.tsx` | `admin/login` | admindirsə yönləndirir |
| `/admin/profile` | `app/admin/profile/page.tsx` | `admin/panel` | yalnız admin |

Login və register ünvanlarındakı təkrar söz (`login/login`) köhnə strukturdan qalıb. NextAuth (`LOGIN_PAGE`) və linklər ona bağlıdır, ona görə dəyişmə.

## Ümumi çərçivə

`app/layout.tsx` (server): HTML, şriftlər, Font Awesome, qlobal CSS, `metadata`, `Providers` və `Layout`.
`app/providers.tsx` (client): `SessionProvider`, Redux `Provider`, `ToastContainer`, `persistCart`.