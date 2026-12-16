# food-ordering: Pages Router → App Router keçid planı

Bu fayl Claude Code üçündür. Mərhələləri ardıcıl icra et.

## İş qaydası (hər mərhələdə keçərlidir)

1. **Bir dəfəyə yalnız bir mərhələ.** "Vəziyyət" siyahısında ilk işarələnməmiş mərhələni tap və yalnız onu et.
2. **Başlamazdan əvvəl** hansı faylları dəyişəcəyini və niyə dəyişəcəyini qısa yaz.
3. **Bitirəndə** dev serveri dayandırılmış halda `npm run lint` və `npm run build` işlət. Xəta varsa, düzəlt. Xəta qalırsa, mərhələni bitmiş sayma.
4. **Sonra mənə Azərbaycan dilində izah et:** nə dəyişdi, əvvəl necə idi, indi necədir, hansı kod serverdə, hansı brauzerdə işləyir. Mən Next.js öyrənirəm, ona görə izah vacibdir.
5. **Brauzerdə yoxlamalı olduğum addımları siyahı ilə ver və DAYAN.** Mən "davam" yazmadan commit etmə və növbəti mərhələyə keçmə.
6. "Davam" yazandan sonra bu faylda mərhələni `[x]` et, commit et, növbəti mərhələyə keç.

### Qadağalar

- `.env` faylının içini oxuma, göstərmə və commit etmə.
- `git push` etmə, git tarixçəsini dəyişmə.
- Next.js və React versiyasını qaldırma: Next 14 və React 18 qalır.
- TypeScript-ə və `features/` strukturuna keçmə. Dizaynı dəyişmə.
- `pages/api/` qovluğunu köçürmə, backend olduğu kimi qalır.
- Səhifə ünvanlarını dəyişmə (`/auth/login/login` da daxil olmaqla).
- Planda olmayan dəyişiklik lazımdırsa, əvvəl məndən soruş.

## Vəziyyət

- [ ] 0. Təhlükəsiz başlanğıc
- [ ] 1. Komponentləri hazırlamaq
- [ ] 2. `app/layout.jsx` və `Providers` + `/about`
- [ ] 3. `/reservation`
- [ ] 4. `/menu` və `/`
- [ ] 5. `/product/[id]`
- [ ] 6. Server auth köməkçisi + `/order/[id]`
- [ ] 7. `/cart`
- [ ] 8. Login və register
- [ ] 9. `/profile/[id]`
- [ ] 10. `/admin` və `/admin/profile`
- [ ] 11. `loading`, `error`, `not-found`
- [ ] 12. Təmizlik və README

## Bu layihəyə aid texniki qaydalar

- **Köhnə və yeni fayl birlikdə qala bilməz.** `app/about/page.jsx` yaradılanda `pages/about/index.jsx` eyni mərhələdə silinir, yoxsa Next.js konflikt xətası verir.
- **Server və client ayrılır.** Bazadan oxuyan səhifədə `useState`, Formik və ya Redux varsa, onu ikiyə böl: `page.jsx` (server: bazadan oxuyur) və `"use client"` ilə başlayan ayrıca komponent (ekran).
- **Client komponentə `models/*`, `util/dbConnect`, `util/auth`, `util/pageData`, `util/apiHandler` import etmə.** Bunlar yalnız serverdədir.
- **Mongoose nəticəsini** client komponentə ötürməzdən əvvəl `toJSON()`-dan keçir.
- **Bazadan oxuyan hər səhifədə** `export const dynamic = "force-dynamic";` yaz. Yoxsa `/` və `/menu` build zamanı bir dəfə yaradılar və admin paneldən əlavə olunan yeni məhsullar görünməz.
- **Next 14-də `params`, `searchParams` və `cookies()` sinxrondur**, `await` lazım deyil.
- `redirect()` və `notFound()` funksiyalarını `try/catch` içində çağırma: onlar daxildə xəta ataraq işləyir.
- `getServerSideProps` qarşılıqları: `redirect` → `redirect()`, `notFound: true` → `notFound()` (`next/navigation`).
- `useRouter` artıq `next/navigation`-dandır. Orada `query` və `asPath` yoxdur.
- Səhifənin `*.module.scss` faylını `git mv` ilə səhifənin və ya client komponentinin yanına köçür və importları yoxla.

---

## Mərhələ 0. Təhlükəsiz başlanğıc

