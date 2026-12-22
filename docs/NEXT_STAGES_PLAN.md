# food-ordering: TypeScript və responsiv dizayn planı

Bu fayl Claude Code üçündür. `APP_ROUTER_PLAN.md`-in davamıdır (mərhələ 0-12 bitib). Mərhələləri ardıcıl icra et.

## İş qaydası (hər mərhələdə keçərlidir)

1. **Bir dəfəyə yalnız bir mərhələ.** "Vəziyyət" siyahısında ilk işarələnməmiş mərhələni tap və yalnız onu et.
2. **Başlamazdan əvvəl** hansı faylları dəyişəcəyini və niyə dəyişəcəyini qısa yaz.
3. **Bitirəndə** dev serveri dayandırılmış halda `npm run lint`, `npm run typecheck` (13-cü mərhələdən sonra) və `npm run build` işlət. Xəta qalırsa, mərhələni bitmiş sayma.
4. **Sonra mənə Azərbaycan dilində izah et:** nə dəyişdi və niyə. Mən TypeScript-i və responsiv dizaynı öyrənirəm, ona görə hər mərhələdə 2-3 real nümunəni əvvəl/sonra kimi göstər.
5. **Brauzerdə yoxlamalı olduğum addımları yaz və DAYAN.** Mən "davam" yazmadan commit etmə və növbəti mərhələyə keçmə.
6. "Davam" yazandan sonra bu faylda mərhələni `[x]` et, commit et, növbəti mərhələyə keç.

### Qadağalar

- `.env` faylının içini oxuma, göstərmə və commit etmə. `git push` etmə, branch-ları özün birləşdirmə.
- Next 14 və React 18 versiyaları qalır. `pages/api/` yerində qalır, səhifə ünvanları dəyişmir.
- **TypeScript mərhələlərində (13-18) görünüşü və məntiqi dəyişmə.** Tip yazarkən real xəta tapsan, düzəltmə, mənə de.
- **Dizayn mərhələlərində (19-26) məntiqi və API-ni dəyişmə.**
- Planda olmayan dəyişiklik lazımdırsa, əvvəl soruş.

## Vəziyyət

`[x]` bitib, `[ ]` qalıb. Bitmiş mərhələlərə yenidən toxunma.

**Əvvəlki iş: App Router keçidi (bitib, `main`-dədir)**
- [x] 0. Təhlükəsiz başlanğıc
- [x] 1. Komponentləri hazırlamaq
- [x] 2. `app/layout.jsx` və `Providers` + `/about`
- [x] 3. `/reservation`
- [x] 4. `/menu` və `/`
- [x] 5. `/product/[id]`
- [x] 6. Server auth köməkçisi + `/order/[id]`
- [x] 7. `/cart`
- [x] 8. Login və register
- [x] 9. `/profile/[id]`
- [x] 10. `/admin` və `/admin/profile`
- [x] 11. `loading`, `error`, `not-found`
- [x] 12. Təmizlik və README
- [x] Claude Code sənədləri: `CLAUDE.md`, `.claude/docs/`, `.claude/rules/`

**A hissəsi: TypeScript (branch `typescript`)**
- [x] 13. Quraşdırma
- [x] 14. Ümumi tiplər, `schema/`, sadə `util/` faylları
- [x] 15. `models/`, `dbConnect` və seed
- [x] 16. `redux/`, giriş sistemi və `pages/api/`
- [x] 17. `components/`
- [x] 18. `app/`, `layout/` və yekun sərtləşdirmə

**B hissəsi: Responsiv dizayn (branch `responsive-ui`)**
- [x] 19. Ortaq əsas: rənglər, boşluqlar, `container`
- [x] 20. Header və footer
- [x] 21. Ana səhifə, menyu və axtarış
- [x] 22. Məhsul səhifəsi
- [x] 23. Səbət və sifariş
- [x] 24. Formalar və profil
- [ ] 25. Admin panel
- [ ] 26. Yekun yoxlama və README

---

# A hissəsi: TypeScript

## Qaydalar

