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

## TypeScript
- Yeni fayl yalnız `.ts` və ya `.tsx`. `any`, `@ts-ignore`, `@ts-nocheck` yazma. Tip bilinmirsə, `unknown` işlət və yoxla. `as` yalnız başqa yol olmayanda, səbəbi şərhdə.
- Ünvandakı id `getId(req)` ilə oxunur, `req.query.id` birbaşa yox: onun tipi massiv də ola bilər.
- Forma tipləri sxemdən çıxır (`InferType`), model tipləri `InferSchemaType` ilə. Əl ilə təkrar yazma.
- Modelin `toJSON` ayarını `new Schema(...)`-nın içində yox, sonra `Schema.set("toJSON", ...)` ilə ver, yoxsa sahələrin tipi itir.
- Tip yalnız kod yazılanda yoxlayır. Gələn məlumatı yenə `validate()` yoxlamalıdır.
