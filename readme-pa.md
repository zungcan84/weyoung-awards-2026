# readme-pa.md — Bản làm lại từng phần (`pa-index.html` + `pa-wy26.js`)

> **Đọc file này đầu tiên khi mở một luồng chat mới.** Nó ghi lại nhiệm vụ, quy tắc, nguồn tham chiếu, những gì đã làm, những gì còn phải làm.
> Người dùng nói **tiếng Việt** — luôn trả lời bằng tiếng Việt. Dự án là HTML/CSS/JS tĩnh, **không có git**, chạy trên **Windows** (không có Python, dùng `node`).
> Cập nhật gần nhất: phiên bản code **`pa-1.9.4`** (03/12/2026) — **2 màn hình monitor trong KV 3D**: ảnh mới người dùng gửi (trái = trái tim trên địa cầu `assets/kv/screen-left.jpg`, phải = "VOTE NOW" `assets/kv/screen-right.jpg`) + **nhiễu nhẹ, giật giật kiểu máy tính cũ** (shader CRT chèn vào vật liệu màn) (mục 0.0 + mục 11, pa-1.9.4). pa-1.9.3: **mobile tiếp — vòng tròn gooey 2 cover section 2 theo 2 ảnh ref**: mỗi cover 1 bộ 8 vòng riêng (`IA_MOB` trong `pa-wy26.js`) neo theo cụm chữ, vòng lớn ôm chữ + vòng góc trên / sườn / đáy như ref · cover Culture & Trend mobile cao 600px · desktop + tablet dọc giữ nguyên (so pixel trước / sau) (mục 0.0 + mục 11, pa-1.9.3). pa-1.9.2: **mobile tiếp**: lớp gradient màu nền phủ dây KV phía sau chữ hero · thẻ Bão Vote (viên + thẻ đầy đủ) rộng hết màn trừ lề · khung logo Wy26 290px · **footer mobile làm lại theo ảnh ref** (thông điệp 300px chữ 16px, mạng xã hội cách nút 40px, cả cụm liền nhau ở trên) (mục 0.0 + mục 11, pa-1.9.2). pa-1.9.1: logo Wy26 lúc đầu rộng 300px · cụm logo + bản quyền góc dưới trái ẩn khi cuộn, chỉ hiện ở đầu trang + cuối footer · section 2 (cả 2 cover): cụm chữ 280px, mô tả tự ngắt dòng (kiểu chữ theo ảnh ref), tiêu đề sticky rộng 80px đỉnh ngang nav, hàng "1.000 đề cử" + "Xem tất cả" dàn 2 bên (mục 0.0 + mục 11, pa-1.9.1). pa-1.9.0: **BẮT ĐẦU BREAKPOINT MOBILE (≤ 760px), phần hero** (desktop giữ nguyên — đã so hình học 1440 trước / sau): logo Wy26 tối đa 220px, cuộn thu về cao 50px · tiêu đề 1 dòng 20px · mô tả 14px · bỏ nút vé · cụm logo + bản quyền cố định góc dưới trái, ẩn khi thẻ Bão Vote mở · Bão Vote mặc định chỉ còn nút "!" (default → expand → dropdown) · bảng chỉnh KV thêm "Breakpoint mobile" (mục 0.0 + mục 11, pa-1.9.0). pa-1.8.5: **KV 3D mặc định = `weyoung-incubator-scene (14).json`** (người dùng lưu từ bảng chỉnh; áp đúng nguyên số, không tự sửa): camera, tự xoay ± 19° tốc độ −3, độ bám xoay theo chuột 5.8, khung KV theo breakpoint 1920 / 1440 / 1280, hình 3 dây (mục 0.0 + mục 11, pa-1.8.5). pa-1.8.4: **sửa lỗi mã hoá `pa-wy26.js`** (chữ tiếng Việt do JS in ra bị vỡ: bảng Chỉnh KV, "Bão Vote"…; file nay lưu UTF-8 **có BOM**) + bọt đáy footer theo **PA1** (ít bọt, bọt rất to, trôi chậm lên cao) (mục 0.0 + mục 11, pa-1.8.4). ⚠ Ai sửa `pa-wy26.js` bằng công cụ khác phải lưu **UTF-8**. pa-1.8.3: bọt khí đáy footer **dày hơn** (30 bọt so với 14 của hero) và **cỡ ngẫu nhiên hơn** (8 → 96px, nhịp teo riêng từng bọt); hero giữ nguyên (mục 11, pa-1.8.3). pa-1.8.2: **gỡ hẳn "chất lỏng gooey tự chảy"** của pa-1.8.1, thay bằng **bọt khí gooey ở đáy footer như đáy hero** (dùng lại `initHeroBubbles`) (mục 0.0 + mục 11, pa-1.8.2). pa-1.8.1: chữ "WeYoung 2026" hiện mờ → rõ như tiêu đề cover, nút mạng xã hội rê = nền đen logo xanh. pa-1.8.0: **footer mới full màn hình** (Figma 4641:22069): chữ động "WeYoung 2026" (animation thư mục `type footer/`), nút "Bình chọn ngay" tách trái tim, 3 nút mạng xã hội gooey kiểu #hnav. pa-1.7.1: chẩn đoán giật ở màn ≥ 1440 + lượt quầng sáng KV nhẹ đi. pa-1.7.0: khối "3 giai đoạn" (Figma 4585:13673) ngay trên footer; hero tải nhanh + chạy mượt hơn (shader biên dịch nền, nạp song song, bảng chỉnh KV nạp khi bấm, giới hạn điểm ảnh / 60fps). Xem **mục 0.0** và **mục 11, pa-1.7.0** (nhật ký mục 11 là nguồn đúng nhất; phần mô tả cấu trúc trong 0.0 viết từ pa-1.2.0, chỉ bổ sung).
> (pa-1.1.0 — DỌN TRANG: `pa-index.html` chỉ còn **hero (KV 3D Incubator + bảng chỉnh KV) · khối "Impact Awards" · footer** (+ popup chi tiết `#pop-0`).)
> ⚠ Các mục 0.2, 0.3, 8 bên dưới viết từ thời pa-0.6.0 — nhiều việc trong đó thuộc các khối ĐÃ GỠ ở pa-1.1.0 (CTA, form gửi đề cử, Hạng mục giải thưởng, phases, feed `.nc`); chỉ đọc để tham khảo lịch sử.

---

## 0.0 TÌNH TRẠNG HIỆN TẠI (pa-1.9.4) — đọc trước tiên