- Faylları `git mv` ilə adlandır: JSX olan fayl `.tsx`, olmayan `.ts`. Eyni faylın `.js` və `.ts` versiyası birlikdə qalmasın.
- `any`, `@ts-ignore`, `@ts-nocheck` yazma. Tip bilinmirsə, `unknown` işlət və yoxla. `as` yalnız başqa yol olmayanda, səbəbi şərhdə yazılmaqla.
- Props üçün `type Props = { ... }` yaz, `React.FC` işlətmə.
- TypeScript-in özü anladığı yerdə tip yazma (`const total = 5`).
- **Tip yalnız kod yazılanda yoxlayır.** Serverə gələn məlumatı Yup yoxlamağa davam edir, o yoxlamaları silmə.

## Mərhələ 13. Quraşdırma

1. `git status` təmiz olmalıdır. `main`-dən `git switch -c typescript`.
2. Dev paketlər: `typescript@^5`, `@types/node`, `@types/react@^18`, `@types/react-dom@^18`, `@types/react-slick`, `@types/react-outside-click-handler`. `bcryptjs` və `cookie` öz tipləri ilə gəlir: əvvəl yoxla, lazımsız `@types` yükləmə.
3. `tsconfig.json`: Next.js-in standart ayarları, `strict: true`, `allowJs: true`, `checkJs: false`, `@/*` → `./*`. `jsconfig.json`-u sil.
4. `package.json`: `"typecheck": "tsc --noEmit"`.
5. `next-env.d.ts` `.gitignore`-dadır, Next.js onu özü yaradır. Ona görə `typecheck`-dən əvvəl bir dəfə `npm run build` lazımdır.

`allowJs` sayəsində köhnə JS və yeni TS faylları keçid boyu birlikdə işləyir: bunu izah et.

**Yoxlama:** sayt əvvəlki kimi işləyir, `npm run typecheck` xətasızdır.

## Mərhələ 14. Ümumi tiplər, `schema/`, sadə `util/`

1. `types/index.ts`: **brauzerə çatan** məlumatın tipləri: `Product`, `ExtraOption`, `Category`, `Order`, `OrderItem`, `User`, `Reservation`, `FooterData`, `CartItem`. `toJSON()`-dan sonra `ObjectId` və `Date` mətnə çevrilir, ona görə burada `_id: string`, `createdAt: string`.
2. `schema/*.js` → `.ts`. Forma tiplərini əl ilə təkrar yazma: `InferType<typeof loginSchema>`.
3. `util/constants`, `getErrorMessage`, `productImage`, `shrinkImage` → `.ts`. `getErrorMessage(err: unknown)` axios-un `isAxiosError` yoxlamasından istifadə etsin.

**Yoxlama:** rezervasiya və login formaları boş göndəriləndə əvvəlki xəta mesajları çıxır.

## Mərhələ 15. `models/`, `dbConnect` və seed

1. Modellər → `.ts`, tiplər `InferSchemaType` ilə. Bazadakı tip (`ObjectId`, `Date`) ilə `types/index.ts`-dəki tipin fərqini izah et.
2. `util/dbConnect.ts`: `global.mongoose` üçün `declare global`.
3. **Diqqət, seed pozulacaq:** `scripts/seed.mjs` `../models/Category.js` və `Product.js` fayllarını birbaşa import edir, Node `.ts`-i bu şəkildə tapmır. `tsx` dev paketini əlavə et, faylı `scripts/seed.ts` et, kodu `async function main()` içinə yığ (top-level `await` olmasın), skript: `"seed": "tsx --env-file=.env scripts/seed.ts"`.

**Yoxlama:** `/menu` məhsulları göstərir. Seed real bazaya yazır, ona görə onu özün işlətmə: mən işlədəcəyəm. Nəticə "Done." olmalıdır.

## Mərhələ 16. `redux/`, giriş sistemi və `pages/api/`

