# WeYoung 2026 — Layered Type animation (bản tách riêng)

Chỉ giữ phần animation chữ của https://layered-type-vercel.vercel.app/ — đã bỏ toàn bộ editor, toolbar, hướng dẫn, export.

- `core.js` — engine: glyph, kerning, màu, chuyển động thở / nét chạy, hiệu ứng Liquid (goo), renderer canvas
- `embed.js` — web component `<layered-type>`, import `core.js`
- `index.html` — demo "WeYoung / 2026"

## Nhúng vào project khác

Copy `core.js` + `embed.js` vào cùng một thư mục (ví dụ `/public/layered-type/`), rồi:

```html
<script type="module" src="/layered-type/embed.js"></script>

<layered-type text="WeYoung|2026" replay="view"
  style="display:block;width:100%;aspect-ratio:16/9"></layered-type>
```

Phải chạy qua server (http://), không mở trực tiếp file:// vì dùng ES module.

## Thuộc tính

| Thuộc tính | Giá trị |
|---|---|
| `text` | chữ cần vẽ, `|` = xuống dòng |
| `replay` | `load` (mặc định, gõ ngay) · `view` (gõ khi cuộn tới) · `none` (hiện sẵn) |
| `loop` | số giây, gõ lại sau mỗi N giây (0 = tắt) |
| `background` | `transparent` (mặc định) · `preset` · mã màu CSS bất kỳ |
| `preset` | URL file JSON preset xuất từ editor (hoặc đặt JSON trong `<script type="application/json">` bên trong thẻ) |

JS: `el.replay()` · `el.setAttribute('text', 'NEW|TEXT')`

## Chỉnh kiểu

Toàn bộ tham số mặc định (bảng màu, 5 lớp nét, tốc độ thở, Liquid…) nằm trong `DEFAULTS` cuối `core.js`. Muốn ghi đè cho một chỗ nhúng, đặt JSON chỉ chứa các key cần đổi:

```html
<layered-type text="WeYoung|2026">
  <script type="application/json">{"seed": 12, "goo": false, "breathSpeed": 0.4}</script>
</layered-type>
```

`seed` đổi cách phối màu từng chữ; `goo: false` tắt hiệu ứng chảy (nhẹ máy hơn).