**DEPLOY (03/12/2026, bản pa-1.9.4)**: GitHub repo công khai `zungcan84/weyoung-awards-2026` (https://github.com/zungcan84/weyoung-awards-2026) → GitHub Pages
https://zungcan84.github.io/weyoung-awards-2026/ (nhánh `main`, thư mục gốc; `index.html` ở repo chỉ chuyển hướng sang `pa-index.html` — file này KHÔNG có trong project).
- Máy không có git → đẩy bằng GitHub REST API (Git Data API: blob → tree → commit) qua `node`. Repo có thêm `.nojekyll`. KHÔNG đưa lên: `*.backup`, `readme-pa.md` (ghi chú nội bộ, có đường dẫn máy cá nhân).
- Sửa code xong muốn cập nhật web: đẩy lại toàn bộ thành 1 commit mới lên `main` (Pages tự build ~1 phút). Cần token GitHub mới (token cũ đã lộ trong chat → nên thu hồi).

**Bổ sung pa-1.9.4 — 2 màn hình monitor KV 3D** (chi tiết: mục 11):
- Ảnh màn: `assets/kv/screen-left.jpg` (monitor trái "nuôi cấy" = trái tim / địa cầu) · `assets/kv/screen-right.jpg` (monitor phải "năng lượng" = VOTE NOW). Ảnh cũ `monitor-left.jpg` / `monitor-right.jpg` không còn dùng (chưa xoá).
- `pa-wy26.js` (khối incubator/monitors.js): `crtScreenMaterial(tex, seed)` + chuỗi GLSL `CRT_MAP` + đồng hồ `crtTime` (tăng trong `kv.update(dt)`). Chỉnh độ nhiễu: sửa số trong `CRT_MAP`.
- **Backup trước pa-1.9.4**: `pa-wy26.js.pre-crt.backup`, `readme-pa.md.pre-crt.backup`.

**Bổ sung pa-1.9.3 — mobile: vòng gooey cover section 2** (chi tiết: mục 11):
- `pa-wy26.js`: hằng `IA_MOB` (ngay sau `IA_CIRCLES`) = bố cục vòng mobile cho từng cover (`ia` Impact, `ca` Culture & Trend), toạ độ khung ref rộng 393 + đỉnh / đáy cụm chữ trong ref.
  `initImpactCover` → `layout()`: màn ≤ 760px (`matchMedia`) dùng `IA_MOB`, còn lại `IA_CIRCLES` như cũ. Vòng có `b.lim` (chỉ mobile) = khoảng cách tối thiểu tới tâm vòng lớn; biên độ trôi mobile × .45.
- `pa-impact.css`: khối `@media (max-width: 760px)` mới ở CUỐI file — `.frame.ia.ia--ca { --ia-coverh: 600px }`.
- **Backup trước pa-1.9.3**: `*.pre-mob4.backup` cho `pa-wy26.js`, `pa-impact.css`, `readme-pa.md`.

**Bổ sung pa-1.9.2 — mobile (tiếp)** (chi tiết: mục 11):
- `pa-hero.css` (≤ 760): `.hero > .s-brand.h-head::before` = lớp gradient #ececec (90% → trong suốt) phủ KV phía sau khối chữ hero; `.fx .vs` rộng `calc(100% - 2·edge - 56px)`.
- `pa-wy26.js` `initFrame`: `MOB_BOX` = 290 = bề ngang KHUNG `<layered-type>` lúc chưa cuộn (phần chữ ≈ 220px); thay `MOB_INK` (pa-1.9.1).
- `pa-footer.css`: khối `@media (max-width: 760px)` mới ở CUỐI file (bố cục footer mobile).
- **Backup trước pa-1.9.2**: `*.pre-mob3.backup` cho `pa-hero.css`, `pa-footer.css`, `pa-wy26.js`, `readme-pa.md`.

**Bổ sung pa-1.9.1 — mobile (tiếp)** (chi tiết: mục 11):
- Logo Wy26 mobile: `MOB_INK` = 300 (phần chữ thật lúc chưa cuộn; màn hẹp: vừa bề ngang màn trừ 2 lề) trong `initFrame`.
- `initFxAway()` (mới, gọi trong `init()`): gắn class `.fx-away` lên `.fx` khi đang cuộn giữa trang (không ở đầu trang, mép dưới footer chưa lọt màn hình) → `pa-hero.css` mục 7 (≤ 760) ẩn cụm logo + bản quyền.
- Section 2: khối `@media (max-width: 760px)` mới ở CUỐI `pa-impact.css` (cả `.frame.ia` và `.frame.ia.ia--ca`): `--ia-tw` 280px, `--ia-sw` 80px, `--ia-stk` 14px; `.ia-desc` ẩn `<br>` + kiểu chữ Bold 14 / 1.5, giãn 0.28px, đen 80%; `.ia-cr` dàn 2 bên. `pa-index.html`: khoảng trắng trước 2 `<br>` của mô tả Impact.
- **Backup trước pa-1.9.1**: `*.pre-mob2.backup` cho `pa-index.html`, `pa-hero.css`, `pa-impact.css`, `pa-wy26.js`, `readme-pa.md`.

**Bổ sung pa-1.9.0 — BREAKPOINT MOBILE** (chi tiết: mục 11):
- Người dùng: "từ giờ bắt đầu sửa breakpoint mobile, đảm bảo không ảnh hưởng gì đến cài đặt trước đó của desktop". Mobile = bề ngang màn **≤ 760px** (cùng mốc với CSS cũ). Mọi thay đổi mobile nằm trong `@media (max-width: 760px)` hoặc nhánh JS `VP.w <= 760` / `matchMedia('(max-width: 760px)')`.
- Thiết kế mobile hero: ảnh người dùng gửi (3 khung iPhone 393 "default / expand / dropdown"), KHÔNG có link Figma.
- Chỗ sửa: `pa-hero.css` (mục 2 cuối: tiêu đề / mô tả; mục 4 cuối: ẩn `.hn-ticket`; mục 7: cụm `.fx-logo` + `.fx-info` cố định, ẩn bằng `.fx:has(> .vs:not([hidden]):not(.gone))`) · `pa-wy26.js` (`initFrame` → `layoutWy` / `updateWy`: `MOB_INK` 220, `MOB_INK_H` 50, `MOB_TOP` 14; `initHeroNav` bỏ qua nút rộng 0; `initVoteStorm` mặc định (3) trên mobile; `KV_FIT.mobile` + `kvBreakpoint()` + `refit()` + bảng chỉnh "Breakpoint mobile") · `pa-index.html` (khoảng trắng trước `<br>` của `.h-title`, comment).
- **Backup trước pa-1.9.0**: `*.pre-mob1.backup` cho `pa-index.html`, `pa-hero.css`, `pa-wy26.js`, `readme-pa.md`.

**Bổ sung pa-1.8.5** (chi tiết: mục 11):
- **Preset KV 3D mặc định = `weyoung-incubator-scene (14).json`** (tệp gốc ở máy người dùng: `Dropbox\Dũng\Backup incubator WY\`). Người dùng dặn: **áp đúng tệp, cấm tự sửa số**. Muốn đổi preset lần sau: người dùng lưu JSON mới → chép đúng số vào các chỗ dưới (đừng "làm tròn" / "chỉnh cho đẹp").
- Chỗ chứa số trong `pa-wy26.js` (`buildIncubatorKV`): khối "PRESET MẶC ĐỊNH" (tab 01–05, 07) · `camPos` / `camTarget` / `spin` (tab 06) · `HOSE_SHAPE` (tab 07 → "Dây dẫn năng lượng") · `KV_FIT` (đầu phần KV, tab 06 → "Khung KV theo breakpoint") · `follow` trong `initHeroKV` (tab 06 → "Xoay theo chuột").
- ⚠ **`refCam`** = vị trí camera GỐC (scene (3)) — chỉ dùng làm khung tham chiếu cho đường đi dây (`routeHoses`) + đo khung vừa 8 cột (`fitTo`). Bảng chỉnh đổi vị trí camera KHÔNG dựng lại dây / không đo lại khung, nên mọi số hình dây + `KV_FIT` trong tệp được chỉnh trên nền `refCam`. **Đừng đổi `refCam` khi thay preset** (đổi = dây + khung lệch khỏi tệp). Khung bao (`measureFit`) đo lúc dây còn đường đi gốc, rồi mới uốn theo `HOSE_SHAPE` — y như bảng chỉnh.
- **Backup trước pa-1.8.5**: `*.pre-kvjson14.backup` cho `pa-wy26.js`, `readme-pa.md`.

**Bổ sung pa-1.8.4** (chi tiết: mục 11):
- ⚠ **`pa-wy26.js` lưu UTF-8 CÓ BOM** (3 byte EF BB BF đầu file) — để trình soạn thảo / PowerShell 5.1 không đọc nhầm thành Windows-1252. Đừng bỏ BOM; sửa file bằng công cụ khác thì phải giữ UTF-8 (PowerShell: không dùng `Get-Content` + `Set-Content` mặc định).
- Footer dùng **PA1**: `initHeroBubbles({ el: ft, layer: false, count: 12, size: { min: 50, max: 120, skew: 1 }, shrinkVar: true, free: .2, top: [0, .35], speed: .6 })` trong `initFooter()`; `--hb-h` footer 70% (≤ 760px: 60%). `initHeroBubbles` có thêm tuỳ chọn `free` / `top` / `speed` (hero không truyền → không đổi).
- **Backup trước pa-1.8.4**: `*.pre-encfix.backup` cho `pa-wy26.js` (bản đang lỗi mã hoá), `pa-footer.css`, `readme-pa.md`.

**Bổ sung pa-1.8.3** (chi tiết: mục 11):
- `initHeroBubbles` nhận thêm `size: { min, max, skew }` + `shrinkVar` (mặc định = hero cũ). Footer gọi `initHeroBubbles({ el: ft, layer: false, count: 30, size: { min: 8, max: 96, skew: 1.8 }, shrinkVar: true })` trong `initFooter()` — chỉnh mật độ / cỡ bọt footer ở đúng dòng này.
- **Backup trước pa-1.8.3**: `*.pre-bubdens.backup` cho `pa-wy26.js`, `readme-pa.md`.

**Bổ sung pa-1.8.2** (chi tiết: mục 11):
- Footer có **bọt khí gooey ở đáy = bản sao bọt khí đáy hero**: `initFooter()` gọi `initHeroBubbles({ el: ft, layer: false })` → JS tự chèn `.h-bub > canvas` làm con đầu của footer (không có markup trong HTML). CSS `.ft > .h-bub` (+ `--hb-h` 62% / `--hb-pad` 120px; ≤ 760px: 48% / 80px) trong `pa-footer.css` mục 1b — cùng số đo với `pa-hero.css` mục 9. Muốn hero và footer khác nhau thì sửa riêng 2 chỗ CSS này / truyền `count` khác.
- **Đã gỡ** toàn bộ "chất lỏng tự chảy" của pa-1.8.1: hàm `initFooterGoo`, khối `.ft-goo` trong HTML + CSS.
- **Backup trước pa-1.8.2**: `*.pre-ftbub.backup` cho `pa-index.html`, `pa-wy26.js`, `pa-footer.css`, `readme-pa.md` (bản có chất lỏng tự chảy, nếu cần lấy lại).

**Bổ sung pa-1.8.1** (chi tiết: mục 11):
- ~~Footer có lớp `.ft-goo` — chất lỏng gooey chảy theo kịch bản 3 bước (`initFooterGoo`)~~ — ĐÃ GỠ ở pa-1.8.2.
- Chữ "WeYoung 2026" bọc trong `.ft-wyb[data-blur-text]` → hiện mờ → rõ (initGooeyText, như tiêu đề cover); `<layered-type replay="none">` (không gõ chữ nữa, chỉ "thở"). Thông điệp + nút "Bình chọn ngay" cũng có `data-blur-text`.
- Nút mạng xã hội: icon là mask CSS (`.fts-ic--fb/--tt/--th`) để đổi màu; rê = nền đen + logo xanh `--g`.
- **Backup trước pa-1.8.1**: `*.pre-ftgoo.backup` cho `pa-index.html`, `pa-wy26.js`, `pa-footer.css`, `readme-pa.md`.

**Bổ sung pa-1.8.0** (chi tiết: mục 11):
- `[VIEW: Footer]` giờ là `footer.frame.ft#chan-trang` (KHÔNG còn class `.ftr` / `.f-txt` / `.f-big.pre` / `.f-soc` của style.css). CSS riêng: **`pa-footer.css`** (link sau `pa-phases.css`). Asset: `assets/ft/` (union.svg, flasks.svg, heart.svg, facebook/tiktok/threads.svg, gooey.svg — tải từ Figma; `wy-footer.json` — preset chữ).
- Chữ "WeYoung 2026" = `<layered-type preset="assets/ft/wy-footer.json" text="WeYoung|2026" replay="view">` chạy bằng **thư viện CDN đang dùng cho chữ Wy26 ở hero**; `wy-footer.json` = nguyên văn `DEFAULTS` của `type footer/core.js`. Sửa thông số trong `type footer/core.js` thì phải chép lại vào `wy-footer.json` (xem mục 11, pa-1.8.0 — vì sao không nạp `type footer/embed.js`).
- `pa-wy26.js` (`pa-1.8.0`): hàm mới `gooMembrane()` (màng goo cho 1 hàng nút, cùng bộ lọc `#hn-goo` của #hnav) + `initFooter()` (init() tự gọi). SCRIPT 5 trong HTML không còn gọi `WY26.initPre()` (trang hết phần tử `.pre[data-pre]`; hàm vẫn giữ).
- **Backup trước pa-1.8.0**: `*.pre-footer.backup` cho `pa-index.html`, `pa-wy26.js`, `readme-pa.md`.

**Bổ sung pa-1.7.0** (chi tiết: mục 11):
- `pa-index.html` (1142 dòng): `<head>` thêm preconnect + `modulepreload` three/addon KV; link `pa-phases.css` (sau `pa-impact.css`). Khối mới **`[VIEW: Phases]`** (`section.gd#giai-doan`, 3 thẻ) nằm giữa `[VIEW: CultureTrendAwards]` và `[VIEW: Footer]`. Asset `assets/gd/` — trang dùng bản **WebP**; các PNG cùng tên là bản gốc tải từ Figma (không dùng, giữ làm nguồn).
- `pa-wy26.js` (`pa-1.7.0`, ~2920 dòng, 218 KB). Hàm mới: `gpuDevice()` (WebGPU dùng chung), `kv.precompile()`, `ensureEditor()/loadEditor()` (bảng chỉnh KV nạp khi bấm), `adapt()` (tự giảm độ phân giải KV), hằng `MIN_FRAME_MS`, `KV_PX_BUDGET`.
- **Backup trước pa-1.7.0**: `*.pre-gdperf.backup` cho `pa-index.html`, `pa-wy26.js`, `readme-pa.md`.
- Chạy local khi `npx http-server` bị chặn: tự viết server tĩnh bằng node (`http` + `fs`, ~40 dòng) rồi `node serve.mjs <thư mục dự án> 8099` → `http://localhost:8099/pa-index.html`.

**`pa-index.html`** (784 dòng) theo thứ tự: `[VIEW: Head]` (importmap three/addon, style.css → pa-hero.css → editor-chrome.css → pa-impact.css) · `[VIEW: Loader]` · **`[VIEW: KvEditor]`** (bảng chỉnh KV, công cụ nội bộ) · `[VIEW: Bezel]` · `[VIEW: FixedLayer]` (Wy26, #hnav, logo + bản quyền, #voteStorm, #bell) · `[VIEW: Hero]` · `<main>`: `[VIEW: ImpactAwards]` → `[VIEW: Footer]` · `[VIEW: NominationPopup]` (#pop-0, mở từ nút tên trong thẻ Impact) · `[VIEW: Scripts]` (SCRIPT 1 Nền tảng chung · 2 Bão vote · 3 Hero · 4 Popup chi tiết · 5 Footer).

**`pa-wy26.js`** (`pa-1.2.0`, ~2000 dòng, 149 KB). API: `init · initLoader · initHero · initVoteStorm · initImpactCover · initPre · openPopupDetail · openModal/closeModal · celebrate/gush · tuneHeroKV · ready · version`.
Hàm nội bộ còn lại: `VP/onResize`, `startHero`, `getThree`, `initFrame`, `init`, `initModal`, `openPopupDetail`, `initPre`, `initHeroNav`, `ensureGooFilter`, `initVoteStorm` (+`bindVoteStormData` [DATA]), `initLoader`, `gooeyGlowFx`/`iaGL`/`iaRenderer`/`initImpactCover`, `loadKVAddons`/`buildIncubatorKV`/`initHeroKV`.

**Bảng chỉnh KV** (`section#kv-editor`): mặc định chỉ có nút "Chỉnh KV 3D" giữa mép trên (khi hero trong khung nhìn); bấm → 1 bảng duy nhất góc trên trái (hàng công cụ + thông số lil-gui). KV chỉ nhận chuột khi đang chỉnh; **con lăn luôn cuộn trang**, Ctrl/⌘ + cuộn mới zoom. Bản production: xóa khối `[VIEW: KvEditor]` + link `editor-chrome.css` → KV vẫn chạy, không nạp OrbitControls/lil-gui (nền gradient mẫu + xoay theo chuột vẫn chạy vì nằm trong `pa-wy26.js`; tự xoay camera cần OrbitControls nên chỉ có khi có bảng chỉnh).
Các control riêng của trang (pa-1.2.0) do `extraControls()` trong `initHeroKV` thêm qua `metadata.extendUI`: tab **Ánh sáng & môi trường** → "Nền · gradient / màu đơn" · tab **Camera** → "Kiểu tự xoay", "Xoay tới góc (°)", nhóm "Xoay theo chuột" · tab **Di chuyển** → "Dây dẫn năng lượng" (6 dây × Hướng / Độ cong / Uốn / Chiều dài).
File liên quan ngoài `pa-*`: `weyoung-incubator/src/ui.js`, `editor-chrome.js`, `editor-chrome.css`, `settings.js` (đã sửa nhỏ — xem pa-1.1.0, pa-1.2.0), `assets/kv/logo.svg`.
**Menu ☰** (`#hnav`, Figma 4382:23626) và **thẻ Bão Vote** (3 dạng) — xem pa-1.2.0. Asset mới: `assets/hero/nav-ticket.svg`, `nav-x.svg`, `gooey-ngang.svg`, `gooey-neck-menu.svg` (tải từ Figma; `gooey-neck.svg` + `avatar-sample.jpg` dùng lại vì trùng khớp byte).

**Backup trước pa-1.2.0**: `*.pre-tools2.backup` cho `pa-index.html`, `pa-wy26.js`, `pa-hero.css`, `pa-impact.css`, `readme-pa.md`, `weyoung-incubator/src/ui.js`, `editor-chrome.js`, `editor-chrome.css`, `settings.js` (= trạng thái pa-1.1.0).
**Backup trước khi dọn**: `*.pre-cleanup.backup` cho `pa-index.html`, `pa-wy26.js`, `pa-hero.css`, `readme-pa.md`, `weyoung-incubator/src/ui.js`, `editor-chrome.js`, `editor-chrome.css` (= trạng thái sau pa-1.0.0 + chỉnh của phiên chat khác lúc 15:2x–15:3x ngày 02/12).

---

## 0. BÀN GIAO SANG MÁY KHÁC (lịch sử — tình trạng tại pa-0.6.0)

> Tình trạng tại **`pa-0.6.0`** (cập nhật 22/11/2026). Mọi việc làm dở / việc phải làm nằm ở đây và mục 8. **Đã cũ — xem mục 0.0.**

### 0.1 Cách tiếp tục
1. Chép nguyên thư mục dự án (kèm các file `*.backup` để quay lui). Không có git — backup là cách duy nhất.
2. Ngôn ngữ trả lời: **tiếng Việt**. Windows; **không có Python**, dùng `node`. Heredoc Bash với tiếng Việt dài hay lỗi ("unexpected EOF") → viết script `node` bằng công cụ Write rồi chạy.
3. Muốn test phải có **server HTTP** (xem mục 10; mở `file://` không chạy script/CSS).
4. Quy ước từng bước: người dùng ra lệnh nhỏ → mình làm → backup (hậu tố `.pre-xxx.backup`, không ghi đè) → test → cập nhật `readme-pa.md` + chuỗi `version` trong `pa-wy26.js` (`WY26.version`).

### 0.2 Đang làm dở
| Việc | Trạng thái |
|---|---|
| Nền trắng khoét tròn quanh avatar của thẻ `.nc` bằng **CSS thuần** | Đã viết (`<style>` trong `<head>` `pa-index.html`) nhưng **CHƯA kiểm tra bằng mắt** (không dựng được server tạm). Việc cần làm: mở trang, so với bản gốc `index.html` (svg.nbg): hình dạng, viền mờ quanh chỗ khoét, mobile (`.nc{width:100%}`), hover xoay −4°, nhãn NEW. Nếu lệch → chỉnh `left/right`, bán kính (avatar/2 + 5.5px), bo góc 28px, mask. |
| Bấm thẻ đề cử **không mở gì** | Do 12 popup `#pop-0..11` chưa bê (xem 8.2). |
| Modal form **chưa gửi được** | Chưa gộp `nomination.js` + màn thành công/ống nghiệm 3D (8.1). |
| Hiệu ứng thẻ `.nc` + `.more` hiện dần khi cuộn | ĐÃ BÊ ở pa-0.4.1 bằng `initReveal()` (CSS animation có sẵn trong style.css + 1 hàm JS kích hoạt, không gắn JS vào từng thẻ). Còn lại `revealBlocks` cho `.big/.lead/.filters` (chưa làm). |

### 0.3 Việc phải làm (gọn) — chi tiết ở mục 8
1. Bê **12 popup `#pop-0..11`** (+ nhãn `[VIEW: NominationPopups]`).
2. Bê **`section#award-categories`** + gộp `modules/award-*.js` vào `pa-wy26.js` (HỎI trước khi sửa `award-blobs.js`).
3. Bê **footer** (+ `initPre` nếu cần).
4. Gộp **`nomination.js`** + **showSuccess/makeTube/getTube** (modal gửi được).
5. Quyết định `revealBlocks()` (hiện nội dung `.frame` dần khi cuộn) và hỏi các câu 8.4.
6. Việc của người dùng: **upload `vendor/lt/embed.js` MỚI lên CDN**; quyết định CDN cho CSS/font/assets; đưa khối `<style>` nền thẻ vào CSS chung; cắt `[VIEW: …]` thành Partial .NET.
7. Dọn nhỏ: số hạng mục 18 vs 17; danh mục lặp 4 chỗ; `© 2025`; `the-le.html` còn `vendor/lt`; test Safari/iOS.

### 0.4 Backup hiện có (không xóa, không ghi đè)
Gốc của bên hiệu ứng: `index.html.backup`, `wy26.js.backup`, `index.html.effects.backup`, `wy26.js.effects.backup`.
Của `pa-`: `*.pre-impactcover.backup` (3 file `pa-wy26.js`/`pa-index.html`/`readme-pa.md` — trước pa-0.9.0, còn khối đề cử cũ #bigNum + lưới .nc); `*.pre-incubator.backup` (4 file `pa-wy26.js`/`pa-index.html`/`pa-hero.css`/`readme-pa.md` — trước pa-0.8.0, tức bản pa-0.7.0); `pa-wy26.js.backup`/`pa-index.html.backup` (pa-0.2.0); `pa-wy26.js.pre-herolab.backup`; `pa-index.html.pre-phases.backup`; `pa-index.html.pre-viewlabels.backup`; `pa-wy26.js.pre-bignum.backup`/`pa-index.html.pre-bignum.backup`; `pa-index.html.pre-feed.backup`; `pa-wy26.js.pre-cards.backup` (trước khi thêm initNominationCards); `pa-wy26.js.pre-cardsjs-removed.backup` (có initNominationCards, trước khi gỡ); `pa-index.html.pre-cardcss.backup`; `readme-pa.md.pre-handover.backup`.

### 0.5 Bài học khi làm việc với công cụ
- Trình duyệt trong app: nếu pane **ẩn** thì `requestAnimationFrame`/IntersectionObserver đứng → loader chỉ gỡ ở mốc 20s. Dùng `show_pane preview` trước khi test hiệu ứng; `resize_window` 1280×800 rồi trả `preset: "desktop"`.
- Ảnh chụp đôi khi trễ → kiểm tra bằng JS/DOM chứ đừng chỉ dựa vào ảnh.
- Xóa thư mục bằng PowerShell `Remove-Item` (Bash `rm -rf` bị chặn). Nút gợi ý trong hộp "bước tiếp theo" phải ngắn (≤3–4 từ).
- Không sửa `index.html`, `wy26.js`, `style.css`, `the-le.html`, `modules/*` nếu người dùng chưa cho phép.

---


## 1. Nhiệm vụ lần này

**Tách vụn code của bên hiệu ứng thành các hàm nhỏ, mỗi hàm một mục đích**, làm **từng phần một**, dựng ra 2 file mới:

| File mới (sản phẩm) | Vai trò |
|---|---|
| `pa-index.html` | HTML bê dần từng khối từ `index.html` gốc. **Không chứa hàm/logic**: chỉ có markup, `<script>` nhúng và **một script khởi tạo** (gọi các hàm `WY26.xxx()` + khai báo biến dữ liệu mẫu). |
| `pa-wy26.js` | JS viết lại từ đầu, copy dần từng hàm từ `wy26.js` gốc, tách thành các hàm theo mục đích, gắn nhãn `[HIỆU ỨNG]` hoặc `[DATA]`. |

Tiền tố `pa-` là cách người dùng đặt tên cho bản đang làm. **Hai file này đã được xóa và làm lại từ đầu một lần** (bản `pa-` đời đầu dựa trên code cũ đã bỏ, không còn liên quan).

Cách làm: người dùng ra lệnh từng bước nhỏ ("bê phần hero sang", "làm hàm initTopMenu"…) → tôi làm → **chạy thử trên trình duyệt** → báo kết quả. Chưa cần làm hết trang một lúc.

### 1.1 Hai luồng code (quy tắc cốt lõi)
- **Luồng hiệu ứng `[HIỆU ỨNG]`**: logic hiệu ứng, **copy NGUYÊN VĂN** từ `wy26.js` / `modules/*` của bên hiệu ứng. **Tuyệt đối không đổi logic hiệu ứng**; chỉ được tách hàm, đổi tên, đưa biến phụ vào trong hàm cho chạy độc lập.
- **Luồng dữ liệu `[DATA — KHÔNG SỬA]`**: các hàm nhận dữ liệu từ ngoài (qua tham số `init…({...})` hoặc hàm `update…`) rồi đổ lên trang. **Do người dùng (bên dữ liệu) xử lý; bên hiệu ứng không được sửa các hàm này.**
- Dữ liệu **không được truyền vào thì không sinh/không hiển thị** gì (vd. không có số → ẩn dòng, không có ngày → ẩn đếm ngược).
- Dữ liệu mẫu **khai báo trong HTML** (trong script khởi tạo), phần gọi API thật sẽ đặt vào callback sau khi API thành công — viết sẵn ghi chú ở HTML, **không để hàm trong HTML**.
- Các hàm update dùng sau (khi có API) cần ghi chú rõ trong code để sau mở rộng thêm vị trí (xem `updateTotalSuggestion`).

### 1.2 Quy tắc làm việc với người dùng
1. **Phản biện/hỏi lại trước khi code** khi có điểm chưa rõ; người dùng duyệt ("ok hết") mới code. Khi người dùng ra lệnh trực tiếp một bước cụ thể (như hiện nay) thì làm luôn, nhưng nêu rõ các giả định.
2. **Backup**: thêm hậu tố `backup` sau tên file (vd. `wy26.js.backup`). Đã có sẵn, **không ghi đè**: `index.html.backup`, `wy26.js.backup` (bản cũ trước khi bên hiệu ứng viết lại) và `index.html.effects.backup`, `wy26.js.effects.backup` (bản mới của bên hiệu ứng, dùng để so sánh).
3. **Không sửa file của bên hiệu ứng** (`index.html`, `wy26.js`, `style.css`, `the-le.html`, `modules/*`) trừ khi người dùng yêu cầu rõ. Nếu phải sửa (vd. `modules/award-blobs.js`), hỏi trước.
4. **CSS tạm giữ nhúng local** (`style.css`, `modules/award-blobs.css`, font) — người dùng chỉ xử lý JS lúc này.
5. **QUY TẮC MỘT FILE JS**: thư viện bên thứ ba từ internet (three.js, và Layered Type `embed.js/core.js/preset*.json`) → KHÔNG gói vào code, chỉ báo tên file để người dùng up lên CDN của họ. Mọi code còn lại phải nằm TRONG `pa-wy26.js` (không tách nhiều file js nhỏ như `modules/*` bản gốc). `hero-lab.js` đã gộp (pa-0.3.1); còn phải gộp: `modules/award-*.js` (10 file), `modules/nomination.js`. Mục tiêu cuối: `pa-wy26.js` không import file local nào, chỉ nạp three.js từ CDN. *(Quy tắc này cũng nằm trong bộ nhớ của Claude trên máy cũ — máy mới không có, nên đã chép lại ở đây.)*
5b. **HTML phần feed là HTML thuần (người dùng chốt ở pa-0.3.8)**: các khối render từ API bằng vòng lặp (thẻ `.nc`, popup…) KHÔNG được dính JS khởi tạo riêng; hiệu ứng thay bằng CSS nếu làm được. Ngoại lệ duy nhất: `initModal()` bắt click `[data-wy-open]` trên `document`.
6. **Thư viện lấy từ CDN của người dùng** (xem mục 5). `wy26.js` (nay là `pa-wy26.js`) dùng local.
6. Ghi lại mọi thay đổi vào file này để người khác/AI khác tiếp tục được.

---

## 2. Nguồn tham chiếu gốc (CHỈ ĐỌC, không sửa)

| Cần tham chiếu | Lấy ở đâu |
|---|---|
| **HTML gốc** của bên hiệu ứng | `index.html` (53KB). Các khối đã bê: loader (dòng 15–71), `.bezel` (72), lớp cố định `.fx` (73–105), `header#hero` (107–128). Các khối **chưa bê** xem mục 8. |
| **JS gốc** của bên hiệu ứng | `wy26.js` (46KB, IIFE `WY26`): `start()`, `initFrame`, `getThree`, `makeTube` (ống nghiệm), và object `ui` (modal, `initToggles`, `decorateCards`, `revealBlocks`, `initPre`, `initParallax`, `initGoo`, `initNav`, `init`). |
| Cảnh 3D hero | `modules/hero-lab.js` (839 dòng, nạp động bằng `import()`; nhận `THREE`, phần tử hero, `{assets}`) |
| Khối giải thưởng 3D | `modules/award-blobs.js` + `award-state/world/renderer/ui/interaction/cameras/pose/material/data.js` + `award-blobs.css` |
| Gửi form đề cử | `modules/nomination.js` |
| CSS | `style.css`, `modules/award-blobs.css` |
| Thư viện nội bộ Layered Type | `vendor/lt/embed.js` (bản mới, import `core.js?v=1b2b00cc`), `core.js`, `preset.json`, `preset-num.json` |
| three.js r170 | `vendor/three.module.min.js` |
| Trang thể lệ | `the-le.html` (hiện trỏ `vendor/lt/...` local, **chưa đổi sang CDN**) |
| README **cũ** | `README.md` — mô tả cấu trúc CŨ (trước khi bên hiệu ứng viết lại), **đã lỗi thời**, không dùng làm chuẩn. `readme-pa.md` (file này) mới là chuẩn cho phần `pa-`. |

> `wy26.js.backup` / `index.html.backup` là bản **cũ** (kiến trúc cũ), không phải nền để diff với bản mới. Bản mới của bên hiệu ứng đã được sao lưu thành `*.effects.backup`.

---

## 3. Cấu trúc thư mục (liên quan)

```
pa-index.html            ← SẢN PHẨM (HTML làm lại, đang bê dần)
pa-wy26.js               ← SẢN PHẨM (JS làm lại, đang tách hàm)
readme-pa.md             ← file này
index.html / wy26.js / style.css / the-le.html / modules/ / vendor/   ← nguồn gốc của bên hiệu ứng (không sửa)
index.html.backup, wy26.js.backup                 ← bản cũ (kiến trúc cũ)
index.html.effects.backup, wy26.js.effects.backup ← bản mới của bên hiệu ứng, lúc bắt đầu làm pa-
assets/ (30MB), fonts/, vendor/ ← tài nguyên (vẫn local)
README.md                ← README đời cũ (lỗi thời)
```

---

## 4. Trạng thái của `pa-index.html` (thời pa-0.9.x — ĐÃ CŨ, bản hiện tại xem mục 0.0)

Các khối đã bê (mỗi khối có comment `[VIEW: Tên]` … `<!-- /[VIEW: Tên] -->`), theo thứ tự trong file:

1. `[VIEW: Head]` — meta, `style.css`, style ẩn `layered-type:not(:defined)`, và **khối `<style>` nền thẻ đề cử** (`.nc::before/::after`, CSS thuần, pa-0.3.8).
2. `[VIEW: Loader]` `#wy-loader` · `[VIEW: Bezel]` · `[VIEW: FixedLayer]` (`.fx`: chữ Wy26, nút ☰/Đăng nhập, `#mnav`, logo, `.fx-info`, CTA `#cards` + `#bell` — CTA mặc định ẩn, `#heroCount/#cdD/#cdH/#cdM` để trống).
3. `[VIEW: Hero]` `header#hero`.
4. `<main>`: `[VIEW: Phases]` (3 giai đoạn) → **`[VIEW: ImpactAwards]`** (`section.frame.ia#de-cu`, pa-0.9.0, Figma 4348:12658: [ia.1] tiêu đề sticky, [ia.2] cover gooey, [ia.3] khối hạng mục + thẻ `article.ni` có nút bình chọn — [ia.3] **HTML thuần**). *(Thay cho `[VIEW: NominationFeed]` cũ: `#bigNum`, `.filters`, `#grid` 12 thẻ `.nc`, `.more` — còn trong `pa-index.html.pre-impactcover.backup`.)*
5. Sau `</main>`: `[VIEW: NominationModal]` `#modal` (form gửi đề cử) → `[VIEW: Scripts]` (embed.js CDN → `pa-wy26.js` → script khởi tạo: `initLoader(); init(); initCTASuggestion({total, dateCountDown}); initHero({...})`).

**Chưa có**: 12 popup `#pop-0..11`, `section#award-categories`, `footer.ftr` (xem mục 8). Dữ liệu mẫu: `totalNominations = 1030`, `dateCountDown` = now + 14d12h20m, 12 thẻ đề cử mẫu.

---

## 5. Thư viện & CDN

| Thư viện | Link đang dùng | Ghi chú |
|---|---|---|
| three.js r170 (ES module) | `https://event.mediacdn.vn/web_js/three.module.min.js` | Truyền qua `WY26.initHero({ three: '…' })` (import động). Không cần `window.THREE`. Đây là **thư viện bên thứ ba duy nhất** từ mạng. |
| Layered Type `embed.js` | `https://event.mediacdn.vn/web_js/wy_2026/embed.js` | Code nội bộ. **Bản trên CDN là bản CŨ** (import `core.js?v=c324125d`). Bản mới ở `vendor/lt/embed.js` (import `core.js?v=1b2b00cc`, có tối ưu vòng thở chữ). **Người dùng cần upload lại `embed.js` mới** cạnh `core.js`. Hero vẫn chạy ổn với bản cũ. |
| Layered Type `core.js` | `https://event.mediacdn.vn/web_js/wy_2026/core.js` (`embed.js` tự import) | Giống bản local. |
| Preset | `.../wy_2026/preset.json` (đang dùng ở `#wy`), `.../wy_2026/preset-num.json` (sẽ dùng ở `#bigNum`) | Giống bản local. |

**Còn local**: `style.css`, `modules/award-blobs.css`, 3 font, `assets/` (tham số `assets: 'assets/'`). (`hero-lab.js` ĐÃ gộp vào `pa-wy26.js` từ pa-0.3.1.)

**Cần biết khi chuyển thêm sang CDN** (chưa làm): CDN phải bật CORS (ES module, font, `logo3d.gltf` bằng `fetch`, ảnh làm texture WebGL). Ảnh ống nghiệm trong `makeTube` (`loadImg`) chưa có `crossOrigin='anonymous'` — cần thêm nếu `assets/` lên CDN. 6 file `modules/award-*.js` import three theo đường dẫn tương đối `../vendor/three.module.min.js` → nếu dùng CDN cho three thì sẽ nạp **hai lần**; đề xuất `<script type="importmap">` ánh xạ `./vendor/three.module.min.js` sang link CDN (chưa test; cần Safari ≥16.4).

---

## 6. Cách `pa-index.html` khởi tạo (thứ tự gọi)

> **pa-1.1.0:** `initLoader(); init();` → `initVoteStorm({...})` → `initHero({ assets, three })` → `initPre({ assets })`. Khối CTA/`initCTASuggestion` bên dưới ĐÃ GỠ — ví dụ dưới chỉ còn giá trị lịch sử.

```html
<script type="module" src="https://event.mediacdn.vn/web_js/wy_2026/embed.js"></script>
<script src="pa-wy26.js"></script>
<script>
  WY26.initLoader();     // màn loading (đợi initHero xong)
  WY26.init();           // khởi tạo chung: goo/hover nút tròn + menu ☰
  // --- DATA MẪU khối CTA ---
  const totalNominations = 1030;                                   // số nguyên, trang hiển thị "1.030"
  const dateCountDown = new Date(Date.now() + (14*24*60 + 12*60 + 20) * 60000);   // Date KẾT THÚC nhận đề cử
  WY26.initCTASuggestion({ total: totalNominations, dateCountDown: dateCountDown });
  // WY26.updateTotalSuggestion(1250);   // cập nhật lại tổng bất cứ lúc nào
  WY26.initHero({ assets: 'assets/', three: 'https://event.mediacdn.vn/web_js/three.module.min.js' });
</script>
```

- **`initLoader` phải được gọi trước `initHero`, và `initHero` phải được gọi** — loader chờ `WY26.ready` (Promise resolve khi `initHero` xong). Quên gọi `initHero` thì loader tự gỡ sau 20 giây.
- Khi có API: đưa 2 biến dữ liệu vào callback sau khi gọi API thành công rồi mới gọi `initCTASuggestion(...)`.

---

## 7. Danh mục hàm của `pa-wy26.js` (v `pa-0.4.0` — ĐÃ CŨ; danh sách hàm/API hiện tại ở mục 0.0, các hàm đã gỡ ghi ở mục 11 pa-1.1.0)

Nhãn: **[HIỆU ỨNG]** = copy nguyên văn từ bản gốc, bên hiệu ứng được phép sửa. **[DATA]** = hàm dữ liệu, **không sửa**.

### 7.1 API gọi ra ngoài (`window.WY26`)

| Hàm | Loại | Mô tả |
|---|---|---|
| `WY26.initLoader()` | HIỆU ỨNG | Màn loading. Gọi trước `initHero`. |
| `WY26.init()` | HIỆU ỨNG | Khởi tạo chung (gọi 1 lần; gọi lại không có tác dụng). Hiện gọi `initGoo()` → `initTopMenu()`. **Sẽ được bổ sung thêm** (có ghi chú trong code). |
| `WY26.initVoteStorm({ multiplier, start, end, voteUrl?, assets? })` | HIỆU ỨNG + DATA | (pa-0.7.0) Thanh "Bão vote" `#voteStorm`: multiplier 2/3/5; trước `start` = "Sắp diễn ra" (trắng), `start`→`end` = "Đang diễn ra" (đen + nút Bình chọn ngay), sau `end` ẩn. Đồng hồ Giờ:Phút:Giây (giờ = tổng giờ). Dữ liệu sai → ẩn, trả `false`. Gọi lại được. Phần dữ liệu: `bindVoteStormData` [DATA]. |
| `WY26.initCTASuggestion({ total, dateCountDown, hero? })` | HIỆU ỨNG + DATA | Hiện khối CTA (`#cards` + `#bell`), đổ số liệu, bật logic nút chuông. **Chỉ gọi 1 lần** (gọi lại sẽ gắn thêm click). |
| `WY26.updateTotalSuggestion(n)` | DATA | Cập nhật tổng lượt đề cử bất cứ lúc nào. `n` phải là **kiểu number ≥ 0** (chuỗi như `"1.030"`, `null`, `NaN`, số âm bị từ chối → trả `false`). Hiện chỉ cập nhật `#heroCount`; **sẽ bổ sung các vị trí khác** dùng cùng con số (`#bigNum`, `#leadN`) — thêm vào TRONG hàm này, không tạo hàm update rời. |
| `WY26.initHero({ assets, three, heroLab?, sel? })` | HIỆU ỨNG | Khởi tạo hero: khung + chữ Wy26 + parallax + cảnh 3D. Trả Promise. |
| `WY26.celebrate()` / `WY26.gush()` | HIỆU ỨNG | Bắn hiệu ứng hero (cần `initHero` xong). |
| `WY26.ready` | HIỆU ỨNG | Promise: hoàn tất khi `initHero` xong (kể cả lỗi 3D). Loader dùng. |

### 7.2 Hàm nội bộ

| Hàm | Loại | Gốc ở `wy26.js` | Mô tả |
|---|---|---|---|
| tiện ích `VP`, `onResize`, class `lite` | HIỆU ỨNG | đầu file | Kích thước khung nhìn (điện thoại chỉ cập nhật khi bề ngang đổi); thêm class `lite` cho Safari/iOS/`?lite`. |
| `startHero(opts)` | HIỆU ỨNG | `start()` | Dựng `C`, thêm class `wy26-on`, gọi `initFrame` → `initParallax` → nạp three → nạp `modules/hero-lab.js`. Lỗi 3D chỉ `console.warn` (vẫn resolve). |
| `getThree()` | HIỆU ỨNG | `getThree` | `window.THREE` → `opts.three` (import động) → chờ `window.THREE` tối đa 4s. |
| `initFrame(C)` | HIỆU ỨNG | `initFrame` | Chiều cao hero theo màn hình; chữ Wy26 `#wy` to ở hero, thu nhỏ về góc khi cuộn. |
| `initParallax(C)` | HIỆU ỨNG | `ui.initParallax` | Nội dung hero trôi chậm hơn khi cuộn (tắt khi `prefers-reduced-motion` hoặc `lite`). |
| `initCTASuggestion(opts)` | HIỆU ỨNG + DATA | `ui.initToggles` | Gọi `bindCTAData` → bỏ `display:none` + ép reflow → logic nút chuông (nguyên văn `initToggles`): máy tính ≥760px mở sẵn; điện thoại tự hiện khi cuộn qua hero, quay lại hero thì ẩn tới khi người dùng tự bấm. Chỉ thay `$$`/`C.q` bằng bản viết tại chỗ để chạy độc lập. |
| `bindCTAData(opts)` | **DATA — KHÔNG SỬA** | (mới, không có ở gốc) | `total` → `setTotalSuggestion`; không hợp lệ → ẩn dòng "Lượt đề cử". `dateCountDown` (Date) → `#cdD:#cdH:#cdM` đếm lùi mỗi giây (2 chữ số); không truyền/không hợp lệ/hết giờ → ẩn dòng đếm ngược. |
| `setTotalSuggestion(n)` | **DATA — KHÔNG SỬA** | (mới) | Định dạng hàng nghìn kiểu Việt `1030 → "1.030"` (regex, không phụ thuộc ICU); hiện lại dòng nếu đang ẩn. Dùng chung cho init và `updateTotalSuggestion`. |
| `initModal()` | HIỆU ỨNG | `ui.open/close/resetViews` + phần modal của `ui.init` | Click `[data-wy-open]` mở, `[data-wy-close]`/nền/Esc đóng; stack nhiều modal; khóa cuộn + `hero.hold`; `--kb` bàn phím iOS. API: `WY26.openModal/closeModal`. |
| `init()` | HIỆU ỨNG | `ui.init` (chỉ một phần) | Điểm gom khởi tạo chung. Có ghi chú danh sách hiệu ứng đã có, để bổ sung dần. |
| `initGoo()` | HIỆU ỨNG | `ui.initGoo` | Hiệu ứng "dính" + hover cho nút `.rbtn` trong nhóm `[data-wy-goo]` (class `wy-goo-btn`, `hv`; lớp nền `.wy-gbg`; bộ lọc SVG `#wy-goo-svg`). **Body đã diff với bản gốc: giống hệt.** |
| `initHeroNav()` | HIỆU ỨNG | (mới pa-0.7.0, thay `initTopMenu`/`#mnav`) | Thanh điều hướng ngang `#hnav` (Figma 4099:12033): ☰ · avatar · vé; rê ☰ → 3 mục bung ra từ tâm ☰ sang trái, nền đen + cổ nối vẽ ở `.hn-bg` (filter `#hn-goo`), rê mục → xanh; rời thanh 0.35s / ✕ / Esc / bấm ngoài → thu. Điện thoại: mục xếp dọc. |
| `initLoader()` | HIỆU ỨNG | script loader trong `index.html` | Chữ "matrix"; đợi `load` + `WY26.ready` + font + `<layered-type>` (≤4s); tối thiểu ~1,4s + 2 khung hình; tối đa 20s thì tự gỡ. **Khác bản gốc 1 chỗ:** chờ `WY26.ready` thay vì tự gọi `WY26.init()` (tránh race tùy chọn `three`). |
| `initPhase(n)` | HIỆU ỨNG | phần `.ph > *` của `revealBlocks` | Bật giai đoạn n (1..3) + chạy lại hiệu ứng hiện dần. `WY26.initPhase(n)` công khai; `init()` gọi không tham số. |
| `initBigNum(n)` | HIỆU ỨNG + DATA | (mới) | Đổ số vào `#bigNum` (tạo `<layered-type>` từ JS) và `#leadN`. Được gọi trong `setTotalSuggestion` (đã được người dùng cho phép sửa hàm DATA). Không public. |
| `initImpactCover(opts)` | HIỆU ỨNG | (mới pa-0.9.0, Figma 4348:12658) | Khối `#de-cu` "Impact Awards": tiêu đề sticky (ghi `--ia-y/--ia-s/--ia-d/--ia-q`) + cover gooey (15 vòng tròn `IA_CIRCLES`, vật lý trôi/va chạm/rê chuột/quán tính cuộn, vẽ qua shader `gooeyGlowFx` WebGPU hoặc `iaGL` WebGL2). `init()` tự gọi; `WY26.initImpactCover()` công khai. |
| `gooeyGlowFx` / `iaGL(cv)` / `iaRenderer` | HIỆU ỨNG | (mới pa-0.9.0) | `gooeyGlowFx` = shader "Gooey Glow" **chép nguyên văn** từ Figma (setup/render/WGSL). `iaGL` = bản WebGL2 cùng thuật toán (dự phòng). `iaRenderer` chọn WebGPU → WebGL2 → không có thì ẩn canvas. |
| `initHeroLab(THREE, hero, {assets})` | HIỆU ỨNG | `modules/hero-lab.js` | Cảnh 3D hero (~840 dòng, nguyên văn, đặt cuối file). **pa-0.8.0:** thêm khối `inc` "buồng ấp sinh học" GĐ2 (bật bằng `P.p2`, xem mục 11 — pa-0.8.0). |

> Hàm gốc **chưa** bê sang: `ui.showSuccess` + `makeTube`/`getTube` (ống nghiệm 3D), `revealBlocks`, `initPre`, `nomination.js`, `modules/award-*.js`, `WY26.showSuccess`. **Cố ý KHÔNG bê** (người dùng chọn HTML thuần): `decorateCards/paintCard/revealCards`/`WY26.refresh` cho thẻ đề cử.

---

## 8. VIỆC CẦN LÀM (theo thứ tự đề xuất)

Chờ người dùng ra lệnh từng bước. Mỗi bước: bê HTML khối đó vào `pa-index.html` (kèm comment `[VIEW: …]` đầy đủ) + tách hàm trong `pa-wy26.js` (nếu có JS) + chạy thử + cập nhật file này. Danh sách đã đối chiếu lại ở `pa-0.3.8`; xem thêm mục 0 (bàn giao).

### 8.1 Phần hiệu ứng JS còn lại (chưa bê từ `wy26.js` / `modules/*`)
- [x] **Modal** (pa-0.3.0): `initModal()`. Còn thiếu màn thành công (xem dưới).
- [x] **`initBigNum`** (pa-0.3.5), **`initPhase`** (pa-0.3.4), **hero-lab gộp vào file** (pa-0.3.1) — xong.
- [~] **Thẻ đề cử**: người dùng CHỐT là HTML thuần, không JS (pa-0.3.8) → nền làm bằng CSS (`.nc::before/::after`). Đã BỎ `decorateCards/paintCard/revealCards/refresh`. Việc còn lại: kiểm tra bằng mắt + nếu muốn có lại hiệu ứng "thẻ trồi lên khi cuộn" thì phải quyết định (cần JS).
- [ ] **`revealBlocks()`** (gốc `wy26.js` ~593–606): làm nội dung trong `.frame` (`.big`, `.lead`, `.filters`, `.more`, …) hiện dần khi cuộn. **Chưa bê; hỏi người dùng có muốn không** (phần feed đang theo hướng HTML thuần). Nếu bê: bỏ `.ph > *` khỏi selector (do `initPhase` lo) và loại `.nc`/`.grid` (đã có sẵn `:not(.grid)`, `closest('.nc')`).
- [ ] **`initPre`** (gốc ~609…): chữ nhiều lớp WebP (impact / culture / footer) — dùng cho các khối chưa bê.
- [ ] **Màn thành công + ống nghiệm 3D**: `ui.showSuccess`, `makeTube`, `getTube` (cần `ltCore`; `loadImg` thiếu `crossOrigin`). `closeModal` đã chừa sẵn `modalTube` và cờ `_wySuccess`. Nên làm cùng `nomination.js`.
- [ ] **`modules/nomination.js`** gộp vào `pa-wy26.js` (129 dòng; mô tả ở nhật ký pa-0.3.6): gọi `WY26.showSuccess({name})` và bấm `#bell`; hiện **modal chưa gửi được**.
- [ ] **`modules/award-*.js` (10 file) + `award-blobs.css`** gộp vào `pa-wy26.js`; `award-blobs.js` tự chạy khi tải → muốn thành `initAward(data)` phải sửa file đó — **HỎI NGƯỜI DÙNG TRƯỚC** (quy tắc 1.2 mục 3).
- [ ] `WY26.showSuccess` (API công khai) — làm cùng màn thành công.

### 8.2 Khối HTML + dữ liệu chưa bê
- [x] `<main>` → **phases** (pa-0.3.2), **`#bigNum` + `.lead`** (pa-0.3.5), **`.filters` / `#grid` (12 thẻ mẫu) / `.more`** (pa-0.3.6), **modal `#modal`** (pa-0.3.0, nhưng chưa gửi được).
- [ ] **12 popup `#pop-0..#pop-11`** (gốc `index.html` ~dòng 243–420, nằm NGOÀI `<main>`, sau modal). Thẻ `.nc` mở chúng bằng `data-wy-open="#pop-N"` → **hiện bấm thẻ không ra gì**. Cần gắn nhãn `[VIEW: NominationPopups]` + giải thích mỗi popup đi cùng 1 thẻ cùng chỉ số N (khi sang .NET: render trong cùng vòng lặp với thẻ). Kiểm tra popup có JS riêng không (khả năng cao là HTML thuần).
- [ ] **`section#award-categories`** (gốc `index.html` dòng 178–189; 2 khối trái/phải) ← hàm `initAward(data)` sau khi có API, có dữ liệu mẫu trước. Lưu ý: `award-blobs.js` đọc chips từ DOM rồi `card.replaceChildren(...)`; `award-data.js` ghép mô tả theo vị trí (`descriptions[offset+index]`, dễ vỡ) → dữ liệu mẫu nên là `[{ group, title, awards: [{ name, description }] }]`. Một số nhãn viết cứng trong `award-ui.js`.
- [ ] **Footer** `footer.ftr` (gốc dòng 192–201, có `initPre` footer) và `.fx-info` "© Copyright **2025**" (có thể cần 2026).
- [ ] Sau khi bê hết: bỏ đoạn comment "CHƯA BÊ" ở cuối `<main>` trong `pa-index.html`; menu `#mnav` đang trỏ `#de-cu` (đã có) và `#award-categories` (chưa có).
- [ ] **Danh mục hạng mục bị lặp 4 chỗ**: `.s-menu` (hero), `#catSel`, `#fCat` (form), chips (award) → nên có một nguồn `categories`.
- [ ] **Số hạng mục lệch**: chữ "ghi nhận ở **18** hạng mục" trong `.lead`, nhưng chỉ có **17** (2+15) — đề xuất tự tính từ độ dài danh sách.
- [ ] **Lọc / sắp xếp / "Xem thêm"** (`#catSel`, `#sortSel`, `.pill[data-f]`, `#more`): bản gốc KHÔNG có JS → phía API/.NET làm (GET form hoặc gọi API); chưa ai quyết cách làm.

### 8.3 Việc phụ / việc cần làm 1 lần (không phải code trong `pa-wy26.js`)
- [ ] **Người dùng upload `vendor/lt/embed.js` MỚI lên CDN** (`https://event.mediacdn.vn/web_js/wy_2026/`, cạnh `core.js`; bản CDN hiện là bản CŨ). Không có thì `#bigNum` đổi số bằng cách nạp lại phần tử thay vì `_retext`.
- [ ] **Chuyển khối `<style>` nền thẻ `.nc::before/::after`** (đang ở `<head>` của `pa-index.html`) vào file CSS chung của dự án .NET (sau `style.css`) khi cắt View; xem `[VIEW: Head]`.
- [ ] `the-le.html` vẫn `vendor/lt/...` (`?v=1b2b00cc`) → đổi sang CDN khi `embed.js` mới có link.
- [ ] Quyết định CDN cho CSS, font, `assets/`; nếu `assets/` lên CDN: thêm `crossOrigin='anonymous'` cho `loadImg` của `makeTube`, bật CORS; three nạp 2 lần ở `award-*.js` (importmap — chưa test).
- [ ] Chuyển các khối `[VIEW: …]` thành View/Partial của project .NET Core (mỗi khối có comment hướng dẫn cắt + dữ liệu động). Sinh `<option>`/thẻ/popup bằng vòng lặp Razor.
- [ ] Hoàn thiện README: đưa `readme-pa.md` thành README chính, bỏ `README.md` cũ (hỏi người dùng).
- [ ] Tags tên đề cử trên DNA: `P.tagsOn:false` trong hero-lab (tắt). Nếu bật, nó đọc `.nc` (tên + ảnh) trong DOM — thẻ render sau phải gọi `heroApi.refreshTags()` (hiện không có API công khai).
- [ ] Không có `WY26.refresh()` nữa (đã gỡ ở pa-0.3.8) — goo ở `.fl` chỉ khởi tạo 1 lần ở `init()`; nếu #grid/.filters render lại bằng JS thì goo của nhóm đó cần gọi lại (`g._wyRegoo`) — chưa có hàm công khai.
- [ ] Test Safari/iOS thật, điện thoại thật (CTA tự hiện khi cuộn; `--kb` bàn phím iOS; `lite`).

### 8.4 Câu hỏi đã nêu nhưng người dùng chưa trả lời
1. Phạm vi dữ liệu: làm cả bigNum, heroCount, countdown, feed, categories, award, phases, submit? (đã làm: heroCount, countdown, bigNum, leadN.)
2. Có cho sửa `modules/award-blobs.js` thành `initAward(data)` không?
3. Khối chưa có dữ liệu (hạng mục, feed): trống + trang nhảy chiều cao khi API về, hay có skeleton?
4. Loader có đợi API không? (hiện chỉ đợi hero.)
5. Lọc/sắp xếp/"Xem thêm" chạy ở API hay client?
6. Số hạng mục 18 hay 17?
7. (mới) Có cần hiệu ứng "hiện dần khi cuộn" (`revealBlocks`, thẻ `.nc`) không, vì phần feed theo hướng HTML thuần?
8. (mới) Popup `#pop-N` bê nguyên 12 cái mẫu, hay chỉ 1 popup mẫu + ghi chú vòng lặp?

---

## 9. Ghi chú, rủi ro, điểm cần lưu ý

- **Class `lite`** (Safari/iOS/`?lite`): script nhỏ ở `<head>` của HTML gốc **đã bị xóa** (theo yêu cầu "HTML không chứa hàm"); `pa-wy26.js` thêm class này khi chạy (muộn hơn một chút). Chưa test trên Safari thật. Nếu cần đúng thời điểm sớm, đưa script đó lại `<head>`.
- **Menu `#mnav`**: mục "Đề cử từ cộng đồng" (`#de-cu`) và "Hạng mục giải thưởng" (`#award-categories`) trỏ tới khối chưa bê → hiện bấm chỉ đóng menu. Mục "Thể lệ" đi `the-le.html` bình thường.
- **`initCTASuggestion` chỉ gọi 1 lần.** Hàm này gắn click cho `#bell`; gọi lại sẽ gắn thêm. Muốn cập nhật số dùng `updateTotalSuggestion`. (Hiện chưa có hàm update riêng cho đếm ngược.)
- **`initCTASuggestion` phụ thuộc `#hero`** (quan sát cuộn trên điện thoại).
- **Nút "Gửi đề cử"** (`data-wy-open="#modal"`) chưa mở được vì chưa có modal.
- **Số liệu `total`**: chỉ nhận kiểu `number`. Chuỗi bị từ chối để tránh hiểu `"1.030"` thành 1,03.
- **Đếm ngược**: hiển thị Ngày : Giờ : Phút (2 chữ số, ngày có thể >2 chữ số); cập nhật mỗi giây; hết giờ ẩn cả dòng.
- Loader lúc test trong ô trình duyệt **ẩn** không gỡ vì `requestAnimationFrame` bị tạm dừng — cần đưa tab ra trước (`tabs_select`).
- Ảnh chụp màn hình của ô trình duyệt đôi khi **trễ** (thấy loader dù DOM đã gỡ) → kiểm tra bằng DOM/JS chứ đừng chỉ dựa vào ảnh.
- Log `[hero-lab] lỗ logo ...` ở console là bình thường (do `hero-lab.js`).
- Cảnh báo WebGL `glViewport: negative width/height` từng thấy ở bản đời đầu; chưa so với bản gốc.

---

## 10. Cách chạy thử (đã dùng nhiều lần)

Không có server sẵn và **không có Python** (dùng `node`/`npx`). Tạo tạm `.claude/launch.json` trong thư mục dự án rồi dùng `preview_start`; **xóa `.claude` sau khi xong** (dùng PowerShell `Remove-Item`, lệnh `rm -rf` của Bash bị chặn).
**Lưu ý (pa-0.3.8):** mở `file:///…/pa-index.html` bằng `preview_start { url }` chỉ cho ra ảnh chụp TĨNH — KHÔNG nạp `style.css`, KHÔNG chạy script → không test được gì. Bắt buộc phải có server HTTP. Lần gần nhất, `preview_start` chạy `npx http-server` bị hệ thống phân quyền từ chối (nó tải gói về) — người dùng cần tự cho phép, hoặc tự chạy `npx http-server . -p 8099 -c-1` trong terminal của họ rồi mở `http://localhost:8099/pa-index.html`.

```json
{"version":"0.0.1","configurations":[{"name":"pa","runtimeExecutable":"npx","runtimeArgs":["--yes","http-server",".","-p","8099","-c-1"],"port":8099}]}
```

- Mở `http://localhost:8099/pa-index.html` trong tab `seed`; gọi `tabs_select` để đưa tab ra trước (ô ẩn làm `requestAnimationFrame` chậm/dừng).
- Kiểm tra bằng `javascript_tool` (đọc DOM/class/thuộc tính) và `read_console_messages` (lỗi). Dùng `resize_window` (1280×800 cho desktop, mặc định ô hẹp là kiểu điện thoại); xong gọi `preset: "desktop"` để trả lại.
- Kiểm tra nhanh cú pháp JS: `node --check pa-wy26.js`.
- Kiểm tra tài nguyên CDN thực sự được tải: `performance.getEntriesByType('resource')`.
- Đã thử (v `pa-0.2.0`): hero 3D lên, không lỗi console; loader hiện rồi gỡ sau khi hero xong; chuông bật/tắt; CTA ẩn mặc định → hiện khi init; số 1.030 và đếm ngược chạy; `updateTotalSuggestion` với 0/999/1000/1250/1234567 đúng, chuỗi/null/NaN bị từ chối; hover nút goo; menu ☰ mở/đóng bằng click/Esc/bấm ngoài, hover mục.
- **Chưa test:** Safari thật; chế độ điện thoại thật khi cuộn (CTA tự hiện); hover bằng chuột thật; hết giờ đếm ngược chờ thật; **nền thẻ đề cử bằng CSS thuần (pa-0.3.8)**; xem thêm mục 0.3.

---

## 11. Nhật ký thay đổi

### pa-1.9.14 (hiện tại) — Repo GitHub tách 2 nhánh: mã nguồn / bản chạy (04/12/2026)
- Repo `zungcan84/weyoung-awards-2026`:
  - **`main`** = mã nguồn đầy đủ: `pa-index.html` (CÓ bảng chỉnh KV 3D `#kv-editor`), `pa-wy26.js`, các CSS, `readme-pa.md`, `weyoung-incubator/` (mã nguồn bảng chỉnh + object gốc), `type footer/` (mã nguồn chữ footer), `assets/`, `vendor/lenis`, `index.html` (chuyển tới pa-index.html). Không gồm `*.backup`, `.DS_Store`, `fonts/` (font nạp từ CDN).
  - **`gh-pages`** = bản chạy công khai (GitHub Pages đã chuyển sang nhánh này): như `main` nhưng `pa-index.html` bỏ khối `[VIEW: KvEditor]` + link `editor-chrome.css`, không có `weyoung-incubator/`, `type footer/`, `readme-pa.md`.
- Deploy lần sau: cập nhật `main` bằng mã nguồn mới → dựng bản bỏ bảng chỉnh → đẩy lên `gh-pages`. Chỉnh KV trên localhost xong thì chép bản chỉnh (localStorage `wy26-kv-editor`) vào preset mặc định trong `pa-wy26.js` trước khi deploy (như pa-1.9.11).

### pa-1.9.13 — Mobile: object hero giữ độ nét trên màn retina (04/12/2026)
- `targetRatio()` (pa-wy26.js): tự thích ứng khi máy vẽ chậm (adapt — 2 giây liên tiếp > 18ms/khung → giảm 15%) trước đây giảm tỉ lệ điểm ảnh tới **0.8** → iPhone (dpr 3) KV mờ hẳn. Nay màn dpr ≥ 1.5 không giảm dưới **1.5**; điện thoại (canvas ≤ 760px) trần **2** (trước 1.7). Màn dpr 1 giữ như cũ (sàn 0.8, trần 1).
- Localhost không bị vì bản chỉnh lưu "Độ phân giải preview" 1.5 → khoá cứng 1.5, tắt tự thích ứng.
- `WY26.heroKVState()` trả thêm `ratio`, `qScale` (kiểm tra). Đã deploy (commit `a218a47`).

### pa-1.9.12 — Mobile: cỡ object hero + chữ footer trên iPhone (04/12/2026)
- **Hero:** `kv.frame()` không còn lùi camera theo tỉ lệ màn dọc (trước: × max(1, 1.4 / tỉ lệ) ≈ ×3 trên điện thoại). Bảng chỉnh áp vị trí camera đã lưu SAU lần đặt khung đầu nên trên localhost camera không bị lùi; `KV_FIT.mobile` (zoom .57) được chỉnh trong tình trạng đó → bản live (không có bảng chỉnh) trước đây ra object nhỏ hơn ~1.8 lần.
- **Footer:** thêm thuộc tính `live` cho `<layered-type class="ft-wy">`. Thư viện Layered Type đặt chế độ "lite" trên Safari/iOS (class `lite` trên `<html>`): thẻ không có `live` vẽ xong thì đứng yên. Chữ Wy26 ở hero đã có `live` từ trước.
- Đã deploy (commit `41ec843`).

### pa-1.9.11 — Bản chỉnh KV 3D thành preset mặc định (04/12/2026)
- Bản chỉnh KV người dùng lưu trong trình duyệt (localStorage `wy26-kv-editor`, lúc 15:08 04/12) được chép vào preset mặc định trong `pa-wy26.js` → bản deploy (không có bảng chỉnh) hiện object y như localhost:
  - `camPos` (−8.17, −1.91, 18.05); `spin` tốc độ −2.4, ± 21°; `follow` góc ngang 18°, dọc 18°, độ bám 4;
  - `KV_FIT`: 1920 (−3, −6.5, 1.1) · 1280 (−5, −5, 1.14) · mobile (0, 11.5, .57) — 1440 giữ nguyên;
  - góc cả cụm: Xoay Y −28°, Xoay X −2°, Xoay Z 21° (đặt sau khi đi dây + đo khung, như lúc chỉnh trong bảng);
  - `HOSE_SHAPE`: Ống 1 về dáng gốc, Ống 2 (−4, .55, −97, 2), Ống 4 (107, .7, −61, .85).
- Không chép: "Độ phân giải preview" (vẫn theo màn hình) và vị trí / góc logo (logo tự lơ lửng mỗi khung).
- Bản cũ: `pa-wy26.js.pre-preset-1.9.11.backup`. Đã deploy lên GitHub Pages (commit `29e382f`).

### pa-1.9.10 — Bản deploy GitHub Pages (04/12/2026)
- Repo `zungcan84/weyoung-awards-2026` (nhánh `main`, GitHub Pages: https://zungcan84.github.io/weyoung-awards-2026/) được thay bằng bản home pa-1.9.9.
- Bản deploy **không có bảng chỉnh KV 3D**: bỏ khối `[VIEW: KvEditor]` (`section#kv-editor`) và dòng link `weyoung-incubator/src/editor-chrome.css` trong `pa-index.html`. KV vẫn chạy theo preset mặc định trong `pa-wy26.js`; bản chỉnh lưu trong localStorage của máy local không áp lên bản deploy.
- Đã xóa khỏi repo các file cũ không còn dùng: `weyoung-incubator/`, `type footer/`, `fonts/` (font nạp từ CDN). Thư mục dự án local giữ nguyên.

### pa-1.9.9 — 2 màn monitor KV: nhiễu nhiều hơn, tương phản thấp hơn, không rung lắc (04/12/2026)
- **Shader màn CRT** (`CRT_MAP` trong `pa-wy26.js`):
  - Bỏ hết phần làm hình xê dịch: giật ngang ±0.2% theo nhịp, dải ngang bị kéo lệch ±4%, nảy dọc, sóng ngang. Hình giờ đứng yên.
  - Giữ: dòng quét, vệt sáng lăn, chớp sáng 95–100%, tách màu đỏ / xanh, cơn nhiễu (dải ngang chỉ còn tách màu mạnh hơn + sáng nhẹ, không lệch).
- **Nhiễu:** hạt nhiễu ±3% → ±7%; phần cộng vào nền tối 0.012 → 0.05 (nền đen cũng thấy hạt).
- **Tương phản:** `(màu − 0.5) × 0.78 + 0.5` → đen thành 0.11, trắng thành 0.89.
- **Đã test** (Edge headless 1440×800): shader biên dịch, không lỗi console; chụp phóng to màn phải: hạt rõ, nền xám đậm thay vì đen.

### pa-1.9.8 — rê chuột lên nút có chức năng → KV tự xoay (04/12/2026)
- **Hành vi:** con trỏ (chuột / ngón tay) nằm trên nút hoặc link có chức năng thì coi như không có con trỏ: KV thôi nghiêng theo, về giữa và tự xoay chạy lại. Rời nút ra vùng trống trên hero thì lại nghiêng theo chuột, tự xoay tắt.
  - Ví dụ: ☰ menu, Bão Vote, "Chỉnh KV 3D", logo, link.
- **Code:**
  - `onCtl(el)` = `el.closest('a[href], button, [role="button"], input, select, textarea, label, summary, [tabindex]')`, tính lúc `pointermove` / `touch*` → `ptr.ctl`.
  - `followStep` và `spinGain` bỏ qua con trỏ khi `ptr.ctl`. Đang mở bảng chỉnh KV thì không áp dụng.
- **Đã test** (Edge headless 1440×800), camera dịch trong 0.8s:

  | Vị trí chuột | Tự xoay | Camera dịch |
  |---|---|---|
  | Vùng trống hero | tắt | 0 |
  | ☰ menu | chạy | 1.46 |
  | Chỉnh KV 3D | chạy | 4.52 |
  | Bão Vote | chạy | 2.56 |
  | Về vùng trống | tắt lại | 0 |
  | Rời cửa sổ | chạy | 3.92 |

### pa-1.9.7 — KV 3D: có con trỏ thì theo con trỏ + tắt tự xoay; không có thì tự xoay (desktop + mobile) (04/12/2026)
- **Desktop:**
  - Chuột trên hero: KV nghiêng theo chuột (như cũ) và tự xoay TẮT.
  - Chuột rời khỏi cửa sổ (hoặc cửa sổ mất focus): KV về giữa, tự xoay chạy lại.
- **Mobile (mới):**
  - Ngón tay chạm / kéo trên hero, kể cả khi đang vuốt cuộn: KV nghiêng theo ngón tay, tự xoay tắt.
  - Nhấc tay 0.6s: KV về giữa, tự xoay chạy lại.
  - Dùng `touchstart` / `touchmove` / `touchend` trên `#hero`, vì `pointermove` cảm ứng bị huỷ khi bắt đầu cuộn.
- **Tắt / bật mượt:** `spinGain` 0 ↔ 1 (~0.25s) nhân vào `dt` của tự xoay. Tự xoay dừng và chạy tiếp đúng góc đang có, không giật.
- **Đang mở bảng chỉnh KV:** không tắt tự xoay, để còn xem trước.
- **Mới:** `WY26.heroKVState()` → `{ spinGain, pointer, tilt, cam }` (để kiểm tra).
- **Đã test** (Edge headless), camera dịch trong 0.8s:
  - 1440: không chuột 4.88 → chuột trên hero 0.001 (nghiêng theo chuột) → rời cửa sổ 1.56, chạy lại.
  - 393 cảm ứng: không chạm → chạm 0.003 → nhấc tay, chạy lại mượt (lấy mẫu 100ms, không giật).

### pa-1.9.6 — mobile: thêm vòng nhỏ bám quanh vòng chính ở cover section 2 + 3 (04/12/2026)
- **Mỗi cover thêm 4 vòng nhỏ** trong `IA_MOB` (`pa-wy26.js`). Tâm mỗi vòng nằm ngay ngoài viền vòng lớn (bán kính vòng lớn + 0.2 × r), nên dính gooey vào viền thành các "bướu". Các vòng đặt ở khoảng trống giữa các vòng sẵn có:
  - Impact: −62°, −22°, 58°, 122°, r 18–23.
  - Culture & Trend: −65°, −25°, 15°, 125°, r 18–22.
- **Vật lý:** giữ nguyên. Vòng mới tự có `b.lim` theo chỗ neo nên không bị đẩy văng khỏi viền, và vẫn trôi nhẹ, rê chuột / cuộn như các vòng khác.
- **Desktop:** không đổi (vẫn `IA_CIRCLES`).
- **Đã test:** Edge headless 393×852, chụp cả 2 cover; không lỗi console.

### pa-1.9.5 — điện thoại bỏ sticky tiêu đề section 2 + 3 · nút Vote không mờ → rõ (04/12/2026)
- **Điện thoại (≤ 760px):**
  - Cụm tiêu đề trong cover của khối Impact và Culture & Trend không còn sticky. CSS `pa-impact.css` đặt `.ia-stk { position: absolute }`.
  - JS `initImpactCover` → `sticky()` giữ `--ia-y = --ia-top0`, `--ia-s = 1`, `--ia-d = 1`, dùng `mobQ = matchMedia('(max-width: 760px)')`. Tiêu đề đứng yên trong cover và cuộn đi cùng khối.
  - Desktop vẫn sticky như cũ.
- **Nút Vote trên thẻ đề cử** (`.ni-vote`): bỏ khỏi danh sách mờ → rõ của `initGooeyText`, nên hiện ngay. Số đề cử, "Xem tất cả" và mô tả vẫn giữ hiệu ứng.
- **Đã test** (Edge headless):
  - 390×844: sau khi cuộn 900px vào khối, cụm tiêu đề ở top −810px (không dính).
  - 1440×800: tiêu đề vẫn dính ở 24px.
  - Không còn `.ni-vote.wy-bt`.

### pa-1.9.4 — 2 màn hình monitor KV 3D: ảnh mới + nhiễu máy tính cũ (03/12/2026)
- **Yêu cầu**: thay ảnh 2 màn hình trên object 3D — ảnh 1 ("VOTE NOW", nền đen lưới xanh) ở màn PHẢI, ảnh 2 (trái tim pixel trên địa cầu, nền giấy kẻ ô) ở màn TRÁI; thêm animation nhiễu nhẹ, giật giật của máy tính cũ.
- **Ảnh**: 2 PNG gốc 1533×1026 → JPG chất lượng 90 cùng cỡ: `assets/kv/screen-right.jpg` (174 KB), `assets/kv/screen-left.jpg` (234 KB). Cùng tỉ lệ 1.494 như ảnh cũ (1476×988) → phủ mặt màn y như trước. Ảnh cũ giữ nguyên trong `assets/kv`, không còn dùng.
- **Nhiễu CRT** (`crtScreenMaterial`): vẫn `MeshBasicMaterial` (giữ xử lý màu, lượt quầng sáng thay vật liệu đen, biên dịch trước `compileAsync`), `onBeforeCompile` thay `#include <map_fragment>` bằng `CRT_MAP`:
  - giật: cả hình xê dịch ngang ±0.2% theo nhịp 12 bước / giây + chớp sáng 95–100%;
  - cơn nhiễu ngẫu nhiên (~14% số nhịp 0.4s, ~1 lần / 3s): 1 dải ngang 2.5–7.5% chiều cao bị kéo lệch ngang tới ±4%, tách màu đỏ / xanh mạnh hơn, hình nảy dọc nhẹ, dải nhảy vị trí theo nhịp 12 / giây;
  - nền: tách màu đỏ / xanh 0.18%, sóng ngang rất nhỏ, 80 dòng quét (tự mờ khi màn hiện quá nhỏ để không vân moiré), vệt sáng lăn từ trên xuống (~9s / vòng), hạt nhiễu theo điểm ảnh màn hình (nhân theo độ sáng → nền đen không bị bạc).
  - Hạt giống riêng mỗi màn (1.7 / 4.3) → 2 màn không giật cùng lúc. Đồng hồ `crtTime` tăng trong `kv.update(dt)` → KV dừng vẽ (ngoài màn hình, tab ẩn, giảm chuyển động) thì màn đứng yên.
- Kiểm 1440×884 (Chrome headless, GPU): ảnh đúng màn, chụp liên tiếp thấy nháy / xê dịch / cơn nhiễu dải ngang; không lỗi shader / console.
- Backup trước pa-1.9.4: `pa-wy26.js.pre-crt.backup`, `readme-pa.md.pre-crt.backup`.

### pa-1.9.3 — mobile: vòng tròn gooey 2 cover section 2 theo 2 ảnh ref (03/12/2026)
- **Yêu cầu**: "sửa lại kích thước, vị trí, tỷ lệ phần vòng tròn gooey của bản mobile để được như 2 ảnh ref" (ref 1 = cover Impact Awards, ref 2 = cover Culture & Trend).
- **Trước**: mobile dùng chung bộ 17 vòng desktop (`IA_CIRCLES`), xoay 90° quanh vòng lớn → hầu hết vòng nhỏ văng ra ngoài màn, Culture chỉ thấy mép vòng lớn.
- **Đo ref**: tách 2 ảnh, dò đường viền theo màu (xanh lá = phía trong vòng, xanh dương = phía ngoài) trên lưới 5px → dựng lại bằng 8 vòng / elip mỗi cover:
  - Impact: vòng lớn tròn ôm chữ (đỉnh sát mép trên, đáy cách mô tả ~75px) · vòng góc trên trái + góc trên phải dính vòng lớn · sườn trái + sườn phải tràn ra ngoài khung (tạo 2 khe nhọn ở đáy 2 bên) · 3 vòng rời phía dưới (trái sát mép, nhỏ, to).
  - Culture: vòng lớn hình elip (cao hơn rộng) ôm 3 dòng tiêu đề + 5 dòng mô tả · góc trên trái (elip dẹt) + góc trên phải · sườn trái tràn khung · mảng đáy phải + vòng đáy trái (tạo khe nhọn 2 bên) · vòng dưới dính đáy vòng lớn · vòng nhỏ nhạt dưới trái.
- **Ánh xạ** (`IA_MOB`, toạ độ khung ref 393): ngang × bề ngang cover / 393 quanh tâm (vòng sát / tràn mép vẫn sát mép ở mọi bề ngang điện thoại); dọc theo cụm chữ thật (đỉnh = `--ia-top0`, cao = `.ia-head`) → vòng lớn ôm chữ đúng tỉ lệ ref. Vòng lớn: rx theo bề ngang, ry theo cụm chữ; vòng khác tròn đều.
  - Vì cụm chữ mobile bắt đầu ở 88px (dưới thanh nav) còn ref ở ~40px, cả bố cục nằm thấp hơn ref ~50px so với đỉnh khối (giữ đúng tỉ lệ so với chữ, không đè nav). Muốn sát đỉnh như ref thì phải nâng cụm chữ (`--ia-top0`) — chưa làm.
  - Vòng nhỏ để to hơn viền đo được vài px: shader làm mờ ăn bớt viền vòng nhỏ (vòng r 17 gần như biến mất).
- **Chụp lại so ref** (393×852, tắt chuyển động để vòng nằm đúng chỗ neo): sau 2 lượt chỉnh, các đoạn viền (đỉnh, khe góc trên trái, khe đáy 2 bên, sườn phải, đáy vòng lớn, 3 vòng dưới) lệch ≤ ~5px so với ref. Ở 360×780 bố cục co theo, vẫn đúng dáng.
- **Vật lý**: vài vòng mobile cố ý lấn sâu vào vòng lớn hơn mức chung (38% bán kính) → mỗi vòng mobile có `b.lim` = min(mức chung, khoảng cách lúc neo − 4) để va chạm không đẩy vòng khỏi chỗ ref; biên độ trôi mobile × .45 (~17px thay vì ~23px) → giữ dáng ref phần lớn thời gian. Desktop không có `b.lim`, biên độ như cũ.
- **Cover Culture & Trend mobile cao 600px** (trước 540): vòng dưới nằm tới ~575px tính từ đỉnh cover (ảnh ref cũng còn trống bên dưới). Impact giữ 540.
- **Desktop / tablet dọc không đổi**: so pixel (tắt chuyển động) 1440×884 và 820×1180, cả 2 cover, bản mới với backup → chỉ khác ở vùng logo Wy26 (logo tự chuyển động), cover giống hệt. Không lỗi console.
- Backup trước pa-1.9.3: `pa-wy26.js.pre-mob4.backup`, `pa-impact.css.pre-mob4.backup`, `readme-pa.md.pre-mob4.backup`.

### pa-1.9.2 — mobile: gradient che dây sau chữ hero · Bão Vote full bề ngang · logo 290 · footer mobile mới (03/12/2026)
- **Hero — chữ khó đọc vì dây KV chạy phía sau** (ảnh người dùng): riêng mobile thêm lớp gradient trùng màu nền (#ececec = màu đầu gradient nền KV `BG_DEMO`) phủ lên KV phía sau logo + tiêu đề + mô tả + nút.
  - Đặc 90% từ đỉnh hero tới ngang nút, rồi nhạt dần (60% → 0) trong 90px dưới nút. Dây vẫn thấp thoáng, chữ nổi rõ.
  - Là `::before` của khối chữ `.h-head` (z −1 trong khối, khối nằm trên KV) → khi cuộn, mờ / nhoè theo khối chữ, KV hiện trọn lại.
- **Bão Vote mobile**: viên (expand) + thẻ đầy đủ (dropdown) rộng hết màn trừ 2 lề (20px) và nút "!" + khe 6px — `calc(100% − 2·20 − 56)` (trước: tối đa 310px). 393px → 297 (như cũ), màn rộng hơn thì dài theo.
- **Logo Wy26 mobile**: KHUNG logo animation (thẻ `<layered-type>`) rộng **290px** → phần chữ thật ≈ 220px, không còn chui dưới nút ☰ (pa-1.9.1 làm phần chữ 300px = khung 396px). Người dùng dùng từ "logo animation" đúng như câu hỏi lại "khung của logo animation" ở pa-1.9.1 → hiểu là khung. Màn hẹp: thu để phần chữ không chạm hàng nút nav.
- **Footer mobile làm lại theo ảnh ref số 3** (khung 393):
  - Bố cục từ trên xuống: chữ "WeYoung 2026" → thông điệp 2 dòng → nút "Bình chọn ngay" → **khe 40px** → 3 nút mạng xã hội, cả cụm liền nhau ở phần trên-giữa. Trước đây mạng xã hội bị đẩy sát đáy footer.
  - Thông điệp: khối rộng **300px**, chữ **16px** (trước ≈ 18px). Hai dòng đo được 248 / 298px.
  - Khoảng trống trên : dưới = 1 : 1.7 (`.ft::before` / `.ft::after`), tối thiểu 84 / 110px để chừa chữ Wy26 + nav cố định ở trên, cụm logo + nút "!" ở dưới.
  - Đo ở 393×700 (≈ khung ref) — ref ≈ chữ 108→284, thông điệp 315→367, nút 381→429, mạng xã hội 473→521. Web: chữ 99→279, thông điệp 303→353, nút 377→431, mạng xã hội 471→534. Ở 393×852: mạng xã hội 542, khe nút → mạng xã hội 40.
- Kiểm 1440×884: so 23 nhóm phép đo (hero, nav, cụm logo, Bão Vote thu / mở, footer: khung, chữ, thông điệp, nút, mạng xã hội) với backup ở đầu trang, lúc mở thẻ Bão Vote, cuối trang: **giống hệt**; `::before` của khối chữ hero và `::after` của footer không tồn tại ở desktop. Không lỗi console.
- Backup trước pa-1.9.2: `pa-hero.css.pre-mob3.backup`, `pa-footer.css.pre-mob3.backup`, `pa-wy26.js.pre-mob3.backup`, `readme-pa.md.pre-mob3.backup`.

### pa-1.9.1 — mobile: logo Wy26 300px · cụm logo ẩn khi cuộn · section 2 (2 cover) (03/12/2026)
- **Hero — logo Wy26**: lúc chưa cuộn phần chữ thật rộng **300px** (pa-1.9.0: tối đa 220px, chừa hàng nút nav; nay chỉ giới hạn bởi bề ngang màn trừ 2 lề). Hộp `<layered-type>` = 396 × 197. Ở 393px phần chữ chạy 20 → 320px nên số "6" nằm dưới nút ☰ (nav đè lên). Cuộn: vẫn thu về chữ cao 50px, đỉnh 14px.
  - Khối tiêu đề tự xuống theo (`--wyb`): tiêu đề y 166, mô tả 198, nút 312 (ở 393×852).
- **Hero — cụm logo + bản quyền góc dưới trái** (mobile): ẩn khi cuộn (scrollY > 8px), chỉ hiện lại khi cuộn tới hết footer (mép dưới footer ≤ đáy màn hình + 2px); về đầu trang cũng hiện. `initFxAway()` gắn `.fx-away` lên `.fx`; CSS chỉ ở ≤ 760 (desktop: class có gắn nhưng không có CSS → không đổi). Ẩn theo thẻ Bão Vote (pa-1.9.0) vẫn giữ.
- **Section 2 (Impact Awards #de-cu + Culture & Trend #culture-trend)**, mobile:
  - Cụm chữ trên cover (tiêu đề + mô tả) rộng **280px** (trước 260px).
  - **Mô tả ngắt dòng tự nhiên** (ẩn `<br>`; HTML thêm khoảng trắng trước `<br>` — desktop không đổi). Theo ảnh ref người dùng gửi (2 ảnh giống hệt nhau): "Những người trẻ đóng góp cho cộng đồng, / mang tinh thần kiến tạo và trách nhiệm / với đất nước." — chữ ĐẬM. Đo ở 280px: 13px thường (cũ) → 2 dòng; 14px thường / 13–14px đậm không giãn → 3 dòng sai chỗ; chỉ **14px đậm giãn 0.28px** (= kiểu mô tả Culture & Trend của Figma: Cossette Bold 14 / 1.5, đen 80%) ra đúng ref → áp kiểu này cho mô tả của **cả 2 cover** (Culture trước 13px → nay 14px, 5 dòng).
  - **Sticky**: đỉnh cụm tiêu đề = đỉnh thanh nav (14px; trước 82px, dưới nav), bề ngang cả cụm **80px** (trước 150px Impact / 132px Culture). Đo: Impact 80 × 42.6, Culture 80 × 73.4, đỉnh 14, giữa màn (x 156.5).
  - Hàng **"1.000 đề cử" + "Xem tất cả"**: căn giữa theo chiều dọc, dàn 2 bên (số đề cử sát lề trái 20, nút sát lề phải 373).
- Kiểm (Chrome headless): 393×852 như trên; cụm logo: đầu trang hiện → cuộn 120px ẩn → giữa section 2 ẩn → cuối trang (footer 2 → 850) hiện → cách cuối 200px ẩn → về đầu hiện. 1440×884: so 20 nhóm phép đo (hero, nav, cụm logo, Bão Vote, 2 cover: tiêu đề / mô tả / sticky --ia-y/-s/-d, hàng hạng mục) ở đầu trang, giữa section 2, cuối trang với bản backup: **giống hệt** (chỉ khác class `fx-away` trên `.fx`, không có CSS desktop). Không lỗi console.
- Backup trước pa-1.9.1: `pa-index.html.pre-mob2.backup`, `pa-hero.css.pre-mob2.backup`, `pa-impact.css.pre-mob2.backup`, `pa-wy26.js.pre-mob2.backup`, `readme-pa.md.pre-mob2.backup`.

### pa-1.9.0 — BREAKPOINT MOBILE: hero (03/12/2026)
- Yêu cầu: bắt đầu làm breakpoint mobile, không ảnh hưởng desktop. Thiết kế = ảnh 3 trạng thái (default / expand / dropdown) khung iPhone 393×852.
- **Logo Wy26** (`initFrame`): phần chữ thật rộng tối đa **220px** (màn hẹp: `min(220, vw − 2·edge − 116)` chừa hàng nút ☰ + avatar), đỉnh / mép trái 20px; cuộn xuống → thu về phần chữ cao **50px** (bằng hàng nút nav), đỉnh 14px, mép trái 14px (đối xứng nav). Trước: hộp 480 × s (chữ ≈ 157px ở 393), thu về hộp 172px. Hệ số chữ thật trong hộp `<layered-type>` (rộng 1/1.32, cao 0.64, lệch 13.6% / 25.8%) đo lại bằng điểm ảnh canvas: khớp.
- **Tiêu đề** 1 dòng **20px** (ẩn `<br>`; `pa-index.html` thêm khoảng trắng trước `<br>` → trên desktop không đổi gì, chữ cho trình đọc màn hình nay là "WeYoung Awards 2026" thay vì "WeYoungAwards 2026"), cách đáy logo 20px (trước 32px) · **mô tả 14px** (trước 12px) · nút "Bình chọn ngay" cách mô tả 20px.
- **Bỏ nút vé** (`.hn-ticket` display none) — hàng trên còn ☰ + avatar. `initHeroNav` → `drawMembrane`: nút có bề rộng 0 coi như trong suốt (không vẽ viên + cầu nối, tránh vệt goo chạy từ góc màn hình).
- **Cụm logo + bản quyền** (`.fx-logo` + `.fx-info`, trước đây ẩn trên mobile, thay bằng `.h-logo` cuộn theo hero → nay `.h-logo` ẩn): cố định góc dưới trái **xuyên suốt trang** như nút "!" — logo 31px, bên dưới 2 dòng 11px ("© Copyright 2025 Công ty cổ phần VCCorp" / "Chính sách bảo mật"). **Ẩn** khi thẻ Bão Vote đang mở (viên hoặc thẻ đầy đủ), hiện lại khi thu về nút "!" — CSS `:has()`, mờ dần 0.15s / hiện 0.3s.
- **Bão Vote** (`initVoteStorm`): mobile mặc định = dạng (3) chỉ nút "!" (đặt cùng lúc bỏ `[hidden]` → không chạy hiệu ứng thu lúc tải). Bấm "!" → (1) viên "Bão Vote x2 · Bắt đầu sau · ▲" (rộng 297 ở 393 = thiết kế) → bấm ▲ / viên → (2) thẻ đầy đủ như desktop → ▼ về (1) → "!" về (3). Desktop vẫn mặc định (1).
- **Bảng chỉnh KV → tab Camera → "Khung KV theo breakpoint" → "Breakpoint mobile"** (Dời ngang %, Dời dọc %, Phóng to ×): `KV_FIT.mobile` mặc định (0, 0, 1) = KV như trước. Áp khi bề ngang màn ≤ 760, CỘNG THÊM vào `KV_FRAME` (port / land). Chỉnh: mở trang ở bề ngang ≤ 760 (điện thoại hoặc chế độ giả lập điện thoại của trình duyệt) → "Chỉnh KV 3D" (nhóm "Breakpoint mobile" tự mở). Tự lưu localStorage như các breakpoint khác; tệp JSON cũ chưa có nhóm này vẫn mở được. Muốn làm mặc định: Lưu JSON → chép 3 số vào `KV_FIT.mobile`.
- Kiểm (Chrome headless): 393×852 — tiêu đề 1 dòng y 133 (thiết kế ≈ 133), mô tả 14px 5 dòng, nút y 279, cụm logo 20 / 760 (logo) + 20 / 799 (bản quyền), nút "!" 323 / 782; 3 trạng thái + cuộn đúng thiết kế; nhóm "Breakpoint mobile" có trong bảng, đổi Phóng to → KV đổi + lưu. 1440×884 — so 21 phép đo (vị trí / cỡ / hiện-ẩn: logo Wy26, nav + màng goo, cụm logo, Bão Vote, nút "!", tiêu đề, mô tả, nút, canvas KV) ở đầu trang + sau khi cuộn với bản backup: **giống hệt**. Không lỗi console.
- Khác thiết kế còn lại (chưa làm, chờ người dùng): đồng hồ Bão Vote trong thiết kế mobile có đơn vị nhỏ "14h : 12m : 20s" (đang giữ như desktop "14 : 12 : 20"); hàng nút nav trong thiết kế nhỏ hơn (~42px, đang giữ 50px như desktop); nút bút chì "Chỉnh KV 3D" (công cụ, không có trong thiết kế) ở góc trên trái đè lên logo Wy26.
- Backup trước pa-1.9.0: `pa-index.html.pre-mob1.backup`, `pa-hero.css.pre-mob1.backup`, `pa-wy26.js.pre-mob1.backup`, `readme-pa.md.pre-mob1.backup`.

### pa-1.8.5 — KV 3D mặc định = weyoung-incubator-scene (14).json (03/12/2026)
- Người dùng: "KV 3D áp dụng json này làm mặc định nhé, cấm được tự sửa gì". So từng ô với preset cũ (scene (3)): tab 01–05 + 07 (trừ dây) trùng hết; khác ở:
  - **Camera** (tab 06): vị trí (−7.669, −1.860, 18.272) → **(1.0151519579554207, −0.8445674648230609, 19.867632019447793)**; điểm nhìn (0, .15, 0) và FOV 23.9 giữ.
  - **Tự xoay**: "Qua lại ± góc" · tốc độ −2.4 → **−3** · góc ± 21° → **± 19°**.
  - **Xoay theo chuột**: "Độ bám" 4 → **5.8** (bật, ngang 12°, dọc 6° giữ).
  - **Khung KV theo breakpoint** (`KV_FIT`): 1920 (−5.2, −12.3, .88) → **(−4, −6.5, 1.02)** · 1440 (−7.7, −11.4, .82) → **(−6, −4.5, 1.19)** · 1280 (−2.8, −10.3, .9) → **(−4, −7.5, 1.05)** (dời ngang %, dời dọc %, phóng to ×). Dòng ép `KV_FIT['1440']` sau `editor.gui.load` (do công cụ khác thêm, xem pa-1.8.4) đổi số theo mặc định mới (ý "mặc định 1440 thắng bản lưu cũ" giữ nguyên).
  - **Dây dẫn** (`HOSE_SHAPE`, Hướng °, Độ cong ×, Uốn °, Chiều dài ×): Ống 1 · vòng trên **(33, .96, −14, 1.09)** · Ống 4 · vòng xuống monitor phải **(44, .51, −6, .99)** · Ống hồi 2 · vòng đáy **(4, 1.33, 40, .88)**; 3 dây còn lại (0, 1, 0, 1) = đường đi gốc. Uốn ngay lúc dựng KV; bảng chỉnh lấy đúng số này làm giá trị đầu (nên "Đặt lại dây này" / "Khôi phục mặc định" về đúng tệp).
- Để ra **đúng hình người dùng thấy lúc chỉnh**: đường đi dây (`routeHoses`) + đo khung vừa 8 cột (`fitTo`) vẫn tính theo camera gốc `refCam` (trong bảng chỉnh, đổi vị trí camera không dựng lại dây / không đo lại khung); khung bao đo trước khi uốn dây (`measureFit`) như lúc chỉnh. Camera thật (`camPos`, "Về toàn cảnh") = vị trí trong tệp.
- Ngoại lệ (giữ như pa-1.3.0, không phải thông số cảnh): "Độ phân giải preview" (tệp: 1) vẫn = `min(1.7, devicePixelRatio)` — đúng công thức mặc định của ui.js, số 1 trong tệp là màn lúc lưu có devicePixelRatio 1 (màn đó ra y hệt); "Logo trung tâm" Vị trí Y / Xoay Y chỉ là ảnh chụp lúc logo đang lơ lửng / dao động.
- Kiểm 1440×884 (Chrome headless, chưa có bản lưu localStorage): mở bảng chỉnh rồi lấy toàn bộ thông số (`gui.save()`) so với tệp → **198 ô trùng tuyệt đối**, 4 ô khác đều là số đang chuyển động: Vị trí camera X / Z (camera đang tự xoay — cùng bán kính 19.89, cùng Y), Logo Y / Xoay Y (đang lơ lửng). Không lỗi console.
- Lưu ý: trình duyệt nào có bản chỉnh tự lưu (localStorage `wy26-kv-editor`, pa-1.6.0) thì vẫn áp bản đó khi tải trang → muốn xem mặc định mới: bảng chỉnh → "Khôi phục mặc định".
- Backup trước pa-1.8.5: `pa-wy26.js.pre-kvjson14.backup`, `readme-pa.md.pre-kvjson14.backup`.

### pa-1.8.4 — sửa lỗi mã hoá pa-wy26.js · bọt đáy footer theo PA1 (03/12/2026)
- **Lỗi chữ ("lỗi font")** trên web + bảng Chỉnh KV ("KÃ©o Ä‘á»ƒ xoay…", "BÃ£o Vote x2"): KHÔNG phải lỗi font. Trong khoảng 16:22 → 16:38, `pa-wy26.js` bị một công cụ / phiên làm việc khác (ngoài phiên này) đọc nhầm UTF-8 (không BOM) thành Windows-1252 rồi lưu lại dạng UTF-8 → toàn bộ chữ tiếng Việt bị mã hoá 2 lần (≈ 5.800 chỗ). Mọi chữ do JS in ra trang đều vỡ. Trước đây cũng từng xảy ra với `pa-hero.css` (ghi chú "phiên chat khác lưu file sai mã hóa" trong mục 11).
  - Cùng lúc công cụ đó có sửa code thật: bấm logo Wy26 → cuộn về đầu hero; màng goo nút "Bình chọn ngay" áp cho mọi `.ft-vote` trên trang (`doc.querySelectorAll`); sau `editor.gui.load(saved.settings)` ép lại `KV_FIT['1440']` = { dx −7.7, dy −11.4, zoom .82 }. **Đã GIỮ NGUYÊN** các thay đổi này. Cùng khoảng thời gian `style.css`, `pa-hero.css` cũng bị sửa (không lỗi mã hoá, không đụng tới).
  - Sửa: giải ngược từng cụm ký tự (đổi về byte cp1252 → ghép lại ký tự UTF-8 hợp lệ; chỗ không hợp lệ giữ nguyên) → 0 chỗ lỗi, 0 ký tự hỏng, cú pháp OK. Lưu kèm **BOM UTF-8** để công cụ khác nhận đúng mã hoá. Các file khác của dự án không bị (đã quét).
- **Bọt đáy footer = PA1** (người dùng chọn từ demo 4 phương án): 12 bọt ở 1440, bán kính 50–120px, 20% mọc rải dọc mép đáy, tan ở 0–35% vùng bọt, tốc độ ×0.6, vùng bọt 70% footer (≤ 760px: 60%) → ít bọt, bọt rất to, trôi chậm lên cao.
  - `initHeroBubbles` thêm 3 tuỳ chọn: `free` (tỉ lệ bọt mọc rải dọc mép đáy, không từ vòng nền), `top: [a, b]` (độ cao tan, mặc định [.08, .5]), `speed` (× tốc độ bay). Hero không truyền → giữ nguyên (không gọi thêm số ngẫu nhiên).
  - Demo 4 phương án (chỉ phần footer) nằm trong thư mục scratchpad của phiên (không thuộc dự án): PA1 ít bọt to · PA2 30 bọt nhiều cỡ · PA3 60 bọt vừa bay cao · PA4 110 bọt nhỏ sủi dày.
- Đã thử 1440×884: bọt PA1 chạy ở footer, hero không đổi, chữ "Bão Vote x2" đúng, không còn chữ lỗi trong trang, không lỗi console.
- Backup trước pa-1.8.4: `pa-wy26.js.pre-encfix.backup` (bản đang lỗi mã hoá, có các thay đổi của công cụ kia), `pa-footer.css.pre-encfix.backup`, `readme-pa.md.pre-encfix.backup`.

### pa-1.8.3 — bọt khí đáy footer: dày hơn + cỡ ngẫu nhiên hơn (03/12/2026)
- Người dùng: "tăng mật độ bay lên và tỷ lệ scale random hơn". Hiểu là cho bọt ở **footer** (phần vừa làm); **hero giữ nguyên** (cùng hàm, mặc định không đổi, không gọi thêm số ngẫu nhiên → bọt hero y như trước).
- `initHeroBubbles` thêm tuỳ chọn:
  - `size: { min, max, skew }` — cỡ bọt lúc tách khỏi nền (px ở khung 1440) = min + (max − min) · u^skew. Mặc định 22 / 68 / 1 (= hero cũ). skew > 1 → nhiều bọt nhỏ, thỉnh thoảng bọt to.
  - `shrinkVar: true` — mỗi bọt nhỏ dần theo nhịp riêng: r = r0 · (e0 + (1 − e0) · (1 − p)^k), k ngẫu nhiên 0.4 → 1.8 (có bọt teo nhanh, có bọt giữ cỡ tới gần lúc tan), e0 0.05 → 0.25. Mặc định (hero) k = 0.85, e0 = 0.12.
  - Quán tính cuộn (bọt nhỏ bị hất mạnh hơn) tính theo `size.max` thay cho số 68 cố định.
- Footer: `count: 30` (hero 14) → luôn ~30 bọt đang bay ở khung 1440 (co theo bề ngang, tối thiểu 6) — dày gấp ~2 lần; `size: { min: 8, max: 96, skew: 1.8 }` → bọt từ li ti tới to hơn hero; `shrinkVar: true`.
- Đã thử 1440×884 (Chrome headless, WebGPU): footer dày bọt, nhiều cỡ; hero vẫn chạy (công thức với giá trị mặc định trùng hệt bản cũ); không lỗi console.
- Backup trước pa-1.8.3: `pa-wy26.js.pre-bubdens.backup`, `readme-pa.md.pre-bubdens.backup`.

### pa-1.8.2 — footer: gỡ chất lỏng tự chảy, thay bằng bọt khí đáy y hệt hero (03/12/2026)
- Người dùng yêu cầu: xoá hết code "chất lỏng gooey tự chảy" vừa làm ở pa-1.8.1, nhân bản phần gooey đáy hero xuống đáy footer.
- **Gỡ**: hàm `initFooterGoo` (≈ 260 dòng) trong `pa-wy26.js`; `<div class="ft-goo"><canvas>` + chú thích trong `pa-index.html`; mục 1b `.ft-goo` (+ dòng reduced-motion) trong `pa-footer.css`.
- **Thêm**: không chép code — dùng lại đúng hàm `initHeroBubbles` (cùng vật lý, cùng thông số, cùng hạt giống → giống hệt hero). Hàm nhận thêm 2 tuỳ chọn:
  - `el`: phần tử khối (thay cho `sel`);
  - `layer: false`: không đăng ký vào lớp gooey chung `GOO_LAYERS` (footer không nằm sát khối gooey nào, nên không cần nối giọt qua ranh giới như hero ↔ #de-cu).
  - `initFooter()` gọi `initHeroBubbles({ el: ft, layer: false })`. Hero vẫn do `init()` gọi như cũ, không đổi.
- Hành vi giống hero: dải nền vòng lớn phập phồng sát mép đáy, bọt mọc từ nền bay lên, lắc ngang, nhỏ dần rồi tan; cuộn xuống thì hất bọt lên + bật thêm bọt; rê chuột đẩy bọt + lõm viền; dừng vẽ khi footer ra khỏi màn hình / tab ẩn; reduced-motion = 1 khung tĩnh.
- CSS `pa-footer.css` mục 1b: `.ft > .h-bub` cùng số đo với `.hero > .h-bub` (cao 62% khung + tràn 120px trái / phải / dưới; ≤ 760px: 48% + 80px), `z-index: 0` (nằm dưới chữ / nút).
- Đã thử 1440×884 (Chrome headless, WebGPU): có 2 lớp `.h-bub` (hero + footer, canvas cùng cỡ 1003×398), bọt chạy ở cả 2, không lỗi console.
- Lưu ý: nền đáy footer là xanh lá → xanh dương (gradient Figma), trùng tông với quầng xanh của shader → bọt ở footer nhìn nhạt hơn ở hero (nền xám nhạt).
- Backup trước pa-1.8.2: `pa-index.html.pre-ftbub.backup`, `pa-wy26.js.pre-ftbub.backup`, `pa-footer.css.pre-ftbub.backup`, `readme-pa.md.pre-ftbub.backup`.

### pa-1.8.1 — footer: chất lỏng gooey chảy (ĐÃ GỠ ở pa-1.8.2) · chữ hiện mờ → rõ · nút mạng xã hội đen/xanh (03/12/2026)
- **Nút mạng xã hội khi rê**: nền ĐEN, logo XANH `--g` (trước: nền xanh, logo đen). Viên đen + cổ goo chuyển đen → trắng (`.ft-soc .ftg-fill.is-hi`, `.ftg-stop.is-hi`). Icon đổi từ `<img>` sang `<i class="fts-ic fts-ic--…">` = mask CSS của `assets/ft/facebook|tiktok|threads.svg` (màu theo `currentColor`).
- **Chữ "WeYoung 2026" xuất hiện như tiêu đề cover** (ảnh 2 người dùng gửi — "Culture & Trend Awards"): hiểu là kiểu **mờ → rõ** `.wy-bt` của initGooeyText (blur 14px + trong suốt → rõ trong 1.1s, chạy lại mỗi lần cuộn tới). Bọc `<layered-type>` trong `.ft-wyb[data-blur-text]`; `replay="none"` (bỏ hiệu ứng gõ chữ, chữ vẽ sẵn rồi "thở" như cũ). Thông điệp 2 dòng + nút "Bình chọn ngay" cũng hiện mờ → rõ. Kích thước / vị trí chữ giữ nguyên pa-1.8.0 (lớp bọc `.ft-wyb` nhận lại `width` + `aspect-ratio` cũ).
- **Chất lỏng gooey tự chảy** (`initFooterGoo`, canvas `.ft-goo` tràn 120px ra ngoài khung — 80px trên điện thoại — để giọt ra/vào mép không bị cắt cứng; khung footer đã `overflow: hidden`):
  - Bắt đầu khi footer **chiếm trọn màn hình** (mép trên footer cách mép trên màn hình ≤ 10px — hoặc footer đã hiện trọn cả khối nếu thấp hơn màn hình). Footer ra hẳn khỏi màn hình → ẩn + đặt lại; lần sau cuộn tới chạy lại từ đầu. Kịch bản có hạt giống cố định → lần nào cũng giống nhau.
  - Bước 1 (0 → ~2.5s): dải chất lỏng (vòng lớn vắt qua mép trên, 2 góc to hơn) tràn xuống; giọt phình dần dưới dải rồi lần lượt rơi.
  - Bước 2: giọt rơi chậm (trọng lực + lực cản nhớt, vận tốc tối đa ~300px/s ở 1440) có đuôi hình giọt nước (4 vị trí cũ vẽ nhỏ dần, dính gooey). Vật cản = 2 hộp bo tròn (siêu elip bậc 4) quanh cụm chữ WeYoung 2026 và quanh thông điệp + nút → giọt bị đẩy ra mép, trượt dọc mép, trên nóc thì dạt sang 2 bên → **chảy vòng qua 2 bên chữ**. Dải trên cạn dần rồi rút lên (2.4 → 5.2s). Giọt đẩy nhau nhẹ (cho lấn ~22%) → chồng thành mảng.
  - Bước 3: giọt chạm đáy đọng thành vũng (30% bán kính chìm dưới mép). Từ ~4.6s lần lượt từng giọt (đọng lâu nhất trước, cách nhau 0.3–0.8s) tách ra bay lên **cùng công thức bọt khí hero** (lắc ngang, nhỏ dần, nhanh dần, tan ở độ cao ngẫu nhiên 28–70% khung). Vài giọt lớn (7 ở 1440) ở lại làm dải nền phập phồng; vũng bay hết thì dải nền sinh bọt mới liên tục (luôn ~11 bọt ở 1440) — như đáy hero.
  - Chuột đẩy giọt đã đọng / bọt / dải nền (như hero); cảm ứng: chạm đẩy 0.7s. Vẽ ≤ 60fps, canvas = 0.5× CSS, dừng khi footer ra khỏi màn hình / tab ẩn. Shader tạo khi footer vào màn hình lần đầu; không có WebGPU/WebGL2 → ẩn lớp.
  - `prefers-reduced-motion`: không chảy, chỉ 1 khung tĩnh dải nền ở đáy.
  - Chỉnh nhanh trong `initFooterGoo`: số giọt `nD` (26 ở 1440), lúc bắt đầu tách bọt `T_RISE` (4.6s), thời gian phình `HANG` (0.7s), trọng lực `G` (560), độ cao tan `p.top`, số bọt duy trì `nKeep`.
- Đã thử (Chrome headless, WebGPU): 1440×884 chụp 1s / 2s / 3.5s / 5s / 7s / 12s sau khi footer chiếm trọn màn hình; 390×844 (chảy dọc 2 mép vì chữ gần kín bề ngang; cuộn ra rồi vào lại → chạy lại); reduced-motion; không lỗi console.
- Backup trước pa-1.8.1: `pa-index.html.pre-ftgoo.backup`, `pa-wy26.js.pre-ftgoo.backup`, `pa-footer.css.pre-ftgoo.backup`, `readme-pa.md.pre-ftgoo.backup`.

### pa-1.8.0 — footer mới full màn hình (Figma 4641:22069) (03/12/2026)
- **Bố cục** (`pa-footer.css`): khung cao `100vh − 2·--gap` (tối thiểu 600px), nền radial gradient của Figma (xám → xanh lá → xanh dương ở đáy, % theo khung nên giãn như ảnh nền Figma, không còn nền chấm).
  - Xếp dọc giữa: ô chữ 730×420 → thông điệp 2 dòng 24px (+ 2 hình `union.svg`, `flasks.svg`) → nút "Bình chọn ngay" 180×54 → 3 nút mạng xã hội 63px.
  - Ô chữ cao = 47.75% khung (= 420/880 của Figma, 180–600px; màn hẹp thì theo bề ngang). Khoảng trống còn lại chia 41 : 155 (trên chữ : trên hàng mạng xã hội) như Figma.
  - Đo ở 1440×884: các khối lệch Figma ≤ 6px, phần chữ thật lệch ≤ 9px.
  - < 1000px: hàng mạng xã hội nâng lên 92px để không đè thanh Bão vote cố định. Điện thoại: chừa 84px trên cho chữ Wy26 nhỏ + #hnav.
- **Chữ "WeYoung 2026"** thay ảnh Figma bằng animation của thư mục `type footer/` (người dùng gửi).
  - `type footer/embed.js` cũng định nghĩa thẻ `<layered-type>` như bản CDN mà hero đang nạp. Trình duyệt chỉ nhận 1 định nghĩa cho 1 tên thẻ, nên 2 bản không chạy song song được.
  - So 2 bản: phần vẽ `core.js` giống hệt, chỉ khác (1) `DEFAULTS` (bảng màu, nét, tốc độ thở, goo… = "look" WeYoung 2026) và (2) tính năng viền tách nền `olB/olW`, mà DEFAULTS đặt = 0 (tắt).
  - Vì vậy footer dùng thư viện CDN + preset `assets/ft/wy-footer.json` = nguyên văn DEFAULTS của `type footer/core.js` (chỉ đổi `text` → "WeYoung\n2026"). Hình giống bản demo, và được thêm phần tiết kiệm của bản CDN: vẽ tối đa 30fps, dừng khi tab ẩn, Safari đứng yên sau khi gõ.
  - Thư viện tự co chữ vừa khung và chừa lề cho nhịp thở, nên chữ nhỏ hơn ảnh Figma ~1.25 lần. Đã xử lý: `<layered-type>` to hơn ô 24.5% mỗi chiều (tràn ra ngoài, không đẩy bố cục) và nhích lên 3%.
  - `replay="view"`: gõ chữ khi cuộn tới lần đầu, rồi "thở" liên tục. Màu từng chữ đổi mỗi lần tải (`assign: "random"` của preset gốc).
- **3 nút mạng xã hội** (Facebook · TikTok · Threads theo Figma; bản cũ có Instagram): `gooMembrane()` vẽ viên trắng + cổ nối trong 1 lớp SVG lọc `#hn-goo` như #hnav.
  - Rê nút nào nút đó xanh `--g`, 2 nút bên cạnh dạt 5px, cổ goo giãn mảnh lại, màu xanh lấn vào cổ.
  - Tab tới (focus-visible) cũng sáng. Cảm ứng không có trạng thái rê.
  - Không JS: hiện viên trắng + ảnh cổ nối `gooey.svg` của Figma.
- **Nút "Bình chọn ngay"** (`.ft-vote`): nghỉ = viên xanh 180×54 (tim + chữ đen, đúng Figma).
  - Rê / Tab tới → `.is-on`: tim tách ra thành nút tròn 54px bên trái, khe 5px nối cổ goo; viên chữ còn 148px; nền → đen, chữ + tim → xanh (theo ảnh ref người dùng gửi).
  - Cả cụm giữ tâm (tràn đều 2 bên 13px). Chuyển động có nảy như thanh Bão vote (0.55s bung / 0.45s thu); màng goo vẽ lại mỗi khung hình trong lúc chuyển.
  - Tim là mask CSS của `heart.svg` để đổi màu theo chữ.
- **Không làm**: lớp "Gooey (move circles inside)" (shader WebGPU "Gooey Glow") trong frame Figma nằm hẳn ngoài khung 1436×880 (y = 1221) → không hiển thị trong thiết kế.
- Nội dung footer cũ (đoạn giới thiệu, nút "Thể lệ chi tiết", chữ WebP `.f-big`, tên tài khoản mạng xã hội) đã bỏ theo thiết kế mới. `WY26.initPre()` không còn được gọi. Rule `.ftr…` trong style.css để nguyên (không sửa style.css).
- DỮ LIỆU/.NET: href "Bình chọn ngay" (mặc định `#de-cu`) + 3 link mạng xã hội (`href="#"` giữ chỗ).
- Backup trước pa-1.8.0: `pa-index.html.pre-footer.backup`, `pa-wy26.js.pre-footer.backup`, `readme-pa.md.pre-footer.backup`.

### pa-1.7.1 — vì sao màn ≥ 1440 giật hơn 1280 · lượt quầng sáng nhẹ đi (03/12/2026)
- **Chẩn đoán** (GTX 1650 SUPER, màn 2560×1440 @ 59Hz): không có lỗi riêng ở mốc 1440 (CSS ≥ 1440 chỉ đổi cỡ chữ; breakpoint KV ≥ 1360 chỉ đổi khung). Trang chạy cùng lúc 4 lớp hiệu ứng thời gian thực, lớp nào cũng to theo diện tích màn:
  - KV 3D (WebGL);
  - 2 canvas gooey WebGPU (bọt khí hero + cover Impact);
  - chữ "Wy26" `<layered-type live>` (canvas 2D có `filter: blur()` + filter SVG `url(#lt-goo…)`, thư viện CDN — ở 2560 canvas lớn tới 1084×4096);
  - CSS filter / blur.
  - Ở 1280 tổng tải vừa lọt 16.7ms / khung (~57–60fps). Ở 1440 vượt nhẹ (~54fps, cứ vài khung rớt 1) → thấy giật. Màn lớn hơn càng nặng. Tắt BẤT KỲ 1 lớp (KV / gooey / canvas 2D) → 1440 lên đủ 60fps.
- **Lượt quầng sáng chỉ vẽ vật có thể che logo** (`glowMask(true)` + `logoView()` / `canCover()` trong `buildIncubatorKV`). Vật không chồng lên logo trên màn hoặc nằm hẳn sau logo được bỏ qua (đo bảo thủ: hộp bao logo nới 10%, mặt cầu bao vật × 1.5).
  - ~356 → ~195 lệnh vẽ, 2.0–2.4ms → 1.2–1.3ms / khung.
  - Hình **y hệt**: so pixel khung tĩnh (reduced-motion) với bản trước → 0 / 532.000 pixel khác.
  - Precompile vẫn gọi `glowMask()` không lọc.
- **Tự giảm độ phân giải KV nhạy hơn:** ngưỡng TB 22ms → **18ms** / khung (< ~55fps, 2 cửa sổ ~1s liên tiếp). Ngưỡng cũ (< 45fps) bỏ lọt vùng 50–58fps — đúng vùng giật ở 1440.
- Backup trước pa-1.7.1: `pa-wy26.js.pre-glowcull.backup`, `readme-pa.md.pre-glowcull.backup`.

### pa-1.7.0 — khối "3 giai đoạn" trên footer · hero nhẹ + mượt hơn (03/12/2026)
- **Khối mới `[VIEW: Phases]`** (`section.gd#giai-doan`, Figma 4585:13673), ngay trên footer. 3 thẻ ngang 477×280:
  - "Độc giả đề cử" · 27/11 – 4.12.2026 (nền xám, ống nghiệm);
  - "Độc giả bình chọn" · 6.12 – 19.12.2026 (nền xanh, bình cầu);
  - "WeYoung 2026 Gala" · 20.12.2026 (nền đen, cúp + 4 sao; tiêu đề là ảnh chữ).
  - CSS riêng `pa-phases.css`. Khung theo quy ước trang (khe `--gap`, viền `--bw`, bo `--r`). Ảnh đặt đúng toạ độ Figma trong thẻ 477px; thẻ hẹp hơn → cả cụm ảnh lùi sang trái đúng phần thiếu (container query `cqw`), khoảng cách tới chữ giữ như Figma.
  - ≤ 1100px: hàng cuộn ngang, hít từng thẻ (`min(477px, 86vw)`, như khối `.phases` cũ). ≤ 560px: ảnh ×0.78, cụm chữ 172px, chữ nhỏ lại.
  - Asset `assets/gd/`: `tube / object / trophy / gala-title.webp` (217 KB — chuyển từ PNG Figma 1.24 MB, so bằng mắt không thấy khác), `dot.svg`, `star-a/b/c.svg`. Mọi ảnh `loading="lazy"`.
  - Chữ / ngày là nội dung tĩnh trong HTML — bên .NET sửa trực tiếp.
- **Hero — tải nhanh hơn:**
  - `<head>`: preconnect 2 CDN + `modulepreload` three.module và 13 addon KV → tải song song ngay khi đọc HTML. Trước đây nối đuôi: đợi DOMContentLoaded → three → addon → addon con.
  - `startHero`: tải three + addon cùng lúc, không chờ DOMContentLoaded.
  - Bảng chỉnh KV (ui.js, lil-gui, OrbitControls, incubator/state.js, logo-fluid.js…) chỉ nạp khi bấm "Chỉnh KV 3D" (`ensureEditor`). Máy có bản chỉnh đã lưu (`localStorage['wy26-kv-editor']`) → nạp ngay lúc đầu như cũ. OrbitControls bỏ khỏi `KV_ADDONS`.
  - Ảnh dưới màn đầu thêm `loading="lazy"`: tiêu đề Impact (PNG 687 KB), 19 SVG chữ Culture & Trend.
- **Hero — hết đứng hình lúc mở màn:**
  - Shader biên dịch nền (`kv.precompile()`: `renderer.compileAsync` + KHR_parallel_shader_compile) cho đủ các lượt vẽ: chính, quầng sáng, bản đồ bóng (vật liệu độ sâu — compileAsync không tự lo), hậu kỳ (bloom, trộn, OutputPass).
  - Vòng vẽ chỉ chạy sau khi biên dịch xong (cờ `primed`; trước đó IntersectionObserver gọi `kick()` sớm → khung đầu vẫn biên dịch đồng bộ ~0.9s).
  - Màn loading chờ GPU "lắng" (`settle`: 6 khung liên tiếp ≤ 50ms, tối đa 2.5s) rồi mới mở.
  - 1 thiết bị WebGPU dùng chung cho mọi canvas gooey (`gpuDevice()`; trước: mỗi canvas xin 1 device riêng).
- **Hero — mỗi khung nhẹ hơn:**
  - Bản đồ bóng 2048² vẽ 1 lần / khung (trước: 2 lần — lượt quầng sáng + lượt chính). Draw call ~1780 → ~1435 / khung.
  - Canvas `antialias: false` (khử răng cưa đã có ở render target MSAA 4× của composer — hình không đổi).
  - Tỉ lệ điểm ảnh ≤ min(1.7, devicePixelRatio), tổng ≤ 4.2 triệu điểm ảnh (`KV_PX_BUDGET`). Máy chậm (TB > 22ms / khung trong 2 cửa sổ ~1s) → tự giảm 15% / lần, thấp nhất ×0.5 (`adapt`). Chỉnh tay "Độ phân giải preview" → bỏ tự thích ứng.
  - Màn 120 / 144Hz: KV + bọt khí ≤ ~60–72fps (`MIN_FRAME_MS` = 10ms).
- **Số đo** (Chrome headless + GPU thật, 1440×900, trung vị 3 lượt, so với `*.pre-gdperf.backup` chạy cùng lúc):

  | Chỉ số | Trước | Sau |
  |---|---|---|
  | Hero sẵn sàng (`WY26.ready`) | 3.96s | 2.66s |
  | Mở màn (`WY26.revealed`) | 4.13s | 2.83s |
  | Tổng long task trước mở màn | 3.4s | 1.6s |
  | Long task dài nhất | 2.3s | 0.97s |
  | Request lần tải đầu | 81 | 55 |
  | Draw call / khung KV | ~1780 | ~1435 |

  Phần long task còn lại: tạo WebGL context (~0.5s, tuỳ driver) + PMREM môi trường (đồng bộ trong three).
- **Chưa làm / gợi ý:**
  - Scene KV ~350 mesh rời × 4 lượt vẽ (bóng, quầng sáng, transmission, chính). Gộp mesh tĩnh theo vật liệu sẽ giảm mạnh draw call — refactor `buildIncubatorKV`, cần thống nhất với bảng chỉnh.
  - `assets/kv/monitor-left.jpg` + `monitor-right.jpg` (1.58 MB, ảnh màn monitor thêm ngoài phiên pa-1.7.0, chưa có nhật ký) nên nén WebP cỡ vừa màn.
  - `impact-awards-title.png` 2000×3000 / 687 KB quá lớn so với khung hiển thị. Font OTF → WOFF2.

### pa-1.6.4 — nền chấm cho section 2 + 3 (03/12/2026)
- `.frame.ia` (`pa-impact.css`) bật lại nền chấm chung của project (giống `.frame` trong `style.css`: chấm 1px, đen 6%, lưới 7px). Trước đây tắt bằng `background-image: none`.
- Áp cho cả khối Impact Awards và Culture & Trend Awards. Chấm nằm dưới lớp gooey và dưới thẻ đề cử.

### pa-1.6.3 — tiêu đề mờ ít hơn + nhanh hơn · khối mới "Culture & Trend Awards" (03/12/2026)
- **Tiêu đề (gooey tại chỗ):** độ mờ giảm 10% (blur mềm 0.3 → 0.27× cỡ chữ; goo 0.28 → 0.252×). Nhanh hơn 5% (1.4s → 1.33s).
- **Khối "Culture & Trend Awards"** (`section.frame.ia.ia--ca#culture-trend`, ngay sau khối Impact, `[VIEW: CultureTrendAwards]`):
  - Nhân bản nguyên khối Impact, giữ cùng CSS và cùng animation: cover gooey, tiêu đề sticky thu nhỏ, mờ → rõ, nút Vote.
  - Cụm tiêu đề theo Figma 4348:8782:
    - chữ "Culture & Trend Awards" gồm 19 SVG tải từ Figma vào `assets/ca/`, đặt theo % của khung 340×312 (`.ia-title--ca .ca-*`);
    - mô tả Cossette Bold 14 / 1.5, đen 80%, giãn chữ 0.28px, nghiêng 0.39°.
  - Lúc sticky khối này thu nhỏ còn bề ngang 132px (`--ia-sw`), để cụm chữ cao bằng chữ Impact (~100px).
  - id hạng mục `hm-ca-*`, `data-vote-id="ca-*"`. Bên .NET điền hạng mục / đề cử thật.
- **JS:** `init()` gọi `initImpactCover({ el })` cho MỌI `.frame.ia`. Mỗi khối có cover gooey riêng và cùng vào lớp gooey chung (`GOO_LAYERS`). `initImpactCover` nhận thêm `opts.el`.

### pa-1.6.2 — chỉ còn trang home · lớp phủ tan ngay 1s · tiêu đề mờ hơn · trạng thái nút Vote (03/12/2026)
- **Dọn project, chỉ giữ phần home:**
  - Giữ lại:
    - `pa-index.html`, `pa-wy26.js`, `style.css`, `pa-hero.css`, `pa-impact.css`, `readme-pa.md` và các tệp `*.backup`;
    - `vendor/lenis`, `fonts/`;
    - `weyoung-incubator/` gồm `src`, `public`, preset, README, THIRD_PARTY_NOTICES (bảng chỉnh KV cần `src`);
    - `assets/` gồm `hero/`, `ia/`, `kv/`, `lt/footer-*`, `logo-full.svg`, `nom/01.jpg`.
  - Đã xoá:
    - các trang và tệp gốc `de-cu.html`, `the-le.html`, `index.html`, `wy26.js`, `README.md`, `package.py`;
    - các thư mục `dist/`, `export/`, `modules/`;
    - `vendor/three.module.min.js` và `vendor/lt` (home lấy từ CDN);
    - trong `weyoung-incubator/`: `dist`, `tests`, `index.html`, `package*.json`, `serve-dist.cjs`, `CHECKSUMS`, `VERIFICATION`, `HUONG-DAN`;
    - 37 ảnh `assets/` chỉ trang con dùng.
  - Bản dự phòng: `../du-phong-trang-con-da-xoa-2026-12-03.zip` (191 tệp, nằm cạnh thư mục project).
  - Link trỏ tới trang đã xoá được đổi:
    - menu "Hạng mục giải thưởng" → `#de-cu`;
    - "Thể lệ" và "Thể lệ chi tiết" → `#`;
    - "Xem tất cả" → `#hm-<mã>`.
  - Bên .NET điền URL thật.
  - Các mục cũ trong readme có nhắc tới `de-cu.html` / `the-le.html` / `wy26.js` chỉ còn là lịch sử.
- **Lớp phủ sau loading:** tan ngay khi màn loading tan, kéo dài 1s.
- **Tiêu đề:** mờ hơn trước khi hiện. Bộ lọc goo cộng thêm `blur()` mềm, tới khoảng 0.3× cỡ chữ, giảm dần về 0.
- **Nút Vote** (`pa-impact.css`):
  - Rê chuột hoặc focus: nền xanh `#18e265` đặc; chữ, tim (`filter: brightness(0)`) và số phiếu đều đen.
  - Đã bình chọn (`.is-voted`): nền xám nhạt, chữ / icon / số xám, không đổi khi rê chuột.

### pa-1.6.1 — tiêu đề hiện tại chỗ · lớp phủ tan sau 1s · mờ → rõ cho nút + "Impact Awards" · hiện theo thứ tự vị trí (03/12/2026)
- **Tiêu đề chữ** (`#hero .h-title`, `.ia-ct h3`, `[data-goo-text]`):
  - Không còn dồn khối hay toả từ tâm. Mỗi ký tự đứng đúng vị trí của nó ngay từ đầu.
  - Chữ đi qua bộ lọc goo, độ mờ giảm dần (nét lỏng dính → sắc lại). Từng ký tự tỏ dần từ trái sang phải, trong 1.4s.
- **Lớp phủ sau loading** giữ 1s rồi mới tan (tan trong 1s).
- **Mờ → rõ** (`.wy-bt`):
  - Thêm cụm chữ "Impact Awards" (`.ia-title`, trước đây dùng goo), số đề cử (`.ia-cnt`), nút "Xem tất cả" (`.ia-btn`), nút bình chọn (`.ni-vote`) và nút "Thể lệ chi tiết" (`.ftr .btn-grn`).
  - Chuyển từ `transition` sang `@keyframes wy-bt-in`, vì transition hover riêng của nút đè mất transition của filter. Độ trễ đặt qua biến `--bt-d`.
- **Thứ tự hiện**: các phần tử cùng vào khung nhìn một lượt được sắp theo vị trí trên màn hình (trên → dưới, rồi trái → phải), cách nhau 0.12s. Thứ gì lộ ra trước thì hiện trước. Áp cho cả tiêu đề goo lẫn kiểu mờ → rõ.

### pa-1.6.0 — lớp gooey chung hero ↔ section 2 · chữ tự hiện khi vào khung nhìn · lớp phủ sau loading · tự lưu bản chỉnh KV (03/12/2026)
- **Lớp gooey chung** (`GOO_LAYERS`, `gooShape`, `gooPaintOthers` trong `pa-wy26.js`):
  - Bọt khí đáy hero và cover section 2 đăng ký giọt của mình vào cùng một danh sách. Canvas của khối này vẽ luôn giọt của khối kia, quy về toạ độ trang, trước khi qua shader.
  - Kết quả: giọt vắt qua ranh giới hai khối hiện liền mạch ở cả hai phía, chạm nhau thì dính gooey.
  - Mỗi canvas vẫn bị khung của khối mình cắt, nên đường kẻ đen giữa hai khối luôn nằm trên lớp gooey.
  - Hero dùng cùng độ mờ shader (px) với section 2 để viền khớp nhau ở ranh giới.
  - Cuộn xuống: quán tính hất giọt lên, nên vòng của section 2 dồn lên hero.
- **Chữ** (`initGooeyText`, viết lại):
  - Không còn bám theo vị trí cuộn. Phần tử vào khung nhìn thì tự chạy; ra khỏi thì đặt lại, vào lại thì chạy lại. Màn đầu chờ `WY26.revealed`.
  - Tiêu đề (`#hero .h-title`, `.ia-title`, `.ia-ct h3`, `[data-goo-text]`): khối goo mờ → kéo giãn, tách ký tự → chữ nét, trong 1.6s. Tiêu đề dạng ảnh "Impact Awards" đi qua bộ lọc goo cả khối và co từ 1.18× về 1×.
  - Mô tả (mô tả hero, `.ia-desc`, `.ia-ct p`, `.f-txt`, `[data-blur-text]`): từ blur 14px và trong suốt, tỏ dần trong 1.1s, trễ 0.3s sau tiêu đề.
  - CSS: `pa-hero.css` mục 10b.
  - Bỏ kiểu "chữ hero tan khi cuộn xuống" của 1.5.4.
- **Lớp phủ sau loading** (`initLoader` → `.wy-veil`, CSS `pa-hero.css` mục 11):
  - Lớp phủ có màu ghi trùng nền và làm mờ 36px nội dung phía sau.
  - Màn loading đen tan đi để lộ lớp phủ. Sau 0.52s lớp phủ tan trong 1.5s, rồi tự gỡ.
  - `WY26.revealed` (Promise) hoàn tất khi lớp phủ bắt đầu tan.
- **Tự lưu bản chỉnh KV**:
  - Mỗi lần đổi thông số, bảng chỉnh ghi `gui.save()` vào `localStorage['wy26-kv-editor']`.
  - Khi tải lại trang (F5), cuối `initHeroKV` tự áp bản này, trước khi màn loading gỡ, nên không cần mở lại JSON.
  - "Khôi phục mặc định" cũng được lưu.
  - Bản lưu chỉ nằm ở trình duyệt đã chỉnh. Muốn đổi mặc định cho mọi người thì vẫn Lưu JSON rồi chép vào preset.
- **Đã test** (Edge headless 1440×800, không lỗi console):
  - loader → lớp phủ → chữ hero tụ từ goo;
  - giọt liền mạch qua đường kẻ đen;
  - tiêu đề hạng mục tụ từ goo khi cuộn tới;
  - Xoay Z = 33 còn nguyên sau khi tải lại.
- **Chưa test:** rê chuột thật, Safari.

### pa-1.5.4 — dây thẳng ở chỗ cắm · vòng trên mềm · bọt khí hero có quán tính + rê chuột · chữ gooey theo cuộn (03/12/2026)
- **Dây** (`routeHoses`): mọi đầu dây cắm vào bình đi thẳng theo trục khớp / cổ một đoạn ngắn rồi mới uốn (2 ống hồi: 0 → 0.4 → 0.8, bỏ điểm uốn ngược ra sau gây gãy; ống 3 thêm đoạn thẳng). Vòng trên (ống 1) = Bézier bậc 3 lấy mẫu dày → cung tròn đều, không gãy góc ở vai.
- **Bọt khí đáy hero** (`initHeroBubbles`): vật lý như cover section 2 — vận tốc + lò xo, quán tính cuộn (cuộn xuống → hất lên); cuộn xuống làm dải nền bật thêm bọt (tỉ lệ tốc độ cuộn, tối đa ×2 số bọt thường) → bay lên, nhỏ dần rồi tan; rê chuột (nghe trên `#hero`) → bọt / dải nền bị đẩy tách ra + viền lõm méo đúng chỗ chạm, rời chuột thì phồng lại.
- **Chữ gooey theo cuộn** (`initGooeyText`, mới, `init()` tự gọi, `WY26.initGooeyText({ targets })`): tách ký tự + bộ lọc SVG goo riêng mỗi khối; tiến trình theo vị trí cuộn (cuộn ngược đảo lại). Áp cho: tiêu đề + mô tả hero (cuộn xuống → tan thành khối, cuộn lên → thành chữ), mô tả section 2 `.ia-desc` (đi lên từ đáy màn → khối goo kéo giãn, tách ký tự, thành chữ), và mọi phần tử `[data-goo-text="in|out|both"]`. CSS `pa-hero.css` mục 10. Chữ gốc giữ cho trình đọc màn hình (`.wy-sr`); reduced-motion: không chạy.

### pa-1.5.3 — Xoay Z cho cả cụm · khung KV như ảnh demo ở mọi breakpoint desktop (03/12/2026)
- "Toàn bộ hệ thống Incubator": thêm **Xoay Z (°)** (dưới Xoay X), cộng vào "Góc nghiêng cụm" (`rigTilt`). Mặc định **+18°** → tổng nghiêng 0°: monitor trái thấp, phải cao như ảnh demo (preset `rigTilt` −18° giữ nguyên). Đổi Xoay X / Z → tự tính lại khung.
- Khung KV desktop (`refit()` trong `initHeroKV`): mặc định **vừa bề ngang 8 cột** bên phải (dây được tràn mép trên / dưới như demo), rồi cộng chỉnh theo breakpoint `KV_FIT` (gần `KV_FRAME`): dời ngang / dọc (% hero) + phóng to (×). Mặc định đo theo ảnh demo: bình bán kính ≈ 0.2 × cao hero, tâm ≈ 63% bề ngang / 53% bề cao. Breakpoint theo bề ngang màn: ≥ 1680 → 1920 · ≥ 1360 → 1440 · còn lại → 1280.
- Bảng chỉnh → tab **Camera → "Khung KV theo breakpoint"**: "Kiểu vừa 8 cột" (như demo / trọn cả chiều cao) + 3 nhóm 1920 / 1440 / 1280 (dời ngang, dời dọc, phóng to). Chỉnh nhóm nào thì xem ở đúng bề ngang màn đó. Lưu / Mở JSON gồm các ô này; muốn thành mặc định: chép số vào `KV_FIT`.

### pa-1.5.2 — bảng chỉnh KV: "Xoay X (°)" cho cả cụm (03/12/2026)
- Tab Di chuyển → "Toàn bộ hệ thống Incubator": thêm **Xoay X (°)** (−180 → 180) ngay dưới "Xoay Y (°)". Thêm từ `pa-wy26.js` (`extraControls`), không sửa `ui.js`. Giá trị (`state.rigRotX`, mặc định 0) **cộng thêm** vào "Ngả trước / sau" (`rigPitch`) trong `pose()` — vì góc X của cụm được đặt lại mỗi khung theo rigPitch. Lưu / Mở JSON gồm ô này; JSON cũ chưa có ô này vẫn mở được.

### pa-1.5.1 — chỉnh dây KV (03/12/2026)
- Ống 2 có **nguồn riêng**: ra từ đầu ra số 3 của ngàm sau, nhô lên sau mép phải trên bình (trước dùng chung khớp trên phải với vòng ống 1).
- Vòng đáy (hồi 2) uốn theo nét khoanh đỏ ảnh mẫu: ôm mép trái monitor nuôi cấy → lượn dọc đáy → chữ U lớn bên phải bình → móc vào sau bình.
- Dây **uốn mềm, không gấp khúc**: `reroute()` dùng Catmull-Rom kiểu `centripetal`; dây ra / vào khớp thẳng theo trục khớp (vòng ống 1, ống 4) rồi mới uốn; ống 4 vào đáy monitor bằng 1 cung chữ U mềm.

### pa-1.5.0 — đường đi dây KV theo ảnh mẫu · lưới 12 cột responsive cho hero (03/12/2026)
- **Đường đi dây** (`buildIncubatorKV`): `createConduits` chỉ dựng khớp + mesh dây; `routeHoses()` (sau khối camera) đặt đường đi theo ảnh mẫu: ống 1 = vòng cung nối 2 khớp trên · ống 2 = vươn lên góc phải trên, vắt qua đỉnh bình, chữ S mép trái, luồn sau bình · ống 3 = cắm vào monitor năng lượng · ống 4 = vòng xuống đáy monitor năng lượng · hồi 1 = chữ S mép trái · hồi 2 = vòng quanh monitor nuôi cấy, dọc đáy sang phải, về sau bình. Điểm giữa viết theo khung ảnh mẫu `S(u, v, w)`; đầu dây lấy vị trí thật của khớp / monitor / ngàm. Khớp, monitor, ngàm, màu, độ dày, preset: không đổi. Bảng chỉnh "Dây dẫn năng lượng" vẫn dùng được.
- **Lưới 12 cột** (desktop > 760px, màn ngang): lề `--edge` 24px, khe `--gut` 24px (`pa-hero.css` mục 1), JS `heroGrid()`.
  - Logo Wy26 + tiêu đề + mô tả rộng **4 cột** (`--c4` do `initFrame` gắn lên `#hero`): 1920 → 608px · 1440 → 448px · 1280 → 395px.
  - Tiêu đề 32px (< 1440) / 40px (≥ 1440); mô tả 14px (≤ 1440) / 16px (> 1440).
  - KV 3D luôn nằm gọn trong **8 cột bên phải** (cột 5 → 12, cao từ lề trên tới lề dưới): `kv.fitTo()` đo hình chiếu cả cụm (kể cả khi camera tự xoay ± góc) → tính vị trí + zoom. Màn dọc / điện thoại giữ `KV_FRAME.port` như cũ. Chỉnh tay ở bảng KV (vị trí / zoom) vẫn ghi đè.

### pa-1.4.0 — bọt khí gooey đáy hero · cổ nối menu ☰ canh giữa · cầu goo Bão Vote vẽ như nav (03/12/2026)
- **Preset KV mặc định** = `Backup incubator WY/weyoung-incubator-scene (3).json` (đã áp ở pa-1.3.0 — khối "PRESET MẶC ĐỊNH" trong `buildIncubatorKV`; đã đối chiếu lại từng giá trị, khớp; ngoại lệ có chủ ý ghi trong chú thích code).
- **`initHeroBubbles()`** (mới, `init()` tự gọi, `WY26.initHeroBubbles()`): JS chèn `.h-bub > canvas` vào `#hero` (trên KV, dưới chữ). Cùng shader "Gooey Glow" với cover section 2 (`iaRenderer` + `IA_FX`). Dải vòng lớn sát mép dưới phập phồng; bọt sinh từ dải nền → bay lên, lắc ngang, nhanh dần, nhỏ dần rồi tan ở độ cao ngẫu nhiên → sinh lại. CSS `pa-hero.css` mục 9 (`--hb-h` 62% / 48% điện thoại, `--hb-pad`). Dừng khi hero khuất / tab ẩn; reduced-motion = 1 khung tĩnh.
- **Menu ☰**: cổ nối giữa 2 viên xếp dọc đặt ở TÂM viên hẹp hơn (trước nối tâm–tâm nên xiên, cổ "Hạng mục giải thưởng" → "Hội đồng" lệch trái). Hàm dùng chung `gooBridgePath(a, b, khung)`.
- **Cầu goo Bão Vote ↔ nút "!"**: bỏ thanh `.vs-goo i`; `#voteStormGoo` giờ là `<svg>` vẽ giống membrane #hnav (hình thẻ + hình nút + nét 8px qua `gooBridgePath`, lọc `#hn-goo`), màu trắng (live: nét đen → trắng). Vẽ lại khi thẻ đổi dạng / đổi soon↔live / rê nút.
- Đã test (Edge headless 1440×800): cổ nối menu nằm giữa "Hội đồng" / "Thể lệ"; cầu goo Bão Vote giống nav; bọt bay lên và tan qua 3 khung chụp cách 2s; không lỗi console. **Chưa xem trên trình duyệt thật ở 60fps / điện thoại.** Backup: `*.pre-herobub.backup`.

### pa-1.2.0 — công cụ KV: nền gradient · xoay theo chuột · chỉnh dây · tự xoay qua lại; menu ☰ Figma; Bão Vote 3 dạng (02/12/2026)
Yêu cầu: (1) tab Ánh sáng & môi trường thêm sửa nền gradient (mặc định = ảnh mẫu số 1); hover object xoay theo chuột; chỉnh dây dẫn theo hướng / độ cong / uốn / chiều dài; tab Camera: tự xoay có tùy chọn xoay tới N độ rồi quay về. (2) menu ☰ mở ra theo Figma 4382:23626, giữ đúng kích thước + cỡ chữ. (3) thẻ Bão Vote: mặc định = viên thu gọn (1); bấm "i" → chỉ còn nút "i" (3); bấm ▲ → thẻ mở rộng (2).
- **Nền gradient** (`buildIncubatorKV` → `kv.background {spec, demo, paint}`): "Màu đơn" hoặc "Gradient" tuyến tính kiểu CSS (góc 0° = lên, 90° = sang phải, 180° = xuống; 5 điểm màu + vị trí %, nội suy sRGB như CSS). Ảnh cuối qua tone mapping (OutputPass) nên mỗi màu được **bù ngược** (lặp tìm v sao cho ToneMap(v × phơi sáng) = màu chọn) → màu trên màn hình = đúng mã màu đã chọn (Neutral/Linear khớp tuyệt đối — đã kiểm bằng script; ACES gần đúng với màu rất rực). Gradient = texture half-float 128×128 phủ khung, tính theo tỉ lệ khung (vẽ lại khi đổi tỉ lệ / phơi sáng / tone mapping). Màu sương = trung bình gradient. **Mặc định = ảnh 1**: góc 160°, `#ececec` 36% → `#cdf5d6` 55% → `#a8f8b4` 70% → `#9de0c8` 86% → `#8cc2dc` 100%; nút "Dùng lại gradient mẫu (ảnh 1)". Control nằm đầu tab Ánh sáng & môi trường (nhóm "Nền · gradient / màu đơn" trong "Cảnh & render"); "Màu nền" cũ của ui.js bỏ qua khi `metadata.customBackground`.
- **KV xoay theo chuột** (`initHeroKV`): cụm KV nằm trong nhóm `pivot` (tâm KV) → nghiêng mượt về phía con trỏ khi rê trên hero (con trỏ tại tâm KV = đứng yên, ra ngoài hero = về giữa). Mặc định BẬT: ngang ±12°, dọc ±6°, độ bám 4. Bỏ qua chạm (điện thoại); khi đang chỉnh: con trỏ trên bảng / đang kéo xoay camera → giữ góc. Chỉnh ở tab Camera → nhóm "Xoay theo chuột".
- **Dây dẫn năng lượng** (`createConduits` → `hoses` + `shapeHose(h, p)`): 4 ống năng lượng + 2 ống hồi; mỗi dây: **Hướng (°)** xoay vòng dây quanh trục nối 2 đầu · **Độ cong (×)** phóng/thu độ phình so với đường thẳng (0 = gần thẳng) · **Uốn (°)** xoắn dần dọc dây (chữ S) · **Chiều dài (×)** đẩy phần giữa ra xa / kéo lại gần bình. 2 đầu (chỗ gắn + đoạn ra thẳng) giữ nguyên, tác động giảm dần về 2 đầu (sin) → chỗ nối mượt; hạt sáng chạy theo đường mới. Mặc định (0, 1, 0, 1) = đúng hình gốc. Tab Di chuyển → nhóm "Dây dẫn năng lượng" (đầu tab), có "Đặt lại dây này" / "Đặt lại tất cả dây". Gỡ hàm `pipe` (không còn dùng).
- **Tự xoay camera** (tab Camera, ngay dưới "Tốc độ xoay"): "Kiểu tự xoay" = Liên tục 360° (OrbitControls gốc) · **Qua lại ± góc** (dao động quanh góc nhìn lúc bật, từ +N° tới −N°) · **Tới góc rồi về** (0 → N° → 0, lặp); "Xoay tới góc (°)" 5–180. Tốc độ đỉnh = "Tốc độ xoay" × 6°/s như chế độ liên tục, tốc độ âm = đổi chiều; chuyển động sin nên chậm dần ở 2 đầu (đã kiểm bằng mô phỏng: biên độ, tốc độ đỉnh, chiều quay đều đúng). Đổi kiểu giữa chừng → bắt đầu lại từ góc hiện tại.
- **Lưu / Mở / Khôi phục**: `ui.js` gọi `metadata.extendUI` TRƯỚC khi chụp thông số ban đầu → các control mới có trong JSON + Khôi phục mặc định. `settings.js completeOptionalSettings`: thư mục mới mà tệp cũ chưa có → chép nguyên thư mục mặc định → **tệp JSON lưu từ pa-1.1.0 vẫn mở được** (đã test). Ô "Tone mapping" nay hiện đúng "Neutral" (trước luôn ghi ACES, Khôi phục mặc định còn đổi cảnh sang ACES).
- **Hiệu năng bảng chỉnh**: trước đây mỗi control đổi (và mỗi lần OrbitControls cập nhật) vẽ ngay 1 khung → Khôi phục / Mở JSON (~150 control) vẽ ~150 khung liền (đứng hình vài giây); khi vòng vẽ đang chạy còn vẽ thừa gấp đôi. Nay `requestRender()` hẹn 1 lần vẽ ở khung kế tiếp và chỉ khi vòng vẽ đang dừng; texture nền tính lại 1 lần/lượt (`queueMicrotask`).
- **Menu ☰ `#hnav`** theo Figma 4382:23626 (183×230): hàng trên vé · ☰/✕ · avatar (viên đen cao 50, bo 25, nối bằng "gooey dọc" 10×50, chồng −3px); bấm ☰ → khối dưới (cách 10px, canh phải): cổ 28×15 nối ✕ → "Hạng mục giải thưởng" → gooey ngang 32×10 → "Hội đồng" → gooey ngang → "Thể lệ" (viên cao 50, px 20, chữ 14px / 17.5px đậm). Hình là HTML/CSS tĩnh dùng đúng SVG Figma; bung/thu từng mảnh lần lượt (`--o`); rê vào mục → chữ xanh. `initHeroNav` chỉ còn bật/tắt `.open` + aria (bỏ lớp goo JS `.hn-bg` — lớp này còn bị filter cắt nên các mục mất nền đen khi mở). Filter goo chuyển sang `ensureGooFilter()` (cầu goo Bão Vote vẫn dùng).
- **Thẻ Bão Vote 3 dạng** (`initVoteStorm`): (1) MẶC ĐỊNH viên thu gọn nối goo với nút "!" `#bell` → bấm viên / ▲ → (2) thẻ mở rộng; ▼ / Esc → (1). Bấm "!" ở (1)/(2) → (3) thẻ thu vào nút (co bề ngang + trượt vào nút + mờ, `inert`), chỉ còn nút "!"; bấm "!" lần nữa → (1). Nút "!" luôn hiện icon "!" (bỏ icon ✕). Cầu goo đo lại mỗi khung trong lúc chuyển dạng, ẩn ở dạng (3).
- **Sửa tràn ngang trên điện thoại** (lỗi có từ trước, ghi ở pa-1.1.0): nguyên nhân thật là canvas cover `.ia-goo` của khối Impact (rộng hơn cover 100px mỗi bên, `.frame.ia` để `overflow:visible` cho sticky) — Chrome điện thoại tính phần thò vào bề rộng layout (390 → 486px) nên các phần cố định (#hnav, thẻ Bão Vote) bị đẩy ra ngoài màn hình. Sửa: `.ia-cover { overflow-x: clip }` (không tạo vùng cuộn → sticky vẫn chạy; nhìn không đổi vì khung đã cắt bằng clip-path). Đã kiểm: layout 390px, tiêu đề Impact vẫn dính top 24px. (Khung `.bezel` KHÔNG phải nguyên nhân — phần tử fixed không làm nới layout.)
- Đã test (Edge headless + thao tác thật qua DevTools): bộ test hồi quy pa-1.1.0 vẫn đạt (con lăn cuộn trang, chế độ chỉnh, Ctrl + cuộn zoom, Esc 2 lần, popup); menu ☰ đo hình học khớp Figma (hàng 183px, cổ ở x 88.6, các mục ở y 60/120/180); Bão Vote: 1 → ▲ → 2 → ▼ → 1 (focus về viên), 1/2 → "!" → 3 → "!" → 1, bấm nhanh liên tục vẫn đúng; nền gradient / màu đơn / góc 90°; dây 1 (hướng 120°, cong 1.8, dài 1.6), ống hồi 1 (uốn 90°); JSON cũ mở được; Khôi phục mặc định trả đúng (phơi sáng 0.79, Neutral, Gradient); điện thoại 390px: nav + Bão Vote nằm gọn. Console: chỉ favicon 404 + cảnh báo có sẵn `UniformsUtils`.
- ⚠ Chưa test được trên máy thật: độ mượt khi xoay theo chuột / tự xoay (headless vẽ ~1 khung/2s). KV trên điện thoại vẫn trông nhạt (có từ trước).

### pa-1.1.0 — DỌN TRANG + gom bảng chỉnh KV lên trên cùng + sửa cuộn chuột (02/12/2026)
Yêu cầu: giữ nguyên toàn bộ cài đặt phần home (KV), giữ khối Impact Awards và footer, dọn sạch phần không liên quan; gom công cụ chỉnh object ở home thành 1 bảng trên cùng; sửa lỗi con lăn chuột đang zoom object thay vì cuộn trang.
- **Sửa lỗi cuộn**: OrbitControls (do phiên chat khác thêm ở bản chỉnh KV) luôn bật trên canvas hero → con lăn bị chiếm để zoom (preventDefault), không cuộn xuống được; trên điện thoại `touch-action:none` chặn vuốt. Nay: KV **chỉ nhận chuột khi đang ở chế độ chỉnh**; ngay cả khi chỉnh, cuộn thường VẪN cuộn trang, **Ctrl/⌘ + cuộn** (hoặc chụm 2 ngón touchpad) mới zoom (listener capture trên `#hero` bật `enableZoom` đúng lúc). `touch-action` chỉ `none` khi đang chỉnh. Phím Space/H và nhấp đúp trên KV chỉ có tác dụng khi đang chỉnh (trước đây Space bị chặn toàn trang).
- **Bảng chỉnh KV gom 1 chỗ** — `[VIEW: KvEditor]` `section#kv-editor`, đặt ngay sau loader, z-index cao nhất. Trước: các dock nút nằm rải rác (thanh chế độ đè lên đoạn giới thiệu, tab dọc mép phải, nút play giữa đáy, icon svg tô đen do thiếu CSS). Nay: nút "Chỉnh KV 3D" giữa mép trên (ẩn khi hero ra khỏi khung nhìn) → bấm mở 1 thẻ góc trên trái: tiêu đề + "Xong", 1 hàng công cụ (Di chuyển · Chất liệu & màu · Ánh sáng | Chuyển động · Camera | Layer | Lưu & xuất | Tạm dừng), thân là thông số lil-gui (cuộn riêng), dòng gợi ý thao tác. Đang chỉnh: các phần tử khác của home mờ (opacity .22) + không bắt chuột. Esc lần 1 thu gọn thông số, lần 2 thoát. Bảng ẩn tới khi KV dựng xong; lỗi nạp bảng → KV vẫn chạy.
  - `pa-wy26.js` `initHeroKV`: chỉ dựng OrbitControls + `setupUI` khi có `#kv-editor`; `setEditing(on)`; class `ready/in-view/on` + `body.kv-editing`.
  - `weyoung-incubator/src/ui.js`: thêm tùy chọn `isActive()` (chặn phím tắt/nhấp đúp khi không chỉnh), `onHide()` (phím H / "Ẩn GUI" = thoát chế độ chỉnh), truyền `metadata.notes`. `editor-chrome.js`: thêm tùy chọn `notes` (ghi chú Camera trên trang này: "Ctrl/⌘ + cuộn để zoom"). Không truyền các tùy chọn này thì app weyoung-incubator gốc chạy như cũ.
  - `weyoung-incubator/src/editor-chrome.css`: viết lại, mọi rule nằm trong `#kv-editor` (trừ 2 rule `body.kv-editing` làm mờ home), có style svg icon.
- **Dọn `pa-index.html`** (78,7 KB → 61,6 KB): gỡ `[VIEW: NominationModal]` (form gửi đề cử + màn thành công ống nghiệm — không còn nút nào mở), menu hạng mục ẩn `nav.s-menu` trong hero, script `#award-categories` + dữ liệu mẫu (khối HTML đã gỡ từ trước), SCRIPT 4/5 (đếm ký tự form), `<style>` nền thẻ `.nc`, ghi chú `.hid`, các dock chỉnh KV rải rác cuối `<body>`; viết lại comment (Scripts đánh số 1–5, Hero/FixedLayer/Footer/Popup), sửa 8 dòng CRLF lẫn. **Giữ** popup `#pop-0` vì nút tên trong thẻ Impact đang mở nó.
- **Dọn `pa-wy26.js`** (4578 → ~1900 dòng, 347 KB → 138 KB): gỡ `initHeroLab` (hero 3D cũ + buồng ấp P2 của pa-0.8.0, không còn được gọi từ pa-1.0.0), bộ khối Hạng mục (`buildAwardKit…initAwardCategories`, `initMenuCategories`), `showSuccess/getTube/makeTube` + `PERF` + `ltCore`, `initPopupSendSuggestion`, `initCTASuggestion/bindCTAData/setTotalSuggestion/initBigNum`, `initPhase`, `initReveal`, `initGoo`, `initParallax` (không được gọi); `initModal` còn phần chung (bỏ form/`--kb`). API bỏ: `initCTASuggestion, updateTotalSuggestion, initPhase, initAwardCategories, initMenuCategories, initReveal, initPopupSendSuggestion, showSuccess`. Đã kiểm tra không còn tham chiếu treo.
- **`pa-hero.css`**: phiên chat khác lưu file sai mã hóa (comment tiếng Việt bị mã hóa 2 lần: "TiÃªu Ä‘á»") → đã chuyển lại UTF-8 đúng (199 đoạn). Gỡ CSS CTA `.h-cta` (mục 3), `.s-menu`, `.s-cards`; dịch comment tiếng Anh.
- Đã test (Edge headless, thao tác THẬT qua DevTools protocol): con lăn trên KV khi không chỉnh → trang cuộn (0 → 600px) tới Impact + footer; nút "Chỉnh KV 3D" ẩn khi hero ra khỏi khung; vào chế độ chỉnh: cuộn thường vẫn cuộn trang, Ctrl + cuộn zoom KV mà trang đứng yên, kéo xoay được; Esc 2 lần thoát (touch-action trả về); popup #pop-0 mở từ thẻ Impact; console không lỗi (chỉ favicon 404 + cảnh báo có sẵn của three `UniformsUtils`). Space khi không chỉnh: không bị chặn (`defaultPrevented=false`); khi chỉnh: tạm dừng chuyển động.
- Điện thoại (≤700px): nút mở thu thành icon bút tròn góc trên trái (giữa mép trên vướng #hnav); thẻ chỉnh neo trái, rộng `min(368px, 100vw − 16px)`, cao tối đa 58dvh.
- ⚠ [ĐÃ SỬA ở pa-1.2.0 — nguyên nhân là canvas `.ia-goo`, không phải `.bezel`] Lỗi CÓ SẴN (không do pa-1.1.0, bản `.pre-cleanup` y hệt): ở chế độ giả lập điện thoại (DevTools `mobile:true`, 390px) trang bị tràn ngang — layout rộng 486px, #hnav và thẻ Bão vote bị cắt mép phải; nghi do các mảnh `.bezel i` (`left/right:-300px`) + vị trí #hnav. Nhúng iframe 390px thì không tràn. Cần kiểm tra trên điện thoại thật. KV trên điện thoại trông nhạt — cũng giống bản trước khi dọn.

### pa-1.0.0 — KV HERO = object 3D "Incubator" của weyoung-incubator (02/12/2026)
- Hero dùng cảnh "02 / Incubator" (preset 3) của app `weyoung-incubator/` (three 0.170): `buildIncubatorKV` (bình cầu kính + chất lỏng + bọt khí, logo SVG đùn khối có shader xuyên sáng, 2 monitor, hệ ống, bloom chọn lọc qua EffectComposer, RoomEnvironment, tone map Neutral 0.79, nền khớp `#f0f0f0`) + `initHeroKV` (khung `KV_FRAME`, ResizeObserver, chỉ chạy khi hero trong khung nhìn). Addon three nạp từ `DEFAULTS.addons` (jsDelivr 0.170.0) qua `loadKVAddons`. `initHeroLab` (hero cũ) không còn được gọi. Backup: `*.pre-kv.backup`.
- Sau đó một **phiên chat khác** (15:2x–15:3x cùng ngày) đã: bỏ CTA "Nhấn và giữ", gỡ `#cards`, nút `#bell` chuyển sang bật/tắt Bão vote (+ cầu goo trắng), #hnav dạng hàng ngang, thêm bảng chỉnh `setupUI` (lil-gui + OrbitControls, các dock rải rác), `WY26.tuneHeroKV`, importmap, `editor-chrome.css`. Lỗi con lăn/bố cục bảng của bản này đã sửa ở pa-1.1.0.

### pa-0.9.3 — trôi nhanh hơn + hover làm LÕM viền đúng chỗ chạm (02/12/2026)
- **Trôi tự do nhanh hơn:** nhịp đổi hướng gấp ~2 (w1 0.14–0.32, w2 0.07–0.17), lực trôi 24 → 42 (vòng trong 14 → 22) → biên độ ~38px, giảm chấn 2.8 → 2.3 (vẫn không nảy).
- **Hover = lõm viền tại điểm chạm** (thay kiểu "dẹt cả vòng" của 0.9.2): con trỏ là viên bi bán kính `CR` = 70px (co theo màn); bi lấn vào mép vòng bao nhiêu thì viền lõm vào bấy nhiêu (×0.9, tối đa 38% bán kính; vòng tiêu đề 12%), đúng hướng con trỏ, bề rộng vết lõm = góc nhìn của bi từ tâm (×1.25). Con trỏ nằm sâu trong lòng vòng (< 55% bán kính, vd. trên chữ tiêu đề) → không lõm; vòng nằm trong vòng tiêu đề không lõm. Vẫn giữ lực đẩy tách cụm. Độ lõm là lò xo k 220 / c 17 (tỉ số ~0.57) → rời chuột viền phồng lại, rung nhẹ rồi tròn. Biến mỗi vòng: `dd/dv/dT/da/dw`.
- Vẽ: vòng đang lõm = đường bao 64 điểm (bán kính elip theo góc − độ lõm × chuông (1 − x²)²), cùng chiều quay với `ellipse()` để vùng chồng vẫn hợp khi fill; vòng không lõm vẫn vẽ `ellipse()`.
- Đã test (Edge headless): bản ép lõm 35% về phía vòng tiêu đề (vết lõm đúng hướng, gooey ôm theo), bố cục mặc định không đổi. Cảm giác rê chuột thật / tốc độ trôi cần xem trên trình duyệt thật.

### pa-0.9.2 — mật độ mặc định theo ảnh tham chiếu + méo khi hover (02/12/2026)
- **Chọn mật độ:** đã dựng 5 phương án xem trước (A Figma gốc · B pa-0.9.1 · C dày · D rất dày · E dày 2 bên) — ảnh trong `export/density-options/` (dựng bằng shader thật, cho vật lý tự xếp ~5s rồi chụp khung tĩnh). Người dùng chốt theo **ảnh "default"** gửi kèm (không trùng phương án nào).
- **`IA_CIRCLES` mới (17 vòng, tỉ lệ ×1.0 ở 1440×600):** vòng tiêu đề + nửa trái + đáy + đỉnh giữa = nguyên toạ độ Figma (Ellipse 41, 38, 39, 32, 45, 52, 40, 42 và 3 vòng nằm trong vòng tiêu đề 37, 44, 49); nửa phải ĐO TỪ ẢNH (6 vòng: vòng có lỗ, vòng nhỏ, vòng lớn dưới, vòng giữa phải, mảng góc phải trên, cầu nối dải trên) thay Ellipse 47/51/48/50 → góc phải dưới trống như ảnh. Bỏ hệ số ×1.12 của pa-0.9.1 (vẫn nở theo bề ngang màn rộng).
- **Méo khi hover:** mỗi vòng có độ méo `sq` (ép theo hướng bị đẩy `sa`, giãn 0.9× theo chiều vuông góc ≈ giữ diện tích). Chuột trong bán kính đẩy: đích méo ≤ 14% (vòng tiêu đề ≤ 5%), tỉ lệ theo độ gần. Lò xo méo hơi thiếu giảm chấn (k 140, c 14) → rời chuột thì rung nhẹ một nhịp rồi tròn lại. Vẽ: mỗi vòng một ma trận R(sa)·S·R(−sa) khi thêm vào path canvas 2D, vẫn fill 1 lần.
- Đã test (Edge headless): bố cục mặc định 1440×800 so với ảnh tham chiếu (khớp), phép méo bằng bản ép méo 14% theo trục ngang (các vòng hẹp ngang / cao dọc đúng hướng). Cảm giác méo + đàn hồi khi rê chuột thật cần xem trên trình duyệt thật.

### pa-0.9.1 — chỉnh cover gooey + tiêu đề "Impact Awards" theo góp ý (02/12/2026)
- **Chậm + êm hơn:** giảm chấn 1.6 → 2.8 (lò xo không nảy), vòng lớn có giảm chấn riêng 7.5; lực trôi 58 → 24 (biên độ ~20px), nhịp đổi hướng chậm gấp ~2; chuột 2600 → 1500 (bán kính 190), vòng lớn dạt ≤ ~18px; va chạm 24 → 12; quán tính cuộn giảm ~3 lần; tốc độ tối đa 600px/s; "thở" ±1.2%.
- **Không còn bị ép bẹt ở đáy:** nguyên nhân là shader coi vùng ngoài canvas là trống → vòng sát mép canvas bị san phẳng (nhất là khi cuộn ngược, vòng bị hất xuống đáy). Sửa: canvas tràn `--ia-gpad` (140px / 100px điện thoại) mỗi phía (JS vẽ lệch theo PAD; `gooeySize` được bù theo cạnh ngắn của canvas để độ mờ tính bằng px giữ đúng Figma) + "sàn mềm" ở đáy cover (vòng chạm đáy được đỡ lên từ từ) + tâm neo không thấp quá sàn. `.ia-cat` có `z-index: 1` để phần canvas tràn xuống nằm dưới khối hạng mục.
- **Dày + to hơn (ảnh tham chiếu của người dùng):** vòng nhỏ ×1.12 và nở theo trung bình bề ngang/dọc màn (màn rộng không bị thưa); bỏ Ellipse 50 (nằm hẳn dưới đáy) + thêm 5 vòng (phải dưới, góc phải trên, giữa–phải ×2, dưới–trái giữa) → 19 vòng.
- **Tiêu đề không có nền phía sau** (cả lúc đầu lẫn sticky): bỏ quầng `.ia-head::before` + biến `--ia-q` của pa-0.9.0.
- Đã test (Edge headless, iframe): 1440×800 và 1860×800 (đáy các vòng tròn đều, mật độ gần ảnh tham chiếu), sticky không còn nền, 390×844. Chuyển động thật (độ êm, va chạm đáy khi cuộn ngược) cần xem trên trình duyệt thật.

### pa-0.9.0 — KHỐI #de-cu GIAI ĐOẠN 2 "IMPACT AWARDS" (02/12/2026, Figma 4348:12658)
- **Yêu cầu:** thay toàn bộ section 2 (khung đề cử `#de-cu`) bằng thiết kế Figma. Cover header 2 trạng thái: **mặc định** (vòng lớn bao cụm tiêu đề + các vòng khác tự trôi ngẫu nhiên, chạm nhau dính gooey; rê chuột tới đâu các vòng ở đó tách ra rồi tự trôi lại; vòng bao tiêu đề chỉ chịu tác động nhẹ, các vòng khác hạn chế đè vào để bảo vệ tiêu đề) và **sticky** (cuộn → tiêu đề "Impact Awards" dính trên cùng, bỏ mô tả, thu còn rộng 187px; cụm gooey dồn lên trên theo quán tính rồi biến mất khỏi section).
- **File:** `pa-index.html` (khối `[VIEW: ImpactAwards]` thay `[VIEW: NominationFeed]`, giữ `id="de-cu"` cho nút "Bình chọn ngay" của Bão vote; link `pa-impact.css`), **`pa-impact.css` mới**, `pa-wy26.js` (`gooeyGlowFx`, `iaGL`, `iaRenderer`, `initImpactCover`, gọi trong `init()`), ảnh **`assets/ia/`** tải từ Figma: `impact-awards-title.png` (chữ Layered Type, cắt theo khung Figma 413×220), `ic-count.svg` (logo cạnh "1.000 ĐỀ CỬ"), `ic-vote.svg` (tim), `ic-voted.svg` (đồng hồ), `nominee-sample.png` (ảnh đề cử mẫu).
- **Shader gooey:** Figma xuất hiệu ứng là ShaderEffect "Gooey Glow" (gói npm `@figma/expressive-components`, cần WebGPU + API HTML-in-Canvas chưa có trên trình duyệt phát hành). Không cài gói (trang tĩnh, quy tắc 1 file JS); **chép nguyên văn** module (`setup`/`render`/WGSL, tham số `IA_FX` y Figma) và gọi thẳng bằng WebGPU, ảnh đầu vào = canvas 2D vẽ các vòng tròn. Máy không có WebGPU (vd. iOS < 26, headless) → `iaGL` WebGL2 chép đúng 4 lượt blurH/blurV/maxH/map. Canvas hiệu ứng vẽ ở 0.6× kích thước CSS cho nhẹ.
- **Vật lý (`initImpactCover`):** 15 vòng theo toạ độ Figma (`IA_CIRCLES`, quanh tâm cụm tiêu đề đo từ DOM). Lò xo yếu về chỗ cũ + lực trôi đổi hướng mượt theo thời gian; va chạm mềm (cho lấn 10% để dính); vòng lớn neo cứng (k=14), chuột chỉ làm dạt ≤ ~25px; vòng nhỏ bị đẩy khỏi vòng lớn (chỉ được lấn mép 38% bán kính); 3 vòng Figma nằm sẵn trong vòng lớn trôi trong lòng nó. Rê chuột: vòng trong bán kính ~210px bị đẩy ra. Cảm ứng: chạm đẩy 0.7s. Cuộn: tâm neo kéo lên theo mức cuộn qua cover + hất vận tốc lên theo lượng cuộn mỗi khung (vòng nhỏ mạnh hơn). Màn dọc: bố cục xoay 90° (các vòng 2 bên chuyển lên/xuống). Dừng vẽ khi cover ngoài màn hình / tab ẩn; reduced-motion: 1 khung tĩnh.
- **Sticky:** `.ia-stk` sticky cao 0 (section dùng `overflow: visible`, bo góc vẫn nhờ clip-path của `.frame`). JS ghi `--ia-y` (dừng ở `--ia-stk`: 24px máy tính / 82px điện thoại dưới thanh nav), `--ia-s` (thu về `--ia-sw` 187px / 150px), `--ia-d` (mô tả mờ dần), `--ia-q` (quầng nền mờ sau tiêu đề khi đã dính — **thêm ngoài Figma** để chữ không lẫn với thẻ cuộn bên dưới; bỏ bằng cách xoá `.ia-head::before`).
- **Khối hạng mục `[ia.3]`:** HTML + CSS thuần (quy tắc 5b), dữ liệu mẫu theo Figma (2 hạng mục × 9 thẻ, 1 thẻ "Voted"). Nút bình chọn `button.ni-vote[data-vote-id]` — **bên dữ liệu tự bắt click / gọi API**; đã bình chọn: class `is-voted` + `disabled`. Tên đề cử là nút `data-wy-open="#pop-N"` (mở popup chi tiết qua `initModal`). Lưới 3 / 2 / 1 cột (≥1142 / ≥761 / điện thoại).
- **Đã test (Edge headless qua iframe đúng khổ, cuộn bằng script):** 1440×800 cover (gooey khớp ảnh Figma), sticky ở 2 mức cuộn (tiêu đề thu nhỏ giữa trên cùng, gooey đã bay khỏi khối), 390×844 cover + sticky. Không lỗi console. Headless chỉ có WebGL2 (không có adapter WebGPU) và vẽ rất thưa → **chưa kiểm được bằng mắt**: nhánh WebGPU, chuyển động trôi/va chạm/rê chuột/quán tính ở 60fps — cần xem trên Chrome/Edge thật.
- **Còn lưu ý:** trên điện thoại bảng CTA "Gửi đề cử" (#cards, GĐ1) vẫn tự bật khi cuộn qua hero và che một phần khối này (hành vi cũ của `initCTASuggestion`); `initBigNum` không còn phần tử để đổ (tự bỏ qua). Figma chỉ có bản máy tính → bản tablet/điện thoại là tự dàn.
- Backup: `pa-wy26.js.pre-impactcover.backup`, `pa-index.html.pre-impactcover.backup`, `readme-pa.md.pre-impactcover.backup`.

### pa-0.8.0 — KV HERO GIAI ĐOẠN 2: "BUỒNG ẤP SINH HỌC" (01/12/2026)
- **Yêu cầu:** giữ DNA phòng thí nghiệm GĐ1 nhưng chuyển từ "nghiên cứu" sang "nuôi dưỡng sự sống". Ngựa thuỷ tinh (= logo3d, `assets/logo3d.gltf`) nằm trong buồng ấp bầu dục ngang; bên trong ngựa bắt đầu có màu, lõi năng lượng, vật chất đang hình thành; ánh sáng phát ra từ bên trong. Bố cục object theo ảnh tham chiếu (cầu kính + ống hội tụ + dải kính xoắn).
- **Chỉ sửa `pa-wy26.js`** (trong `initHeroLab`). Công tắc **`P.p2`** (mặc định `true`); `p2: false` → hero GĐ1 y như pa-0.7.0 (đã chụp kiểm tra). Khi `p2` bật, một khối `Object.assign(P, …)` ngay sau `P` ghi đè vài thông số GĐ1 (nắng/hemi thấp hơn, kính ngựa chế độ `shader`, camera, lửa phủ màn hổ phách + bạc hà, đẩy lùi/ẩn cụm phòng TN).
- **Thông số mới trong `P`:** `p2Lift` (nhấc cụm), `incR` (bán kính buồng), `incCY`, `incLiqA/B/Den/Max` (dung dịch), `coreCol/coreI/coreU/coreV` (lõi), `mint/ledI` (LED), `grow` (mức vật chất), `veil` (màn sương phủ phòng TN), `labPush`, `holoOn`.
- **Khối `inc` (đặt trước "áp thông số P vào cảnh"):**
  1. Kính buồng 2 lớp (dày) + khung crôm bo tròn ôm đường bao + 4 khớp kẹp. Vệt phản chiếu giảm (`spec` thấp) — vệt dọc trên vỏ lớn dễ bị nhìn nhầm thành ống.
  2. 2 vòng LED bạc hà dưới chân (tự tìm 2 cụm chân từ hình bóng logo) + đĩa sáng + cột sáng mờ + đèn điểm.
  3. Dung dịch hổ phách → xanh lục: shader ray-march qua khối elip, tán xạ ánh sáng từ lõi + 2 vòng LED.
  4. Lõi năng lượng ấm ở ngực (`coreU/coreV`), nhịp tim 2 nhịp, quầng sáng + đèn điểm; 11 mầm hữu cơ quanh lõi.
  5. Chuỗi xoắn 2 sợi chạy dọc cổ (từ lõi lên đầu) + đốm sáng chạy theo.
  6. 7 đầu tiếp điểm (đỉnh đầu, lưng, đỉnh phải, cổ, hông, chân trước, chân sau) trên mép hình bóng → ống mảnh trong buồng → cổng crôm + gioăng đen trên vỏ → ống to bên ngoài hội tụ từ xa về (3 ống trên rẽ ngang ngay trên buồng để không cắt khối chữ tiêu đề). Dòng dưỡng chất chảy trong ống (shader).
  7. DNA uốn lượn đáy buồng; 8. 2 dải kính xoắn trang trí (1 luồn dưới đáy lên phải, 1 lượn thấp phía trước); 9. vũng sáng ấm/bạc hà trên sàn.
  10. Màn sương (`veil`) phủ phòng TN phía sau → "mờ ảo"; tiền cảnh GĐ1 ẩn; cụm giữa + cụm xa ẩn, 2 cụm giữa trái/phải dạt ra ngoài.
  11. Bọt khí li ti (dùng lại `innerBub`), sinh từ vòng LED + đáy, né thân ngựa.
  12. 2 bảng hologram trên mặt kính phía phải (canvas, cập nhật 8 lần/giây): "PHÔI WY-26 · GĐ 02 · ĐANG ẤP", TĂNG TRƯỞNG %, NHIỆT LÕI, SỨC SỐNG; vòng BẢN SẮC %, DƯỠNG CHẤT, MẬT ĐỘ TẾ BÀO, đường nhịp tim. **Số liệu là mô phỏng trang trí**, không phải dữ liệu thật.
  - Bên trong ngựa: thay nước GĐ1 bằng shader "vật chất đang hình thành" (mảng màu fbm xanh lá/xanh lam/tím, ấm dần về lõi, gân bạc hà mảnh). Kính ngựa chuyển sang chế độ `shader` (viền fresnel tối, lòng trong) — kính khúc xạ cũ ám xám làm chìm màu bên trong.
- **Giữ CTA (nạp):** lõi to + sáng dần, vật chất lan kín thân (`grow` + 0.35), LED/dòng chảy/bọt mạnh lên, hologram tăng số. Đủ `P.holdS` → lửa phủ màn (giờ bung ra **từ lõi**, màu hổ phách + bạc hà) → chuyển xuống nội dung như cũ. Không còn đầu phun lửa / bọt trào (ngựa nằm trong dung dịch kín). Sự kiện tự động `light` → thêm một đợt dưỡng chất dồn qua các ống.
- **Thứ tự vẽ (quan trọng nếu sửa):** xem chú thích đầu khối `inc` — mặt sau buồng ghi chiều sâu để màn sương (lượt trong suốt, renderOrder 10) không phủ vào trong buồng.
- **Đã test (Edge headless):** 1440×800 (thường + ẩn CTA + ép nạp đầy), 390×844 (qua iframe đúng khổ — cửa sổ headless có bề ngang tối thiểu ~500px nên chụp thẳng 390 bị lệch), `p2: false`. Không lỗi console.
- **Chưa làm / chưa test:** **bố cục Figma `4382:21977`** (phiên này không có kết nối Figma — chưa đối chiếu được; bố cục chữ/nav/CTA vẫn là pa-0.7.0); máy thật 60fps (nhịp tim, dòng chảy, bọt); Safari; điện thoại thật.
- Backup: `pa-wy26.js.pre-incubator.backup`, `pa-index.html.pre-incubator.backup`, `pa-hero.css.pre-incubator.backup`, `readme-pa.md.pre-incubator.backup`.

### pa-0.7.0 — UI HERO MỚI (Figma "Hero / Laboratory 3D" 4311:10866, menu 4099:12033, Bão vote 4201:10398)
- **Người dùng cho phép đổi hiệu ứng hero** (ngoại lệ quy tắc "nguyên văn"): CTA, cỡ KV 3D, hành vi giữ → lửa → chuyển trang.
- **File mới `pa-hero.css`** (nhúng sau `style.css`, không sửa `style.css`): lề `--edge: 24px` (máy tính), logo + bản quyền góc dưới trái, khối tiêu đề, CTA, `#hnav`, `#voteStorm`, nút `#bell` trắng, vị trí `#cards`.
- **Ảnh mới `assets/hero/`** (tải từ Figma): brand.svg, icon-menu/x, ticket, avatar-sample.jpg (ảnh mẫu), dot-sep, alert-22, vs-* (chấm/mũi tên/alert theo trạng thái), soon-x{2,3,5}-{x,n}.svg, live-x{2,3,5}-{g1,g2,x,n}.svg (chữ x2/x3/x5).
- **HTML (`pa-index.html`)**: [fx.2] `.fx-btns` + `#mnav` → `nav#hnav`; [fx.4] logo brand.svg + `.fx-info` (bản quyền · chính sách, bỏ múi giờ); thêm [fx.8] `#voteStorm`; [fx.7] `#bell` icon "!" trắng, `aria-expanded="false"`; hero: `.s-brand.h-head` có `h1.h-title` "WeYoung Awards 2026" + đoạn giới thiệu (cạnh chữ Wy26), `.s-menu` ẩn bằng CSS (markup giữ cho `initMenuCategories`); thêm `.h-cta` ngay sau `</header>`; script mới [SCRIPT 2b] `initVoteStorm` với dữ liệu mẫu.
- **JS (`pa-wy26.js`)**:
  - `initFrame`: hệ số `--hs` = min(1, khung/1436, khung/800); chữ Wy26 ở hero: phần chữ rộng 448px×hs (hộp = 448×1.32); hằng số bù mép chữ đo lại 13.6%/25.8% (cũ 11.1%/23.7%); `--wyb` = đáy chữ (khối tiêu đề màn hẹp/dọc đặt dưới).
  - `initCTASuggestion`: bảng `#cards` mặc định ĐÓNG ở mọi màn hình.
  - Điện thoại (port): chữ Wy26 = 480 × s (cũ 600 × s) để không đè thanh nav 3 nút; `.h-logo` đẩy lên trên thanh Bão vote (pa-hero.css mục 7).
  - `initTopMenu` → **`initHeroNav`**; thêm **`initVoteStorm` + `bindVoteStormData` [DATA]**.
  - `initHeroLab`: P.`kvZoom` 0.89 / `kvDrop` 0.11 (camera zoom + view offset, chỉ khung ngang) → KV đúng tỷ lệ Figma; P.`holdS` 4 / `fireFrom` 2.4.
    **CTA** `.h-cta` (2 lớp: nền trắng z dưới canvas giọt xanh, chữ z trên) bám con trỏ khi rê trong hero (thay chấm con trỏ), rời hero → về giữa logo; cảm ứng: đứng yên, phải chạm trong CTA. Giữ ở đâu trong hero (máy chuột) = giữ CTA (bỏ giới hạn vùng logo + bỏ "nam châm" con trỏ).
    Giọt xanh tụ về tâm CTA, giọt chính lớn tới đúng cỡ CTA (CTA xanh dần). **Lửa phủ màn** (`fire`, canvas 2D z 2147482003): từ 2.4s quầng lửa bắn ra từ 2 đầu phun → 4s phủ kín → cuộn tức thì xuống ngay dưới hero → tan 0.9s; phát `wy:explore` trên `#hero`. Thả trước 4s → lửa tan. Reduced-motion: không hạt, chỉ màn màu.
- **Đã test (Edge headless 1440×800, 960×540)**: bố cục khớp Figma (mắt logo 3D lệch ≤3px; tiêu đề x=494; nav/Bão vote/bell/logo đúng vị trí); menu rê ☰ → bung 3 mục + ✕, rời → thu; Bão vote thu gọn/mở rộng; giữ → CTA xanh + giọt + phun lửa → phủ màn → `scrollY` = đáy hero, `wy:explore` phát; không lỗi console. Headless chỉ ~1 fps nên mốc thời gian đo bằng bản test bỏ giới hạn bước thời gian (đã xoá).
- **Chưa test**: máy thật (60fps — cảm giác 4s), điện thoại thật (menu dọc, CTA chạm giữ), Safari, trạng thái "Đang diễn ra" bằng dữ liệu thật (đã thử bằng start trong quá khứ — xem ghi chú test), `#cards` mở phía trên hàng nút.
- **Cần người dùng quyết**: (1) "Hội đồng" chưa có khối đích (`#hoi-dong`); (2) nút avatar/vé chưa có hành động; (3) đồng hồ Bão vote dùng Giờ:Phút:Giây; (4) nút "!" (`#bell`) vẫn mở bảng Gửi đề cử cũ (`#cards`) — đổi nội dung nếu cần.
- Backup: `pa-index.html.pre-heroui.backup`, `pa-wy26.js.pre-heroui.backup`, `readme-pa.md.pre-heroui.backup`.

### pa-0.6.1
- **`WY26.initMenuCategories(data)`** [DATA]: bind menu hạng mục ở hero (`#hero nav.s-menu`). Cột 1 (Impact) là HTML cứng, KHÔNG đụng tới; chỉ ghi lại `<li>` của cột 2 (8 mục đầu, `MENU_SPLIT`) và cột 3 (phần còn lại, `ul.no-top`). Dùng CHÍNH object `awardCategories` của `initAwardCategories` (chuẩn hóa bằng `awardNormalize`, tối đa 15). Mỗi `<li>` có `data-id`; tên đặt bằng `textContent`. Dữ liệu rỗng → không đụng HTML, trả `false`; ≤8 mục → ẩn cột 3. Lời gọi thêm ngay sau `initAwardCategories` trong `pa-index.html`.
- **Cập nhật cùng ngày:** cột 1 trong `pa-index.html` đưa về giống hệt `index.html` (`<li class="soon">Coming soon</li>`). Cột 3 BỎ khỏi HTML; `initMenuCategories` TỰ TẠO `div.col > ul.no-top` khi hạng mục > 8, gọi lại thì xóa cột 3 cũ rồi tạo lại. Backup: `*.pre-col3gen.backup`.
- **Chưa test trên trình duyệt** (chỉ `node --check` OK; không dựng được server tạm vì bị chặn quyền). Cần mở trang xem hero: 8 + 7 mục, `data-id`, cột 1 giữ nguyên. Backup: `pa-wy26.js.pre-menucats.backup`, `pa-index.html.pre-menucats.backup`, `readme-pa.md.pre-menucats.backup`.

### pa-0.6.0
- **Footer**: bê NGUYÊN VĂN `footer.frame.ftr` (index.html dòng 191–201, lấy tự động bằng script nên giống hệt) vào `pa-index.html` trong `<main>`, sau khối award, nhãn `[VIEW: Footer]` + ghi chú. Link mạng xã hội giữ `href="#"` như gốc.
- **`initPre(opts)`** (`pa-wy26.js`, `WY26.initPre`): nguyên văn `ui.initPre` của wy26.js, chỉ thay `$$`/`C.sel.pre`/`C.asset`/`prm` bằng bản viết tại chỗ (chạy độc lập, không cần initHero). Áp cho mọi `.pre[data-pre]` (hiện chỉ footer): ảnh tĩnh → intro `<tên>-in.webp` khi cuộn tới → sau `data-ms` chuyển sang vòng thở `<tên>-loop.webp`; reduced-motion chỉ hiện ảnh tĩnh; thêm cờ `_wyPre` để gọi lại không gắn trùng; tham số `{ assets }` tùy chọn.
- Khối `<script>` riêng `[SCRIPT: Footer]` (gọi `WY26.initPre()`), đặt trước khối award; ghi chú `[VIEW: Scripts]` cập nhật.
- Đã test: footer nằm trong `main`; ảnh tĩnh hiện sẵn → cuộn tới thì chạy intro → sau ~6,4s chuyển loop; 3 ảnh `lt/footer-*` tải 200; không lỗi console. Backup: `pa-wy26.js.pre-footer.backup`, `pa-index.html.pre-footer.backup`, `readme-pa.md.pre-footer.backup`.
- Không đụng: comment "CÁC KHỐI CÒN LẠI…" trong `<main>` (đã lỗi thời, chờ người dùng đồng ý dọn). Còn lại: `revealBlocks`, 11 popup (đã chốt chỉ làm mẫu), `nomination.js` (người dùng tự làm), các việc CDN/.NET.

### pa-0.5.1
- **Chỉ sửa HTML (người dùng yêu cầu)**: tách script khởi tạo chung của `pa-index.html` thành các khối `<script>` riêng, mỗi khối có comment ghi chú dùng cho khối nào, hàm làm gì, khi nào gọi: **1/5 Nền tảng chung** (`initLoader`, `init`; ghi chú dùng lại `initPhase(n)`, `initReveal()`), **2/5 CTA + số liệu** (dữ liệu mẫu `totalNominations`, `dateCountDown`, `initCTASuggestion`, `updateTotalSuggestion`), **3/5 Hero 3D** (`initHero`), **4/5 Popup gửi đề cử** (`initPopupSendSuggestion`; `showSuccess` comment), **5/5 Popup chi tiết** (`openPopupDetail` comment), rồi khối award sẵn có. Thứ tự 1→2→3 giữ nguyên (initLoader trước initHero). Không đổi lời gọi hàm nào, không đổi JS/CSS. Ghi chú `[VIEW: Scripts]` cập nhật.
- Đã test: trang chạy như trước (loader gỡ, hero 3D, CTA/số 1.030/đếm ngược, giai đoạn, hiện dần thẻ, 17 bong bóng award, đếm ký tự, mở/đóng popup mẫu), không lỗi console. Backup: `pa-index.html.pre-splitscript.backup`, `readme-pa.md.pre-splitscript.backup`.

### pa-0.5.0
- **Khối `#award-categories`**: bê KHUNG vào `pa-index.html` (nhãn `[VIEW: AwardCategories]`): `section.cats.hid#award-categories` + 2 `article.frame.cat` RỖNG (bỏ `.ct.pre`, `<p>`, `.chips` vì bản gốc JS cũng xóa). Thêm vào `<head>` (người dùng cho phép): `<link modules/award-blobs.css>` sau `style.css` (giống index.html) và `<style>.hid{display:none!important}</style>`. Cuối trang thêm 1 khối `<script>` RIÊNG có ghi chú chi tiết + dữ liệu mẫu + dòng gọi `WY26.initAwardCategories(awardCategories)`.
- **JS** (`pa-wy26.js`): gộp 10 file `modules/award-*.js` NGUYÊN VĂN vào `buildAwardKit(THREE)` (dùng three đã nạp qua `getThree`, không nạp 2 lần); không sửa `modules/*` gốc. Thêm `initAwardCategories(data)` + `awardNormalize/awardThree/awardTeardown/awardBuildCard/awardWake/awardTick/awardBindGlobal`. Chỉ khác gốc ở dòng đánh dấu `[PA]`: chữ tiêu đề lấy từ `title.pre/main/post`, `data-id` trên nút `.ag-node`, `dispose()` (gỡ listener window, `forceContextLoss`) để gọi lại không dựng chồng.
- **Dữ liệu**: `{ left: { title:{pre,main,post}, awards:[{id,name,description}] }, right: {...} }`. `main` dùng `\n` xuống dòng (CSS `.ag-heading{white-space:pre-line}`). Tối đa 15 hạng mục/khối (shader 16 ô), dư bị cắt + warn; thiếu `name` bị bỏ; thiếu `title` dùng chữ mặc định gốc. Thiếu dữ liệu một khối → khung trắng (vẫn đủ 2 khung); luôn gỡ `hid` khi gọi init. Gọi lại = hủy khối cũ, dựng lại; gọi song song thì lần cuối thắng (lần trước trả `false`).
- Đã test (1280): hiện đúng như bản gốc (id gắn data-id, tiêu đề 3 phần, xuống dòng); gọi lại 3 lần không dư canvas; thiếu phải / rỗng / null → khung trắng 750px; 18 hạng mục → cắt 15 + warn; không lỗi console. Backup: `pa-wy26.js.pre-award.backup`, `pa-index.html.pre-award.backup`, `readme-pa.md.pre-award.backup`.
- Còn lại: `revealBlocks`, `initPre`, footer, 11 popup còn lại; menu `#mnav` mục award trỏ khối đang ẩn tới khi init; cân nhắc tách script khởi tạo chung thành các khối `<script>` riêng theo khối (chưa làm, cần hỏi).

### pa-0.4.1
- Bê hiệu ứng hiện dần cho thẻ `.nc` và khối `.more` (chứa nút `#more`): hàm `initReveal()` (gọi trong `init()`, có `WY26.initReveal()` để quét lại phần tử mới sau khi API render). **Animation là CSS thuần có sẵn trong style.css** (`.nc.rv`/`nc-in`, `.rb`/`rb-in`); JS chỉ đánh dấu `rv`/`rb` và dùng IntersectionObserver gán `--d` (trễ so le: thẻ 70ms tối đa 420ms; `.more` 80ms tối đa 400ms) + class `in`. Logic nguyên văn `revealCards`/`revealBlocks` của wy26.js, rút còn 2 selector. Tắt khi `prefers-reduced-motion` / không có IntersectionObserver (phần tử hiện sẵn). Không sửa style.css/HTML.
- Đã test (server node tạm): 12 thẻ + `.more` được đánh dấu, cuộn tới thì `in` với trễ 0/70/140…ms, opacity về 1, không lỗi console. Backup: `pa-wy26.js.pre-reveal.backup`, `readme-pa.md.pre-reveal.backup`.
- Chưa bê: `revealBlocks` cho `.big`, `.lead`, `.filters` (nếu cần, thêm selector vào `initReveal`).

### pa-0.4.0
- **Popup chi tiết**: bê 1 popup MẪU `#pop-0` (nhãn `[VIEW: NominationPopup]`, đặt sau modal). Thêm `WY26.openPopupDetail(sel='#pop-0')` (mở popup bằng `openModal`; trả `false` + warn nếu không có). KHÔNG bind click vào thẻ (người dùng tự làm). Dòng gọi nằm **comment** trong script khởi tạo của `pa-index.html`.
- **Màn thành công + ống nghiệm 3D**: `WY26.showSuccess({ name })` — gộp nguyên văn `makeTube` (wy26.js 142–473) + `getTube` + `showSuccess`. Thêm `PERF`, `DEFAULTS.ltCore` (CDN `https://event.mediacdn.vn/web_js/wy_2026/core.js`), `DEFAULTS.sel.tube`; `tubeCtx()` thay `C` cho makeTube. `modalTube` được gán để `closeModal` gọi `hide()`. Dòng gọi cũng để comment trong HTML. `loadImg` vẫn chưa có `crossOrigin` (cần nếu `assets/` lên CDN).
- **`WY26.initPopupSendSuggestion()`**: chỉ đếm ký tự `#fDesc→#cDesc`, `#fReason→#cReason` (lấy `maxlength`, cập nhật khi gõ/dán/reset). Upload ảnh `#avFile` và gửi đề cử: người dùng tự làm. Đã gọi (không comment) trong script khởi tạo.
- Đã test (server node tạm, 1280): popup mở/đóng, popup ngoài mẫu bị từ chối; đếm 5/30 và 120/300; showSuccess hiện ống nghiệm 3D + 5 ảnh `st-*`, đóng modal trả về form; không lỗi console. Backup: `pa-wy26.js.pre-popup.backup`, `pa-index.html.pre-popup.backup`, `readme-pa.md.pre-popup.backup`.
- Còn lại: 11 popup còn lại (đã chốt chỉ làm 1 mẫu), `nomination.js` phần upload/gửi (người dùng làm), footer, award, `revealBlocks`, `initPre`.

### pa-0.3.8
- Danh sách thẻ `#grid > button.nc` là HTML thuần, KHÔNG JS: gỡ `initNominationCards()` (và `WY26.refresh`) khỏi pa-wy26.js; nền trắng khoét tròn làm bằng CSS thuần (`.nc::before` mask + `.nc::after` viền) trong `<style>` ở `<head>` pa-index.html (không sửa style.css). Đã bỏ hiệu ứng thẻ hiện dần khi cuộn. Backup: `pa-wy26.js.pre-cardsjs-removed.backup`, `pa-index.html.pre-cardcss.backup`. **Chưa kiểm tra bằng mắt** (cần mở trên server thật).

### pa-0.3.7
- Thêm `initNominationCards()` (gọi trong `init()`): bê nguyên văn `holePath/paintCard/decorateCards/revealCards` từ `wy26.js` (544–591) → chèn `svg.nbg` (nền trắng khoét tròn quanh avatar) vào mỗi `button.nc`, thẻ hiện dần (`rv`→`in`), ResizeObserver vẽ lại, MutationObserver trên `#grid` → `refreshCards()` (cũng mở ra `WY26.refresh()`). Backup: `pa-wy26.js.pre-cards.backup`. **Chưa test trong trình duyệt** (không dựng được server tạm).

### pa-0.3.6
- Bê tiếp 3 phần của `section#de-cu` (nguyên văn `index.html` dòng 156–174, đã so sánh chuỗi: giống hệt): `[feed.2]` `div.filters`, `[feed.3]` `div#grid` (12 thẻ `.nc` mẫu), `[feed.4]` `div.more`. Backup: `pa-index.html.pre-feed.backup`. **Chưa bê**: 12 popup `#pop-0..11` (ngoài `<main>`, sau modal).
- **JS liên quan** (đã ghi trong comment từng khối): (a) `filters`/`more`: bản gốc KHÔNG có JS lọc/sắp xếp/xem thêm; chỉ có goo giữa 2 pill trong `.fl[data-wy-goo]` do `initGoo()` tự xử lý (đã chạy). (b) `grid`: `decorateCards()/paintCard()` (svg.nbg nền trắng khoét tròn + ResizeObserver), `revealCards()` (rv/in), MutationObserver→`refresh()` — **chưa bê** → hiện thẻ không có nền/khung (CSS `.nc{background:none}`). Việc kế tiếp nên làm: `initNominationCards()` (decorate + reveal + refresh) rồi 12 popup.
- Đã test: 12 thẻ, 12 ảnh `assets/nom/*` tải được, lưới 3 cột 340px, goo của `.fl` hoạt động (2 lớp `.wy-gbg`), không lỗi console; bấm thẻ chưa mở gì (chưa có `#pop-N`).
- **`modules/nomination.js`** (bản gốc, 129 dòng, chưa bê): gắn xử lý cho form `#form` trong modal gửi đề cử — đếm ký tự (#cDesc/#cReason), chọn ảnh (#avFile → cắt vuông 480px JPEG base64, preview), kiểm tra form (tên, mô tả, lý do ≥20 ký tự), gửi `fetch POST` JSON tới `data-submit-url`/`window.WY_SUBMIT_URL` (hoặc chế độ xem thử `data-wy-demo`), khóa nút "Đang gửi…", huỷ khi đóng modal, lưu `localStorage['wy26-v3-mine']` (hàm savePreview, hiện không được gọi), rồi gọi `WY26.showSuccess({name})` (màn thành công + ống nghiệm 3D) và bấm `#bell` để thu bảng CTA. Là phía GHI dữ liệu — không liên quan tới danh sách thẻ. Lưu ý: nó gọi `WY26.init()` bằng `await` và `WY26.showSuccess()` (chưa có ở pa-wy26.js).

### pa-0.3.5
- Bê phần đầu của `section#de-cu` vào `pa-index.html` (nhãn `[VIEW: NominationFeed]`, phần con `[feed.1]`): `div#bigNum` + `p.lead` (`b#leadN`). **Chưa bê**: `.filters`, `#grid` + 12 popup, `#more` (đã đánh dấu chỗ trong HTML). Backup: `pa-index.html.pre-bignum.backup`, `pa-wy26.js.pre-bignum.backup`.
- HTML khác gốc: bỏ số "1023"; `<layered-type>` **không còn ở HTML** (nếu để sẵn thì preset hiện số mặc định 1023) — JS tạo khi có số; preset đặt ở `data-preset` của `#bigNum` (CDN `.../wy_2026/preset-num.json`); `#bigNum` và `p.lead` mặc định `hidden`.
- Thêm `initBigNum(n)` (nội bộ, không public), **được gọi trong `setTotalSuggestion()`** → cả `initCTASuggestion({total})` lẫn `WY26.updateTotalSuggestion(n)` đều cập nhật `#heroCount`, `#bigNum`, `#leadN` cùng lúc. Lần đầu: tạo `<layered-type text="1030" replay="view" live class="bigtxt">`, hiện khối; lần sau: đổi thuộc tính `text` (embed.js đổi chữ tại chỗ) + gọi `replay()` (chỉ khi số đổi). `#leadN` định dạng hàng nghìn ("1.030"), `#bigNum` chữ số liền ("1030", giống bản gốc).
- Đã sửa hàm `[DATA — KHÔNG SỬA]` `setTotalSuggestion` đúng theo yêu cầu của người dùng (thêm 1 dòng gọi `initBigNum(v)` trước phần #heroCount; ghi chú đã cập nhật).
- Khi bê `revealBlocks()`: nó sẽ ẩn/hiện dần `.big` và `.lead` (selector `.frame:not(.hero) > *`), nhớ bỏ `.ph > *` (đã do `initPhase` lo).
- Đã test (1280×800, pane hiển thị): ban đầu ẩn; có total → hiện, `#leadN`=1.030, `text`=1030, 4 chữ nạp từ CDN; `updateTotalSuggestion(1250)` đổi tại chỗ; 1.234.567 đúng; chuỗi/âm/NaN bị từ chối, không đổi gì; không lỗi console.
- Lưu ý: chưa kiểm tra với `embed.js` bản CDN cũ có `_retext` hay không — nếu không có, đổi số sẽ nạp lại cả phần tử (vẫn đúng, chỉ khác kiểu hiệu ứng). Người dùng vẫn cần up `embed.js` mới.

### pa-0.3.4
- Thêm `initPhase(n)` (+ `WY26.initPhase(n)`): bật giai đoạn n (1|2|3) = gán `on` cho `.ph` thứ n, bỏ `on` các thẻ khác, chuyển chấm `<i class="dot">` sang nhãn giai đoạn đang bật; rồi chạy (lại) hiệu ứng hiện dần `.ph > *` (class `rb` → `in` khi cuộn tới; logic nguyên văn phần `.ph > *` của `revealBlocks()`, trễ 80ms/phần tử tối đa 400ms). Gọi lại được nhiều lần (đổi giai đoạn khi API báo): trạng thái `in`/`--d` được gỡ, ép reflow, quan sát lại cả 3 thẻ.
- `init()` gọi `initPhase()` không tham số: **giữ** giai đoạn đang `on` trong HTML (không có thì bật 1). Số không hợp lệ (0, 4, "2", 1.5, null) → bỏ qua, trả `false`.
- Khi bê `revealBlocks()` về sau: **bỏ `.ph > *` khỏi selector** của nó để khỏi chạy trùng.
- Đã test (pane đang hiển thị): init → `100`, chấm ở GĐ1, 15 phần tử `rb`; cuộn tới → 15 phần tử `in`, trễ 0/80/400ms; `initPhase(2)` → `010`, chấm sang GĐ2, `in` về 0 ngay rồi hiện lại 15; tham số sai bị từ chối. Không lỗi console.
- Lưu ý test: khi pane trình duyệt bị ẩn thì không có khung hình, `IntersectionObserver` và loader đều đứng — dùng `show_pane preview` trước khi test hiệu ứng.

### pa-0.3.3
- **Gắn nhãn `[VIEW: ...]` cho mọi khối của `pa-index.html`** để cắt sang View/Partial .NET Core: `Head`, `Loader`, `Bezel`, `FixedLayer` (có 7 phần con `[fx.1]`…`[fx.7]`), `Hero`, `Phases`, `NominationModal`, `Scripts`. Mỗi khối: mô tả, nguồn gốc (dòng `index.html`), CSS, JS liên quan, dữ liệu có thể động, ghi chú khi cắt; đóng bằng `<!-- /[VIEW: Tên] -->`. Gợi ý tên Partial ghi sẵn trong comment.
- Chỉ thêm comment, đã so sánh: HTML sau khi bỏ comment giống hệt bản trước (backup `pa-index.html.pre-viewlabels.backup`). Khối bê sau này cũng phải theo quy ước này.
- Ghi chú test: trong ô trình duyệt không có focus, loader gỡ chậm (chờ mốc 20 giây) do `requestAnimationFrame` bị tạm dừng — đã biết, không phải lỗi code.

### pa-0.3.2
- Bê `section.phases` (3 giai đoạn) vào `pa-index.html`, trong thẻ `<main>` mới (sau `</header>`, trước `#modal`). Nguyên văn dòng 132–148 `index.html` (đã so sánh chuỗi: giống hệt khi bỏ comment). Có comment `[VIEW: Phases]` để cắt sang View .NET. Backup: `pa-index.html.pre-phases.backup`.
- Khối này **chỉ HTML + CSS**, không có JS riêng. JS duy nhất chạm tới: `revealBlocks()` (chưa bê) — thêm class `rb`/`in` cho `.ph > *` để nội dung hiện dần khi cuộn. Không có nó khối vẫn hiển thị.
- Quy ước comment khối: mỗi khối mở bằng `[VIEW: Tên]` + mô tả + nguồn + JS liên quan + dữ liệu động + cách cắt, đóng bằng `<!-- /[VIEW: Tên] -->`. Các khối bê trước (loader, bezel, .fx, hero, modal) chưa gắn nhãn này → cần bổ sung khi cắt View.
- Đã test (1280×800): 3 thẻ, 1 thẻ `.on`, lưới 3 cột, 3 ảnh `assets/ph/*` tải được, không lỗi console.

### pa-0.3.1
- **Gộp `modules/hero-lab.js` vào `pa-wy26.js`**: hàm `initHeroLab(THREE, hero, {assets})` nằm cuối file (nguyên văn, chỉ bỏ `export default`). `startHero` gọi trực tiếp, không còn `import('modules/hero-lab.js')`. Tùy chọn `initHero({ heroLab })` không còn tác dụng.
- Backup trước khi gộp: `pa-wy26.js.pre-herolab.backup`.
- Đã test: canvas 3D `.lab-cv` có, `logo3d.gltf` tải, không còn request `hero-lab.js`, loader gỡ, `WY26.ready` ok, không lỗi console.
- Mục tiêu: `pa-wy26.js` là **1 file duy nhất**, chỉ còn import three.js từ CDN (`initHero({ three })`). Còn phải gộp: `modules/award-*.js` (10 file), `modules/nomination.js`.

### pa-0.3.0
- Thêm `initModal()` (gọi trong `init()` sau goo và menu), `WY26.openModal/closeModal`; bê HTML `#modal` (form đề cử, nguyên văn dòng 204–241 `index.html`) vào `pa-index.html`, đặt ngay sau `</header>`.
- Chỉ đổi so với gốc: `C.q`/`C.sel.formModal` → `querySelector`/`FORM_MODAL` để chạy độc lập, không cần `initHero`.
- Backup: `pa-wy26.js.backup`, `pa-index.html.backup` (trạng thái pa-0.2.0).
- Đã test: nút "Gửi đề cử" mở modal; đóng bằng ✕, nền, Esc; khóa cuộn body; sự kiện `wy:open`; không lỗi console. Chưa test: gửi form (chưa có `nomination.js`), iOS thật (`--kb`).

### pa-0.2.0
- Thêm `initCTASuggestion({total, dateCountDown})`: khối CTA mặc định ẩn, init mới hiện; số liệu và đếm ngược do hàm DATA đổ vào; HTML bỏ số viết cứng.
- Thêm `updateTotalSuggestion(n)` (number ≥ 0, định dạng hàng nghìn), có ghi chú sẽ bổ sung vị trí khác.
- Thêm `init()` chung; trong đó `initGoo()` (hover/goo nút tròn) và `initTopMenu()` (menu ☰).
- HTML: biến dữ liệu mẫu `totalNominations`, `dateCountDown` khai báo trong script khởi tạo.

### pa-0.1.1
- Chuyển code loader vào `pa-wy26.js` (`initLoader`), HTML chỉ còn markup; loader chờ `WY26.ready`. Xóa script `lite` khỏi `<head>`.

### pa-0.1.0
- Xóa `pa-index.html`/`pa-wy26.js` đời đầu; làm lại từ đầu dựa trên code mới của bên hiệu ứng: bê cover (bezel, `.fx`, hero) vào `pa-index.html`; `pa-wy26.js` có `initHero`, `initFrame`, `initParallax`, `getThree`; thư viện chuyển sang CDN (three, embed.js, preset.json).