1. `redux/store.ts`: `RootState`, `AppDispatch`; `redux/hooks.ts`: tipli `useAppDispatch`, `useAppSelector`.
2. `types/next-auth.d.ts`: `session.user.id` və `token.userId` üçün tip genişləndirməsi.
3. `[...nextauth].ts` (`NextAuthOptions`), `util/auth.ts`, `util/authServer.ts`, `util/apiHandler.ts`, `util/pageData.ts`.
4. `toJSON` nəticənin tipini qaytarsın: `toJSON<Product>(doc)`.
5. `pages/api/**` → `.ts` (`NextApiRequest`, `NextApiResponse`). `req.query.id` tipi `string | string[] | undefined`-dir: bunu bir köməkçi funksiya ilə həll et.

Bütün giriş yoxlamaları (`requireAdmin`, `requireUser`, `requireSelf`) olduğu kimi qalmalıdır.

**Yoxlama:** şifrə ilə və GitHub ilə giriş, sifariş vermək, admin girişi, girişsiz `/api/orders` → 401.

## Mərhələ 17. `components/`

Hamısı `.tsx`. Sıra: `ui/` və `form/` → `layout/` → `products/` → ana səhifə komponentləri → `cart/` → `auth/` → `profile/` → `admin/`. Hər qrupdan sonra `typecheck` işlət.

`useSelector`/`useDispatch` yerinə tipli hook-ları qoy. Props, `useState<Product[]>([])`, event tipləri və Formik `useFormik<...>` üçün nümunə göstər.

**Yoxlama:** menyu filtri, axtarış, səbət, profil dəyişmək, admin tab-larının hamısı.

## Mərhələ 18. `app/`, `layout/` və yekun sərtləşdirmə

1. `app/**` və `layout/Layout` → `.tsx`. `params` və `searchParams` tiplərini yaz (Next 14-də `Promise` deyil).
2. `allowJs: false`. Yalnız konfiqurasiya faylları (`next.config.mjs`, `tailwind.config.js`, `postcss.config.js`) JS qala bilər.
3. Axtarışla təsdiqlə: `any`, `@ts-ignore`, köhnə `.js`/`.jsx` yoxdur.
4. README-də texnologiyaları, fayl adlarını və skriptləri yenilə.
5. `.claude/rules/component-rules.md` və `api-rules.md`-yə TypeScript qaydalarını əlavə et (`any` yox, props tipləri, `types/` qovluğu), `paths:`-də `.js`/`.jsx` əvəzinə `.ts`/`.tsx` olduğunu yoxla. `CLAUDE.md`-də əmrlərə `npm run typecheck` əlavə et, `.claude/docs/` içində fayl adlarını yenilə.

**Yoxlama:** bütün saytı gəz: menyu → məhsul → səbət → giriş → sifariş → profil → admin. Sonra `main` ilə birləşdirməyə mən qərar verəcəyəm.

---

# B hissəsi: Responsiv dizayn

## Qaydalar

- **`typescript` branch-ı `main`-ə birləşdirilməyibsə, başlama, mənə de.** Sonra `main`-dən `git switch -c responsive-ui`.
- **Mobile-first:** əsas stil telefon üçündür, böyük ekran `@media (min-width: ...)` ilə əlavə olunur.
- Breakpoint-lər yalnız bunlardır: 640, 768, 1024, 1280.
- Saytın üslubu qalır: yeni şrift, rəng və ya UI kitabxanası əlavə etmə.
- Hər mərhələni bu enlərdə yoxla: **360, 390, 640, 768, 1024, 1440**.
- **Heç bir səhifə yana sürüşməməlidir.** Brauzer konsolunda yoxlama: `document.documentElement.scrollWidth <= document.documentElement.clientWidth` → `true`.
- Telefonda basılan düymələr ən azı 44x44 px olsun.

Aşağıdakı problemlər kod oxunaraq tapılıb. Düzəltməzdən əvvəl brauzerdə təsdiqlə. Siyahıda olmayan problem görsən, əlavə et.

## Mərhələ 19. Ortaq əsas

