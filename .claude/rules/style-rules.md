---
paths:
  - "**/*.scss"
---
# Stil qaydaları

- Rənglər və yan boşluq `styles/_variables.scss`-dədir. Hər `*.module.scss` faylının birinci sətri: `@use "@/styles/variables" as *;`.
- Əsas rənglər: `$primary` (#ffbe33), `$secondary` (#222831), `$danger` (#ff0000). Hover üçün `$primary-dark`.
- Sarı (`$primary`) fonda yazı `$secondary` olsun, ağ yox: ağ yazının kontrastı 1.7:1-dir. Tünd və qırmızı fonda ağ.
- `outline: none` yazma: klaviatura fokusu `globals.css`-dəki `:focus-visible` ilə göstərilir.
- Modul faylında rəng dəyişəni yaratma və rəng kodu yazma. Yeni rəng lazımdırsa, əvvəl soruş.
- `$primary`, `$secondary`, `$danger` və `$container-padding` `tailwind.config.js` ilə eynidir: birini dəyişəndə o birini də dəyiş.
- **Mobile-first:** əsas stil telefon üçündür, böyük ekran `@media (min-width: ...)` ilə əlavə olunur. `max-width` media sorğusu yazma.
- Breakpoint-lər yalnız: 640, 768, 1024, 1280.
- Tam enli bölmənin daxili `.container`-i `padding: 0 $container-padding` alır, məzmun ekranın kənarına yapışmamalıdır.
- Telefonda basılan düymələr ən azı 44x44 px.
- Heç bir səhifə yana sürüşməməlidir. Enlər: 360, 390, 640, 768, 1024, 1440.
- Ortaq stillər: `components/ui/panel.module.scss` (yan panel və tab-lar: profil, admin) və `components/ui/table.module.scss` (cədvəl, dar ekranda kart). Birini dəyişəndə hər iki yeri yoxla.
- Kartda sütun adı `<td data-label="...">`-dən gəlir, onu unutma.
- `:hover` rəngi telefonda qalmasın deyə `@media (hover: hover)` içində yaz.
- Şriftlər `app/layout.tsx`-də yüklənir, SCSS-də `@import url(...)` yazma.
