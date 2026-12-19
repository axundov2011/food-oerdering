---
paths:
  - "pages/api/**"
---
# API qaydaları

- Hər route `apiHandler({ GET, POST, ... })` ilə yazılır. O, `dbConnect` edir, naməlum metoda 405 verir, xətaları status koduna çevirir: `HttpError` → öz kodu, Yup/Mongoose `ValidationError` → 400, `CastError` → 400, təkrar açar (11000) → 409, qalanı → 500.
- Xəta qaytarmaq üçün `throw new HttpError(status, "mesaj")` yaz, `res.status()` ilə əl ilə cavab yazma.
- Gələn məlumat həmişə `await validate(schema, req.body)` ilə yoxlanır. O, sxemdə olmayan sahələri atır. `req.body`-ni birbaşa `Model.create()`-ə vermə.
- Giriş yoxlaması funksiyanın **ilk** sətridir: `requireAdmin(req)` və ya `await requireUser(req, res)`. Mövcud yoxlamaları silmə və zəiflətmə.
- İstifadəçi yalnız öz yazısına çatır: id-ni sessiyadan götür, brauzerin göndərdiyi id-yə etibar etmə.
- Qiyməti, cəmi və statusu brauzerdən qəbul etmə. Server onları bazadan hesablayır.
- `role`, `password` kimi sahələri profil və ya qeydiyyat sxeminə əlavə etmə: istifadəçi özünə admin hüququ verə bilər.
- Giriş xətalarında email-in olub-olmadığını bildirmə: bir ümumi mesaj.
- Şifrəni heç vaxt cavabda qaytarma (`select: false` və `toJSON` bunu təmin edir).
- Böyük body lazımdırsa, yalnız həmin route-da `export const config = { api: { bodyParser: { sizeLimit } } }`.
- Yeni sahə əlavə edəndə model, Yup sxemi və `.claude/docs/` içindəki sənəd birlikdə yenilənir.