1. **İki fərqli palitra var:** Tailwind-də `primary #ffbe33`, `secondary #222831`, SCSS fayllarında isə `#ffa500`, `#1f2937`. Hansının qalacağını **məndən soruş**. Sonra `styles/_variables.scss` yarat, hər SCSS faylındakı təkrar dəyişənləri sil, `@use` ilə oradan götür. Dəyərlər `tailwind.config.js` ilə eyni olsun.
2. **`container`-in yan boşluğu yoxdur**, telefonda mətn ekranın kənarına yapışır. `tailwind.config.js`-də `container`-ə `center: true` və `padding` ver. SCSS-dəki öz `.container`-ləri (header, footer, menyu) eyni boşluğu alsın.
3. `addProduct/index.module.scss`-dəki iki Google Fonts `@import`-unu sil: şriftlər artıq `app/layout`-da yüklənir.
4. `.claude/rules/style-rules.md` yarat (`paths: "**/*.scss"`): seçilmiş rənglər, `_variables.scss`-dən `@use`, mobile-first, breakpoint-lər (640, 768, 1024, 1280), 44 px düymə. `CLAUDE.md`-dəki rules sətrinə onu da əlavə et.

**Yoxlama:** rənglər bütün səhifələrdə eynidir, telefonda kənarlarda boşluq var.

## Mərhələ 20. Header və footer

Header:
1. Yan boşluq yoxdur.
2. **Tam 640 px-də nə menyu, nə də hamburger düyməsi görünür:** `max-width: 640px` və `min-width: 640px` üst-üstə düşür. Mobile-first yaz.
3. Link basılanda mobil menyu açıq qalır: bağlanmalıdır.
4. Menyu açıq olanda arxa səhifə sürüşməsin, `Esc` ilə bağlansın. İkon düymələrinə `aria-label` ver.
5. Səbət sayğacı 8 px şriftlədir, iki rəqəmli say da oxunmalıdır.

Footer:
6. Telefonda üç bölmə yan-yana sıxılır (`flex: 1`). Telefonda alt-alta, 768-dən yuxarı yan-yana olsun. Uzun email və ünvan qırılıb yeni sətrə keçsin.

**Yoxlama:** 639, 640 və 641 px-də menyuya çatmaq mümkündür.

## Mərhələ 21. Ana səhifə, menyu və axtarış

1. `Carusel`: `h-screen`, `-mt-[88px]`, `mt-48` və `top-48` sabit ölçüləri kiçik və üfüqi telefonlarda mətni növbəti bölmənin üstünə çıxara bilər. Bölmə məzmuna görə böyüsün (`min-height`), iki slayd eyni qaydada yerləşsin, başlıq telefonda kiçilsin.
2. `Campaigns`: kartlar telefonda alt-alta, şəkil sıxılmasın (`shrink-0`).
3. `About`: 300x450 və 445x600 sabit ölçülər əvəzinə `max-width: 100%` və `aspect-ratio`.
4. `Customers`: oxlar mətnin üstünə düşməsin; `arrows` ayarı iki dəfə yazılıb.
5. Menyu: kart sütunları 1 → 2 → 3, kartlar eyni hündürlükdə, qiymət və düymə həmişə aşağıda.
6. `Search`: `w-[370px]` 360 px ekrandan enlidir. Pəncərə ekrana sığsın, nəticələr çox olanda içində sürüşsün, telefonda daxili boşluq azalsın.

**Yoxlama:** bütün enlər və telefonun üfüqi vəziyyəti (məsələn 844x390).

## Mərhələ 22. Məhsul səhifəsi

`ProductDetail/index.module.scss` ən problemli fayllardandır:
1. `height: 100vh` məzmunu sıxır → `min-height` və ya məzmuna görə.
2. Şəkil qutusunun `margin: 0 80px`-i telefonda ekranın çox hissəsini tutur. Telefonda şəkil yuxarıda, tam endə, `aspect-ratio` ilə; 768-dən yuxarı iki sütun.
3. Ölçülər arasında `gap: 80px` → telefonda kiçilt. Ölçü yazısı (`right: -24px`) kəsilməsin.
4. Əlavələr (`checkbox-options`) yeni sətrə keçsin (`flex-wrap`).
5. Başlıq telefonda kiçilsin, uzun ad daşmasın.