1. `git status` ilə vəziyyəti göstər.
2. `git log --all --oneline -- .env` işlət. Nəticə varsa, mənə de ki, `.env` tarixçədədir və açarları yeniləməliyəm. Açarları mən özüm yeniləyəcəyəm.
3. `.env`-in `.gitignore`-da olduğunu və commit-ə düşməyəcəyini yoxla.
4. `npm run lint` və `npm run build` işlət. Keçiddən **əvvəlki** vəziyyəti bilməliyik. Xəta varsa, dayan və göstər.
5. Commit olunacaq faylların siyahısını göstər və təsdiqimi gözlə. Sonra mövcud işi commit et.
6. `git switch -c app-router` ilə yeni branch aç.

**Yoxlama:** `git status` təmizdir, branch `app-router`-dir.

## Mərhələ 1. Komponentləri hazırlamaq

Hələ `app/` yaratma. Sayt köhnə üsulla işləməyə davam etməlidir.

1. Hook, event handler və ya `react-slick` işlədən komponentlərin əvvəlinə `"use client";` yaz:
   - `components/layout/header`, `components/layout/footer/Footer.jsx`
   - `components/ui/Search.jsx`, `components/form/Input.jsx`
   - `components/Carusel.jsx`, `components/Customers.jsx`, `components/Reservasion.jsx`
   - `components/products/ProductImage.jsx`, `products/menuItem`, `products/meniwrapper`
   - `components/profile/*`, `components/admin/*`
2. `About`, `Campaigns`, `Home`, `Title`, `Logo` fayllarına yazma. Kodlarını yoxla: hook və handler yoxdursa, server komponenti qalsınlar.
3. `components/layout/header/index.jsx`: `useRouter` və `router.asPath === "/"` əvəzinə `next/navigation`-dan `usePathname()` işlət. `next/router` App Router-də xəta verir.
4. Qalan komponentlərdə `next/router` olub-olmadığını axtar.

**Yoxlama:** bütün səhifələr əvvəlki kimi açılır; header ana səhifədə şəffaf, qalanlarda tünddür.

## Mərhələ 2. `app/layout.jsx`, `Providers` və `/about`

1. `app/providers.jsx` (`"use client"`): `pages/_app.jsx`-dəki `SessionProvider`, Redux `Provider`, `ToastContainer` və `useEffect(() => persistCart(store), [])`.
2. `app/layout.jsx` (server): `<html lang="en">`, `<body>`, `Providers`, mövcud `layout/Layout.js`. Bunları da köçür:
   - `_app.jsx`-dəki CSS importları (slick, toastify, `styles/globals.css`)
   - `_document.jsx`-dəki font və Font Awesome linkləri
   - `metadata` (title, description)
3. `app/about/page.jsx` yarat, `pages/about/index.jsx`-i sil.
4. `_app.jsx` və `_document.jsx` **hələ qalır**: köçməmiş səhifələrə lazımdır.

**Yoxlama:** `/about` açılır, header, footer, font və ikonlar yerindədir. Səbətə məhsul at, `/about`-a keç: say itməməlidir. Köhnə və yeni səhifələr arasında keçiddə səhifənin tam yenilənməsi bu dövrdə normaldır.

## Mərhələ 3. `/reservation`

`app/reservation/page.jsx` yarat, köhnəni sil. Səhifə server, içindəki `Reservasion` client komponentidir. Bunu nümunə kimi izah et.

**Yoxlama:** forma boş göndəriləndə xəta çıxır, düzgün göndəriləndə uğurlu olur.

## Mərhələ 4. `/menu` və `/`

1. `app/menu/page.jsx` və `app/page.jsx`: `async` server komponenti, içində `await getMenuProps()`.
2. Hər ikisində `export const dynamic = "force-dynamic";`.
3. `pages/menu/index.jsx` və `pages/index.jsx`-i sil.

İzahda `getServerSideProps` olan köhnə kodu və yeni kodu yan-yana göstər.

**Yoxlama:** məhsullar görünür, kateqoriya filtri və karusel işləyir. Admin paneldən məhsul əlavə et, `/menu`-nu yenilə: yeni məhsul görünməlidir. `npm run build` nəticəsində `/` və `/menu` dinamik (`ƒ`) göstərilməlidir.

## Mərhələ 5. `/product/[id]`

1. `app/product/[id]/page.jsx` (server): `isValidObjectId`, bazadan oxumaq, tapılmasa `notFound()`.
2. Ekran hissəsini `components/products/ProductDetail` client komponentinə çıxar.
3. `<ProductDetail key={params.id} product={...} />`: `key` qalmalıdır, o, başqa məhsula keçəndə ölçü və əlavə seçimini sıfırlayır.

**Yoxlama:** ölçü və əlavələr qiyməti dəyişir, səbətə atmaq işləyir, `/product/abc` 404 verir.

## Mərhələ 6. Server auth köməkçisi və `/order/[id]`

