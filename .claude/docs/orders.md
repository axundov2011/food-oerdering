# Səbət və sifariş

## Səbət (brauzer)

`redux/cartSlice.js`, `state.cart.products` içində hər sətir:
`{ key, productId, title, img, category, size, extras, price, quantity }`

- `size` indeksdir: 0, 1, 2 → `SIZES` (`Small`, `Medium`, `Large`).
- `extras`: `{ _id, text, price }` massivi.
- `key` = məhsul + ölçü + əlavələrin id-ləri. Eyni məhsul başqa ölçü və ya əlavə ilə ayrıca sətirdir.
- `quantity` ən çox `MAX_QUANTITY` (50). `setQuantity` 0 olanda sətir silinir.
- Əməliyyatlar: `addProduct`, `setQuantity`, `restore`, `reset`. Cəm: `selectTotal`.
- `redux/persistCart.js` səbəti `localStorage`-ın `cart` açarında saxlayır. Server və brauzer HTML-i eyni olsun deyə yalnız ilk render-dən sonra yüklənir (`providers.jsx`).

Səbətdəki `price` yalnız göstərmək üçündür. Sifarişdə nəzərə alınmır.

## Sifariş axını

1. `app/cart/page.jsx` (server): giriş varsa, istifadəçinin telefonunu və ünvanını oxuyur.
2. `components/cart` (client): Formik `checkoutSchema` ilə telefonu və ünvanı yoxlayır.
3. `POST /api/orders` göndərilir: `{ phoneNumber, address, items: [{ productId, size, extras: [id], quantity }] }`. **Qiymət göndərilmir.**
4. `pages/api/orders/index.js`:
   - `requireUser`, `orderSchema` ilə yoxlama
   - məhsulları bazadan oxuyur; qiymət = `prices[size]` + əlavələrin qiyməti
   - məhsul və ya əlavə tapılmasa → 400
   - `Order` yaradır, `total` serverdə hesablanır
5. Uğurlu olanda səbət `reset()` olur və `/order/[id]` açılır.

## `Order` modeli

`user`, `customer`, `phoneNumber`, `address`, `items`, `total`, `method` (həmişə `"cash"`), `status`.
`items` içində ad, ölçü, əlavələr və qiymət **kopyalanır**: menyu sonra dəyişsə də köhnə sifarişlər dəyişmir.

## Statuslar

`ORDER_STATUSES = ["Payment", "Preparing", "On the way", "Delivered"]`, `status` bu massivin indeksidir.

`PUT /api/orders/[id]` (yalnız admin) statusu bir addım irəli aparır. Admin gördüyü statusu göndərir və o, axtarış filtrinə daxildir: iki dəfə klik mərhələ atlatmır, köhnəlmiş səhifə 409 alır.

Ödəniş yalnız nağddır, amma ilk status "Payment" adlanır. Bu, məlum uyğunsuzluqdur.

## Kim nəyi görür

- `GET /api/orders`: istifadəçinin öz sifarişləri (profil, "Orders" tab-ı)
- `GET /api/orders?all=1`: hamısı, yalnız admin
- `/order/[id]`: girişsiz → login; başqasının sifarişi → 404 (yoxmuş kimi); admin hamısını görür