**Yoxlama:** uzun adlı və çox əlavəsi olan məhsulla yoxla.

## Mərhələ 23. Səbət və sifariş

1. Səbət cədvəli `min-width: 1000px`-dir: telefonda say dəyişən düymələr ekrandan kənarda qalır. **768-dən aşağı hər məhsul kart kimi** göstərilsin: şəkil, ad, ölçü, əlavələr, qiymət, − say +. 768-dən yuxarı cədvəl qalsın.
2. "CART TOTAL" bloku telefonda tam endə olsun, `4rem` boşluq azalsın.
3. `/order/[id]`: cədvəl telefonda məlumat siyahısı kimi göstərilsin. 4 status mərhələsi iç-içə boşluqlara görə 360 px-də sıxılır, sığmalıdır.
4. Rəngə əsaslanan `:hover` effekti yalnız `@media (hover: hover)` içində olsun.

**Yoxlama:** 360 px-də yana sürüşdürmədən məhsul sayını dəyişib sifariş vermək mümkündür.

## Mərhələ 24. Formalar və profil

1. Login və admin girişində `.inputGroup` eni 90%-dir, forma sola sürüşür. Register-də 100%-dir. Üçü də eyni, mərkəzdə və `max-width` ilə olsun.
2. Profil: `20rem` yan panel telefonda da məzmunla yan-yanadır. 768-dən aşağı panel yuxarıda, tab-lar üfüqi olsun.
3. `.content`-ə `min-width: 0` ver: yoxsa içindəki 1000 px-lik cədvəl bütün səhifəni genişləndirir.
4. `.formGrid` telefonda 1 sütun olsun.
5. Profil sifarişləri telefonda kart olsun.
6. Aktiv tab fərqlənsin, tab-lar klaviatura ilə işləsin (klik `li`-də yox, `button`-da).

**Yoxlama:** 360 px-də profil məlumatını və şifrəni rahat dəyişmək olur.

## Mərhələ 25. Admin panel

1. Yan panel və `.content` üçün 24-cü mərhələdəki həll. Təkrar kod yazma, ortaq stil işlət.
2. `+` düyməsi `position: absolute; bottom: 0`-dır, amma valideyndə `position: relative` yoxdur: sürüşdürəndə düymə məzmunun ortasında qalır. `position: fixed` et, cədvəlin son sətrini örtməsin.
3. Məhsul əlavə etmə pəncərəsi `100vh`-dir və sürüşmür: kiçik ekranda "Create" düyməsi əlçatmaz ola bilər. `max-height` və daxili sürüşmə əlavə et.
4. Həmin pəncərənin tünd fonu heç görünmür: selektor səhvən `.productModal .productModal::after` yazılıb.
5. Footer redaktəsi: 2 sütun telefonda 1 sütun, link sətirləri sığsın.
6. Admin cədvəlləri yana sürüşə bilər, amma **yalnız cədvəl** sürüşməlidir, səhifə yox.

**Yoxlama:** 360 px-də məhsul əlavə etmək, sifariş statusunu dəyişmək, kateqoriya silmək.

## Mərhələ 26. Yekun yoxlama və README

1. Bütün səhifələri 6 endə yoxla, nəticəni cədvəllə göstər: səhifə, en, problem var/yox. Brauzeri özün aça bilmirsənsə, yoxlanmış kimi yazma, mənə siyahı ver.
2. İşlənməyən SCSS siniflərini və dəyişənlərini sil.
3. Klaviatura ilə keçid (Tab), görünən fokus və mətn kontrastını yoxla.
4. README-ni yenilə. Ekran şəkillərini mən əlavə edəcəyəm, yerini hazırla.
5. Yekun ver: nə düzəldi, nə qaldı.

**Yoxlama:** saytı real telefonda aç. `main` ilə birləşdirməyə mən qərar verəcəyəm.