1. Yeni `util/authServer.js` yarat:
   - `getCurrentUserId()`: `getServerSession(authOptions)` ilə
   - `isAdminRequest()`: `cookies().get("token")?.value` və mövcud `safeEqual` ilə
2. Bunları `util/auth.js`-ə **yazma**: `next/headers` importu həmin faylı işlədən `pages/` səhifələrinin build-ini poza bilər. `util/auth.js` `pages/api` üçün olduğu kimi qalır.
3. `app/order/[id]/page.jsx`: girişsiz → login-ə `redirect`; başqasının sifarişi → `notFound()`; admin hamısını görür. Bu yoxlamaların **heç biri itməməlidir**.

**Yoxlama:** öz sifarişim açılır, çıxış edəndə login-ə yönləndirir, başqa istifadəçinin sifarişi 404 verir, admin onu görür.

## Mərhələ 7. `/cart`

1. `app/cart/page.jsx` (server): istifadəçinin telefonunu və ünvanını oxuyur; `isLoggedIn`, `phoneNumber`, `address` ötürür.
2. Formik və Redux hissəsi client komponentinə keçir.
3. Qiyməti serverə göndərməmək qaydası qalır: qiyməti `/api/orders` hesablayır.

**Yoxlama:** say artır və azalır, yeniləyəndə səbət qalır, girişsiz "LOG IN TO ORDER" görünür, sifarişdən sonra səbət boşalır və `/order/[id]` açılır.

## Mərhələ 8. Login və register

1. `app/auth/login/login/page.jsx` (server): giriş edibsə `redirect`, yoxsa `searchParams`-dan `from` və `error` dəyərlərini client formasına prop kimi ötür.
2. `app/auth/register/register/page.jsx` eyni qayda ilə.
3. Ünvanlar dəyişmir: `[...nextauth].js`-dəki `LOGIN_PAGE` və GitHub `callbackUrl` onlara bağlıdır.
4. Uğurlu girişdən sonra `router.push()` ilə yanaşı `router.refresh()` çağır ki, köhnə keşlənmiş səhifə görünməsin.

**Yoxlama:** düzgün və səhv şifrə, GitHub girişi, `?from=cart` ilə səbətə qayıtmaq, yeni qeydiyyat.

## Mərhələ 9. `/profile/[id]`

1. Server səhifəsi: girişsiz → login; başqasının `id`-si → öz profilinə `redirect`.
2. Tab-lar və `signOut` client komponentində qalır. Çıxışdan sonra `router.refresh()`.

**Yoxlama:** məlumat və şifrə dəyişmək, sifarişlər, çıxış, başqa `id` yazanda öz profilimə qayıtmaq.

## Mərhələ 10. `/admin` və `/admin/profile`

1. Hər iki səhifədə yoxlama **serverdə** `isAdminRequest()` ilə edilir.
2. Forma və tab-lar client komponentlərinə keçir. Giriş və çıxışdan sonra `router.refresh()`.

**Yoxlama:** girişsiz `/admin/profile` → `/admin`; bütün tab-lar açılır; məhsul əlavə etmək, silmək, sifariş statusunu dəyişmək, çıxış işləyir.

## Mərhələ 11. `loading`, `error`, `not-found`

1. `app/not-found.jsx`
2. `app/error.jsx` (`"use client"` məcburidir, `reset` düyməsi ilə)
3. `app/menu/loading.jsx` və `app/product/[id]/loading.jsx`

Dizayn saytın mövcud stilinə uyğun və sadə olsun.

**Yoxlama:** mövcud olmayan ünvan, yavaş internetdə (DevTools → Network → Slow) `/menu`.

## Mərhələ 12. Təmizlik və README

1. `pages/` içində `api/`-dən başqa nə qaldığını göstər. Heç yerdə işlənmədiyini yoxladıqdan sonra `_app.jsx`, `_document.jsx` və boş qovluqları sil. `pages/assets/scss` işlənirsə, `styles/`-a köçür.
2. Layihədə `next/router` və `getServerSideProps` qalmadığını axtarışla təsdiqlə.
3. README-ni bu layihəyə uyğun yaz: nə edir, texnologiyalar, qovluq strukturu, `.env.example` ilə quraşdırma, `npm run seed`. Gizli dəyər yazma.
4. Sonda qısa yekun ver: nə dəyişdi, hansı zəif yerlər qalıb.

**Yoxlama:** bütün saytı başdan sona bir dəfə gəz: menyu → məhsul → səbət → giriş → sifariş → admin. Hər şey işləyirsə, `main` ilə birləşdirməyə mən qərar verəcəyəm.
