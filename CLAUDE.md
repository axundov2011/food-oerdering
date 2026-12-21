# food-ordering (Feane)

Restoran saytı: menyu, səbət, sifariş, masa rezervasiyası, profil və admin panel.

## Texnologiyalar
- Next.js 14 (App Router), React 18. Bu versiyaları qaldırma.
- TypeScript 5 (`strict`)
- MongoDB + Mongoose, NextAuth 4, Redux Toolkit (səbət), Formik + Yup
- Tailwind CSS + SCSS modulları

## Struktur
- `app/`: səhifələr, `pages/api/`: backend (yerində qalır)
- `components/`, `models/`, `schema/`, `redux/`, `types/`, `util/`

## Əmrlər
- `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`
- `npm run seed`: real bazaya yazır, onu mən işlədirəm

## İş qaydası
- Mənə Azərbaycan dilində yaz. Mən öyrənirəm: nəyi niyə etdiyini izah et.
- İş planı: docs/NEXT_STAGES_PLAN.md. Bir dəfəyə bir mərhələ et, sonra dayan.
- Bitirəndə dev serveri dayandır, `npm run lint`, `npm run typecheck` və `npm run build` işlət.
- Mən "davam" yazmadan commit etmə. `git push` etmə.
- Planda olmayan dəyişiklik lazımdırsa, əvvəl soruş.
- `.env`-in içini oxuma və göstərmə.
- Kodu dəyişəndə aşağıdakı sənəd köhnəlirsə, onu da yenilə.

## Mövzu sənədləri: yalnız tapşırıq o mövzuya aid olanda oxu

Bu faylları hər sorğuda oxuma. Yalnız tapşırığa uyğun olanı aç.

| Tapşırıq | Fayl |
|---|---|
| Qovluq strukturu, server/client, məlumat axını | `.claude/docs/architecture.md` |
| Səbət, sifariş, qiymət, statuslar | `.claude/docs/orders.md` |
| Giriş, qeydiyyat, admin girişi, icazələr | `.claude/docs/auth.md` |
| Admin panel: məhsul, kateqoriya, footer, rezervasiya | `.claude/docs/admin.md` |

`.claude/rules/` içindəki qaydalar uyğun fayla toxunanda avtomatik yüklənir: `api-rules.md` (`pages/api/`), `component-rules.md` (`app/`, `components/`), `style-rules.md` (`*.scss`).