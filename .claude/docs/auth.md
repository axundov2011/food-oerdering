# Giriş və icazələr

Layihədə **iki ayrı sistem** var. Admin bazada saxlanmır və heç bir istifadəçiyə bağlı deyil.

| | İstifadəçi | Admin |
|---|---|---|
| Harada saxlanır | MongoDB, `users` | `.env`: `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_TOKEN` |
| Giriş səhifəsi | `/auth/login/login` | `/admin` |
| Girişi yoxlayan | NextAuth (`pages/api/auth/[...nextauth].ts`) | `POST /api/admin` |
| Brauzerdə | NextAuth JWT sessiyası | `token` cookie: httpOnly, sameSite strict, 1 saat |
| Çıxış | `signOut()` | `PUT /api/admin` (cookie silinir) |

`users`-də `role` sahəsi yoxdur. Bazada `role: "admin"` yazmaq heç nəyi dəyişmir.

## İstifadəçi girişi (NextAuth)

- **Credentials:** email + şifrə, `bcrypt.compare`. Səhv email və səhv şifrə eyni mesajı verir.
- **GitHub**, `GOOGLE_CLIENT_ID` və `GOOGLE_CLIENT_SECRET` varsa **Google**.
- `signIn` callback: GitHub/Google istifadəçisi ilk dəfə girəndə `users`-də yazı yaradılır (`provider`, `providerAccountId`). Həmin email artıq varsa, hesablar birləşdirilmir: `?error=OAuthAccountNotLinked`. Səbəb: qeydiyyatda email təsdiqlənmir.
- `jwt` callback `token.userId`, `session` callback `session.user.id` yazır. Tipləri: `types/next-auth.d.ts`.
- Qeydiyyat: `POST /api/users/register`, şifrə `bcrypt` ilə (10). Email təkrarlanırsa 409.

`User.password` `select: false`-dir və `toJSON` onu silir. Lazım olanda `.select("+password")`.

## Yoxlama köməkçiləri

| Harada | İstifadəçi | Admin |
|---|---|---|
| `pages/api/` | `requireUser(req, res)` → id və ya 401 | `requireAdmin(req)` → 401 |
| `app/` server səhifəsi | `await getCurrentUserId()` → id və ya `null` | `isAdminRequest()` |

`util/authServer.ts` `next/headers` işlədir, ona görə yalnız `app/`-da işləyir. `util/auth.ts` `pages/api` üçündür. İkisini birləşdirmə.

Admin cookie-si `safeEqual` ilə müqayisə olunur: sabit vaxtlı müqayisə, boş sirr heç vaxt uyğun gəlmir.

## Qorunan yerlər

- `/api/users/[id]`: `requireSelf`, yalnız öz yazısı (başqası → 403). Profil yeniləyəndə email başqasındadırsa 409.
- `/api/users/password`: cari şifrə yoxlanır. GitHub/Google hesabının şifrəsi yoxdur → 400.
- `/profile/[id]`: başqasının id-si → öz profilinə yönləndirmə.
- Admin səhifəsi serverdə qorunur, API isə cookie-ni yenidən yoxlayır. **Səhifə qorunması API yoxlamasını əvəz etmir.**

## Giriş və çıxışdan sonra

`router.push(...)` ilə yanaşı `router.refresh()` çağırılır, yoxsa App Router köhnə keşlənmiş səhifəni göstərir.
`?from=cart` ilə gələn istifadəçi girişdən sonra `/cart`-a qayıdır.

## Məlum zəif yerlər

- Login və admin girişində cəhd limiti yoxdur.
- Bir admin var, `.env`-dəki adı və şifrəni bilən hər kəs admindir.