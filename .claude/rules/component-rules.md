---
paths:
  - "app/**"
  - "components/**"
  - "layout/**"
---
# Səhifə və komponent qaydaları

## Server və client
- `app/.../page.tsx` server komponentidir: bazadan oxuyur, girişi yoxlayır, məlumatı props kimi ötürür.
- `useState`, `useEffect`, `onClick`, Formik, Redux, `useRouter` varsa, faylın birinci sətri `"use client";` olmalıdır.
- Hook yoxdursa `"use client"` yazma: komponent server komponenti qalsın.
- Client komponentə bunları import etmə: `models/*`, `util/dbConnect`, `util/auth`, `util/authServer`, `util/pageData`, `util/apiHandler`.
- Mongoose nəticəsini client-ə ötürməzdən əvvəl `toJSON()`-dan keçir. Bütöv sənəd əvəzinə lazımi sahələri ötürmək daha yaxşıdır.

## App Router
- Bazadan oxuyan və ya girişə baxan səhifədə: `export const dynamic = "force-dynamic";`
- Next 14-də `params`, `searchParams`, `cookies()` sinxrondur, `await` lazım deyil.
- `searchParams` dəyəri massiv də ola bilər: mətn olduğunu yoxla.
- Qoruma serverdə: `redirect()` və `notFound()` (`next/navigation`). Onları `try/catch` içində çağırma.
- `useRouter`, `usePathname` yalnız `next/navigation`-dan. `next/router` işlətmə.
- Giriş və çıxışdan sonra `router.push()` ilə yanaşı `router.refresh()`.

## Məlumat və API
- Brauzerdən dəyişiklik `axios` ilə `pages/api/`-yə gedir. Xəta mesajı `getErrorMessage(err)`, göstərmək `toast`.
- Sifarişdə qiymət göndərmə, yalnız `productId`, `size`, `extras` id-ləri, `quantity`.
- Səbətə Redux əməliyyatları ilə toxun (`addProduct`, `setQuantity`, `reset`), `localStorage`-a birbaşa yazma.
- Məhsul şəkli üçün `ProductImage` komponenti: o, sınıq şəkildə əvəz şəkil göstərir.

## Görünüş
- Mövcud üslub: Tailwind sinifləri və komponentin yanındakı `*.module.scss`. Yeni UI kitabxanası əlavə etmə.
- Rənglər: `tailwind.config.js`-dəki `primary`, `secondary`, `danger`, `success`. SCSS-də eyni rənglər `styles/_variables.scss`-dən gəlir.
- Düymə və ikonlara `aria-label`, şəkillərə `alt` ver.

## TypeScript
- Yeni fayl yalnız `.ts` və ya `.tsx`. `any`, `@ts-ignore`, `@ts-nocheck` yazma. Tip bilinmirsə, `unknown` işlət və yoxla. `as` yalnız başqa yol olmayanda, səbəbi şərhdə.
- Props üçün `type Props = { ... }` yaz, `React.FC` işlətmə. Bir-iki sahə varsa, tip yerində yazıla bilər.
- Brauzerə çatan məlumatın tipləri `types/index.ts`-dədir (`Product`, `Order`, `User`...). Yeni sahə əlavə edəndə onu da yenilə.
- Serverdə `toJSON<Product>(doc)`, brauzerdə `axios.get<Product[]>(...)`.
- Formik: `useFormik<LoginValues>`, tip `schema/`-dan gəlir.
- Redux: `redux/hooks`-dan `useAppSelector`, `useAppDispatch`.
- TypeScript-in özü anladığı yerdə tip yazma.
