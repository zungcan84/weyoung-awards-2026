/*! pa-wy26.js — WeYoung Awards 2026 (bản làm lại từng phần)
 *  Trang pa-index.html hiện còn 3 phần: HERO (KV 3D "Incubator" + bảng chỉnh KV) · khối "Impact Awards" (#de-cu) · FOOTER.
 *
 *  Quy ước đánh dấu mỗi hàm:
 *    [HIỆU ỨNG] logic hiệu ứng — copy NGUYÊN VĂN từ wy26.js của bên hiệu ứng, không đổi logic.
 *    [DATA]     hàm nhận dữ liệu từ ngoài và đổ lên trang — do bên dữ liệu xử lý, bên hiệu ứng KHÔNG sửa.
 *
 *  API hiện có:
 *    WY26.init()                       khởi tạo chung: thanh điều hướng #hnav + modal (popup chi tiết) + cover "Impact Awards" + chân trang (pa-1.8.0; pa-1.8.2 thêm bọt khí gooey đáy footer như hero)
 *    WY26.initLoader()                 màn loading (gọi trước initHero)
 *    WY26.initHero(opts) → Promise     khởi tạo hero: khung + chữ Wy26 + KV 3D Incubator (+ bảng chỉnh KV nếu trang có #kv-editor)
 *    WY26.initVoteStorm(opts)          thanh "Bão vote" #voteStorm: { multiplier: 2|3|5, start: Date, end: Date, voteUrl? }
 *    WY26.initImpactCover()            khối #de-cu: cover gooey + tiêu đề sticky (init() đã tự gọi)
 *    WY26.initHeroBubbles()            bọt khí gooey bay lên ở đáy hero (init() đã tự gọi) — pa-1.8.2: cũng dùng cho đáy footer ({ el, layer: false })
 *    WY26.initPre({ assets })          chữ nhiều lớp WebP (.pre[data-pre]) — [pa-1.8.0] footer mới không dùng nữa, trang hiện không gọi
 *    WY26.openPopupDetail('#pop-N')    mở popup chi tiết đề cử (nút tên trong thẻ Impact đã tự mở qua data-wy-open)
 *    WY26.openModal('#id') / WY26.closeModal(sel?)   mở/đóng modal bằng mã (init() đã tự bắt [data-wy-open]/[data-wy-close]/Esc)
 *    WY26.celebrate() / WY26.gush()    phát xung năng lượng trong KV (cần initHero xong)
 *    WY26.tuneHeroKV({ x, y, zoom, scale, rotation })   chỉnh khung KV bằng code
 *
 *  Thư viện ngoài (KHÔNG gói trong file này): three.js r170 (initHero({ three: '…' }) hoặc window.THREE) + addon cùng bản (DEFAULTS.addons);
 *  bảng chỉnh KV nạp weyoung-incubator/src/ui.js (lil-gui) qua importmap "three" / "three/addons/" trong pa-index.html.
 *  [pa-1.7.0] bảng chỉnh KV (ui.js, lil-gui, OrbitControls…) chỉ nạp khi bấm "Chỉnh KV 3D" (hoặc ngay lúc đầu nếu máy có bản chỉnh đã lưu).
 */
;(function (global) {
  'use strict';
  if (global.WY26 && global.WY26.__loaded) return;
  const doc = document;

  /* ============================================================ [HIỆU ỨNG] tiện ích khung nhìn
     (nguyên văn wy26.js) trên điện thoại chỉ cập nhật khi BỀ NGANG đổi — thanh địa chỉ thụt/trồi làm innerHeight đổi liên tục. */
  const VP = { w: innerWidth, h: innerHeight }, vpFns = [];
  const touchUI = matchMedia('(hover: none) and (pointer: coarse)').matches;
  addEventListener('resize', () => {
    if (touchUI && Math.abs(innerWidth - VP.w) < 1) return;
    VP.w = innerWidth; VP.h = innerHeight; vpFns.forEach((f) => f());
  });
  const onResize = (f) => vpFns.push(f);
  /* [pa-1.7.0] khoảng cách tối thiểu giữa 2 khung vẽ của các vòng WebGL ở hero (KV 3D, bọt khí): 10ms → màn 60Hz / 90Hz vẽ mọi khung,
     120Hz → 60fps, 144Hz → 72fps (trước đây vẽ theo tần số màn → màn 120/144Hz tốn GPU gấp đôi). Chuyển động tính theo thời gian thật (dt) nên tốc độ không đổi. */
  const MIN_FRAME_MS = 10;


  /* [HIỆU ỨNG] Safari/iOS (hoặc ?lite): thêm class "lite" */
  if (/^((?!chrome|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent) || /iP(hone|ad|od)/.test(navigator.userAgent) || /[?&]lite/.test(location.search)) doc.documentElement.classList.add('lite');

  /* ============================================================ cấu hình mặc định */
  const DEFAULTS = {
    assets: 'assets/',                 // thư mục ảnh/svg/gltf (kết thúc bằng /)
    three: '',                         // URL ES module three.js nếu window.THREE chưa có
    kv: true,                          // [pa-1.0.0] KV 3D "Incubator" trong hero (false = hero không có 3D như trước)
    addons: 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/',   // thư mục addon three r170 (KV_ADDONS) — đổi sang CDN của bạn khi up; PHẢI cùng bản với three
    kvBg: '#f0f0f0',                   // màu nền KV sau tone mapping = màu khung trang (--bg)
    sel: {
      hero: '#hero',
      logo: '#wy',                      // chữ Wy26 cố định (thu nhỏ khi cuộn)
    },
  };
  let C = null, started = null, threeP = null, heroApi = null;
  /* [HIỆU ỨNG] WY26.ready: Promise hoàn tất khi initHero xong (kể cả lỗi 3D). Màn loading trong HTML đợi cái này để gỡ màn.
     Nếu trang không bao giờ gọi initHero thì loader tự gỡ sau 20 giây. */
  let readyRes; const ready = new Promise((r) => { readyRes = r; });
  /* [pa-1.6.0] WY26.revealed: hoàn tất khi màn loading gỡ xong và lớp phủ mờ (.wy-veil) BẮT ĐẦU tan → hiệu ứng chữ ở màn đầu chờ cái này mới chạy. */
  let revealRes; const revealed = new Promise((r) => { revealRes = r; });

  const WY26 = {
    __loaded: true, version: 'pa-1.9.4', ready, revealed,
    init() { init(); },   // khởi tạo chung (xem hàm init bên dưới)
    initLoader() { initLoader(); },
    initVoteStorm(opts) { return initVoteStorm(opts || {}); },   // [HIỆU ỨNG + DATA] thanh "Bão vote" #voteStorm: { multiplier: 2|3|5, start: Date, end: Date, voteUrl? }
    initHero(opts) { return started || (started = startHero(opts || {}).then((v) => { readyRes(v); return v; }, (e) => { readyRes(); throw e; })); },
    openModal(sel) { openModal(sel); }, closeModal(sel) { closeModal(sel); },   // [HIỆU ỨNG] mở/đóng modal bằng mã
    openPopupDetail(sel) { return openPopupDetail(sel); },   // [HIỆU ỨNG] mở popup chi tiết đề cử (mặc định #pop-0)
    initPre(opts) { initPre(opts); },   // [HIỆU ỨNG] chữ nhiều lớp WebP (footer): ảnh tĩnh → intro → vòng thở khi cuộn tới
    initImpactCover(opts) { return initImpactCover(opts || {}); },   // [HIỆU ỨNG] khối #de-cu: cover gooey + tiêu đề sticky (init() đã tự gọi; gọi lại không gắn trùng)
    initHeroBubbles(opts) { return initHeroBubbles(opts || {}); },
    initGooeyText(opts) { return initGooeyText(opts || {}); },   // [pa-1.5.4] opts.targets: mảng selector thêm   // [HIỆU ỨNG] pa-1.4.0 bọt khí gooey đáy hero (init() đã tự gọi; gọi lại không gắn trùng)
    celebrate() { if (heroApi && heroApi.celebrate) heroApi.celebrate(); },
    gush() { if (heroApi && heroApi.gush) heroApi.gush(); },
    tuneHeroKV(values) { return heroApi && heroApi.tune ? heroApi.tune(values) : false; },
    heroKVState() { return heroApi && heroApi.state ? heroApi.state() : null; },   // [pa-1.9.7] { spinGain, pointer, tilt, cam } — kiểm tra tự xoay / xoay theo chuột
  };
  global.WY26 = WY26;

  /* ============================================================ initHero — khởi tạo khối HERO
     [HIỆU ỨNG] Thứ tự (giống start() gốc): khung hero + chữ Wy26 → parallax → nạp three + addon → KV 3D Incubator (initHeroKV). */
  async function startHero(opts) {
    C = Object.assign({}, DEFAULTS, opts, { sel: Object.assign({}, DEFAULTS.sel, opts.sel || {}) });
    if (C.assets && !C.assets.endsWith('/')) C.assets += '/';
    C.q = (s, r) => (r || doc).querySelector(s);
    C.asset = (p) => C.assets + p;
    doc.documentElement.classList.add('wy26-on');
    // [pa-1.7.0] tải three + addon NGAY và SONG SONG (trước đây: đợi DOMContentLoaded → tải three → three xong mới tải addon = 3 nhịp nối đuôi).
    // Addon import 'three' qua importmap → cùng 1 bản three. <head> pa-index.html có modulepreload cùng các link này để trình duyệt tải sớm hơn nữa.
    const addons = C.addons.endsWith('/') ? C.addons : C.addons + '/';
    const libsP = C.kv ? Promise.all([getThree(), loadKVAddons(addons)]) : null;
    if (libsP) libsP.catch(() => {});   // lỗi được bắt ở try bên dưới (tránh cảnh báo "unhandled rejection" trong lúc chờ DOM)
    if (doc.readyState === 'loading') await new Promise((r) => doc.addEventListener('DOMContentLoaded', r, { once: true }));
    initFrame(C);
    // [pa-1.0.0] KV 3D "Incubator" (object lấy từ weyoung-incubator/). Lỗi 3D (không có WebGL, CDN addon không tới…) chỉ console.warn — hero vẫn hiện chữ.
    const hEl = C.q(C.sel.hero);
    if (C.kv && hEl) {
      try {
        const [THREE, A] = await libsP;
        heroApi = await initHeroKV(THREE, A, hEl, { assets: C.assets, bg: C.kvBg, addons });
      } catch (e) { console.warn('[hero-kv] không dựng được KV 3D:', e); }
    }
    return WY26;
  }

  /* [HIỆU ỨNG] lấy three.js: window.THREE → opts.three (URL, import động) → chờ window.THREE tối đa 4 giây */
  function getThree() {
    if (threeP) return threeP;
    return (threeP = (async () => {
      if (global.THREE) return global.THREE;
      if (C.three) return await import(C.three);
      for (let i = 0; i < 40 && !global.THREE; i++) await new Promise((r) => setTimeout(r, 100));
      if (!global.THREE) throw new Error('thiếu three.js: nhúng trước (window.THREE) hoặc truyền initHero({ three: "url" })');
      return global.THREE;
    })());
  }

  /* [pa-1.5.0] LƯỚI 12 CỘT (desktop, theo bề ngang màn hình — như column guide của Figma 1920 / 1440 / 1280):
     lề 2 bên = --edge (24px), khe giữa cột = --gut (24px, pa-hero.css), cột = (màn − 2·lề − 11·khe) / 12.
     Dùng cho: cụm logo Wy26 + tiêu đề + mô tả = 4 cột (initFrame → --c4), KV 3D nằm gọn trong 8 cột bên phải (initHeroKV → fitKV). */
  function heroGrid() {
    const cs = getComputedStyle(doc.documentElement), vw = doc.documentElement.clientWidth || VP.w;
    const edge = parseFloat(cs.getPropertyValue('--edge')) || 24, gut = parseFloat(cs.getPropertyValue('--gut')) || 24;
    const col = Math.max(1, (vw - edge * 2 - gut * 11) / 12);
    return { vw, edge, gut, col, span: (n) => n * col + (n - 1) * gut, left: (i) => edge + i * (col + gut) };   // left(i): mép trái cột thứ i (0..11)
  }

  /* ============================================================ [HIỆU ỨNG] HERO: khung (cao theo màn hình) + chữ Wy26 cố định (nguyên văn wy26.js) */
  function initFrame(C) {
    const hero = C.q(C.sel.hero); if (!hero) return;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
    let mode = 'land', s = 1;
    const wy = C.q(C.sel.logo), heading = hero.querySelector('.h-head');    if (wy) {
      wy.setAttribute('role', 'link');
      wy.setAttribute('tabindex', '0');
      wy.setAttribute('aria-label', 'Về đầu trang');
      const goToHero = () => {
        if (lenis) lenis.scrollTo(hero, { immediate: reducedScrollMotion.matches });
        else hero.scrollIntoView({ behavior: reducedScrollMotion.matches ? 'instant' : 'smooth', block: 'start' });
      };
      wy.addEventListener('click', goToHero);
      wy.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault(); goToHero();
      });
    }
    let wyBig = { x: 0, y: 0, w: 1, h: 1 };
    let headingFadeDistance = 1, headingFade = 0;
    const edge = () => parseFloat(getComputedStyle(doc.documentElement).getPropertyValue('--edge')) || 20;
    // khung hero: thiết kế 1920×800 (dọc 900×1760) → hệ số s để đặt cỡ chữ Wy26; chiều cao = màn hình trừ lề
    function layout() {
      const vw = VP.w, vh = VP.h;
      mode = vw / vh < 1.05 ? 'port' : 'land'; hero.dataset.mode = mode;
      const SW = mode === 'port' ? 900 : 1920, SH = mode === 'port' ? 1760 : 800;
      const gap = parseFloat(getComputedStyle(hero).marginTop) || 12, fw = vw - gap * 2, maxH = vh - gap * 2;
      s = Math.min(fw / SW, maxH / SH);
      // [UI hero mới pa-0.7.0] hệ số theo khung Figma 1436×800 ("Hero / Laboratory 3D"): logo Wy26 rộng 448px, khối tiêu đề cạnh logo co theo cùng hệ số
      hs = mode === 'port' ? 1 : Math.min(1, fw / 1436, maxH / 800);
      hero.style.height = Math.max(maxH, 360) + 'px';
      hero.style.setProperty('--ms', mode === 'port' ? 1 : Math.min(1, s));
      hero.style.setProperty('--hs', hs);
      // [pa-1.5.0] desktop (màn ngang, > 760px): cụm logo + tiêu đề + mô tả rộng đúng 4/12 cột lưới (heroGrid) ở mọi breakpoint
      grid = mode === 'land' && vw > 760 ? heroGrid() : null;
      if (grid) { hero.style.setProperty('--c4', grid.span(4) + 'px'); hero.style.setProperty('--col', grid.col + 'px'); }
      else { hero.style.removeProperty('--c4'); hero.style.removeProperty('--col'); }
      layoutWy();
      if (heading) headingFadeDistance = Math.max(1, Math.min(144, vh * 0.2, heading.offsetTop));
      updateHeading();
    }
    /* chữ Wy26 cố định: to ở hero, thu nhỏ về góc trái khi cuộn.
       [pa-0.7.0] máy tính: phần chữ thật (ink) rộng 448px × hs — hộp <layered-type> rộng hơn phần chữ ~1.32 lần (đo trên bản render thật của preset).
       Điện thoại (port): 480 × s (bản cũ 600 × s — thu nhỏ để không đè thanh nav). Ghi chiều cao đáy chữ vào --wyb của hero để khối tiêu đề (port) đặt ngay dưới. */
    let hs = 1, grid = null;
    /* [pa-1.9.0] ĐIỆN THOẠI (≤ 760px, theo thiết kế mobile): cuộn xuống → thu về phần chữ cao 50px (= hàng nút nav), đỉnh thẳng hàng nav (14px),
       cách mép trái 14px (đối xứng nav).
       [pa-1.9.2] lúc đầu (chưa cuộn) KHUNG logo animation (thẻ <layered-type>) rộng 290px → phần chữ thật ≈ 220px, không đè hàng nút nav
       (pa-1.9.1: phần chữ 300px — số "6" chui dưới nút ☰; pa-1.9.0: phần chữ tối đa 220px). Màn hẹp: thu nhỏ để phần chữ không chạm hàng nút nav. */
    const isMob = () => VP.w <= 760, MOB_BOX = 290, MOB_INK_H = 50, MOB_TOP = 14;
    function layoutWy() {
      if (!wy) return;
      // port: 480 (bản cũ 600) để không đè thanh nav 3 nút. [pa-1.5.0] desktop: phần chữ thật rộng = 4 cột lưới (trước: 448 × hs)
      const bw = isMob() ? Math.min(MOB_BOX, (VP.w - edge() * 2 - 116) * 1.32) : mode === 'port' ? 480 * s : (grid ? grid.span(4) : 448 * hs) * 1.32;
      wyBig = { x: edge(), y: edge(), w: bw, h: (bw * 380) / 762 };
      wy.style.width = bw + 'px'; wy.style.height = wyBig.h + 'px';
      hero.style.setProperty('--wyb', Math.round(edge() + wyBig.h * 0.64) + 'px');
      updateWy();
    }
    function updateWy() {
      if (!wy) return;
      const E = edge(), t = clamp(scrollY / (VP.h * 0.5), 0, 1), e = t * t * (3 - 2 * t), mob = isMob();
      // ≥ chiều cao 2 nút menu. [pa-1.9.0] điện thoại: bề ngang hộp để phần chữ thật cao MOB_INK_H (chữ thật ≈ 64% bề cao hộp, hộp 762 × 380)
      const sw = mob ? MOB_INK_H / 0.64 * 762 / 380 : 172;
      const kk = lerp(1, Math.min(1, sw / wyBig.w), e), W = wyBig.w * kk, H = wyBig.h * kk;
      // mép chữ thật (ink) cách bounding box ~13.6% bề ngang / ~25.8% bề cao → bù lại để chữ thẳng hàng với lề (pa-0.7.0: đo lại, bản cũ 11.1% / 23.7%)
      const x = lerp(E, mob ? MOB_TOP : E + 6, e) - 0.136 * W, y = lerp(E, mob ? MOB_TOP : E + 4, e) - 0.258 * H;
      wy.style.transform = `translate(${x}px,${y}px) scale(${kk})`;
    }
    function updateHeading() {
      if (!heading) return;
      const t = clamp(scrollY / headingFadeDistance, 0, 1);
      const fade = t * t * (3 - 2 * t);
      if (fade === headingFade) return;
      headingFade = fade;
      heading.style.setProperty('--hero-heading-fade', fade);
    }
    addEventListener('scroll', () => { updateWy(); updateHeading(); }, { passive: true });
    let rz; onResize(() => { cancelAnimationFrame(rz); rz = requestAnimationFrame(layout); });
    layout();
  }

  /* ============================================================ init() — KHỞI TẠO CHUNG (không có dữ liệu)
     Gom các hiệu ứng dùng chung toàn trang, gọi 1 lần: WY26.init();
     Hiện có:
       1) initHeroNav() — thanh điều hướng góc phải #hnav (goo, bung 3 mục khi rê ☰).
       2) initModal() — mở/đóng modal ([data-wy-open] / [data-wy-close] / Esc), khóa cuộn — dùng cho popup chi tiết #pop-N.
       3) initImpactCover() — [pa-0.9.0] cover gooey + tiêu đề sticky của khối #de-cu "Impact Awards".
       4) initHeroBubbles() — [pa-1.4.0] bọt khí gooey bay lên ở đáy hero (cùng shader với cover gooey). [pa-1.5.4] quán tính cuộn + rê chuột như section 2.
       5) initGooeyText() — [pa-1.5.4] tiêu đề / mô tả "chất lỏng → chữ" theo cuộn.
       6) initSmoothScroll() — Lenis cho cuộn trang và liên kết nội trang.
       7) initFooter() — [pa-1.8.0] chân trang footer.ft: nút "Bình chọn ngay" tách trái tim + 3 nút mạng xã hội màng goo.
       8) initFxAway() — [pa-1.9.1] điện thoại: ẩn cụm logo + bản quyền góc dưới trái khi đang cuộn giữa trang (hiện ở đầu trang + cuối footer).
     Thêm hiệu ứng mới: viết hàm rồi gọi trong init(), ghi tên vào danh sách trên. */
  let lenis;
  const reducedScrollMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function initSmoothScroll() {
    if (!global.Lenis) return;
    lenis = new global.Lenis({
      autoRaf: true,
      lerp: 0.12,
      stopInertiaOnNavigate: true,
      virtualScroll: ({ event }) => !event.metaKey && !event.defaultPrevented,
    });
    syncScrollLock();

    doc.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const link = event.target.closest('a[href]');
      if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
      let hash;
      try {
        const url = new URL(link.href);
        if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;
        hash = decodeURIComponent(url.hash.slice(1));
      } catch {
        return;
      }
      const target = hash && doc.getElementById(hash);
      if (!target || lenis.isStopped) return;
      event.preventDefault();
      if (!link.matches('.hn-link') && link.hash !== location.hash) history.pushState(null, '', link.hash);
      if (!target.hasAttribute('tabindex') && target.tabIndex < 0) {
        target.setAttribute('tabindex', '-1');
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
      }
      target.focus({ preventScroll: true });
      lenis.scrollTo(target);
    });
  }

  function syncScrollLock() {
    if (!lenis) return;
    if (modalStack.length || doc.documentElement.classList.contains('wy-loading')) lenis.stop();
    else lenis.start();
  }

  let inited = false;
  function init() {
    if (inited) return; inited = true;
    initHeroNav();
    initModal();
    initSmoothScroll();
    // [pa-1.6.3] mọi khối .frame.ia (Impact Awards #de-cu, Culture & Trend Awards #culture-trend…) — mỗi khối 1 cover gooey + tiêu đề sticky riêng,
    // cùng tham gia lớp gooey chung (GOO_LAYERS) → giọt nối liền qua ranh giới giữa các khối. Không có khối nào thì bỏ qua.
    doc.querySelectorAll('.frame.ia').forEach((el) => initImpactCover({ el }));
    initHeroBubbles();   // không có #hero thì bỏ qua
    initFooter();        // [pa-1.8.0] chân trang: nút "Bình chọn ngay" tách tim + 3 nút mạng xã hội goo; [pa-1.8.2] + bọt khí gooey đáy footer (như hero) (không có footer.ft thì bỏ qua)
    initGooeyText();     // [pa-1.5.4] chữ gooey theo cuộn (tiêu đề / mô tả)
    initFxAway();        // [pa-1.9.1] điện thoại: cụm logo + bản quyền góc dưới trái chỉ hiện ở đầu trang và khi cuộn hết footer
  }

  /* [pa-1.9.1] ĐIỆN THOẠI: cụm logo + bản quyền cố định góc dưới trái (.fx-logo + .fx-info) chỉ hiện khi CHƯA CUỘN (đầu trang) và khi cuộn tới
     HẾT FOOTER (mép dưới footer lọt vào màn hình = footer hiện trọn); ở giữa trang thì ẩn. JS chỉ gắn / bỏ class .fx-away trên .fx —
     CSS pa-hero.css mục 7 chỉ có tác dụng ở ≤ 760px (desktop không đổi). Ẩn theo thẻ Bão Vote (pa-1.9.0) vẫn chạy song song. */
  function initFxAway() {
    const fx = doc.querySelector('.fx'); if (!fx || fx._wyAway) return; fx._wyAway = true;
    const ft = doc.querySelector('footer.ft') || doc.getElementById('chan-trang');
    let raf = 0, last = null;
    const upd = () => {
      raf = 0;
      const top = (global.scrollY || doc.documentElement.scrollTop || 0) <= 8;
      const end = !!ft && ft.getBoundingClientRect().bottom <= (global.innerHeight || VP.h) + 2;
      const away = !top && !end;
      if (away !== last) { last = away; fx.classList.toggle('fx-away', away); }
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    onResize(() => { if (!raf) raf = requestAnimationFrame(upd); });
    upd();
  }

  /* ============================================================ [HIỆU ỨNG] initModal (nguyên văn ui.open/close của wy26.js, bỏ phần form gửi đề cử)
     Mở modal bằng [data-wy-open="#id"], đóng bằng [data-wy-close] / nền (.mbg) / Esc; nhiều modal xếp chồng (stack).
     Khi mở: khóa cuộn body + tạm dừng KV hero (heroApi.hold); khi đóng hết: mở lại. Sự kiện: wy:open / wy:close (bubbles).
     API ngoài: WY26.openModal('#id') · WY26.closeModal(sel?). */
  const modalStack = [];
  function modalEl(s) { return typeof s === 'string' ? doc.querySelector(s) : s; }
  function openModal(s) {
    const m = modalEl(s); if (!m) return;
    m.hidden = false; doc.body.style.overflow = 'hidden'; modalStack.push(m);
    syncScrollLock();
    if (heroApi && heroApi.hold) heroApi.hold(true);
    m.dispatchEvent(new CustomEvent('wy:open', { bubbles: true }));
  }
  function closeModal(s) {
    const m = s ? modalEl(s) : modalStack[modalStack.length - 1]; if (!m || m.hidden) return;
    m.hidden = true; const i = modalStack.indexOf(m); if (i >= 0) modalStack.splice(i, 1);
    if (!modalStack.length) { doc.body.style.overflow = ''; if (heroApi && heroApi.hold) heroApi.hold(false); }
    syncScrollLock();
    m.dispatchEvent(new CustomEvent('wy:close', { bubbles: true }));
  }
  function initModal() {
    doc.addEventListener('click', (e) => {
      const o = e.target.closest('[data-wy-open]');
      if (o) { e.preventDefault(); openModal(o.getAttribute('data-wy-open')); return; }
      const c = e.target.closest('[data-wy-close]');
      if (c) { e.preventDefault(); closeModal(c.closest('.modal') || undefined); }
    });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && modalStack.length) closeModal(); });
  }

  /* ============================================================ [HIỆU ỨNG] openPopupDetail (pa-0.4.0)
     Mở popup chi tiết của một đề cử (div.modal.pop#pop-N trong pa-index.html).
     (Nút tên .ni-nm button trong thẻ Impact có data-wy-open="#pop-N" nên initModal tự mở khi bấm.)
     Dùng:  WY26.openPopupDetail();            // mở #pop-0 (popup mẫu duy nhất đang có)
            WY26.openPopupDetail('#pop-3');    // mở popup khác (khi sau này có nhiều popup)
     Trả về true nếu tìm thấy popup, false nếu không. Đóng: nút ✕ / nền / Esc (initModal đã lo) hoặc WY26.closeModal(). */
  function openPopupDetail(sel) {
    const m = modalEl(sel || '#pop-0');
    if (!m) { console.warn('[WY26] openPopupDetail: không có popup', sel || '#pop-0'); return false; }
    openModal(m);
    return true;
  }

  /* ============================================================ [HIỆU ỨNG] initPre (pa-0.6.0) — chữ nhiều lớp ĐÃ RENDER SẴN (WebP động)
     Gốc: ui.initPre của wy26.js (nguyên văn vòng lặp; chỉ thay $/C.sel.pre/C.asset/prm bằng bản viết tại chỗ để chạy độc lập, không cần initHero).
     Dùng cho mọi phần tử `.pre[data-pre="tên"]` — hiện có: chữ lớn "weyoung 2026" ở footer (data-pre="footer").
     Mỗi phần tử cần markup: <div class="pre" data-pre="tên" data-ms="độ dài vòng (ms)"><img class="p-still"><img class="p-in"><img class="p-loop"></div>
     Cách chạy: ảnh tĩnh assets/lt/<tên>-still.webp hiện sẵn → khi phần tử cuộn vào khung nhìn thì phát MỘT lần ảnh intro <tên>-in.webp
     → hết data-ms thì chuyển sang ảnh vòng thở lặp <tên>-loop.webp. prefers-reduced-motion → chỉ hiện ảnh tĩnh.
     Tham số: initPre({ assets }) — thư mục ảnh (mặc định lấy từ initHero, nếu chưa có thì 'assets/'). Gọi lại được: phần tử đã khởi tạo không bị gắn trùng. */
  function initPre(opts) {
    const base = (opts && opts.assets) || (C && C.assets) || DEFAULTS.assets, assetPath = (p) => (base.endsWith('/') ? base : base + '/') + p;
    const prm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    Array.from(doc.querySelectorAll('.pre[data-pre]')).forEach((e) => {
      if (e._wyPre) return;
      const n = e.dataset.pre, ms = +e.dataset.ms || 6000;
      const still = e.querySelector('.p-still'), pin = e.querySelector('.p-in'), loop = e.querySelector('.p-loop');
      if (!still || !pin || !loop) return;
      e._wyPre = 1;
      still.src = still.src || assetPath('lt/' + n + '-still.webp');
      if (prm) { still.hidden = false; return; }
      let started = false;
      const go = () => {
        if (started) return; started = true;
        const pre = new Image(); pre.src = assetPath('lt/' + n + '-loop.webp');
        pin.onload = () => {
          pin.hidden = false;
          setTimeout(() => { loop.src = assetPath('lt/' + n + '-loop.webp'); loop.onload = () => { loop.hidden = false; pin.hidden = true; pin.removeAttribute('src'); }; }, ms - 40);
        };
        pin.src = assetPath('lt/' + n + '-in.webp') + '?' + (Date.now() % 1e6);
      };
      new IntersectionObserver((es) => { if (es[0].isIntersecting) go(); }, { rootMargin: '0px 0px -10% 0px' }).observe(e);
    });
  }

  /* ============================================================ [HIỆU ỨNG] initHeroNav() — thanh điều hướng góc phải #hnav
     Figma "Navigation" 4382:23626. SVG vẽ nền nút và cổ nối theo vị trí của menu.
       • Bấm ☰ → .open: khối .hn-menu bung xuống (CSS: từng mảnh lần lượt theo --o), ☰ đổi ✕. Bấm ✕ / Esc / bấm ra ngoài / bấm 1 mục → thu lại.
       • Link "#id" → cuộn mượt.
     Không có dữ liệu. Được gọi từ init(). Thiếu #hnav / .hn-burger thì bỏ qua. */
  function initHeroNav() {
    const nav = doc.getElementById('hnav'); if (!nav || nav._wyNav) return;
    const burger = nav.querySelector('.hn-burger'); if (!burger) return;
    ensureGooFilter();
    nav._wyNav = true;
    const svgNS = 'http://www.w3.org/2000/svg';
    const row = Array.from(nav.querySelectorAll('.hn-row .hn-i'));
    const links = Array.from(nav.querySelectorAll('.hn-menu .hn-link'));
    const buttons = [...row, ...links];
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const setAttributes = (element, attributes) => {
      for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    };
    const svg = (tag, attributes) => {
      const element = doc.createElementNS(svgNS, tag);
      setAttributes(element, attributes);
      return element;
    };
    const membrane = svg('svg', { class: 'hn-goo-layer', 'aria-hidden': 'true' });
    const defs = svg('defs', {});
    const group = svg('g', { filter: 'url(#hn-goo)' });
    membrane.append(defs, group);
    nav.prepend(membrane);

    // Paint the buttons and bridges in one filter so the color softens across each joint.
    const shapes = buttons.map(() => svg('rect', { class: 'hn-goo-fill' }));
    group.append(...shapes);
    const makeBridge = (from, to, horizontal) => {
      const id = 'hn-bridge-' + from + '-' + to;
      const gradient = svg('linearGradient', { id, gradientUnits: 'userSpaceOnUse' });
      const start = svg('stop', { class: 'hn-goo-stop', offset: 0 });
      const end = svg('stop', { class: 'hn-goo-stop', offset: 1 });
      gradient.append(start, end);
      defs.append(gradient);
      const path = svg('path', { fill: 'none', stroke: 'url(#' + id + ')', 'stroke-width': 8, 'stroke-linecap': 'round' });
      group.append(path);
      return { from, to, horizontal, gradient, start, end, path };
    };
    const bridges = row.slice(1).map((_, i) => makeBridge(i, i + 1, true));
    links.forEach((_, i) => {
      const to = row.length + i;
      bridges.push(makeBridge(i === 0 ? row.indexOf(burger) : to - 1, to, false));
    });

    const drawMembrane = () => {
      const bounds = nav.getBoundingClientRect();
      const rects = buttons.map(button => button.getBoundingClientRect());
      // [pa-1.9.0] nút bị ẩn (display: none → bề rộng 0, vd. nút vé trên điện thoại) = trong suốt → không vẽ viên + cầu nối của nó
      const opacities = buttons.map((button, i) => rects[i].width ? Number.parseFloat(getComputedStyle(button).opacity) : 0);
      shapes.forEach((shape, i) => {
        const { left, top, width, height } = rects[i];
        setAttributes(shape, {
          x: left - bounds.left, y: top - bounds.top, width, height,
          rx: Math.min(width, height) / 2, opacity: opacities[i],
        });
      });
      bridges.forEach(({ from, to, horizontal, gradient, path }) => {
        const a = rects[from], b = rects[to];
        const opacity = Math.min(opacities[from], opacities[to]);
        path.setAttribute('opacity', opacity);
        if (opacity <= 0.01) return;
        if (horizontal) {
          const y = (Math.max(a.top, b.top) + Math.min(a.bottom, b.bottom)) / 2 - bounds.top;
          setAttributes(gradient, { x1: a.right - bounds.left - 18, x2: b.left - bounds.left + 18, y1: y, y2: y });
          path.setAttribute('d', 'M ' + (a.left + a.width / 2 - bounds.left) + ' ' + y + ' H ' + (b.left + b.width / 2 - bounds.left));
        } else {
          const [narrow, wide] = a.width <= b.width ? [a, b] : [b, a];
          const radius = Math.min(wide.width, wide.height) / 2;
          const x = Math.min(wide.right - radius, Math.max(wide.left + radius, narrow.left + narrow.width / 2)) - bounds.left;
          setAttributes(gradient, { x1: x, x2: x, y1: a.bottom - bounds.top - 18, y2: b.top - bounds.top + 18 });
          path.setAttribute('d', 'M ' + x + ' ' + (a.top + a.height / 2 - bounds.top) + ' V ' + (b.top + b.height / 2 - bounds.top));
        }
      });
    };
    let frame = 0, animateUntil = 0;
    const paint = (now) => {
      drawMembrane();
      frame = now < animateUntil ? requestAnimationFrame(paint) : 0;
    };
    const redraw = (duration = 0) => {
      if (!reducedMotion.matches) animateUntil = Math.max(animateUntil, performance.now() + duration);
      if (!frame) frame = requestAnimationFrame(paint);
    };
    drawMembrane();
    nav.classList.add('has-membrane');
    const membraneResize = new ResizeObserver(() => redraw());
    [nav, ...buttons].forEach(node => membraneResize.observe(node));
    addEventListener('resize', () => redraw(), { passive: true });

    const isOpen = () => nav.classList.contains('open');
    let hovered = null, highlighted = null;
    const refreshHighlight = () => {
      const available = isOpen() ? buttons : row;
      const active = available.includes(hovered) ? hovered : available.find(button => button.matches(':focus-visible')) || null;
      if (active === highlighted) return;
      highlighted = active;
      const rowIndex = row.indexOf(active), linkIndex = links.indexOf(active);
      const stretch = 5;
      // Keep the highlighted button at rest and move the buttons on either side.
      row.forEach((button, i) => {
        const x = rowIndex < 0 ? 0 : stretch * Math.sign(i - rowIndex);
        button.style.translate = x + 'px ' + (linkIndex < 0 ? 0 : -stretch) + 'px';
      });
      links.forEach((button, i) => {
        const direction = linkIndex < 0 ? Number(active === burger) : Math.sign(i - linkIndex);
        button.style.translate = '0 ' + stretch * direction + 'px';
      });
      buttons.forEach((button, i) => {
        button.classList.toggle('is-highlighted', button === active);
        shapes[i].classList.toggle('is-highlighted', button === active);
      });
      bridges.forEach(({ from, to, start, end }) => {
        start.classList.toggle('is-highlighted', buttons[from] === active);
        end.classList.toggle('is-highlighted', buttons[to] === active);
        start.setAttribute('offset', buttons[from] === active ? 0.3 : 0);
        end.setAttribute('offset', buttons[to] === active ? 0.7 : 1);
      });
      redraw(260);
    };
    buttons.forEach(button => {
      button.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'touch') return;
        hovered = button;
        refreshHighlight();
      });
      button.addEventListener('pointerleave', () => {
        if (hovered !== button) return;
        hovered = null;
        refreshHighlight();
      });
    });
    nav.addEventListener('focusin', refreshHighlight);
    nav.addEventListener('focusout', () => queueMicrotask(refreshHighlight));
    refreshHighlight();
    const set = (on) => {
      if (on === isOpen()) return;
      nav.classList.toggle('open', on);
      burger.setAttribute('aria-expanded', on ? 'true' : 'false');
      burger.setAttribute('aria-label', on ? 'Đóng menu' : 'Menu');
      refreshHighlight();
      redraw(on ? 900 : 530);
    };
    burger.addEventListener('click', (e) => { e.stopPropagation(); set(!isOpen()); });
    nav.querySelectorAll('.hn-link').forEach((a) => a.addEventListener('click', (e) => {
      const h = a.getAttribute('href') || '';
      if (!lenis && h.startsWith('#') && h.length > 1) {
        const target = doc.getElementById(h.slice(1));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: reducedScrollMotion.matches ? 'instant' : 'smooth', block: 'start' });
        }
      }
      set(false);
    }));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) { const f = nav.contains(doc.activeElement); set(false); if (f) burger.focus(); } });
    doc.addEventListener('pointerdown', (e) => { if (isOpen() && !e.target.closest('#hnav')) set(false); });
  }
  /* Filter SVG "goo" (blur + threshold) cho menu #hnav. */
  function ensureGooFilter() {
    if (doc.getElementById('hn-goo-svg')) return;
    doc.body.insertAdjacentHTML('beforeend', `
      <svg id="hn-goo-svg" width="0" height="0" style="position:absolute" aria-hidden="true">
        <filter id="hn-goo" x="-20%" y="-80%" width="140%" height="260%" color-interpolation-filters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5"/>
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" result="silhouette"/>
          <feGaussianBlur in="SourceGraphic" stdDeviation="9"/>
          <feComponentTransfer><feFuncA type="linear" slope="0" intercept="1"/></feComponentTransfer>
          <feComposite in2="silhouette" operator="in"/>
        </filter>
      </svg>`);
  }

  /* ============================================================ [HIỆU ỨNG] gooMembrane(host, items, opts) — [pa-1.8.0] màng goo cho 1 hàng nút (cùng cách vẽ với #hnav)
     Mỗi phần tử trong items = 1 hình chữ nhật bo tròn (theo khung thật của phần tử, đo bằng getBoundingClientRect); 2 phần tử liền nhau nối bằng 1 nét
     (gradient 2 đầu → màu chảy qua cổ nối). Tất cả nằm trong <g filter="url(#hn-goo)"> → dính nhau như chất lỏng. svg.ftg-layer chèn ĐẦU host.
     Màu do CSS: .ftg-fill (hình), .ftg-stop (2 đầu nét nối), .is-hi = phần tử đang được rê (setHi).
     opts.bridge: bề dày nét nối (px, mặc định 8). Trả về { draw, redraw(ms) — vẽ lại liên tục trong ms (khi CSS đang chuyển động), setHi(el|null) }. */
  let gooMembraneN = 0;
  function gooMembrane(host, items, opts = {}) {
    ensureGooFilter();
    const NS = 'http://www.w3.org/2000/svg', reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const mk = (tag, at) => { const e = doc.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
    const layer = mk('svg', { class: 'ftg-layer', 'aria-hidden': 'true' }), defs = mk('defs', {}), g = mk('g', { filter: 'url(#hn-goo)' });
    layer.append(defs, g); host.prepend(layer);
    const shapes = items.map(() => mk('rect', { class: 'ftg-fill' }));
    g.append(...shapes);
    const uid = 'ftg' + (++gooMembraneN);
    const bridges = items.slice(1).map((_, i) => {
      const grad = mk('linearGradient', { id: uid + '-' + i, gradientUnits: 'userSpaceOnUse' });
      const a = mk('stop', { class: 'ftg-stop', offset: 0 }), b = mk('stop', { class: 'ftg-stop', offset: 1 });
      grad.append(a, b); defs.append(grad);
      const path = mk('path', { fill: 'none', stroke: 'url(#' + uid + '-' + i + ')', 'stroke-width': opts.bridge || 8, 'stroke-linecap': 'round' });
      g.append(path);
      return { i, grad, a, b, path };
    });
    function draw() {
      const H = host.getBoundingClientRect(), R = items.map((el) => el.getBoundingClientRect());
      shapes.forEach((s, i) => {
        const r = R[i];
        s.setAttribute('x', r.left - H.left); s.setAttribute('y', r.top - H.top);
        s.setAttribute('width', r.width); s.setAttribute('height', r.height); s.setAttribute('rx', Math.min(r.width, r.height) / 2);
      });
      bridges.forEach(({ i, grad, path }) => {
        const a = R[i], b = R[i + 1], y = (Math.max(a.top, b.top) + Math.min(a.bottom, b.bottom)) / 2 - H.top;
        grad.setAttribute('x1', a.right - H.left - 18); grad.setAttribute('x2', b.left - H.left + 18);
        grad.setAttribute('y1', y); grad.setAttribute('y2', y);
        path.setAttribute('d', 'M ' + (a.left + a.width / 2 - H.left) + ' ' + y + ' H ' + (b.left + b.width / 2 - H.left));
      });
    }
    let raf = 0, until = 0;
    const loop = (now) => { draw(); raf = now < until ? requestAnimationFrame(loop) : 0; };
    const redraw = (ms = 0) => {
      if (!reduce.matches) until = Math.max(until, performance.now() + ms);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    draw();
    host.classList.add('has-membrane');
    if (global.ResizeObserver) { const ro = new ResizeObserver(() => redraw()); [host, ...items].forEach((n) => ro.observe(n)); }
    function setHi(el) {
      shapes.forEach((s, i) => s.classList.toggle('is-hi', items[i] === el));
      bridges.forEach(({ i, a, b }) => {
        const ha = items[i] === el, hb = items[i + 1] === el;
        a.classList.toggle('is-hi', ha); b.classList.toggle('is-hi', hb);
        a.setAttribute('offset', ha ? 0.3 : 0); b.setAttribute('offset', hb ? 0.7 : 1);   // màu nút được rê lấn vào cổ nối (như #hnav)
      });
    }
    return { draw, redraw, setHi };
  }

  /* ============================================================ [HIỆU ỨNG] initFooter() — [pa-1.8.0] chân trang mới footer.ft (Figma 4641:22069)
     • 3 nút mạng xã hội .ft-soc .fts-i: màng goo (gooMembrane) — rê nút nào nút đó đổi màu (pa-1.8.1: nền ĐEN + logo XANH), 2 nút bên cạnh dạt ra 5px,
       cổ goo giãn theo (y như #hnav).
     • [pa-1.8.2] bọt khí gooey ở đáy footer — cùng hàm với đáy hero: initHeroBubbles({ el: ft, layer: false, … }) (bản pa-1.8.1 "chất lỏng tự chảy" đã gỡ).
       [pa-1.8.4] PA1: ít bọt, bọt rất to, trôi chậm lên cao (count / size / shrinkVar / free / top / speed).
     • Nút "Bình chọn ngay" .ft-vote: rê chuột / Tab tới → thêm .is-on: CSS (pa-footer.css) đẩy tim .ftv-c ra trái, thu viên chữ .ftv-p;
       màng goo vẽ lại theo khung mỗi khung hình trong lúc chuyển động → tim "nảy" tách ra, cổ goo kéo giãn rồi ổn định (nền xanh → đen).
     • Chữ "WeYoung 2026" (<layered-type>) do thư viện CDN tự chạy (replay="none": vẽ sẵn, chỉ "thở"); kiểu xuất hiện mờ → rõ như tiêu đề cover
       do initGooeyText lo (khối .ft-wyb có data-blur-text) — không cần JS ở đây.
     Không dữ liệu. init() tự gọi; thiếu footer .ft thì bỏ qua; gọi lại không gắn trùng. */
  function initFooter() {
    const ft = doc.querySelector('footer.ft'); if (!ft || ft._wyFt) return;
    ft._wyFt = true;
    const soc = ft.querySelector('.ft-soc'), btns = soc ? Array.from(soc.querySelectorAll('.fts-i')) : [];
    if (btns.length) {
      const m = gooMembrane(soc, btns, { bridge: 10 });
      let hovered = null, hi = null;
      const refresh = () => {
        const act = btns.includes(hovered) ? hovered : btns.find((b) => b.matches(':focus-visible')) || null;
        if (act === hi) return;
        hi = act;
        const k = btns.indexOf(act);
        btns.forEach((b, i) => { b.style.translate = (k < 0 ? 0 : 5 * Math.sign(i - k)) + 'px 0'; b.classList.toggle('is-hi', b === act); });
        m.setHi(act); m.redraw(260);
      };
      btns.forEach((b) => {
        b.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; hovered = b; refresh(); });
        b.addEventListener('pointerleave', () => { if (hovered !== b) return; hovered = null; refresh(); });
      });
      soc.addEventListener('focusin', refresh);
      soc.addEventListener('focusout', () => queueMicrotask(refresh));
    }
    doc.querySelectorAll('.ft-vote').forEach((vote) => {
      const heart = vote.querySelector('.ftv-c'), pill = vote.querySelector('.ftv-p');
      if (!heart || !pill) return;
      const m = gooMembrane(vote, [heart, pill], { bridge: 12 });
      let hov = false;
      const set = () => {
        const on = hov || vote.matches(':focus-visible');
        if (on === vote.classList.contains('is-on')) return;
        vote.classList.toggle('is-on', on);
        m.redraw(700);
      };
      vote.addEventListener('pointerenter', (e) => { if (e.pointerType === 'touch') return; hov = true; set(); });
      vote.addEventListener('pointerleave', () => { hov = false; set(); });
      vote.addEventListener('focus', set);
      vote.addEventListener('blur', set);
    });    // [pa-1.8.2] bọt khí gooey ở đáy footer = bản sao bọt khí đáy hero (cùng hàm, cùng thông số). Không vào lớp gooey chung GOO_LAYERS
    // (footer không nằm sát khối gooey nào khác → không cần nối giọt qua ranh giới).
    // [pa-1.8.4] PA1 (người dùng chọn): ÍT bọt nhưng RẤT TO, trôi chậm, bay cao — 12 bọt ở 1440, bán kính 50–120px, 20% mọc rải dọc mép đáy,
    // tan ở 0–35% vùng bọt (tính từ đỉnh vùng), tốc độ ×0.6. Vùng bọt cao 70% footer (pa-footer.css .ft --hb-h).
    initHeroBubbles({ el: ft, layer: false, count: 12, size: { min: 50, max: 120, skew: 1 }, shrinkVar: true, free: .2, top: [0, .35], speed: .6 });
  }

  /* ============================================================ [HIỆU ỨNG + DATA] initVoteStorm(opts) — thanh "Bão vote" #voteStorm (pa-0.7.0, Figma 4201:10398)
     opts.multiplier  2 | 3 | 5 (số nhân lượt bình chọn)
     opts.start       Date — lúc bão vote BẮT ĐẦU      opts.end  Date — lúc KẾT THÚC (sau start)
     opts.voteUrl     (tùy chọn) link nút "Bình chọn ngay" (mặc định giữ href trong HTML)
     opts.assets      (tùy chọn) thư mục ảnh, mặc định lấy theo initHero hoặc 'assets/'
     Phần DATA (bindVoteStormData) đổ chữ + chạy đồng hồ; phần HIỆU ỨNG (bên dưới) lo 3 dạng hiển thị (pa-1.2.0):
       (1) MẶC ĐỊNH: viên thu gọn .vs-c (310×50) nối goo với nút "!" #bell
       (2) .open: thẻ mở rộng .vs-x — vào từ (1) khi bấm viên / nút ▲; bấm ▼ hoặc Esc → về (1)
       (3) .gone: thẻ thu vào nút "!", chỉ còn nút — vào từ (1)/(2) khi bấm "!"; bấm "!" lần nữa → về (1)
     Trả true nếu dữ liệu hợp lệ (khối hiện), false nếu không (khối giữ ẩn). Gọi lại được: dữ liệu mới thay dữ liệu cũ. */
  function initVoteStorm(opts) {
    const box = doc.getElementById('voteStorm'); if (!box) return false;
    if (!bindVoteStormData(box, opts)) return false;
    if (box._wyVs) { box._wyVsFit(); return true; }
    box._wyVs = true;
    // chiều cao khung đổi mượt (CSS transition), 2 lớp nội dung (.vs-c thu gọn, .vs-x mở rộng) đổi chỗ bằng opacity. Khung neo đáy màn hình nên mở rộng sẽ "mọc" lên trên.
    const c = box.querySelector('.vs-c'), x = box.querySelector('.vs-x'), cl = box.querySelector('.vs-close'), bell = doc.getElementById('bell');
    let mode = 1;
    const fit = () => { box.style.height = (mode === 2 ? Math.ceil(x.offsetHeight) + 2 : 50) + 'px'; };
    const set = (m) => {
      mode = m;
      box.classList.toggle('open', m === 2);
      box.classList.toggle('gone', m === 3);
      box.inert = m === 3;
      c.setAttribute('aria-expanded', m === 2 ? 'true' : 'false');
      if (bell) {
        bell.setAttribute('aria-expanded', m === 3 ? 'false' : 'true');
        bell.setAttribute('aria-label', m === 3 ? 'Mở Bão Vote' : 'Thu gọn Bão Vote');
      }
      fit();
    };
    box._wyVsFit = fit;
    c.addEventListener('click', () => set(2));
    if (cl) cl.addEventListener('click', () => { set(1); c.focus(); });
    if (bell) {
      bell.addEventListener('click', () => set(mode === 3 ? 1 : 3));
    }
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape' && mode === 2) { set(1); c.focus(); } });
    if (global.ResizeObserver) new ResizeObserver(() => { if (mode === 2) fit(); }).observe(x);
    // [pa-1.9.0] điện thoại (≤ 760): mặc định (3) — chỉ nút "!" (+ cụm logo / bản quyền góc trái, CSS pa-hero.css mục 7). Đặt cùng lúc bỏ [hidden] → không chạy hiệu ứng thu.
    set(matchMedia('(max-width: 760px)').matches ? 3 : 1);
    return true;
  }
  /* [DATA] hình chữ "x2 / x3 / x5" ghép từ các mảnh SVG của Figma (assets/hero/<state>-x<N>-*.svg): khung w×h px + vị trí mảnh (inset %: trên phải dưới trái).
     Mảnh có giá trị thứ 3 = viền tách nền (ảnh tràn ra ngoài ô của nó theo inset âm). */
  const VS_ART = {
    soon: {
      2: [73.249, 62, [['x', '10.25% 56.41% 26.37% 7.86%'], ['n', '11.41% 7.73% 10.33% 48.14%']]],
      3: [73.249, 62, [['x', '25.81% 55.88% 5.49% 5.46%'], ['n', '4.84% 5.32% 10.41% 45.84%']]],
      5: [73.249, 62, [['x', '27.08% 56.65% 6.59% 5.46%'], ['n', '5.18% 5.8% 11.8% 46.81%']]],
    },
    live: {
      2: [74.19, 65.371, [['g1', '36.52% 62.71% 22.17% 12.83%', '-26.76% -39.82%'], ['g2', '15.6% 13.72% 15.55% 53.67%', '-17.57% -32.68%'], ['x', '28.31% 55.53% 14.01% 5.59%'], ['n', '7.3% 5.55% 5.94% 46.49%']]],
      3: [79.833, 70.343, [['g1', '36.52% 62.71% 22.17% 12.83%', '-26.76% -39.82%'], ['g2', '15.6% 13.72% 15.55% 53.67%', '-17.57% -32.68%'], ['x', '28.31% 55.53% 14.01% 5.59%'], ['n', '6.24% 5.35% 6.76% 45.45%']]],
      5: [76.181, 67.125, [['g1', '36.52% 62.71% 22.17% 12.83%', '-26.76% -39.82%'], ['g2', '15.6% 13.72% 15.55% 53.67%', '-17.57% -32.68% -17.57% -32.69%'], ['x', '28.31% 55.53% 14.01% 5.59%'], ['n', '5.93% 5.54% 6.58% 45.45%']]],
    },
  };
  let VS_TIMER = 0;
  /* ============================================================ [DATA — KHÔNG SỬA] bindVoteStormData(box, opts) — dữ liệu thanh Bão vote
     Kiểm tra dữ liệu → đổ chữ (tiêu đề, mô tả, link) → mỗi giây tính trạng thái theo giờ hiện tại:
       now < start → "soon" (đếm tới start) · start ≤ now < end → "live" (đếm tới end) · now ≥ end → ẩn cả khối, dừng đồng hồ.
     Đồng hồ: [data-vs-h] : [data-vs-m] : [data-vs-s] — giờ = TỔNG số giờ còn lại (2 chữ số trở lên), phút/giây 2 chữ số.
     Đổi trạng thái → đổi data-state, nhãn ("Sắp diễn ra"/"Đang diễn ra", "Bắt đầu sau"/"Kết thúc sau"), hình chữ xN. */
  function bindVoteStormData(box, opts) {
    const m = opts.multiplier, start = opts.start instanceof Date ? opts.start.getTime() : NaN, end = opts.end instanceof Date ? opts.end.getTime() : NaN;
    if (VS_TIMER) { clearInterval(VS_TIMER); VS_TIMER = 0; }
    if ([2, 3, 5].indexOf(m) < 0 || isNaN(start) || isNaN(end) || end <= start || Date.now() >= end) { box.hidden = true; return false; }
    let assets = opts.assets || (C && C.assets) || DEFAULTS.assets; if (!assets.endsWith('/')) assets += '/';
    const all = (s) => Array.from(box.querySelectorAll(s)), txt = (s, v) => all(s).forEach((el) => { el.textContent = v; });
    txt('[data-vs-title]', 'Bão Vote x' + m);
    txt('[data-vs-desc]', 'Mỗi lượt bình chọn miễn phí hợp lệ được nhân x' + m + ' trong ' + Math.round((end - start) / 3600000) + ' tiếng.');
    const go = box.querySelector('.vs-go'); if (go && opts.voteUrl) go.setAttribute('href', opts.voteUrl);
    const art = box.querySelector('.vs-mult');
    const paintArt = (st) => {
      if (!art) return; const a = VS_ART[st][m]; art.textContent = '';
      art.style.width = a[0] + 'px'; art.style.height = a[1] + 'px';
      a[2].forEach((p) => {
        const sp = doc.createElement('span'); sp.style.inset = p[1];
        const im = doc.createElement('img'); im.alt = ''; im.src = assets + 'hero/' + st + '-x' + m + '-' + p[0] + '.svg';
        // ảnh lấp đầy ô; mảnh viền tách nền tràn ra ngoài ô theo inset âm (trên phải dưới trái)
        const q = (p[2] || '0% 0%').split(' '), t = q[0], r = q[1], b = q[2] || t, l = q[3] || r;
        Object.assign(im.style, { top: t, left: l, width: 'calc(100% - ' + l + ' - ' + r + ')', height: 'calc(100% - ' + t + ' - ' + b + ')' });
        sp.appendChild(im); art.appendChild(sp);
      });
    };
    const pad = (n) => String(n).padStart(2, '0');
    let state = '';
    const tick = () => {
      const now = Date.now();
      if (now >= end) { clearInterval(VS_TIMER); VS_TIMER = 0; box.hidden = true; return; }
      const st = now < start ? 'soon' : 'live', left = Math.max(0, Math.floor(((st === 'soon' ? start : end) - now) / 1000));
      if (st !== state) {
        state = st; box.dataset.state = st;
        txt('[data-vs-tag]', st === 'soon' ? 'Sắp diễn ra' : 'Đang diễn ra');
        txt('[data-vs-label]', st === 'soon' ? 'Bắt đầu sau' : 'Kết thúc sau');
        paintArt(st);
        if (box._wyVsFit) requestAnimationFrame(box._wyVsFit);
      }
      txt('[data-vs-h]', pad(Math.floor(left / 3600))); txt('[data-vs-m]', pad(Math.floor((left % 3600) / 60))); txt('[data-vs-s]', pad(left % 60));
    };
    box.hidden = false;
    tick(); VS_TIMER = setInterval(tick, 1000);
    return true;
  }

  /* ============================================================ [HIỆU ỨNG — LOADER] màn loading: che trang tới khi hero (cảnh 3D + chữ + font) nạp xong.
     Markup #wy-loader nằm trong HTML; logic ở đây. Chữ kiểu "matrix": ký tự chạy ngẫu nhiên rồi chốt dần, thỉnh thoảng nhiễu lại.
     Đợi: window load + WY26.ready (initHero xong) + font + <layered-type> (tối đa 4s); tối thiểu ~1.4s; tối đa 20s thì tự gỡ.
     Gọi: WY26.initLoader() — nên gọi TRƯỚC initHero. (nguyên văn script loader của index.html, chỉ đổi cách chờ hero) */
  function initLoader() {
    var L = document.getElementById('wy-loader'); if (!L) { revealRes(); return; }
    var de = document.documentElement; de.classList.add('wy-loading');
    syncScrollLock();
    try { history.scrollRestoration = 'manual'; } catch (e) {}
    var CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=/<>', rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var els = [].slice.call(L.querySelectorAll('[data-scr]')).map(function (el, i) { var t = el.textContent; return { el: el, t: t, t0: performance.now() + 120 + i * 140, glitch: 0 }; });
    var rnd = function () { return CH[(Math.random() * CH.length) | 0]; }, raf = 0, done = false;
    function tick(now) {
      for (var k = 0; k < els.length; k++) {
        var o = els[k], p = (now - o.t0) / 700, out = '';
        if (p >= 1 && now > o.glitch) { o.glitch = now + 900 + Math.random() * 2200; o.gi = []; var n = 1 + (Math.random() * 3 | 0); for (var j = 0; j < n; j++) o.gi.push(Math.random() * o.t.length | 0); o.ge = now + 160; }
        for (var i = 0; i < o.t.length; i++) {
          var c = o.t[i];
          if (c === ' ' || c === '\n') { out += c; continue; }
          var reveal = p >= (i / o.t.length);
          if (p < 0) out += ' '; else if (!reveal || (p >= 1 && now < o.ge && o.gi.indexOf(i) >= 0)) out += rnd(); else out += c;
        }
        if (o.el.textContent !== out) o.el.textContent = out;
      }
      if (!done) raf = requestAnimationFrame(tick);
    }
    if (!rm) raf = requestAnimationFrame(tick);
    var t0 = performance.now(), loaded = new Promise(function (r) { if (document.readyState === 'complete') r(); else addEventListener('load', r, { once: true }); });
    var wy = ready.then(function () {}, function () {});   // đợi initHero xong (WY26.ready)
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    var lt = window.customElements ? Promise.race([customElements.whenDefined('layered-type'), new Promise(function (r) { setTimeout(r, 4000); })]) : Promise.resolve();
    function hide() {
      if (done) return; done = true; cancelAnimationFrame(raf);
      /* [pa-1.6.0] lớp phủ .wy-veil (CSS: pa-hero.css mục 11): màu ghi trùng nền trang + làm mờ (backdrop blur) nằm ngay dưới màn loading.
         Màn loading (đen) tan 0.6s → lộ lớp phủ ghi mờ → lớp phủ tan dần (độ mờ + độ đục giảm) → hiện toàn bộ nội dung. */
      var veil = document.createElement('div'); veil.className = 'wy-veil'; veil.setAttribute('aria-hidden', 'true'); document.body.appendChild(veil);
      scrollTo({ top: 0, behavior: 'instant' });
      L.classList.add('out'); de.classList.remove('wy-loading');
      syncScrollLock();
      setTimeout(function () { L.remove(); }, 800);
      // [pa-1.6.2] lớp phủ tan NGAY (cùng lúc màn loading tan), kéo dài 1s (CSS) → chữ / nút bắt đầu hiện cùng lúc. 2 khung hình để transition chạy được.
      requestAnimationFrame(function () { requestAnimationFrame(function () { veil.classList.add('off'); revealRes(); }); });
      setTimeout(function () { veil.remove(); }, rm ? 60 : 1300);
    }
    /* [pa-1.7.0] CHỜ GPU "LẮNG" rồi mới mở màn: lần tải đầu (chưa có cache shader) GPU còn biên dịch shader của KV 3D / bọt khí… thêm vài giây
       → mở màn lúc đó thì trang giật ~10fps (đo trên Chrome/Windows). Đợi tới khi có 6 khung liên tiếp ≤ 50ms (≥ 20fps) — tối đa thêm 2.5 giây
       (máy yếu / tab nền vẫn mở màn). Máy đã có cache shader thì gần như không phải chờ thêm. Thay cho "chờ 2 khung hình" cũ. */
    function settle(cb) {
      var ts = performance.now(), last = ts, ok = 0;
      setTimeout(cb, 2500);
      requestAnimationFrame(function f(now) {
        ok = now - last <= 50 ? ok + 1 : 0; last = now;
        if (ok >= 6) cb(); else if (!done) requestAnimationFrame(f);
      });
    }
    Promise.all([loaded, wy, fonts, lt]).then(function () {
      // tối thiểu ~1.4s để kịp thấy chữ chạy, sau đó đợi GPU lắng (cảnh 3D đã vẽ xong các khung đầu)
      var wait = Math.max(0, 1400 - (performance.now() - t0));
      setTimeout(function () { settle(hide); }, wait);
    });
    setTimeout(hide, 20000);   // mạng chậm / lỗi: không giữ màn tải mãi
  }

  /* ============================================================ [HIỆU ỨNG — NGUYÊN VĂN FIGMA] gooeyGlowFx — shader "Gooey Glow" (pa-0.9.0)
     Nguồn: Figma 4348:12660 "Gooey (move circles inside)" — ShaderEffect, file lib/custom-effects/CodeComponentId_7e0c3411….ts do Figma MCP xuất ra.
     Chép NGUYÊN VĂN setup() / render() / WGSL / manifest; chỉ bỏ chú thích kiểu TypeScript (`_component: unknown`) để chạy được như JS thường.
     KHÔNG dùng gói npm @figma/expressive-components: trang là HTML tĩnh 1 file JS (quy tắc mục 1.2.5), và ShaderEffect của gói cần API
     "HTML-in-Canvas" (WICG, chưa có trên trình duyệt phát hành). Ở đây gọi thẳng setup()/render() bằng WebGPU, ảnh đầu vào = canvas 2D vẽ các vòng tròn.
     Cách dùng: frame = { params, state: {}, input: GPUTexture (ảnh vòng tròn), output: GPUTexture (canvas WebGPU) } → setup(device, frame) 1 lần → render(device, frame) mỗi khung. */
  const gooeyGlowFx = (() => {
// Property metadata is only used in Figma Design, so this is a no-op.
function defineProperties(
  _component,
  _properties,
) {}

function Effect() { }
function setup(device, frame) {
    var wgsl = `diagnostic(off,derivative_uniformity);
struct Uniforms {
  p0: vec4f,
  p1: vec4f,
  rim: vec4f,
  glow: vec4f,
  core: vec4f,
  p2: vec4f,
  p3: vec4f,
};
@group(0) @binding(0) var<uniform> u: Uniforms;
@group(0) @binding(1) var samp: sampler;
@group(0) @binding(2) var inputTex: texture_2d<f32>;

struct VsIn {
  @location(0) pos: vec2f,
  @location(1) uv: vec2f,
};
struct VsOut {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex fn vs_main(in: VsIn) -> VsOut {
  var out: VsOut;
  out.position = vec4f(in.pos, 0.0, 1.0);
  out.uv = in.uv;
  return out;
}

fn inBounds(o: vec2f) -> f32 {
  return select(0.0, 1.0, o.x >= 0.0 && o.x <= 1.0 && o.y >= 0.0 && o.y <= 1.0);
}

fn blurPair(uv: vec2f, readAlpha: bool) -> vec2f {
  let texel = u.p0.xy;
  let s1 = max(u.p0.z, 0.5);
  let s2 = max(u.p2.w, 0.5);
  let dir = u.p1.xy;
  var a1 = 0.0;
  var a2 = 0.0;
  var wsum = 0.0;
  for (var i = -32; i <= 32; i = i + 1) {
    let k = f32(i) * 3.0 / 32.0;
    let w = exp(-0.5 * k * k);
    let o1 = uv + dir * texel * (k * s1);
    let o2 = uv + dir * texel * (k * s2);
    let c1 = textureSampleLevel(inputTex, samp, o1, 0.0) * inBounds(o1);
    let c2 = textureSampleLevel(inputTex, samp, o2, 0.0) * inBounds(o2);
    a1 = a1 + select(c1.r, c1.a, readAlpha) * w;
    a2 = a2 + select(c2.g, c2.a, readAlpha) * w;
    wsum = wsum + w;
  }
  return vec2f(a1, a2) / wsum;
}

@fragment fn fs_blurH(@location(0) uv: vec2f) -> @location(0) vec4f {
  let b = blurPair(uv, true);
  return vec4f(b.x, b.y, 0.0, 1.0);
}

@fragment fn fs_blurV(@location(0) uv: vec2f) -> @location(0) vec4f {
  let b = blurPair(uv, false);
  return vec4f(b.x, b.y, 0.0, 1.0);
}

@fragment fn fs_maxH(@location(0) uv: vec2f) -> @location(0) vec4f {
  let texel = u.p0.xy;
  let dir = u.p1.xy;
  let r = u.p3.x;
  let c = textureSampleLevel(inputTex, samp, uv, 0.0);
  var m1 = c.r;
  var m2 = c.g;
  for (var i = -32; i <= 32; i = i + 1) {
    let o = uv + dir * texel * (f32(i) / 32.0 * r);
    let s = textureSampleLevel(inputTex, samp, clamp(o, vec2f(0.0), vec2f(1.0)), 0.0);
    m1 = max(m1, s.r);
    m2 = max(m2, s.g);
  }
  return vec4f(c.r, c.g, m1, m2);
}

@fragment fn fs_map(@location(0) uv: vec2f) -> @location(0) vec4f {
  let texel = u.p0.xy;
  let dir = u.p1.xy;
  let r = u.p3.x;
  let c = textureSampleLevel(inputTex, samp, uv, 0.0);
  var m1 = c.b;
  var m2 = c.a;
  for (var i = -32; i <= 32; i = i + 1) {
    let o = uv + dir * texel * (f32(i) / 32.0 * r);
    let s = textureSampleLevel(inputTex, samp, clamp(o, vec2f(0.0), vec2f(1.0)), 0.0);
    m1 = max(m1, s.b);
    m2 = max(m2, s.a);
  }
  let f1 = c.r;
  let f2 = c.g;
  let t = u.p0.w;
  let soft = max(u.p2.y, 0.0005);
  let edge = smoothstep(t - soft, t + soft, f1);
  let d1 = clamp((f1 - t) / max(m1 - t, 0.02), 0.0, 1.0);
  let t2 = min(t * 0.85, m2 * 0.5);
  let d2 = clamp((f2 - t2) / max(m2 - t2, 0.02), 0.0, 1.0);
  let gp = max(u.p1.z, 0.01);
  let cp = u.p1.w;
  let rimToGlow = smoothstep(0.0, gp, d1);
  let x = clamp(d2 / max(cp, 0.05), 0.0, 1.0);
  let toCore = x * x * x * (x * (x * 6.0 - 15.0) + 10.0);
  var col = mix(u.rim.rgb, u.glow.rgb, rimToGlow);
  let ringA = mix(u.rim.a, u.glow.a, rimToGlow);
  var a = 0.0;
  if (u.p2.x > 0.5) {
    a = edge * ringA * (1.0 - toCore);
  } else {
    col = mix(col, u.core.rgb, toCore);
    a = edge * mix(ringA, u.core.a, toCore);
  }
  return vec4f(col * a, a);
}
`;
    frame.state.module = device.createShaderModule({ code: wgsl });
    frame.state.pipes = null;
    frame.state.mapPipeline = null;
    frame.state.pipelineFormat = null;
    frame.state.tmps = null;
    frame.state.tmpW = 0;
    frame.state.tmpH = 0;
    frame.state.quad = device.createBuffer({
        size: 6 * 4 * 4,
        usage: GPUBufferUsage.VERTEX,
        mappedAtCreation: true,
    });
    new Float32Array(frame.state.quad.getMappedRange()).set([
        -1, -1, 0, 1,
        1, -1, 1, 1,
        -1, 1, 0, 0,
        -1, 1, 0, 0,
        1, -1, 1, 1,
        1, 1, 1, 0,
    ]);
    frame.state.quad.unmap();
    frame.state.uniformsH = device.createBuffer({ size: 112, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    frame.state.uniformsV = device.createBuffer({ size: 112, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    frame.state.sampler = device.createSampler({
        magFilter: 'linear',
        minFilter: 'linear',
        addressModeU: 'clamp-to-edge',
        addressModeV: 'clamp-to-edge',
    });
    frame.state.placeholder = device.createTexture({
        size: [1, 1, 1],
        format: 'rgba8unorm',
        usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
    });
    device.queue.writeTexture({ texture: frame.state.placeholder }, new Uint8Array([0, 0, 0, 0]), { bytesPerRow: 4 }, { width: 1, height: 1, depthOrArrayLayers: 1 });
}
function render(device, frame) {
    var params = frame.params || {};
    var num = function (v, d) { var n = Number(v); return Number.isFinite(n) ? n : d; };
    var col = function (c, d) {
        c = c || {};
        return [num(c.r, d[0]), num(c.g, d[1]), num(c.b, d[2]), num(c.a, d[3])];
    };
    var W = frame.output.width;
    var H = frame.output.height;
    var sigma = num(params.gooeySize, 2.5) * 0.01 * Math.min(W, H);
    var sigma2 = sigma * num(params.innerSoftness, 3);
    var maxR = sigma2 * 1.5;
    var threshold = num(params.threshold, 0.5);
    var glowPos = num(params.glowPosition, 0.35);
    var coreFade = num(params.coreFade, 0.85);
    var rim = col(params.rimColor, [0.506, 0.573, 0.992, 1]);
    var glow = col(params.glowColor, [0.094, 0.886, 0.396, 1]);
    var core = col(params.coreColor, [1, 1, 1, 1]);
    var transparentCore = params.transparentCore === false ? 0 : 1;
    var softness = num(params.edgeSoftness, 0.015);
    var base = function (dx, dy) {
        return new Float32Array([
            1 / W, 1 / H, sigma, threshold,
            dx, dy, glowPos, coreFade,
            rim[0], rim[1], rim[2], rim[3],
            glow[0], glow[1], glow[2], glow[3],
            core[0], core[1], core[2], core[3],
            transparentCore, softness, 0, sigma2,
            maxR, 0, 0, 0,
        ]);
    };
    device.queue.writeBuffer(frame.state.uniformsH, 0, base(1, 0));
    device.queue.writeBuffer(frame.state.uniformsV, 0, base(0, 1));
    if (frame.state.tmps == null || frame.state.tmpW !== W || frame.state.tmpH !== H) {
        if (frame.state.tmps != null) {
            for (var j = 0; j < frame.state.tmps.length; j++)
                frame.state.tmps[j].destroy();
        }
        frame.state.tmps = [];
        for (var n = 0; n < 3; n++) {
            frame.state.tmps.push(device.createTexture({
                size: [W, H, 1],
                format: 'rgba16float',
                usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING,
            }));
        }
        frame.state.tmpW = W;
        frame.state.tmpH = H;
    }
    var vertexState = {
        module: frame.state.module,
        entryPoint: 'vs_main',
        buffers: [{
                arrayStride: 16,
                attributes: [
                    { shaderLocation: 0, format: 'float32x2', offset: 0 },
                    { shaderLocation: 1, format: 'float32x2', offset: 8 },
                ],
            }],
    };
    var makePipe = function (entry, format) {
        return device.createRenderPipeline({
            layout: 'auto',
            vertex: vertexState,
            fragment: { module: frame.state.module, entryPoint: entry, targets: [{ format: format }] },
            primitive: { topology: 'triangle-list' },
        });
    };
    if (frame.state.pipes == null) {
        frame.state.pipes = [
            makePipe('fs_blurH', 'rgba16float'),
            makePipe('fs_blurV', 'rgba16float'),
            makePipe('fs_maxH', 'rgba16float'),
        ];
    }
    var outputFormat = frame.output.format;
    if (frame.state.mapPipeline == null || frame.state.pipelineFormat !== outputFormat) {
        frame.state.mapPipeline = makePipe('fs_map', outputFormat);
        frame.state.pipelineFormat = outputFormat;
    }
    var inputView = frame.input != null ? frame.input.createView() : frame.state.placeholder.createView();
    var tmps = frame.state.tmps;
    var passes = [
        { pipe: frame.state.pipes[0], ub: frame.state.uniformsH, src: inputView, dst: tmps[0].createView() },
        { pipe: frame.state.pipes[1], ub: frame.state.uniformsV, src: tmps[0].createView(), dst: tmps[1].createView() },
        { pipe: frame.state.pipes[2], ub: frame.state.uniformsH, src: tmps[1].createView(), dst: tmps[2].createView() },
        { pipe: frame.state.mapPipeline, ub: frame.state.uniformsV, src: tmps[2].createView(), dst: frame.output.createView() },
    ];
    var encoder = device.createCommandEncoder();
    for (var p = 0; p < passes.length; p++) {
        var ps = passes[p];
        var bg = device.createBindGroup({
            layout: ps.pipe.getBindGroupLayout(0),
            entries: [
                { binding: 0, resource: { buffer: ps.ub } },
                { binding: 1, resource: frame.state.sampler },
                { binding: 2, resource: ps.src },
            ],
        });
        var rp = encoder.beginRenderPass({
            colorAttachments: [{ view: ps.dst, loadOp: 'clear', clearValue: { r: 0, g: 0, b: 0, a: 0 }, storeOp: 'store' }],
        });
        rp.setPipeline(ps.pipe);
        rp.setBindGroup(0, bg);
        rp.setVertexBuffer(0, frame.state.quad);
        rp.draw(6);
        rp.end();
    }
    device.queue.submit([encoder.finish()]);
}
defineProperties(Effect, {
    gooeySize: {
        type: 'number', label: 'Gooey size', defaultValue: 2.5, control: 'slider', min: 0.3, max: 10, step: 0.1, unit: '%',
    },
    threshold: {
        type: 'number', label: 'Merge threshold', defaultValue: 0.5, control: 'slider', min: 0.1, max: 0.9, step: 0.01,
    },
    rimColor: {
        type: 'color', label: 'Rim color', defaultValue: { r: 0.506, g: 0.573, b: 0.992, a: 1 },
    },
    glowColor: {
        type: 'color', label: 'Glow color', defaultValue: { r: 0.094, g: 0.886, b: 0.396, a: 1 },
    },
    glowPosition: {
        type: 'number', label: 'Glow position', defaultValue: 0.35, control: 'slider', min: 0.02, max: 0.9, step: 0.01,
    },
    innerSoftness: {
        type: 'number', label: 'Inner softness', defaultValue: 3, control: 'slider', min: 1, max: 6, step: 0.1,
    },
    coreFade: {
        type: 'number', label: 'Core fade', defaultValue: 0.85, control: 'slider', min: 0.1, max: 1, step: 0.01,
    },
    transparentCore: {
        type: 'boolean', label: 'Core shows background', defaultValue: true,
    },
    coreColor: {
        type: 'color', label: 'Core color', defaultValue: { r: 1, g: 1, b: 1, a: 1 },
    },
    edgeSoftness: {
        type: 'number', label: 'Edge softness', defaultValue: 0.015, control: 'slider', min: 0.001, max: 0.1, step: 0.001,
    },
});

const manifest = {
  "version": 3,
  "renderScaleAware": true,
  "name": "Gooey Glow",
  "isAnimated": false,
  "usesMouse": false
};
    return { setup, render, manifest };
  })();

  /* ============================================================ [HIỆU ỨNG] iaGL(canvas) — bản WebGL2 của shader "Gooey Glow" (dự phòng khi trình duyệt không có WebGPU)
     Chép đúng thuật toán của gooeyGlowFx: 4 lượt blurH → blurV → maxH → map, cùng công thức + cùng bộ tham số (uniform p0..p3, rim, glow, core xếp y như render()).
     Khác duy nhất: ngôn ngữ shader (GLSL ES 3.0 thay WGSL) và trục v của ảnh (WebGL gốc dưới-trái → ảnh vào được lật dọc khi nạp).
     Trả { kind, draw(srcCanvas) } hoặc null nếu không có WebGL2. */
  function iaGL(cv) {
    const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) return null;
    const hf = !!gl.getExtension('EXT_color_buffer_float');   // có thì dùng RGBA16F như bản WebGPU (rgba16float), không thì RGBA8
    const VS = '#version 300 es\nin vec2 aP; out vec2 vUv; void main(){ vUv = aP * .5 + .5; gl_Position = vec4(aP, 0., 1.); }';
    const HEAD = `#version 300 es
precision highp float;
uniform sampler2D uTex; uniform vec4 uP0, uP1, uRim, uGlow, uCore, uP2, uP3;
in vec2 vUv; out vec4 o;
float inBounds(vec2 q){ return (q.x >= 0. && q.x <= 1. && q.y >= 0. && q.y <= 1.) ? 1. : 0.; }
vec2 blurPair(vec2 uv, bool readAlpha){
  vec2 texel = uP0.xy; float s1 = max(uP0.z, .5), s2 = max(uP2.w, .5); vec2 dir = uP1.xy; float a1 = 0., a2 = 0., wsum = 0.;
  for (int i = -32; i <= 32; i++) {
    float k = float(i) * 3. / 32.; float w = exp(-.5 * k * k);
    vec2 o1 = uv + dir * texel * (k * s1), o2 = uv + dir * texel * (k * s2);
    vec4 c1 = textureLod(uTex, o1, 0.) * inBounds(o1), c2 = textureLod(uTex, o2, 0.) * inBounds(o2);
    a1 += (readAlpha ? c1.a : c1.r) * w; a2 += (readAlpha ? c2.a : c2.g) * w; wsum += w;
  }
  return vec2(a1, a2) / wsum;
}
`;
    const FS = [
      HEAD + 'void main(){ vec2 b = blurPair(vUv, true); o = vec4(b, 0., 1.); }',
      HEAD + 'void main(){ vec2 b = blurPair(vUv, false); o = vec4(b, 0., 1.); }',
      HEAD + `void main(){ vec2 texel = uP0.xy, dir = uP1.xy; float r = uP3.x; vec4 c = textureLod(uTex, vUv, 0.); float m1 = c.r, m2 = c.g;
  for (int i = -32; i <= 32; i++) { vec2 q = vUv + dir * texel * (float(i) / 32. * r); vec4 s = textureLod(uTex, clamp(q, vec2(0.), vec2(1.)), 0.); m1 = max(m1, s.r); m2 = max(m2, s.g); }
  o = vec4(c.r, c.g, m1, m2); }`,
      HEAD + `void main(){ vec2 texel = uP0.xy, dir = uP1.xy; float r = uP3.x; vec4 c = textureLod(uTex, vUv, 0.); float m1 = c.b, m2 = c.a;
  for (int i = -32; i <= 32; i++) { vec2 q = vUv + dir * texel * (float(i) / 32. * r); vec4 s = textureLod(uTex, clamp(q, vec2(0.), vec2(1.)), 0.); m1 = max(m1, s.b); m2 = max(m2, s.a); }
  float f1 = c.r, f2 = c.g, t = uP0.w, soft = max(uP2.y, .0005);
  float edge = smoothstep(t - soft, t + soft, f1);
  float d1 = clamp((f1 - t) / max(m1 - t, .02), 0., 1.);
  float t2 = min(t * .85, m2 * .5); float d2 = clamp((f2 - t2) / max(m2 - t2, .02), 0., 1.);
  float gp = max(uP1.z, .01), cp = uP1.w; float rimToGlow = smoothstep(0., gp, d1);
  float x = clamp(d2 / max(cp, .05), 0., 1.); float toCore = x * x * x * (x * (x * 6. - 15.) + 10.);
  vec3 col = mix(uRim.rgb, uGlow.rgb, rimToGlow); float ringA = mix(uRim.a, uGlow.a, rimToGlow); float a = 0.;
  if (uP2.x > .5) { a = edge * ringA * (1. - toCore); } else { col = mix(col, uCore.rgb, toCore); a = edge * mix(ringA, uCore.a, toCore); }
  o = vec4(col * a, a); }`,
    ];
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    let progs;
    try {
      const vs = sh(gl.VERTEX_SHADER, VS);
      progs = FS.map((f) => {
        const p = gl.createProgram(); gl.attachShader(p, vs); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'aP'); gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
        const u = {}; for (const n of ['uTex', 'uP0', 'uP1', 'uRim', 'uGlow', 'uCore', 'uP2', 'uP3']) u[n] = gl.getUniformLocation(p, n);
        return { p, u };
      });
    } catch (e) { console.warn('[impact-cover] WebGL2 shader:', e); return null; }
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const mkTex = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
    const inTex = mkTex(), tmps = [0, 1, 2].map(() => ({ t: mkTex(), fb: gl.createFramebuffer() }));
    let tw = 0, th = 0;
    const n = (v, d) => (Number.isFinite(Number(v)) ? Number(v) : d), c4 = (c, d) => { c = c || {}; return [n(c.r, d[0]), n(c.g, d[1]), n(c.b, d[2]), n(c.a, d[3])]; };
    return { kind: 'webgl2', draw(src, params) {
      const P = params || IA_FX, W = src.width, H = src.height;
      if (tw !== W || th !== H) {
        for (const m of tmps) { gl.bindTexture(gl.TEXTURE_2D, m.t); gl.texImage2D(gl.TEXTURE_2D, 0, hf ? gl.RGBA16F : gl.RGBA8, W, H, 0, gl.RGBA, hf ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, m.fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, m.t, 0); }
        tw = W; th = H;
      }
      gl.bindTexture(gl.TEXTURE_2D, inTex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      // cùng công thức tham số với render() của Figma
      const sigma = n(P.gooeySize, 2.5) * 0.01 * Math.min(W, H), sigma2 = sigma * n(P.innerSoftness, 3), maxR = sigma2 * 1.5;
      const rim = c4(P.rimColor, [0.506, 0.573, 0.992, 1]), glow = c4(P.glowColor, [0.094, 0.886, 0.396, 1]), core = c4(P.coreColor, [1, 1, 1, 1]);
      const p0 = [1 / W, 1 / H, sigma, n(P.threshold, 0.5)], p2 = [P.transparentCore === false ? 0 : 1, n(P.edgeSoftness, 0.015), 0, sigma2], p3 = [maxR, 0, 0, 0];
      const p1 = (dx, dy) => [dx, dy, n(P.glowPosition, 0.35), n(P.coreFade, 0.85)];
      const passes = [[0, inTex, tmps[0], 1, 0], [1, tmps[0].t, tmps[1], 0, 1], [2, tmps[1].t, tmps[2], 1, 0], [3, tmps[2].t, null, 0, 1]];
      gl.disable(gl.BLEND); gl.viewport(0, 0, W, H);
      for (const [pi, srcT, dst, dx, dy] of passes) {
        const { p, u } = progs[pi]; gl.useProgram(p);
        gl.bindFramebuffer(gl.FRAMEBUFFER, dst ? dst.fb : null); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, srcT); gl.uniform1i(u.uTex, 0);
        gl.uniform4fv(u.uP0, p0); gl.uniform4fv(u.uP1, p1(dx, dy)); gl.uniform4fv(u.uRim, rim); gl.uniform4fv(u.uGlow, glow); gl.uniform4fv(u.uCore, core); gl.uniform4fv(u.uP2, p2); gl.uniform4fv(u.uP3, p3);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    } };
  }

  /* ============================================================ [HIỆU ỨNG] initImpactCover(opts) — khối #de-cu giai đoạn 2 "Impact Awards" (pa-0.9.0, Figma 4348:12658)
     Chỉ lo 2 phần có JS của section.frame.ia (phần hạng mục / thẻ đề cử là HTML + CSS thuần):
       1) TIÊU ĐỀ STICKY (.ia-stk > .ia-head): lúc đầu nằm giữa cover (đỉnh = --ia-top0). Cuộn xuống → dính trên cùng (đỉnh = --ia-stk), thu nhỏ còn
          bề ngang --ia-sw (187px), đoạn mô tả mờ dần rồi ẩn. JS chỉ ghi 3 biến lên section: --ia-y (px), --ia-s (tỉ lệ), --ia-d (độ rõ mô tả).
       2) COVER GOOEY (canvas .ia-goo): 17 vòng tròn (IA_CIRCLES, khung 1440×600; vòng 0 = vòng lớn bao cụm tiêu đề) — bố cục mặc định theo ảnh tham chiếu pa-0.9.2.
          [pa-0.9.3] rê chuột: vòng gần con trỏ bị đẩy ra + viền LÕM VÀO đúng chỗ chạm (con trỏ = viên bi ~70px; lõm ≤ 38% bán kính, vòng tiêu đề ≤ 12%),
          rời chuột thì viền phồng lại, rung nhẹ rồi tròn (thay kiểu "dẹt cả vòng" của 0.9.2). Trôi tự do nhanh hơn 0.9.2 (biên độ ~38px, nhịp gấp ~2).
          [pa-0.9.1] chậm + êm hơn (giảm chấn lớn, lực nhỏ) · canvas tràn --ia-gpad mỗi phía + "sàn mềm" ở đáy → vòng luôn tròn, không bị ép bẹt ở mép dưới
          · vòng nhỏ to hơn ~12% và nở theo bề ngang màn.
          • Trạng thái mặc định: các vòng tự trôi ngẫu nhiên quanh chỗ của mình, chạm nhau thì dính (gooey — do shader làm mờ + cắt ngưỡng).
          • Rê chuột: vòng nào gần con trỏ bị đẩy ra xa → cụm đang dính tách ra, rồi tự trôi lại. (Cảm ứng: chạm cũng đẩy.)
          • Vòng lớn bao tiêu đề: neo chặt ở chỗ cũ, chỉ dạt nhẹ (≤ ~25px) theo chuột; các vòng khác bị đẩy ra khỏi nó (chỉ được lấn mép ~38% bán kính
            để còn dính gooey ở viền) → không đè vào cụm tiêu đề. 3 vòng nằm sẵn bên trong vòng lớn (Figma) chỉ trôi trong lòng nó, thỉnh thoảng làm gợn mép.
          • Cuộn xuống: tâm neo của các vòng bị kéo lên theo mức cuộn + mỗi lần cuộn hất vận tốc lên trên (quán tính, vòng nhỏ bay nhanh hơn) → cả cụm
            dồn lên trên rồi ra khỏi khối, chỉ còn tiêu đề sticky. Cuộn ngược lên → tâm neo hạ xuống, các vòng rơi về chỗ cũ.
          • Vẽ: vòng tròn → canvas 2D (ẩn) → shader "Gooey Glow" của Figma (gooeyGlowFx, WebGPU) → canvas .ia-goo. Không có WebGPU → iaGL (WebGL2,
            cùng thuật toán). Không có cả hai → ẩn canvas (tiêu đề vẫn hiện). Canvas hiệu ứng vẽ ở 0.6× kích thước CSS cho nhẹ (vệt sáng vốn mềm).
          • Dừng vẽ khi cover ra khỏi màn hình / tab ẩn. prefers-reduced-motion: vẽ 1 khung tĩnh đúng bố cục Figma, không trôi / không phản ứng chuột.
          • [pa-1.9.3] ĐIỆN THOẠI (≤ 760px): bố cục vòng riêng theo ảnh ref (IA_MOB — mỗi cover 1 bộ 8 vòng, neo theo cụm chữ), biên độ trôi nhỏ hơn;
            màn > 760 (kể cả máy tính bảng dọc) vẫn dùng IA_CIRCLES (dọc thì xoay 90° như cũ).
     Gọi: init() tự gọi. Gọi lại không gắn trùng (cờ _wyIa). Trả true nếu khởi tạo, false nếu không có khối .frame.ia. */
  /* [pa-0.9.2] Bố cục MẶC ĐỊNH theo ảnh "default" người dùng gửi (khung 1440×600, tỉ lệ ×1.0):
     – vòng tiêu đề + nửa trái + đáy = NGUYÊN toạ độ Figma 4348:12660 (Ellipse 41, 38, 39, 32, 45, 52, 40, 42 và 3 vòng nằm trong vòng tiêu đề 37, 44, 49);
     – nửa phải: ảnh tham chiếu khác Figma (mạng lưới 6 vòng, góc phải dưới trống) → đo từ ảnh, thay cho Ellipse 47, 51, 48, 50. */
  const IA_CIRCLES = [   // [cx, cy, rx, ry]. Phần tử 0 = vòng lớn bao cụm tiêu đề.
    [720, 264, 283, 283],
    // trái
    [-13.56, 34.44, 220.44, 220.44], [340, 112, 124, 131], [346.75, 340.75, 85.75, 85.75], [188.86, 359.5, 26.86, 44.5], [207, 521, 49, 44],
    // đáy + đỉnh giữa
    [572, 537.5, 54, 48.5], [960, 64.5, 49, 84.5],
    // nằm trong vòng tiêu đề (không thấy lúc nghỉ, chỉ làm gợn mép khi trôi / bị chuột đẩy)
    [664.44, 183.69, 85.96, 85.96], [923.36, 255.36, 54.36, 54.36], [858, 395, 42, 42],
    // phải (đo từ ảnh tham chiếu): vòng có lỗ · vòng nhỏ · vòng lớn dưới · vòng giữa phải · mảng góc phải trên · cầu nối dải trên
    [1084, 235, 66, 66], [1209, 248, 45, 45], [1082, 452, 118, 118], [1256, 352, 78, 78], [1354, 40, 130, 130], [1130, 70, 95, 95],
  ];
  /* [pa-1.9.3] ĐIỆN THOẠI (≤ 760px): bố cục vòng RIÊNG cho từng cover, đo từ 2 ảnh ref người dùng gửi (đo đường viền xanh lá / xanh dương trên ảnh,
     rồi chụp lại trang so từng đoạn viền với ref; vòng nhỏ để to hơn viền đo được vài px vì shader làm mờ ăn bớt viền của vòng nhỏ).
     [cx, cy, rx, ry] theo toạ độ khung ref (rộng 393); phần tử 0 = vòng lớn bao cụm chữ. top / bot = đỉnh / đáy cụm chữ (khung tiêu đề → đáy mô tả) trong ảnh ref.
     JS ánh xạ: vị trí NGANG theo bề ngang cover (× W/393, quanh tâm) → các vòng sát / tràn mép vẫn sát mép; vị trí DỌC theo cụm chữ thật (đỉnh --ia-top0,
     cao .ia-head) → vòng lớn ôm chữ đúng tỉ lệ ref. Bán kính: vòng lớn rx × W/393, ry theo cụm chữ; các vòng khác × W/393 cả 2 chiều (luôn tròn).
     ia = Impact Awards (mặc định), ca = Culture & Trend (.ia--ca). Màn > 760 dùng IA_CIRCLES như cũ. */
  const IA_MOB = {
    ia: { top: 31.3, bot: 281, c: [
      [196, 175, 182, 182],                                        // vòng lớn bao chữ
      [10, 52, 58, 58], [360, 24, 31, 31],                         // góc trên trái · góc trên phải (dính vòng lớn)
      [-25, 240, 52, 52], [405, 285, 88, 79],                      // sườn trái · sườn phải (tràn ra ngoài khung)
      [13, 365, 34, 34], [122, 409, 26, 26], [260, 409, 37, 37],   // 3 vòng rời phía dưới
      // [pa-1.9.6] 4 vòng nhỏ BÁM quanh vòng lớn (tâm nằm ngay ngoài viền: bán kính vòng lớn + 0.2 × r → dính gooey vào viền), ở các khoảng trống:
      // trên-phải (−62°) · phải-trên (−22°) · dưới-phải (58°) · dưới-trái (122°)
      [283, 11, 18, 18], [369, 105, 21, 21], [295, 333, 20, 20], [97, 333, 23, 23],
    ] },
    ca: { top: 36.2, bot: 400, c: [
      [196, 229, 205, 228],                                        // vòng lớn (elip) bao chữ
      [38, 47, 72, 50], [362, 26, 29, 29],                         // góc trên trái · góc trên phải
      [-40, 230, 90, 90], [397, 405, 64, 64],                      // sườn trái · đáy phải (tràn ra ngoài khung)
      [2, 398, 40, 40], [262, 477, 31, 31], [85, 480, 23, 23],     // đáy trái · vòng dưới dính đáy vòng lớn · vòng nhỏ dưới trái
      // [pa-1.9.6] 4 vòng nhỏ BÁM quanh vòng lớn (elip): trên-phải (−65°) · phải-trên (−25°) · phải (15°) · dưới-trái (125°)
      [284, 19, 18, 18], [385, 131, 20, 20], [398, 289, 20, 20], [76, 419, 22, 22],
    ] },
  };
  const IA_FX = {   // tham số shader — NGUYÊN VĂN từ Figma (ShaderEffect params của 4348:12660)
    glowColor: { r: 0.09399999678134918, g: 0.8859999775886536, b: 0.3959999978542328, a: 1 }, gooeySize: 3.6000001430511475, coreFade: 1,
    rimColor: { r: 0.5059999823570251, g: 0.6680000424385071, b: 0.9919999837875366, a: 1 }, innerSoftness: 1, glowPosition: 0.5899999737739563,
    transparentCore: true, coreColor: { r: 1, g: 1, b: 1, a: 1 }, edgeSoftness: 0.10000000149011612, threshold: 0.44999998807907104,
  };
  /* [pa-1.7.0] 1 thiết bị WebGPU DÙNG CHUNG cho mọi canvas gooey (bọt khí hero + cover các khối Awards). Trước đây mỗi canvas tự xin adapter + device riêng
     → 3 device, cùng 1 shader biên dịch 3 lần ngay lúc tải trang (giành GPU với KV 3D). Tài nguyên vẽ vẫn riêng từng canvas (frame.state). */
  let gpuDeviceP = null;
  function gpuDevice() {
    return gpuDeviceP || (gpuDeviceP = (async () => {
      const adapter = await navigator.gpu.requestAdapter(); if (!adapter) throw new Error('no adapter');
      const device = await adapter.requestDevice();
      device.lost.then(() => { gpuDeviceP = null; });
      return device;
    })());
  }
  async function iaRenderer(cvRef) {
    if (navigator.gpu) {
      let ctx = null;
      try {
        const device = await gpuDevice();
        ctx = cvRef.cv.getContext('webgpu'); if (!ctx) throw new Error('no webgpu context');
        ctx.configure({ device, format: navigator.gpu.getPreferredCanvasFormat(), alphaMode: 'premultiplied' });
        const frame = { params: IA_FX, state: {}, input: null, output: null };
        gooeyGlowFx.setup(device, frame);
        let tex = null;
        return { kind: 'webgpu', draw(src, params) {
          const w = src.width, h = src.height; frame.params = params || IA_FX;
          if (!tex || tex.width !== w || tex.height !== h) {
            if (tex) tex.destroy();
            tex = device.createTexture({ size: [w, h, 1], format: 'rgba8unorm', usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT });
          }
          device.queue.copyExternalImageToTexture({ source: src }, { texture: tex, premultipliedAlpha: true }, [w, h]);
          frame.input = tex; frame.output = ctx.getCurrentTexture();
          gooeyGlowFx.render(device, frame);
        } };
      } catch (e) {
        console.info('[impact-cover] WebGPU không dùng được → WebGL2:', e && e.message);
        if (ctx) { const c2 = cvRef.cv.cloneNode(false); cvRef.cv.replaceWith(c2); cvRef.cv = c2; }   // canvas đã lấy context webgpu thì không lấy được webgl2 nữa
      }
    }
    return iaGL(cvRef.cv);
  }
  /* ============================================================ [pa-1.6.0] LỚP GOOEY CHUNG hero ↔ section 2
     Bọt khí đáy hero (initHeroBubbles) và cover gooey section 2 (initImpactCover) là MỘT lớp: mỗi khối đăng ký các giọt của mình vào GOO_LAYERS
     (toạ độ riêng + gốc toạ độ trên màn hình); khi vẽ, canvas của khối này vẽ cả giọt của khối kia (đổi sang toạ độ của mình) trước khi qua shader
     → giọt nằm vắt qua ranh giới 2 khối hiện liền mạch ở cả 2 phía, chạm nhau thì dính gooey. Mỗi canvas vẫn nằm trong khung của khối mình
     (bị bo góc + cắt theo khung) → đường kẻ đen giữa 2 khối luôn nằm TRÊN lớp gooey. Cùng độ mờ shader (px) ở cả 2 khối → viền khớp nhau ở ranh giới. */
  const GOO_LAYERS = [];
  // 1 giọt (elip, có thể có vết lõm) vào path đang mở của g2 — toạ độ / kích thước đã đổi sang px canvas
  function gooShape(g2, X, Y, RX, RY, D, da, dw) {
    if (RX <= .4 || RY <= .4) return;
    if (Math.abs(D) < .3) { g2.moveTo(X + RX, Y); g2.ellipse(X, Y, RX, RY, 0, 0, 6.2832); return; }
    for (let j = 0; j <= 56; j++) {
      const th = j / 56 * 6.2832, c = Math.cos(th), s = Math.sin(th), re = RX * RY / Math.hypot(RY * c, RX * s);
      const q = Math.atan2(Math.sin(th - da), Math.cos(th - da)) / dw, bell = q > -1 && q < 1 ? (1 - q * q) * (1 - q * q) : 0, rr = re - D * bell;
      if (j) g2.lineTo(X + c * rr, Y + s * rr); else g2.moveTo(X + c * rr, Y + s * rr);
    }
    g2.closePath();
  }
  // vẽ giọt của các khối KHÁC vào canvas của khối `self`: me = gốc toạ độ của self trên màn hình, (px, py) = lề canvas, ES = tỉ lệ canvas / CSS
  function gooPaintOthers(self, g2, me, px, py, ES, cw, ch) {
    for (const L of GOO_LAYERS) {
      if (L === self || !L.alive()) continue;
      const o = L.origin(), dx = o.x - me.x, dy = o.y - me.y, m = 90;
      for (const s of L.shapes()) {
        const X = (s.x + dx + px) * ES, Y = (s.y + dy + py) * ES, RX = s.rx * ES, RY = s.ry * ES;
        if (X + RX < -m || X - RX > cw + m || Y + RY < -m || Y - RY > ch + m) continue;
        gooShape(g2, X, Y, RX, RY, (s.dd || 0) * ES, s.da || 0, s.dw || .6);
      }
    }
  }
  const gooBlurPx = () => { for (const L of GOO_LAYERS) if (L.blurPx) { const b = L.blurPx(); if (b > 0) return b; } return 0; };

  function initImpactCover(opts = {}) {
    const sec = opts.el || doc.querySelector(opts.sel || '.frame.ia');
    if (!sec || sec._wyIa) return false;
    const cover = sec.querySelector('.ia-cover'), head = sec.querySelector('.ia-head'), cvRef = { cv: sec.querySelector('.ia-goo') };
    if (!cover || !head || !cvRef.cv) return false;
    sec._wyIa = 1;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, ES = 0.6;
    const src = doc.createElement('canvas'), g2 = src.getContext('2d');
    const num = (v, d) => { const x = parseFloat(v); return isFinite(x) ? x : d; };
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);   // ngẫu nhiên có hạt giống → bố cục chuyển động giống nhau mỗi lần tải
    let W = 0, H = 0, PAD = 140, V = { top0: 98, stk: 24, sw: 187 }, bodies = [], T = null, rMax = 1, rend = null, fxP = IA_FX;
    const mobMQ = matchMedia('(max-width: 760px)'); let mob = false;   // [pa-1.9.3] điện thoại → bố cục IA_MOB

    /* ---- 1) tiêu đề sticky ---- */
    let lastY = '', lastS = '', lastD = '', past = 0;
    const mobQ = matchMedia('(max-width: 760px)');   // [pa-1.6.5] cùng mốc với CSS pa-impact.css
    function readVars() { const cs = getComputedStyle(sec); V = { top0: num(cs.getPropertyValue('--ia-top0'), 98), stk: num(cs.getPropertyValue('--ia-stk'), 24), sw: num(cs.getPropertyValue('--ia-sw'), 187) }; PAD = num(cs.getPropertyValue('--ia-gpad'), 140); }
    function sticky() {
      const top = sec.getBoundingClientRect().top; past = Math.max(0, -top);
      if (mobQ.matches) {   // [pa-1.6.5] điện thoại (≤ 760px): không sticky — tiêu đề đứng yên trong cover, cỡ gốc, mô tả luôn hiện (CSS: .ia-stk absolute)
        if (lastY !== 'm' + V.top0) { lastY = 'm' + V.top0; lastS = lastD = ''; sec.style.setProperty('--ia-y', V.top0 + 'px'); sec.style.setProperty('--ia-s', '1'); sec.style.setProperty('--ia-d', '1'); }
        return;
      }
      const y = top >= 0 ? V.top0 : Math.max(V.stk, top + V.top0);   // khung sticky (cao 0) nằm ở max(top, 0) → bù để cụm tiêu đề trôi tự nhiên rồi dừng ở --ia-stk
      const d0 = Math.max(1, V.top0 - V.stk), u = Math.min(1, Math.max(0, (past - d0 * .4) / (d0 * .6 + 220))), q = u * u * (3 - 2 * u);
      const s = 1 - q * (1 - V.sw / Math.max(1, head.offsetWidth)), dop = 1 - Math.min(1, past / (d0 + 60));
      const ys = y.toFixed(1) + 'px', ss = s.toFixed(4), ds = dop.toFixed(3);
      if (ys !== lastY) { lastY = ys; sec.style.setProperty('--ia-y', ys); }
      if (ss !== lastS) { lastS = ss; sec.style.setProperty('--ia-s', ss); }
      if (ds !== lastD) { lastD = ds; sec.style.setProperty('--ia-d', ds); }
    }
    let sRaf = 0; const onScroll = () => { if (!sRaf) sRaf = requestAnimationFrame(() => { sRaf = 0; sticky(); }); };

    /* ---- 2) vòng tròn: bố cục theo khung thật (giữ tỉ lệ Figma quanh tâm cụm tiêu đề) ---- */
    function layout() {
      readVars();
      const r = cover.getBoundingClientRect(); W = r.width; H = r.height;
      // [pa-0.9.1] canvas rộng hơn cover PAD px mỗi phía (CSS .ia-goo) — shader coi ngoài canvas là trống nên vòng nằm sát mép canvas bị "san phẳng";
      // có lề thì vòng ở mép cover vẫn tròn (mép trên/trái/phải do bo góc của khung cắt, mép dưới có "sàn mềm" giữ vòng ở trong cover).
      src.width = cvRef.cv.width = Math.max(2, Math.round((W + 2 * PAD) * ES)); src.height = cvRef.cv.height = Math.max(2, Math.round((H + 2 * PAD) * ES));
      // shader tính độ mờ theo cạnh ngắn của canvas → bù gooeySize để độ mờ (px) vẫn đúng như Figma trên khung cover thật
      fxP = Object.assign({}, IA_FX, { gooeySize: IA_FX.gooeySize * Math.min(W, H) / Math.min(W + 2 * PAD, H + 2 * PAD) });
      const sx = W / 1440, sy = H / 600, rs = Math.min(1.25, Math.max(.45, Math.min(sx, sy)));
      const rk = Math.min(1.45, Math.max(.45, (sx + sy) / 2));   // vòng nhỏ nở theo cả bề ngang (màn rộng không bị thưa); 1440×600 = ×1.0 đúng ảnh tham chiếu [pa-0.9.2]
      const hw = head.offsetWidth, hh = head.offsetHeight, tcx = W / 2, tcy = V.top0 + hh * .56;
      const RT = Math.max(283 * rs, Math.hypot(hw, hh) / 2 + 26 * rs);   // vòng lớn luôn ôm trọn tiêu đề + mô tả
      // màn dọc (điện thoại): xoay bố cục 90° quanh vòng lớn — các vòng vốn ở 2 bên tiêu đề chuyển lên trên / xuống dưới (bề ngang hẹp, bề dọc dư)
      const port = W < H * .9, kt = RT / 283, rsP = Math.max(.38, kt * .7);
      const prev = bodies; seed = 7;
      // dd / dv / dT / da / dw: vết lõm khi chuột chạm — độ sâu (px), vận tốc, độ sâu đích, hướng điểm chạm (từ tâm), nửa bề rộng góc (rad) [pa-0.9.3]
      // w1 / w2: nhịp đổi hướng trôi [pa-0.9.3 nhanh gấp ~2 so với 0.9.1]
      const body = (hx, hy, rx, ry, title) => ({ hx, hy, x: hx, y: hy, vx: 0, vy: 0, rx, ry, r: (rx + ry) / 2, title, inner: false, ph: rnd() * 6.283, w1: .14 + rnd() * .18, w2: .07 + rnd() * .1, lag: rnd(), dd: 0, dv: 0, dT: 0, da: 0, dw: .6 });
      mob = mobMQ.matches;
      if (mob) {   // [pa-1.9.3] điện thoại: bố cục theo ảnh ref (IA_MOB) — ngang theo bề ngang cover, dọc theo cụm chữ thật
        const set = sec.classList.contains('ia--ca') ? IA_MOB.ca : IA_MOB.ia, mx = W / 393, my = hh / (set.bot - set.top);
        bodies = set.c.map(([cx, cy, rx, ry], i) => {
          const RX = rx * mx, RY = ry * (i === 0 ? my : mx);
          return body(W / 2 + (cx - 196.5) * mx, Math.min(V.top0 + (cy - set.top) * my, H - (RX + RY) / 2 - 16), RX, RY, i === 0);
        });
      } else bodies = IA_CIRCLES.map(([cx, cy, rx, ry], i) => {
        const title = i === 0, k = title ? kt : port ? rsP : rk, rr = (rx + ry) / 2 * k;
        const hx = port ? tcx + (cy - 264) * kt * .85 : tcx + (cx - 720) * sx;
        const hy = Math.min(port ? tcy + (cx - 720) * kt * .5 : tcy + (cy - 264) * sy, H - rr - 16);   // tâm neo không thấp quá sàn
        return body(hx, hy, rx * k, ry * k, title);
      });
      T = bodies[0]; rMax = 1;
      for (const b of bodies) if (!b.title) { b.inner = Math.hypot(b.hx - T.hx, b.hy - T.hy) + b.r < T.r; rMax = Math.max(rMax, b.r); }
      // [pa-1.9.3] điện thoại: vài vòng (sườn trái, góc trên trái) cố ý lấn sâu vào vòng lớn hơn mức cho phép chung (38% bán kính) → khoảng cách tối thiểu tới
      // tâm vòng lớn lấy theo chỗ neo của chính nó, để va chạm không đẩy vòng ra khỏi chỗ trong ref. Desktop không có b.lim → công thức cũ.
      if (mob) for (const b of bodies) if (!b.title && !b.inner) b.lim = Math.min(T.r + b.r * .62, Math.hypot(b.hx - T.hx, b.hy - T.hy) - 4);
      if (prev.length === bodies.length) prev.forEach((p, i) => { const b = bodies[i]; b.x = b.hx + (p.x - p.hx); b.y = b.hy + (p.y - p.hy); b.vx = p.vx; b.vy = p.vy; b.dd = p.dd; b.dv = p.dv; b.da = p.da; b.dw = p.dw; });   // đổi cỡ: giữ độ lệch đang có, không giật
    }

    /* ---- chuột / chạm ---- */
    const ms = { x: 0, y: 0, on: false, until: 0 };
    const at = (e) => { const r = cover.getBoundingClientRect(); ms.x = e.clientX - r.left; ms.y = e.clientY - r.top; };
    cover.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { at(e); ms.on = true; } }, { passive: true });
    cover.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') ms.on = false; });
    cover.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') { at(e); ms.until = performance.now() + 700; } }, { passive: true });

    /* ---- vật lý ---- */
    let lastSY = scrollY;
    function step(dt, t) {
      const dS = scrollY - lastSY; lastSY = scrollY;
      const cp = Math.min(1.6, past / Math.max(1, H)), e = cp * cp * (3 - 2 * Math.min(1, cp)), lift = -e * (H + T.r * 1.5);   // tâm neo bị kéo lên theo mức cuộn
      /* [pa-0.9.1] chậm + êm hơn: lực trôi / chuột / va chạm / quán tính cuộn đều giảm; giảm chấn lớn (lò xo không nảy qua nảy lại);
         vòng lớn có giảm chấn riêng (~tới hạn với độ cứng 14) nên không rung khi chuột chạm. */
      const hover = ms.on || performance.now() < ms.until, sc = Math.max(.6, Math.min(1, W / 1440)), HR = 190 * sc, CR = 70 * sc, floorY = H - 6;   // CR: bán kính "viên bi" con trỏ khi làm lõm viền
      const acc = bodies.map(() => [0, 0]);
      bodies.forEach((b, i) => {
        const a = acc[i], hy = b.hy + lift * (b.title ? 1 : .8 + .45 * b.lag), k = b.title ? 14 : b.inner ? 2.2 : 1.1;
        a[0] += (b.hx - b.x) * k; a[1] += (hy - b.y) * k;
        if (!b.title) {   // trôi ngẫu nhiên: hướng lực đổi mượt theo thời gian, mỗi vòng một nhịp. [pa-0.9.3] nhanh hơn: biên độ ~ A / k ≈ 38px, nhịp gấp ~2
          // [pa-1.9.3] điện thoại: biên độ trôi nhỏ hơn (~17px thay vì ~23px) → các vòng dính sát mép / dính vòng lớn giữ đúng dáng ref phần lớn thời gian
          const th = b.ph + 2.1 * Math.sin(t * b.w1 + b.ph * 3) + 1.3 * Math.sin(t * b.w2 * 1.7 + b.ph), A = (b.inner ? 22 : 42) * (mob ? .45 : Math.max(.6, W / 1440));
          a[0] += Math.cos(th) * A; a[1] += Math.sin(th) * A;
        }
        b.vy -= dS * (b.title ? .4 : .6 + .4 * (1 - b.r / rMax));   // quán tính cuộn: cuộn xuống → hất lên (vòng nhỏ bay mạnh hơn một chút)
        b.dT = 0;
        if (hover) {
          const dx = b.x - ms.x, dy = b.y - ms.y, d = Math.max(1, Math.hypot(dx, dy));
          if (b.title) { const R = b.r * 1.1; if (d < R) { const u = 1 - d / R, f = 260 * u / d; a[0] += dx * f; a[1] += dy * f; } }   // vòng lớn: chỉ dạt nhẹ (≤ ~18px)
          else { const R = HR + b.r * .5; if (d < R) { const u = 1 - d / R, f = 1500 * u * u / d; a[0] += dx * f; a[1] += dy * f; } }   // vòng khác: bị đẩy ra (tách cụm)
          /* [pa-0.9.3] LÕM VIỀN đúng chỗ chạm: con trỏ = viên bi bán kính CR; bi lấn vào mép vòng bao nhiêu thì viền lõm vào bấy nhiêu, ngay hướng con trỏ,
             bề rộng vết lõm theo góc nhìn của bi từ tâm vòng. Con trỏ nằm sâu trong lòng vòng (vd. trên chữ tiêu đề) → không lõm. Vòng tiêu đề lõm ≤ 12% bán kính. */
          if (!b.inner && d > b.r * .55) {
            const pen = b.r + CR - d;
            if (pen > 0) { b.dT = Math.min(pen * .9, b.r * (b.title ? .12 : .38)); b.da = Math.atan2(-dy, -dx); b.dw = Math.min(1.2, Math.max(.32, Math.asin(Math.min(.95, CR / Math.max(d, CR + 1))) * 1.25)); }
          }
        }
        // sàn mềm ở đáy cover: vòng chạm đáy thì bị đỡ lên từ từ, giữ nguyên hình tròn (không bị ép bẹt vào mép)
        const pen = b.y + b.r - floorY; if (pen > 0) { a[1] -= pen * 45; if (b.vy > 0) b.vy *= .82; }
      });
      // va chạm: vòng nhỏ ↔ vòng nhỏ (mềm, cho phép lấn 10% để dính gooey rồi tách ra) · vòng nhỏ ↔ vòng lớn (bảo vệ tiêu đề)
      for (let i = 1; i < bodies.length; i++) {
        const b = bodies[i], dx = b.x - T.x, dy = b.y - T.y, d = Math.max(1, Math.hypot(dx, dy));
        if (b.inner) { const lim = T.r - b.r * .45; if (d > lim) { const f = (d - lim) * 40 / d; acc[i][0] -= dx * f; acc[i][1] -= dy * f; } }
        else { const lim = b.lim || T.r + b.r * .62; if (d < lim) { const f = (lim - d) * 40 / d; acc[i][0] += dx * f; acc[i][1] += dy * f; } }
        for (let j = i + 1; j < bodies.length; j++) {
          const c = bodies[j]; if (b.inner !== c.inner) continue;
          const ex = c.x - b.x, ey = c.y - b.y, dd = Math.max(1, Math.hypot(ex, ey)), lim = (b.r + c.r) * .9;
          if (dd < lim) { const f = (lim - dd) * 12 / dd, mb = c.r * c.r / (b.r * b.r + c.r * c.r), mc = 1 - mb; acc[i][0] -= ex * f * mb * 2; acc[i][1] -= ey * f * mb * 2; acc[j][0] += ex * f * mc * 2; acc[j][1] += ey * f * mc * 2; }
        }
      }
      const damp = Math.exp(-2.3 * dt), dampT = Math.exp(-7.5 * dt);   // [pa-0.9.3] giảm chấn 2.8 → 2.3 cho trôi nhanh hơn (vẫn không nảy)
      bodies.forEach((b, i) => {
        const dm = b.title ? dampT : damp;
        b.vx = (b.vx + acc[i][0] * dt) * dm; b.vy = (b.vy + acc[i][1] * dt) * dm;
        const sp = Math.hypot(b.vx, b.vy); if (sp > 600) { b.vx *= 600 / sp; b.vy *= 600 / sp; }
        b.x += b.vx * dt; b.y += b.vy * dt;
        // [pa-0.9.3] vết lõm: lò xo hơi thiếu giảm chấn (tỉ số ~0.57) → chuột rời đi thì viền phồng lại, rung nhẹ một nhịp rồi tròn
        b.dv += ((b.dT - b.dd) * 220 - b.dv * 17) * dt; b.dd = Math.max(-.06 * b.r, Math.min(.45 * b.r, b.dd + b.dv * dt));
      });
    }
    function paint(t) {
      g2.setTransform(1, 0, 0, 1, 0, 0); g2.clearRect(0, 0, src.width, src.height); g2.fillStyle = '#fff'; g2.beginPath();
      /* [pa-0.9.3] vòng có vết lõm: đường bao theo góc (gooShape — cùng chiều quay với ellipse() để vùng chồng nhau vẫn hợp lại khi fill);
         bán kính elip theo góc trừ đi độ lõm × hình chuông (1 − x²)² quanh hướng chạm da, nửa bề rộng dw. */
      for (const s of shapes(t)) gooShape(g2, (s.x + PAD) * ES, (s.y + PAD) * ES, s.rx * ES, s.ry * ES, s.dd * ES, s.da, s.dw);   // toạ độ cover → canvas (lệch PAD)
      // [pa-1.6.0] giọt của hero (bọt khí + dải nền) nằm trong vùng canvas này → vẽ chung (liền mạch qua ranh giới 2 khối)
      const cr = cover.getBoundingClientRect(); gooPaintOthers(layer, g2, { x: cr.left, y: cr.top }, PAD, PAD, ES, src.width, src.height);
      g2.fill();
      rend.draw(src, fxP);
    }
    function shapes(t) {
      return bodies.map((b) => { const k = 1 + .012 * Math.sin(t * .8 + b.ph); return { x: b.x, y: b.y, rx: b.rx * k, ry: b.ry * k, dd: b.dd, da: b.da, dw: b.dw }; });
    }
    const layer = {
      key: 'ia', alive: () => !!rend && W > 0,
      origin: () => { const r = cover.getBoundingClientRect(); return { x: r.left, y: r.top }; },
      shapes: () => shapes(t),
      blurPx: () => IA_FX.gooeySize * .01 * Math.min(W, H),   // độ mờ shader (px CSS) của cover → hero dùng cùng số này
    };
    GOO_LAYERS.push(layer);

    /* ---- vòng vẽ: chỉ chạy khi cover trong màn hình + tab đang hiện ---- */
    let raf = 0, last = 0, t = 0, vis = false;
    function loop(now) {
      raf = 0; if (!vis || doc.hidden || !rend) return;
      const dt = Math.min(.033, Math.max(0, (now - last) / 1000)); last = now; t += dt;
      sticky(); step(dt, t); paint(t);
      raf = requestAnimationFrame(loop);
    }
    function kick() {
      if (!rend) return;
      if (reduce) { paint(0); return; }
      if (!raf && vis && !doc.hidden) { last = performance.now(); lastSY = scrollY; raf = requestAnimationFrame(loop); }
    }
    layout(); sticky();
    addEventListener('scroll', onScroll, { passive: true });
    new ResizeObserver(() => { layout(); sticky(); if (reduce && rend) paint(0); }).observe(cover);
    new IntersectionObserver((es) => { vis = es[0].isIntersecting; kick(); }, { rootMargin: '120px 0px' }).observe(cover);
    doc.addEventListener('visibilitychange', kick);
    iaRenderer(cvRef).then((r) => {
      rend = r;
      if (!rend) { cvRef.cv.style.display = 'none'; console.warn('[impact-cover] không có WebGPU/WebGL2 → ẩn hiệu ứng gooey'); return; }
      console.info('[impact-cover] gooey:', rend.kind);
      kick();
    });
    return true;
  }

  /* ============================================================ [HIỆU ỨNG] initGooeyText(opts) — chữ / nút hiện ra khi vào màn hình (pa-1.5.4 → pa-1.6.1)
     TỰ CHẠY khi phần tử vào khung nhìn. Ra khỏi khung nhìn → đặt lại, lần sau vào lại thì chạy lại. Màn đầu: chờ màn loading + lớp phủ tan (WY26.revealed).
     [pa-1.6.1] THỨ TỰ: các phần tử cùng vào khung nhìn một lượt hiện lần lượt theo vị trí trên màn hình (trên → dưới, trái → phải), cách nhau STAG giây
       → thứ gì nằm trên (lộ ra trước) thì hiện trước.
       1) TIÊU ĐỀ chữ — gooey tại chỗ (1.4s): mỗi ký tự nằm ĐÚNG vị trí của nó ngay từ đầu (không dồn khối, không toả từ tâm); chữ đi qua bộ lọc SVG goo
          (feGaussianBlur + ngưỡng alpha) với độ mờ giảm dần → nét dính lỏng như chất lỏng rồi sắc lại; từng ký tự tỏ dần lần lượt từ trái sang phải.
          • Mỗi ký tự là 1 <span class="gt-c"> (giữ <br>, từ nằm trong <span class="gt-w">); chữ gốc giữ trong .wy-sr cho trình đọc màn hình.
          Mặc định: #hero .h-title · tiêu đề hạng mục (.ia-ct h3) · [data-goo-text].
       2) MỜ → RÕ (blur 14px → 0, trong suốt → rõ, 1.1s): CSS .wy-bt / .wy-bt.is-in (pa-hero.css mục 10b).
          Mặc định: mô tả hero · cụm chữ "Impact Awards" (.ia-title) · .ia-desc · mô tả hạng mục (.ia-ct p) · số đề cử + nút "Xem tất cả" ·
          nút bình chọn trên thẻ (.ni-vote) · [data-blur-text] (pa-1.8.0: thông điệp + nút "Bình chọn ngay" ở footer mới; 2 selector .ftr cũ không còn khớp gì).
     opts: { targets: [selector tiêu đề thêm], descs: [selector thêm cho kiểu mờ → rõ] }. prefers-reduced-motion: không chạy. init() tự gọi; gọi lại không gắn trùng. */
  function initGooeyText(opts = {}) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    const gate = doc.documentElement.classList.contains('wy-loading') ? revealed : Promise.resolve();
    let open = false;
    const TITLES = ['#hero .h-title', '.ia-cat .ia-ct h3', '[data-goo-text]', ...(opts.targets || [])];
    const DESCS = ['#hero .h-head > p', '.ia-title', '.ia-desc', '.ia-cat .ia-ct p', '.ia-cat .ia-cnt', '.ia-cat .ia-btn',   // [pa-1.6.5] bỏ nút Vote trên thẻ đề cử (.ni-vote) — hiện ngay, không mờ → rõ
      '.ftr .f-txt', '.ftr .btn-grn', '[data-blur-text]', ...(opts.descs || [])];
    const DUR = 1.33, STAG = .12;   // [pa-1.6.3] nhanh hơn 5% (1.4s → 1.33s)
    const items = [], descs = [];
    let svg = doc.getElementById('wy-gt-defs');
    if (!svg) { svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.id = 'wy-gt-defs'; svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('width', '0'); svg.setAttribute('height', '0'); svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; doc.body.appendChild(svg); }
    function split(el) {
      const sr = doc.createElement('span'); sr.className = 'wy-sr'; sr.textContent = el.textContent.replace(/\s+/g, ' ').trim();
      const vis = doc.createElement('span'); vis.className = 'gt-v'; vis.setAttribute('aria-hidden', 'true');
      const chars = [];
      const walk = (node, into) => {
        for (const n of [...node.childNodes]) {
          if (n.nodeType === 3) {
            n.textContent.split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) { into.appendChild(doc.createTextNode(' ')); return; }
              const w = doc.createElement('span'); w.className = 'gt-w';
              for (const ch of part) { const c = doc.createElement('span'); c.className = 'gt-c'; c.textContent = ch; w.appendChild(c); chars.push({ el: c }); }
              into.appendChild(w);
            });
          } else if (n.nodeType === 1 && n.tagName === 'BR') into.appendChild(doc.createElement('br'));
          else if (n.nodeType === 1) { const k = n.cloneNode(false); into.appendChild(k); walk(n, k); }
        }
      };
      walk(el, vis);
      el.textContent = ''; el.append(sr, vis);
      return chars;
    }
    function measure(it) {   // cỡ chữ (độ mờ goo tính theo nó) + độ trễ từng ký tự theo thứ tự đọc (trái → phải, dòng trên trước)
      it.p = -1; it.fs = parseFloat(getComputedStyle(it.el).fontSize) || 16;
      const n = it.chars.length; it.chars.forEach((c, i) => { c.d = n > 1 ? i / (n - 1) : 0; });
    }
    function render(it, v) {
      const p = Math.min(1, Math.max(0, v));
      if (Math.abs(p - it.p) < .002) return; it.p = p;
      const { el, chars, blur, fs } = it;
      if (p >= .999) { el.style.filter = ''; for (const c of chars) c.el.style.opacity = ''; return; }
      // [pa-1.6.3] độ mờ giảm 10% so với 1.6.2 · [pa-1.6.2] mờ hơn trước khi hiện: goo (nét lỏng dính nhau) + lớp blur mềm phủ ngoài (tới ~0.3× cỡ chữ) → giảm dần về 0 (ký tự không di chuyển)
      const k = Math.pow(1 - p, 1.4);
      el.style.filter = `url(#${it.id}) blur(${(fs * .27 * k).toFixed(2)}px)`;
      blur.setAttribute('stdDeviation', (fs * .252 * Math.pow(1 - p, 1.6) + .01).toFixed(2));
      for (const c of chars) {
        const q0 = Math.min(1, Math.max(0, (p - c.d * .4) / .45)), q = q0 * q0 * (3 - 2 * q0);
        c.el.style.opacity = q.toFixed(3);
      }
    }
    let raf = 0, last = 0;
    function loop(now) {
      raf = 0; const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; let busy = false;
      for (const it of items) { if (!it.play) continue; it.v = Math.min(1, it.v + dt / DUR); render(it, it.v); if (it.v >= 1) it.play = false; else busy = true; }
      if (busy) raf = requestAnimationFrame(loop);
    }
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };
    // hiện một lượt: sắp theo vị trí trên màn hình rồi trễ lần lượt (tiêu đề: lùi điểm bắt đầu; mờ → rõ: biến --bt-d = animation-delay)
    function reveal(list) {
      list.map((el) => ({ el, r: el.getBoundingClientRect() }))
        .sort((a, b) => (Math.abs(a.r.top - b.r.top) > 8 ? a.r.top - b.r.top : a.r.left - b.r.left))
        .forEach(({ el }, i) => {
          const d = i * STAG, it = el._wyGtItem;
          if (it) { if (it.v < 1) { if (it.v <= 0) it.v = -d / DUR; it.play = true; kick(); } }
          else { el.style.setProperty('--bt-d', d.toFixed(2) + 's'); el.classList.add('is-in'); }
        });
    }
    function hide(el) {
      const it = el._wyGtItem;
      if (it) { it.play = false; it.v = 0; render(it, 0); } else el.classList.remove('is-in');
    }
    const io = new IntersectionObserver((es) => {
      const enter = [];
      for (const e of es) { e.target._wyOn = e.isIntersecting; if (!open) continue; if (e.isIntersecting) enter.push(e.target); else hide(e.target); }
      if (enter.length) reveal(enter);
    }, { threshold: 0 });
    let n = 0;
    for (const sel of TITLES) {
      doc.querySelectorAll(sel).forEach((el) => {
        if (el._wyGt) return; el._wyGt = 1;
        const id = 'wy-gt-' + (n++);
        const f = doc.createElementNS('http://www.w3.org/2000/svg', 'filter'); f.id = id;
        for (const [k, v] of [['x', '-10%'], ['y', '-30%'], ['width', '120%'], ['height', '160%'], ['color-interpolation-filters', 'sRGB']]) f.setAttribute(k, v);
        const blur = doc.createElementNS(f.namespaceURI, 'feGaussianBlur'); blur.setAttribute('in', 'SourceGraphic'); blur.setAttribute('stdDeviation', '0');
        const cm = doc.createElementNS(f.namespaceURI, 'feColorMatrix'); cm.setAttribute('type', 'matrix'); cm.setAttribute('values', '1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 16 -6');
        f.append(blur, cm); svg.appendChild(f);
        el.classList.add('gt');
        const it = { el, id, blur, chars: split(el), p: -1, v: 0, play: false, fs: 16 };
        el._wyGtItem = it; items.push(it); measure(it); render(it, 0);
        io.observe(el);
      });
    }
    for (const sel of DESCS) {
      doc.querySelectorAll(sel).forEach((el) => {
        if (el._wyGt || el._wyBt) return; el._wyBt = 1;
        el.classList.add('wy-bt'); descs.push(el); io.observe(el);
      });
    }
    if (!items.length && !descs.length) return false;
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(() => items.forEach((it) => { measure(it); render(it, it.v); }));
    gate.then(() => { open = true; reveal([...items.map((it) => it.el), ...descs].filter((el) => el._wyOn)); });
    return true;
  }

  /* ============================================================ [HIỆU ỨNG] initHeroBubbles(opts) — bọt khí gooey ở đáy hero (pa-1.4.0)
     Cùng hiệu ứng với cover gooey của section 2 (#de-cu): vòng tròn → canvas 2D ẩn → shader "Gooey Glow" (gooeyGlowFx WebGPU / iaGL WebGL2,
     qua iaRenderer, cùng tham số IA_FX: viền xanh dương → quầng xanh lá, lòng trong suốt).
       • Dải "nền bọt": vài vòng lớn nằm sát mép dưới hero (một phần khuất dưới mép), phập phồng + dạt nhẹ.
       • Bọt khí: sinh ra từ dải nền (lúc đầu dính gooey vào vòng lớn) → tự bay lên, lắc ngang nhẹ, càng lên cao càng nhỏ dần và tăng tốc
         → biến mất (bé hơn độ mờ của shader thì tự tan) ở độ cao ngẫu nhiên → sinh lại ở đáy. Bọt đi gần nhau thì dính gooey rồi tách ra.
     Markup: JS tự chèn <div class="h-bub"><canvas></canvas></div> vào #hero (trên KV 3D, dưới chữ). CSS: pa-hero.css mục 9 (--hb-h: cao vùng bọt, --hb-pad: lề canvas).
     Dừng vẽ khi hero ra khỏi màn hình / tab ẩn. prefers-reduced-motion: 1 khung tĩnh. Không có WebGPU/WebGL2 → ẩn.
     opts: { sel: '#hero' | el: phần tử khối, count: số bọt bay ở khung 1440px (mặc định 14), layer: false → không vào lớp gooey chung GOO_LAYERS,
             [pa-1.8.3] size: { min, max, skew } cỡ bọt px ở 1440 (mặc định 22 / 68 / 1), shrinkVar: true → mỗi bọt nhỏ dần theo nhịp ngẫu nhiên riêng,
             [pa-1.8.4] free: 0→1 tỉ lệ bọt mọc rải dọc mép đáy, top: [a, b] độ cao bọt tan (tỉ lệ từ đỉnh vùng bọt, mặc định [.08, .5]), speed: × tốc độ bay }.
     init() tự gọi cho #hero; [pa-1.8.2] initFooter() gọi thêm cho footer.ft (CSS .ft > .h-bub trong pa-footer.css). Gọi lại không gắn trùng. */
  function initHeroBubbles(opts = {}) {
    const hero = opts.el || doc.querySelector(opts.sel || '#hero');
    if (!hero || hero._wyBub) return false;
    hero._wyBub = 1;
    const wrap = doc.createElement('div'); wrap.className = 'h-bub'; wrap.setAttribute('aria-hidden', 'true');
    const cvRef = { cv: doc.createElement('canvas') }; wrap.appendChild(cvRef.cv);
    const kvCv = hero.querySelector(':scope > .kv-cv'); if (kvCv) kvCv.after(wrap); else hero.prepend(wrap);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, ES = 0.6;
    const src = doc.createElement('canvas'), g2 = src.getContext('2d');
    let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    let W = 0, H = 0, PAD = 120, base = [], bubs = [], rend = null, fxP = IA_FX, sc = 1, nKeep = 0, blurCss0 = 21.6;
    // [pa-1.8.3] cỡ bọt lúc tách khỏi nền (px ở khung 1440): min + (max − min) · u^skew (u ngẫu nhiên 0→1; skew > 1 → nhiều bọt nhỏ, thỉnh thoảng bọt to).
    // Mặc định = đúng hero cũ (22 → 68, phân bố đều). opts.shrinkVar: mỗi bọt nhỏ dần theo nhịp riêng (có bọt teo nhanh, có bọt giữ cỡ tới gần lúc tan).
    const SZ = Object.assign({ min: 22, max: 68, skew: 1 }, opts.size);
    const TOP = opts.top || [.08, .5], SPEED = opts.speed || 1;   // [pa-1.8.4] độ cao bọt tan [từ, tới] · × tốc độ bay (mặc định = hero)
    /* [pa-1.5.4] VẬT LÝ như cover section 2 (initImpactCover): mỗi vòng có vận tốc + lực; quán tính cuộn (cuộn xuống → hất lên, cuộn lên → dìm xuống);
       cuộn xuống còn làm dải nền "bật" ra thêm bọt (tỉ lệ theo tốc độ cuộn) → bay lên, nhỏ dần rồi tan; rê chuột → vòng gần con trỏ bị đẩy ra (tách cụm)
       + viền lõm đúng chỗ chạm (viên bi CR), chuột rời → phồng lại, rung nhẹ một nhịp. */
    const dent = () => ({ dd: 0, dv: 0, dT: 0, da: 0, dw: .6 });
    function spawn(b, first, burst) {   // bọt mới: mọc từ một vòng nền, bay lên tới độ cao ngẫu nhiên rồi tan
      const host = burst && burst.host || base[Math.floor(rnd() * base.length)];
      // [pa-1.8.4] opts.free: tỉ lệ bọt mọc rải ngẫu nhiên dọc mép đáy (thay vì từ nóc vòng nền) — hero không truyền → không gọi rnd() thêm, giữ nguyên
      const fr = !burst && opts.free > 0 && rnd() < opts.free;
      b.x0 = host && !fr ? host.x + (rnd() - .5) * host.r * 1.1 : rnd() * W;
      b.r0 = (SZ.min + (SZ.max - SZ.min) * Math.pow(rnd(), SZ.skew)) * sc * (burst ? .75 : 1);
      b.y0 = host && !fr ? Math.min(H + b.r0 * .2, host.y - host.r * .55) : H + b.r0 * .3;   // tâm bắt đầu ở nóc vòng nền → nửa dưới dính gooey vào nền
      b.top = H * (TOP[0] + rnd() * (TOP[1] - TOP[0]));    // độ cao biến mất (tỉ lệ từ đỉnh vùng bọt; mặc định .08 → .5)
      b.v = (26 + rnd() * 34) * Math.max(.7, sc) * SPEED;  // tốc độ lên (px/s) lúc đầu
      b.sw = (8 + rnd() * 22) * sc; b.ph = rnd() * 6.283; b.w = .5 + rnd() * .9;
      b.p = first ? rnd() * .9 : 0;                         // tiến trình 0 → 1 (khung đầu: rải đều các độ cao)
      b.x = b.x0; b.y = b.y0 - (b.y0 - b.top) * b.p; b.vx = 0; b.vy = burst ? burst.vy : -b.v * .6;
      b.on = true; b.extra = !!burst; Object.assign(b, dent());
      // nhịp nhỏ dần: r = r0 · (e0 + (1 − e0) · (1 − p)^k) — hero: k .85, e0 .12 cố định (không gọi rnd() thêm → hero giữ nguyên chuỗi ngẫu nhiên cũ)
      if (opts.shrinkVar) { b.k = .4 + rnd() * 1.4; b.e0 = .05 + rnd() * .2; } else { b.k = .85; b.e0 = .12; }
    }
    function layout() {
      const cs = getComputedStyle(wrap), r = wrap.getBoundingClientRect();
      PAD = parseFloat(cs.getPropertyValue('--hb-pad')) || 120;
      W = r.width - 2 * PAD; H = r.height - PAD;           // vùng bọt thật (canvas tràn PAD trái / phải / dưới để vòng sát mép không bị san phẳng)
      if (W <= 0 || H <= 0) return;
      sc = Math.min(1.25, Math.max(.55, W / 1440));
      src.width = cvRef.cv.width = Math.max(2, Math.round((W + 2 * PAD) * ES)); src.height = cvRef.cv.height = Math.max(2, Math.round((H + PAD) * ES));
      // độ mờ của shader tính theo cạnh ngắn canvas → bù gooeySize để độ mờ (px CSS) bằng section 2 trên khung 1440×600 (3.6% × 600 = 21.6px), co theo bề ngang
      blurCss0 = 21.6 * Math.max(.7, Math.min(1, W / 1440)); blurUsed = 0;   // không có section 2 thì dùng số này; có thì paint() lấy độ mờ của section 2
      seed = 11;
      const nB = Math.max(4, Math.round(7 * W / 1440));
      base = Array.from({ length: nB }, (_, i) => {
        const r = (55 + rnd() * 65) * sc, hx = (i + .5 + (rnd() - .5) * .5) / nB * W;   // thưa hơn một chút → dải nền thành từng cụm, không liền một băng
        const hy = H + r * (.35 + rnd() * .35);
        return { hx, hy, x: hx, y: hy, vx: 0, vy: 0, r, ph: rnd() * 6.283, w: .25 + rnd() * .3, ...dent() };
      });
      nKeep = Math.max(6, Math.round((opts.count || 14) * W / 1440));
      bubs = Array.from({ length: nKeep * 3 }, (_, i) => { const b = {}; spawn(b, true); if (i >= nKeep) b.on = false; return b; });   // phần dư: bọt "bật" ra khi cuộn
    }
    /* ---- chuột: toạ độ theo vùng bọt (lớp .h-bub không nhận chuột → nghe trên #hero) ---- */
    const ms = { x: 0, y: 0, on: false, until: 0 };
    const at = (e) => { const r = wrap.getBoundingClientRect(); ms.x = e.clientX - r.left - PAD; ms.y = e.clientY - r.top; };
    hero.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') { at(e); ms.on = true; kick(); } }, { passive: true });
    hero.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') ms.on = false; });
    hero.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') { at(e); ms.until = performance.now() + 700; } }, { passive: true });
    let lastSY = scrollY, burst = 0;
    function poke(b, hover, HR, CR, kPush, maxDent) {   // lực đẩy + vết lõm do con trỏ (giống section 2)
      b.dT = 0; if (!hover) return [0, 0];
      const dx = b.x - ms.x, dy = b.y - ms.y, d = Math.max(1, Math.hypot(dx, dy)), R = HR + b.r * .5; let ax = 0, ay = 0;
      if (d < R) { const u = 1 - d / R, f = kPush * u * u / d; ax = dx * f; ay = dy * f; }
      if (d > b.r * .55) { const pen = b.r + CR - d; if (pen > 0) { b.dT = Math.min(pen * .9, b.r * maxDent); b.da = Math.atan2(-dy, -dx); b.dw = Math.min(1.2, Math.max(.32, Math.asin(Math.min(.95, CR / Math.max(d, CR + 1))) * 1.25)); } }
      return [ax, ay];
    }
    const dentStep = (b, dt) => { b.dv += ((b.dT - b.dd) * 220 - b.dv * 17) * dt; b.dd = Math.max(-.06 * b.r, Math.min(.45 * b.r, b.dd + b.dv * dt)); };
    function step(dt, t) {
      const dS = scrollY - lastSY; lastSY = scrollY;
      const hover = ms.on || performance.now() < ms.until, HR = 150 * sc, CR = 60 * sc, damp = Math.exp(-2.6 * dt);
      // dải nền: lò xo về chỗ (có phập phồng), cuộn → bật lên / dìm xuống rồi về, chuột đẩy + lõm
      for (const c of base) {
        const hx = c.hx + Math.sin(t * c.w + c.ph) * 14 * sc, hy = c.hy + Math.sin(t * c.w * 1.3 + c.ph * 2) * 8 * sc;
        const [px, py] = poke(c, hover, HR, CR, 1100, .3);
        c.vx = (c.vx + ((hx - c.x) * 6 + px) * dt) * damp; c.vy = (c.vy + ((hy - c.y) * 6 + py) * dt) * damp - dS * .9;
        c.x += c.vx * dt; c.y += c.vy * dt; dentStep(c, dt);
      }
      // cuộn xuống → dải nền "bật" bọt ra (càng nhanh càng nhiều), bọt mang sẵn vận tốc lên
      if (dS > 0 && base.length) {
        burst += dS * .045;
        while (burst >= 1) {
          burst -= 1; const b = bubs.find((q) => !q.on); if (!b) { burst = 0; break; }
          const host = base[Math.floor(rnd() * base.length)];
          spawn(b, false, { host, vy: -Math.min(700, 140 + dS * 7) });
        }
      } else burst = Math.max(0, burst - dt);
      for (const b of bubs) {
        if (!b.on) continue;
        const span = Math.max(1, b.y0 - b.top);
        b.p = Math.max(b.p, Math.min(1, (b.y0 - b.y) / span));
        b.r = b.r0 * (b.e0 + (1 - b.e0) * Math.pow(1 - b.p, b.k)) * Math.min(1, .55 + b.p * 6);   // nở ra khi vừa tách khỏi nền, rồi nhỏ dần → tan
        const vt = b.v * (.7 + 1.1 * b.p) * (1 + b.p);                                    // nổi lên, nhanh dần khi lên cao
        const xs = b.x0 + Math.sin(t * b.w + b.ph) * b.sw * Math.min(1, b.p * 2.5);
        const [px, py] = poke(b, hover, HR, CR, 1500, .38);
        b.vx = (b.vx + ((xs - b.x) * 1.6 + px) * dt) * damp;
        b.vy += ((-vt - b.vy) * 1.8 + py) * dt; b.vy -= dS * (1 + .5 * (1 - b.r0 / (SZ.max * sc)));   // quán tính cuộn: cuộn xuống → hất lên
        const sp = Math.hypot(b.vx, b.vy); if (sp > 900) { b.vx *= 900 / sp; b.vy *= 900 / sp; }
        b.x += b.vx * dt; b.y += b.vy * dt; dentStep(b, dt);
        if (b.p >= 1 || b.y < -b.r0 || b.x < -PAD || b.x > W + PAD) { if (b.extra) b.on = false; else spawn(b, false); }
      }
    }
    function shapes(t) {   // giọt của hero (toạ độ vùng bọt) — dùng để vẽ ở đây và ở canvas section 2 (lớp gooey chung, pa-1.6.0)
      const out = [];
      for (const c of base) { const r = c.r * (1 + .05 * Math.sin(t * c.w * 1.7 + c.ph)); out.push({ x: c.x, y: c.y, rx: r, ry: r, dd: c.dd, da: c.da, dw: c.dw }); }
      for (const b of bubs) if (b.on) { const r = b.r ?? b.r0; if (r > .5) out.push({ x: b.x, y: b.y, rx: r, ry: r, dd: b.dd, da: b.da, dw: b.dw }); }
      return out;
    }
    const origin = () => { const r = wrap.getBoundingClientRect(); return { x: r.left + PAD, y: r.top }; };
    let blurUsed = 0;
    function paint(t) {
      // [pa-1.6.0] cùng độ mờ shader (px CSS) với cover section 2 → viền giọt khớp nhau ở ranh giới 2 khối
      const bp = gooBlurPx() || blurCss0;
      if (Math.abs(bp - blurUsed) > .05) { blurUsed = bp; fxP = Object.assign({}, IA_FX, { gooeySize: bp * ES / (.01 * Math.min(src.width, src.height)) }); }
      g2.setTransform(1, 0, 0, 1, 0, 0); g2.clearRect(0, 0, src.width, src.height); g2.fillStyle = '#fff'; g2.beginPath();
      for (const s of shapes(t)) gooShape(g2, (s.x + PAD) * ES, s.y * ES, s.rx * ES, s.ry * ES, s.dd * ES, s.da, s.dw);
      gooPaintOthers(layer, g2, origin(), PAD, 0, ES, src.width, src.height);   // vòng của section 2 vắt lên hero
      g2.fill();
      rend.draw(src, fxP);
    }
    const layer = { key: 'hero', alive: () => !!rend && W > 0, origin, shapes: () => shapes(t) };
    if (opts.layer !== false) GOO_LAYERS.push(layer);   // layer: false (footer) → khối khác không vẽ giọt của khối này
    let raf = 0, last = 0, t = 0, vis = false;
    function loop(now) {
      raf = 0; if (!vis || doc.hidden || !rend || W <= 0) return;
      if (now - last >= MIN_FRAME_MS) {   // [pa-1.7.0] ≤ ~60fps: màn 120/144Hz không vẽ gấp đôi (xem MIN_FRAME_MS)
        const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; t += dt;
        step(dt, t); paint(t);
      }
      raf = requestAnimationFrame(loop);
    }
    function kick() {
      if (!rend || W <= 0) return;
      if (reduce) { paint(0); return; }
      if (!raf && vis && !doc.hidden) { last = performance.now(); lastSY = scrollY; raf = requestAnimationFrame(loop); }
    }
    layout();
    new ResizeObserver(() => { layout(); if (reduce && rend && W > 0) paint(0); }).observe(wrap);
    new IntersectionObserver((es) => { vis = es[0].isIntersecting; kick(); }, { rootMargin: '60px 0px' }).observe(hero);
    doc.addEventListener('visibilitychange', kick);
    iaRenderer(cvRef).then((r) => {
      rend = r;
      if (!rend) { wrap.style.display = 'none'; console.warn('[hero-bubbles] không có WebGPU/WebGL2 → ẩn bọt khí'); return; }
      kick();
    });
    return true;
  }

  /* ============================================================ [HIỆU ỨNG] KV HERO "INCUBATOR" (pa-1.0.0)
     Object 3D lấy từ dự án weyoung-incubator/ (WeYoung Studio, cảnh "02 / Incubator", preset weyoung-incubator-scene-3.json):
     bình cầu kính lơ lửng nghiêng chéo, logo phát sáng có dòng màu bên trong, nước + bọt khí, 5 biểu tượng, ngàm sau + bơm, 4 khớp năng lượng
     + ống có xung chạy, 2 ống hồi, 2 monitor số liệu, quầng sáng (bloom) chỉ trên logo.
     • buildIncubatorKV: CHÉP NGUYÊN logic các module src/state.js · appearance.js · materials.js · world.js · logo-geometry.js ·
       incubator/{state,logo-fluid,logo-optics,vessel,specimen,hardware,mount,conduits,monitors,scene,effects}.js — chỉ đổi import thành biến cục bộ.
       Editor dùng lại ui.js + OrbitControls cho các control tại chỗ trên home; Preset 3 được áp trực tiếp bằng giá trị: khối "PRESET 3".
     • Addon three r170 (thư viện bên thứ ba, KHÔNG gói vào file): nạp từ CDN bằng import() — cần <script type="importmap"> trỏ "three" về ĐÚNG
       link three.js đang dùng (xem <head> pa-index.html). Danh sách file: KV_ADDONS.
     • initHeroKV: canvas .lab-cv phủ hero (CSS sẵn có), khung hình (vị trí/cỡ KV) theo KV_FRAME, dừng vẽ khi hero ngoài màn hình / tab ẩn / mở modal,
       prefers-reduced-motion: vẽ 1 khung tĩnh. Không có CTA. [pa-1.2.0] thêm: KV nghiêng theo chuột, tự xoay qua lại, nền gradient, chỉnh hình dây dẫn. */
  // [pa-1.7.0] OrbitControls KHÔNG còn nạp lúc đầu — chỉ bảng chỉnh KV dùng, nạp khi bấm "Chỉnh KV 3D" (xem loadEditor trong initHeroKV)
  const KV_ADDONS = ['geometries/RoundedBoxGeometry.js', 'loaders/SVGLoader.js', 'environments/RoomEnvironment.js', 'postprocessing/EffectComposer.js',
    'postprocessing/RenderPass.js', 'postprocessing/UnrealBloomPass.js', 'postprocessing/ShaderPass.js', 'postprocessing/OutputPass.js'];
  async function loadKVAddons(base) {
    const m = await Promise.all(KV_ADDONS.map((p) => import(base + p)));
    return { RoundedBoxGeometry: m[0].RoundedBoxGeometry, SVGLoader: m[1].SVGLoader, RoomEnvironment: m[2].RoomEnvironment, EffectComposer: m[3].EffectComposer,
      RenderPass: m[4].RenderPass, UnrealBloomPass: m[5].UnrealBloomPass, ShaderPass: m[6].ShaderPass, OutputPass: m[7].OutputPass };
  }
  /* khung KV trong hero: tâm cụm (tỉ lệ bề ngang / dọc của hero) + thu phóng so với khung preset. land = màn ngang, port = màn dọc. */
  const KV_FRAME = { land: { x: .63, y: .53, zoom: .86 }, port: { x: .5, y: .57, zoom: 1 } };
  /* [pa-1.5.3] khung KV desktop theo breakpoint (xem refit() trong initHeroKV): mode = kiểu vừa 8 cột; dx / dy = dời (% bề ngang / bề cao hero), zoom = × */
  const KV_FIT = { mode: 'Vừa bề ngang 8 cột (như demo)',
    // [pa-1.8.5] mặc định = "weyoung-incubator-scene (14).json" (tab Camera → "Khung KV theo breakpoint"). Bản trước (pa-1.5.3, đo theo ảnh demo hero):
    // 1920 (−5.2, −12.3, .88) · 1440 (−7.7, −11.4, .82) · 1280 (−2.8, −10.3, .9)
    // [pa-1.9.11] 1920 / 1280 / mobile = bản chỉnh người dùng lưu 04/12/2026 15:08 (trước: 1920 (−4, −6.5, 1.02) · 1280 (−4, −7.5, 1.05) · mobile (0, 0, 1))
    1920: { dx: -3, dy: -6.5, zoom: 1.1 }, 1440: { dx: -6, dy: -4.5, zoom: 1.19 }, 1280: { dx: -5, dy: -5, zoom: 1.14 },
    // [pa-1.9.0] điện thoại (bề ngang màn ≤ 760): dời / phóng CỘNG THÊM vào khung KV_FRAME (port / land theo tỉ lệ hero). (0, 0, 1) = như trước pa-1.9.0
    mobile: { dx: 0, dy: 11.5, zoom: .57 } };

  async function buildIncubatorKV(T, A, renderer, o = {}) {
    /* ---- src/state.js ---- */
    const state = { running: true, energy: .65, time: 0, pulse: 0, speed: 1, conveyorSpeed: .32, conveyorDistance: 0, bubbleSpeed: 1, bubbleSize: 1, bubbleCount: 150,
      flowSpeed: 1, moleculeSpeed: 1, liquidLevel: 2.22, waveAmplitude: .055, waveSpeed: 1, liquidFresnel: .16, liquidFoam: .25 };
    function tick(dt) {
      if (!state.running) return;
      const step = dt * state.speed;
      state.time += step * (.35 + state.energy * 1.3);
      if (typeof state.logoFlowTime === 'number') state.logoFlowTime += step * (.35 + state.energy * 1.3) * state.logoFlowSpeed;
      state.conveyorDistance += step * state.conveyorSpeed;
      state.pulse = Math.max(0, state.pulse - step * .6);
    }
    /* ---- src/appearance.js ---- */
    const P = { background: '#e8e8e8', floor: '#ffffff', green: '#0ce45b', blue: '#6979f2', silver: '#e3e3e3', dark: '#212121', porcelain: '#dfd8de', chrome: '#dfe3e8',
      glass: '#c4c4c4', glassEdge: '#4d575f', liquidTop: '#0ce45b', liquidMid: '#0ce45b', liquidBottom: '#0ce45b', eye: '#35ff80', dna: '#ffffff', soil: '#30251f' };
    const L = { exposure: .6, environmentIntensity: .95, environmentRotation: -119, softboxMultiplier: .55, sunIntensity: 8.8, sunAzimuth: -40, sunElevation: 43,
      hemisphereIntensity: 1.78, hemisphereGround: '#d4e3fe' };
    const vesselFinish = { roughness: .12, transmission: 1, thickness: 1.35, ior: 1.14, envMapIntensity: 4.75, clearcoat: 1 };
    /* ---- src/materials.js ---- */
    const enamel = (color) => new T.MeshPhysicalMaterial({ color, metalness: 0, roughness: .22, clearcoat: 1, clearcoatRoughness: .12, envMapIntensity: 1.3 });
    const M = {
      chrome: new T.MeshStandardMaterial({ color: P.chrome, metalness: 1, roughness: .16, envMapIntensity: 2 }),
      dark: new T.MeshStandardMaterial({ color: P.dark, metalness: .25, roughness: .24 }),
      white: new T.MeshStandardMaterial({ color: '#f4f5f6', roughness: .38, metalness: .02 }),
      glass: new T.MeshPhysicalMaterial({ color: P.glass, metalness: 0, ...vesselFinish, side: T.FrontSide }),
      blue: enamel(P.blue), green: enamel(P.green), porcelain: enamel(P.porcelain),
      dna: new T.MeshStandardMaterial({ color: P.dna, roughness: .25, metalness: 0 }),
      glow: new T.MeshBasicMaterial({ color: P.eye, toneMapped: false }),
      soil: new T.MeshStandardMaterial({ color: P.soil, roughness: 1 }),
    };
    M.glass.name = 'Shared laboratory glass'; M.vessel = M.glass;
    function mesh(geometry, material, parent, position = [0, 0, 0]) { const m = new T.Mesh(geometry, material); m.position.set(...position); m.castShadow = !material.transmission; m.receiveShadow = true; parent.add(m); return m; }
    const sphere = (parent, pos, r, mat = M.glass) => mesh(new T.SphereGeometry(r, 20, 14), mat, parent, pos);
    const cylinderBase = (parent, pos, r, h, mat = M.chrome, r2 = r, segments = 24) => mesh(new T.CylinderGeometry(r, r2, h, segments), mat, parent, pos);
    const torus = (parent, pos, r, t, mat = M.chrome) => mesh(new T.TorusGeometry(r, t, 8, 64), mat, parent, pos);
    function rod(parent, a, b, r = .025, mat = M.chrome) {
      const av = new T.Vector3(...a), bv = new T.Vector3(...b);
      const m = cylinderBase(parent, av.clone().add(bv).multiplyScalar(.5).toArray(), r, av.distanceTo(bv), mat);
      m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), bv.sub(av).normalize()); return m;
    }
    /* ---- incubator/hardware.js (trụ 64 cạnh cho cận cảnh) ---- */
    const cylinder = (parent, position, radius, height, material = M.chrome, bottomRadius = radius) => cylinderBase(parent, position, radius, height, material, bottomRadius, 64);
    /* ---- incubator/logo-fluid.js ---- */
    const fluidDefaults = { logoFlowSpeed: .55, logoFlowScale: 1, logoFlowBlend: 1, logoFlowSoftness: .6, logoFlowDepth: .75, logoFlowGreen: P.green, logoFlowBlue: '#17476a' };
    function createFluidUniforms() {
      const uniforms = { uFluidTime: { value: 0 }, uFluidScale: { value: 1 }, uFluidBlend: { value: 1 }, uFluidSoftness: { value: .6 }, uFluidDepth: { value: .75 },
        uFluidGreen: { value: new T.Color(fluidDefaults.logoFlowGreen) }, uFluidBlue: { value: new T.Color(fluidDefaults.logoFlowBlue) } };
      return { uniforms, update(s) {
        uniforms.uFluidTime.value = s.logoFlowTime; uniforms.uFluidScale.value = s.logoFlowScale; uniforms.uFluidBlend.value = s.logoFlowBlend;
        uniforms.uFluidSoftness.value = s.logoFlowSoftness; uniforms.uFluidDepth.value = s.logoFlowDepth;
        uniforms.uFluidGreen.value.set(s.logoFlowGreen); uniforms.uFluidBlue.value.set(s.logoFlowBlue);
      } };
    }
    const fluidGLSL = `
  uniform float uFluidTime,uFluidScale,uFluidBlend,uFluidSoftness,uFluidDepth;
  uniform vec3 uFluidGreen,uFluidBlue;
  float fluidHash(vec3 p){
    p=fract(p*.3183099+vec3(.17,.31,.49));p*=17.;
    return fract(p.x*p.y*p.z*(p.x+p.y+p.z));
  }
  float fluidNoise(vec3 p){
    vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(fluidHash(i),fluidHash(i+vec3(1,0,0)),f.x),
      mix(fluidHash(i+vec3(0,1,0)),fluidHash(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(fluidHash(i+vec3(0,0,1)),fluidHash(i+vec3(1,0,1)),f.x),
      mix(fluidHash(i+vec3(0,1,1)),fluidHash(i+vec3(1,1,1)),f.x),f.y),f.z);
  }
  vec3 fluidLayer(vec3 p){
    float t=uFluidTime;
    p*=uFluidScale*.74;
    vec3 warp=vec3(sin(p.y*1.2+t*.36),sin(p.x*.85-p.z*.7-t*.27),cos(p.x*.7+p.y*.8+t*.23));
    p+=warp*.6;
    float eddy=fluidNoise(p*.85+vec3(t*.11,-t*.08,t*.065));
    float swell=sin(p.y*1.2+p.x*.55-t*.38+(eddy-.5)*3.1)*.5+.5;
    float blend=smoothstep(.5-uFluidSoftness*.42,.5+uFluidSoftness*.42,swell);
    vec3 deep=mix(uFluidBlue*.42,uFluidBlue,eddy*.7+.3);
    vec3 bright=mix(uFluidGreen*.6,uFluidGreen,fluidNoise(p*.65-vec3(t*.07,0,t*.09)));
    return mix(deep,bright,blend);
  }
  vec3 fluidVolume(vec3 p,vec3 viewDirection){
    vec3 integrated=vec3(0.);
    for(int layer=0;layer<4;layer++){
      float depth=(float(layer)+.5)*.25*uFluidDepth;
      integrated+=fluidLayer(p-viewDirection*depth)*.25;
    }
    return integrated;
  }
`;
    /* ---- incubator/state.js ---- */
    const chamber = { radius: 2.85, innerRadius: 2.77, center: [0, 0, 0], maxBubbles: 240 };
    Object.assign(state, { running: true, energy: .65, liquidLevel: 1.85, waveAmplitude: .035, waveSpeed: 1, bubbleCount: 180, bubbleSize: 1, bubbleSpeed: .8,
      liquidFresnel: .16, liquidFoam: .18, logoFloat: .1, logoSwing: .12, monitorBrightness: 1, alertThreshold: .85, rigTilt: -18, rigPitch: 8,
      logoGlow: 2.8, logoScatter: 1.1, logoDensity: 2.3, logoPearl: .65, bloomStrength: .4, bloomRadius: .55, bloomThreshold: 1.8, ...fluidDefaults, logoFlowTime: 0 });

    /* ---- src/world.js (cảnh lơ lửng: không sàn, không lưới, không bục) ---- */
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
    // [pa-1.7.0] bóng đổ KHÔNG tự vẽ lại ở mọi lần render: mỗi khung có 2 lượt vẽ cảnh (quầng sáng + chính) → trước đây vẽ bản đồ bóng 2048² HAI lần / khung.
    // Nay render() bật needsUpdate đúng 1 lần, trước lượt chính (xem render() ở cuối buildIncubatorKV).
    renderer.shadowMap.autoUpdate = false;
    renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = L.exposure;
    const scene = new T.Scene();
    scene.background = new T.Color(P.background); scene.fog = new T.Fog(P.background, 40, 120);
    { const pmrem = new T.PMREMGenerator(renderer), room = new A.RoomEnvironment();
      room.traverse((obj) => { if (obj.material?.isMeshBasicMaterial) obj.material.color.multiplyScalar(L.softboxMultiplier); });
      const env = pmrem.fromScene(room, .04); scene.environment = env.texture; scene.environmentIntensity = L.environmentIntensity;
      scene.environmentRotation.y = T.MathUtils.degToRad(L.environmentRotation); room.dispose(); pmrem.dispose(); }
    const hemisphere = new T.HemisphereLight('#ffffff', L.hemisphereGround, L.hemisphereIntensity); scene.add(hemisphere);
    const key = new T.DirectionalLight('#ffffff', L.sunIntensity);
    { const az = T.MathUtils.degToRad(L.sunAzimuth), el = T.MathUtils.degToRad(L.sunElevation); key.position.set(20 * Math.cos(el) * Math.sin(az), 20 * Math.sin(el), 20 * Math.cos(el) * Math.cos(az)); }
    key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, far: 45 });
    key.shadow.bias = -.0004; key.shadow.normalBias = .035; key.shadow.radius = 3.5; scene.add(key);

    /* ---- src/logo-geometry.js (SVG gốc là nguồn duy nhất của hình bóng, kể cả 2 lỗ mắt) ---- */
    async function loadLogoGeometry({ center = false } = {}) {
      const response = await fetch(o.svg || 'assets/kv/logo.svg');
      if (!response.ok) throw Error('Không tải được logo SVG');
      const data = new A.SVGLoader().parse(await response.text());
      const shapes = data.paths.flatMap((path) => A.SVGLoader.createShapes(path));
      const geometry = new T.ExtrudeGeometry(shapes, { depth: 13, bevelEnabled: true, bevelThickness: 2.2, bevelSize: 1.6, bevelSegments: 5, steps: 1, curveSegments: 16 });
      geometry.scale(.066, .066, .066); geometry.rotateX(Math.PI); geometry.translate(-2.805, 3.55, .42);
      if (center) geometry.center();
      geometry.computeVertexNormals();
      return { geometry, shapes };
    }

    /* ---- incubator/logo-optics.js (trường độ dày từ hình bóng SVG + tán xạ dưới bề mặt + phát quang) ---- */
    function thicknessField(geometry) {
      geometry.computeBoundingBox(); const bounds = geometry.boundingBox;
      const size = 256, canvas = doc.createElement('canvas'); canvas.width = size; canvas.height = size;
      const ctx = canvas.getContext('2d', { willReadFrequently: true }); ctx.fillStyle = '#fff';
      const position = geometry.attributes.position, index = geometry.index;
      const sx = bounds.max.x - bounds.min.x, sy = bounds.max.y - bounds.min.y;
      const count = index ? index.count : position.count;
      for (let i = 0; i < count; i += 3) {
        ctx.beginPath();
        for (let j = 0; j < 3; j++) {
          const n = index ? index.getX(i + j) : i + j;
          const x = (position.getX(n) - bounds.min.x) / sx * (size - 4) + 2, y = (1 - (position.getY(n) - bounds.min.y) / sy) * (size - 4) + 2;
          if (j === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath(); ctx.fill();
      }
      const pixels = ctx.getImageData(0, 0, size, size).data, dist = new Float32Array(size * size);
      for (let i = 0; i < dist.length; i++) dist[i] = pixels[i * 4 + 3] > 127 ? size : 0;
      for (let y = 1; y < size - 1; y++) for (let x = 1; x < size - 1; x++) { const i = y * size + x; dist[i] = Math.min(dist[i], dist[i - 1] + 1, dist[i - size] + 1, dist[i - size - 1] + 1.414, dist[i - size + 1] + 1.414); }
      for (let y = size - 2; y > 0; y--) for (let x = size - 2; x > 0; x--) { const i = y * size + x; dist[i] = Math.min(dist[i], dist[i + 1] + 1, dist[i + size] + 1, dist[i + size + 1] + 1.414, dist[i + size - 1] + 1.414); }
      const data = new Uint8Array(size * size);
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) data[y * size + x] = Math.round(Math.min(1, dist[(size - 1 - y) * size + x] / 24) * 255);
      const texture = new T.DataTexture(data, size, size, T.RedFormat); texture.minFilter = T.LinearFilter; texture.magFilter = T.LinearFilter; texture.needsUpdate = true;
      return { texture, min: new T.Vector2(bounds.min.x, bounds.min.y), size: new T.Vector2(sx, sy), resolution: size };
    }
    function createLogoOptics(geometry) {
      const field = thicknessField(geometry), fluid = createFluidUniforms();
      const uniforms = { uThickness: { value: field.texture }, uMapMin: { value: field.min }, uMapSize: { value: field.size }, uGreen: { value: M.green.color }, uBlue: { value: M.blue.color },
        uGlow: { value: 2.8 }, uScatter: { value: 1.1 }, uDensity: { value: 2.3 }, uPearl: { value: .65 }, uPulse: { value: 0 }, uTime: { value: 0 }, ...fluid.uniforms };
      const material = new T.MeshPhysicalMaterial({ color: '#ffffff', roughness: .17, metalness: 0, clearcoat: .5, clearcoatRoughness: .14, ior: 1.36, envMapIntensity: .35, specularIntensity: .32 });
      material.name = 'Logo · subsurface glow green/blue';
      material.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, uniforms);
        shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      varying vec3 vSpecimen,vSpecimenView;`)
          .replace('#include <begin_vertex>', `#include <begin_vertex>
        vSpecimen=position;
        vec3 worldView=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
        vSpecimenView=vec3(dot(worldView,normalize(modelMatrix[0].xyz)),dot(worldView,normalize(modelMatrix[1].xyz)),dot(worldView,normalize(modelMatrix[2].xyz)));`);
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vSpecimen,vSpecimenView;
      uniform sampler2D uThickness;
      uniform vec2 uMapMin,uMapSize;
      uniform vec3 uGreen,uBlue;
      uniform float uGlow,uScatter,uDensity,uPearl,uPulse,uTime;
      ${fluidGLSL}`)
          .replace('#include <color_fragment>', `#include <color_fragment>
        vec2 fieldUV=(vSpecimen.xy-uMapMin)/uMapSize;
        fieldUV=fieldUV*(252./256.)+vec2(2./256.);
        float thickness=texture2D(uThickness,fieldUV).r;
        float gradient=smoothstep(-2.4,2.4,vSpecimen.x);
        vec3 brandColor=mix(uGreen,uBlue,gradient);
        vec3 insideColor=fluidVolume(vSpecimen,normalize(vSpecimenView));
        brandColor=mix(brandColor,insideColor,uFluidBlend);
        diffuseColor.rgb=brandColor*(.025+.075*thickness);`)
          .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float viewCos=abs(dot(normal,normalize(vViewPosition)));
        float rim=pow(1.-viewCos,2.25);
        float through=exp(-thickness*uDensity*2.25);
        float flow=sin(vSpecimen.x*1.45+vSpecimen.y*2.65+rim*4.5+sin(vSpecimen.y*3.1)*.4);
        float pearlBlend=clamp(gradient+flow*uPearl*.32,0.,1.);
        vec3 glowColor=mix(uGreen,uBlue,pearlBlend);
        glowColor=mix(glowColor,mix(insideColor,vec3(.66,.9,.85),.2),uFluidBlend*.7);
        float innerLight=.035+uScatter*(through*1.5+rim*.85);
        totalEmissiveRadiance+=glowColor*uGlow*innerLight*(1.+uPulse*.4);
        totalEmissiveRadiance+=insideColor*uFluidBlend*(.28+uGlow*.35)*(1.-rim*.65);`)
          .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        #if NUM_DIR_LIGHTS > 0
          vec3 scatteringHalf=normalize(directionalLights[0].direction+normal*.18);
          float backlight=pow(saturate(dot(normalize(vViewPosition),-scatteringHalf)),2.5);
          reflectedLight.directDiffuse+=brandColor*directionalLights[0].color*
            (backlight+.12)*exp(-thickness*uDensity)*uScatter*.32;
        #endif`);
      };
      material.customProgramCacheKey = () => 'weyoung-subsurface-fluid-v2';
      return { material, uniforms, field, fluid, update(s) {
        fluid.update(s);
        for (const [u, k] of [['uGlow', 'logoGlow'], ['uScatter', 'logoScatter'], ['uDensity', 'logoDensity'], ['uPearl', 'logoPearl'], ['uPulse', 'pulse'], ['uTime', 'time']]) uniforms[u].value = s[k];
      } };
    }

    /* ---- incubator/vessel.js (vỏ kính chung, mặt nước luôn theo trọng lực, bọt khí trong phần ngập) ---- */
    function createWater(root, s) {
      const r = chamber.innerRadius;
      const uniforms = { uTime: { value: 0 }, uEnergy: { value: s.energy }, uPulse: { value: 0 }, uLevel: { value: s.liquidLevel }, uWave: { value: s.waveAmplitude }, uWaveSpeed: { value: 1 },
        uFresnel: { value: .16 }, uFoam: { value: .18 }, uTop: { value: new T.Color(P.green) }, uMid: { value: new T.Color(P.green) }, uBottom: { value: new T.Color(P.green) } };
      const material = new T.MeshPhysicalMaterial({ color: P.green, roughness: .12, metalness: 0, transparent: true, opacity: .085, depthWrite: false, side: T.FrontSide, clearcoat: .25, envMapIntensity: 1.1 });
      material.name = 'Green nutrient water';
      const water = mesh(new T.SphereGeometry(r, 80, 48), material, root); water.castShadow = false; water.renderOrder = 3;
      const topMaterial = material.clone(); topMaterial.opacity = .18; topMaterial.side = T.DoubleSide;
      const surface = mesh(new T.CircleGeometry(1, 96), topMaterial, root); surface.geometry.rotateX(-Math.PI / 2); surface.castShadow = false; surface.renderOrder = 4;
      const meniscusMaterial = new T.MeshPhysicalMaterial({ color: P.green, roughness: .1, metalness: .05, transparent: true, opacity: .5, depthWrite: false, clearcoat: 1 });
      const meniscus = torus(root, [0, s.liquidLevel, 0], 1, .017, meniscusMaterial); meniscus.rotation.x = -Math.PI / 2; meniscus.renderOrder = 4; meniscus.castShadow = false;
      function shader(mat, isTop = false) {
        mat.onBeforeCompile = (sh) => {
          Object.assign(sh.uniforms, uniforms);
          sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
        uniform float uTime,uLevel,uWave,uWaveSpeed; varying vec3 vWater;`)
            .replace('#include <begin_vertex>', `#include <begin_vertex>
          vWater=position;
          float wave=(sin(position.x*2.8+uTime*uWaveSpeed)+sin(position.z*3.6-uTime*.8*uWaveSpeed)*.4)*uWave;
          transformed.y+=wave*${isTop ? '1.' : 'smoothstep(uLevel-.3,uLevel,position.y)'};`);
          sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        uniform vec3 uTop,uMid,uBottom; uniform float uLevel,uFresnel,uFoam; varying vec3 vWater;`)
            .replace('#include <color_fragment>', `#include <color_fragment>
          float depth=clamp((uLevel-vWater.y)/(uLevel+2.77),0.,1.);
          diffuseColor.rgb=${isTop ? 'uTop' : 'mix(uMid,uBottom,depth)'};
          diffuseColor.a*=1.+uFresnel*.4${isTop ? '+uFoam*.25' : ''};`);
        };
        mat.customProgramCacheKey = () => `incubator-water-${isTop ? 'surface' : 'volume'}-v1`;
      }
      shader(material); shader(topMaterial, true);
      let previousLevel = null;
      function update(st) {
        for (const [u, k] of [['uTime', 'time'], ['uLevel', 'liquidLevel'], ['uWave', 'waveAmplitude'], ['uWaveSpeed', 'waveSpeed'], ['uEnergy', 'energy'], ['uPulse', 'pulse'], ['uFresnel', 'liquidFresnel'], ['uFoam', 'liquidFoam']]) uniforms[u].value = st[k];
        const level = T.MathUtils.clamp(st.liquidLevel, -r + .05, r - .05);
        if (level !== previousLevel) {
          previousLevel = level;
          const theta = Math.acos(level / r), radius = Math.sqrt(r * r - level * level);
          water.geometry.dispose(); water.geometry = new T.SphereGeometry(r, 80, 48, 0, Math.PI * 2, theta, Math.PI - theta);
          surface.position.y = level; surface.scale.set(radius, 1, radius);
          meniscus.position.y = level; meniscus.scale.set(radius, radius, 1);
        }
        meniscusMaterial.color.copy(uniforms.uTop.value);
      }
      return { uniforms, water, surface, meniscus, update };
    }
    function createBubbles(root) {
      const material = new T.MeshPhysicalMaterial({ color: '#e4fff5', roughness: .055, metalness: .28, clearcoat: 1, envMapIntensity: 2.6 });
      const bubbles = new T.InstancedMesh(new T.SphereGeometry(1, 12, 8), material, chamber.maxBubbles);
      bubbles.name = 'Nutrient bubbles'; bubbles.instanceMatrix.setUsage(T.DynamicDrawUsage); bubbles.frustumCulled = false; root.add(bubbles);
      let seed = 42531; const random = () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; };
      const seeds = Array.from({ length: chamber.maxBubbles }, () => { const a = random() * Math.PI * 2, r = Math.sqrt(random()) * 2.45; return { x: Math.cos(a) * r, z: Math.sin(a) * r, phase: random(), speed: .2 + random() * .4, size: .012 + random() ** 2 * .031 }; });
      const dummy = new T.Object3D();
      return { bubbles, update(st) {
        seeds.forEach((b, i) => {
          const x = b.x + Math.sin(st.time * .5 + b.phase * 13) * .035, z = b.z;
          const half = Math.sqrt(chamber.innerRadius ** 2 - x * x - z * z) - .07;
          const top = Math.min(half, st.liquidLevel - .06), length = top + half;
          const y = -half + ((b.phase * length + st.time * b.speed * st.bubbleSpeed) % Math.max(.001, length));
          dummy.position.set(x, y, z);
          dummy.scale.setScalar(i < st.bubbleCount && length > .1 ? b.size * st.bubbleSize : 0);
          dummy.updateMatrix(); bubbles.setMatrixAt(i, dummy.matrix);
        });
        bubbles.instanceMatrix.needsUpdate = true;
      } };
    }
    function createVessel(parent, s) {
      const root = new T.Group(); root.name = 'Bình kính lơ lửng'; parent.add(root);
      const chamberRoot = new T.Group(); chamberRoot.position.set(...chamber.center); root.add(chamberRoot);
      M.glass.color.set('#f5fffa');
      Object.assign(M.glass, { depthWrite: false, roughness: .005, thickness: .08, ior: 1.14, envMapIntensity: 2.2 });
      const glass = mesh(new T.SphereGeometry(chamber.radius, 96, 64), M.glass, chamberRoot); glass.name = 'incubator-shared-glass'; glass.castShadow = false;
      const fluidRoot = new T.Group(); chamberRoot.add(fluidRoot);
      const liquid = createWater(fluidRoot, s), particles = createBubbles(fluidRoot), orientation = new T.Quaternion();
      return { root, chamberRoot, fluidRoot, glass, ...liquid, bubbles: particles.bubbles, update(st) {
        chamberRoot.getWorldQuaternion(orientation); fluidRoot.quaternion.copy(orientation).invert();
        liquid.update(st); particles.update(st);
      } };
    }

    /* ---- incubator/specimen.js (logo + 5 biểu tượng lơ lửng) ---- */
    function extrude(shape, parent, material, scale = .5) {
      const geometry = new T.ExtrudeGeometry(shape, { depth: .16, bevelEnabled: true, bevelThickness: .07, bevelSize: .055, bevelSegments: 4, curveSegments: 24 });
      geometry.center(); const object = mesh(geometry, material, parent); object.scale.setScalar(scale); return object;
    }
    function makeHeart(parent) {
      const shape = new T.Shape(); shape.moveTo(0, -.65);
      shape.bezierCurveTo(-1.25, .1, -.92, 1.05, -.3, .84); shape.bezierCurveTo(-.1, .8, 0, .65, 0, .57);
      shape.bezierCurveTo(0, .65, .1, .8, .3, .84); shape.bezierCurveTo(.92, 1.05, 1.25, .1, 0, -.65);
      return extrude(shape, parent, M.green, .46);
    }
    function makeBolt(parent) {
      const shape = new T.Shape(); [[.04, .9], [-.55, -.08], [-.05, -.08], [-.27, -.9], [.58, .24], [.1, .24], [.35, .9]].forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y))); shape.closePath();
      return extrude(shape, parent, M.blue, .48);
    }
    function makeStar(parent) {
      const shape = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, r = i % 2 ? .35 : .75; const x = Math.cos(a) * r, y = Math.sin(a) * r; if (i) shape.lineTo(x, y); else shape.moveTo(x, y); } shape.closePath();
      return extrude(shape, parent, M.dark, .5);
    }
    function makeSmile(parent) {
      const root = new T.Group(); parent.add(root);
      const face = mesh(new T.CylinderGeometry(.36, .36, .12, 48), M.blue, root); face.rotation.x = Math.PI / 2;
      for (const x of [-.12, .12]) { const eye = sphere(root, [x, .1, .076], .042, M.dark); eye.scale.y = 1.6; eye.scale.z = .3; }
      const smile = new T.EllipseCurve(0, .025, .2, .2, Math.PI * 1.12, Math.PI * 1.88, false, 0);
      const pts = smile.getPoints(24).map((p) => new T.Vector3(p.x, p.y, .078));
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 24, .018, 8, false), M.dark, root);
      return root;
    }
    function makeNote(parent) {
      const root = new T.Group(); parent.add(root);
      for (const [x, y] of [[-.23, -.3], [.23, -.2]]) { const head = sphere(root, [x - .09, y, .04], .15, M.blue); head.scale.set(1.25, .8, .48); rod(root, [x, y, .02], [x, y + .72, .02], .045, M.blue); }
      rod(root, [-.23, .42, .02], [.23, .52, .02], .065, M.blue);
      return root;
    }
    async function createSpecimen(parent) {
      const root = new T.Group(); root.name = 'Logo & biểu tượng trong bình'; root.position.set(...chamber.center); parent.add(root);
      const { geometry } = await loadLogoGeometry({ center: true });
      const group = new T.Group(); root.add(group); group.position.set(0, -.12, .18);
      const optics = createLogoOptics(geometry), material = optics.material; const logo = mesh(geometry, material, group); logo.scale.setScalar(.72); logo.name = 'incubated-company-logo';
      const symbols = [[makeHeart(root), [-1.22, 1.3, .2], .35], [makeBolt(root), [.55, 1.35, .05], 1.2], [makeSmile(root), [1.9, -.62, .25], 2.1], [makeStar(root), [-1.25, -1.7, .3], 3.4], [makeNote(root), [.95, -1.8, .25], 4.3]];
      for (const [object, position] of symbols) object.position.set(...position);
      return { root, group, material, logo, symbols, optics, update(st) {
        optics.update(st);
        group.position.y = -.12 + Math.sin(st.time * .54) * st.logoFloat;
        group.rotation.y = -.09 + Math.sin(st.time * .28) * st.logoSwing;
        group.rotation.z = Math.sin(st.time * .38) * st.logoSwing * .18;
        for (const [object, position, phase] of symbols) {
          object.position.y = position[1] + Math.sin(st.time * .7 * st.moleculeSpeed + phase) * st.logoFloat * .8;
          object.rotation.y = Math.sin(st.time * .42 * st.moleculeSpeed + phase) * .16;
          object.rotation.z = Math.sin(st.time * .35 * st.moleculeSpeed + phase) * .09;
        }
      } };
    }

    /* ---- incubator/mount.js (ngàm treo phía sau, bơm, tay đỡ monitor 2 khớp) ---- */
    function disk(parent, position, radius, depth, material) { const part = cylinder(parent, position, radius, depth, material); part.rotation.x = Math.PI / 2; return part; }
    function createRearMount(parent) {
      const root = new T.Group(); root.name = 'Ngàm treo & module phía sau'; parent.add(root);
      disk(root, [0, 0, -3.32], 1.87, .12, M.dark); disk(root, [0, 0, -3.22], 1.82, .16, M.white);
      torus(root, [0, 0, -3.12], 1.78, .048, M.chrome); torus(root, [0, 0, -3.115], 1.62, .021, M.glow);
      disk(root, [0, 0, -2.98], .65, .36, M.chrome);
      for (let i = 0; i < 5; i++) torus(root, [0, 0, -3.13 + i * .06], .65, .018, M.chrome);
      disk(root, [0, 0, -2.82], .36, .07, M.dark);
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, x = Math.cos(a) * 1.69, y = Math.sin(a) * 1.69; disk(root, [x, y, -3.105], .045, .03, M.chrome); mesh(new T.BoxGeometry(.042, .009, .004), M.dark, root, [x, y, -3.087]); }
      const rearZ = -Math.sqrt(2.85 ** 2 - 1.52 ** 2);
      for (let i = 0; i < 3; i++) {
        const a = .4 + i * Math.PI * 2 / 3, c = Math.cos(a), s = Math.sin(a);
        rod(root, [c * 1.28, s * 1.28, -3.13], [c * 1.52, s * 1.52, rearZ], .085, M.chrome);
        rod(root, [c * 1.28, s * 1.28, -3.13], [c * 1.4, s * 1.4, -2.74], .13, M.white);
        const pad = sphere(root, [c * 1.52, s * 1.52, rearZ], .16, M.dark); pad.scale.z = .35;
        torus(root, [c * 1.28, s * 1.28, -3.095], .14, .023, M.chrome);
      }
      const pumps = new T.Group(); pumps.name = 'Bơm gắn ngàm treo'; root.add(pumps);
      function pump(x, y, width) {
        const g = new T.Group(); g.position.set(x, y, -3.48); pumps.add(g);
        mesh(new A.RoundedBoxGeometry(width, .72, .55, 4, .09), M.white, g);
        mesh(new A.RoundedBoxGeometry(width - .18, .18, .025, 3, .025), M.dark, g, [0, .05, .29]);
        for (let i = 0; i < 5; i++) mesh(new T.BoxGeometry(.085, .065, .013), M.glow, g, [-.26 + i * .13, .05, .31]);
        for (const side of [-1, 1]) rod(g, [side * width * .32, -.34, 0], [side * width * .32, -.34, .4], .04, M.chrome);
        return g;
      }
      pump(-1.3, .65, 1.05); pump(1.24, -.2, 1.63);
      const outputs = [[-1.3, 1.19, -3.48], [.74, .34, -3.48], [1.24, .34, -3.48], [1.74, .34, -3.48]];
      for (const [x, y, z] of outputs) { cylinder(root, [x, y - .1, z], .13, .22, M.chrome); const ring = torus(root, [x, y, z], .13, .018, M.glow); ring.rotation.x = Math.PI / 2; }
      const returns = [[-1.57, .14, -3.48], [-1.03, .14, -3.48]];
      for (const [x, y, z] of returns) cylinder(root, [x, y + .08, z], .12, .18, M.chrome);
      return { root, pumps, outputs, returns };
    }
    function createMonitorArm(parent, screen, anchor, elbow) {
      const root = new T.Group(); parent.add(root);
      screen.root.updateMatrix();
      const tip = new T.Vector3(0, 0, -.32).applyMatrix4(screen.root.matrix).toArray();
      const points = [anchor, elbow, tip];
      for (let i = 0; i < 2; i++) {
        const a = new T.Vector3(...points[i]), b = new T.Vector3(...points[i + 1]);
        rod(root, a.toArray(), b.toArray(), .075, M.chrome);
        rod(root, a.clone().lerp(b, .08).toArray(), a.clone().lerp(b, .75).toArray(), .12, M.white);
      }
      for (const p of points) { disk(root, p, .19, .17, M.chrome); disk(root, [p[0], p[1], p[2] + .09], .14, .035, M.white); disk(root, [p[0], p[1], p[2] + .115], .046, .025, M.dark); }
      const cablePoints = points.map((p, i) => new T.Vector3(p[0], p[1] - .13, p[2] - (i === 2 ? 0 : .16)));
      cablePoints.splice(1, 0, new T.Vector3((anchor[0] + elbow[0]) / 2, (anchor[1] + elbow[1]) / 2 - .23, (anchor[2] + elbow[2]) / 2 - .12));
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(cablePoints), 48, .029, 8, false), M.dark, root);
      return { root, anchor: new T.Vector3(...anchor), tip: new T.Vector3(...tip), points };
    }

    /* ---- incubator/conduits.js (4 khớp năng lượng + ống chéo có xung chạy + 2 ống hồi) ---- */
    const Yv = new T.Vector3(0, 1, 0);
    function ringY(parent, y, r, t, mat = M.chrome) { const m = torus(parent, [0, y, 0], r, t, mat); m.rotation.x = Math.PI / 2; return m; }
    function port(parent, normal, material, index) {
      const n = new T.Vector3(...normal).normalize();
      const origin = new T.Vector3(...chamber.center).addScaledVector(n, chamber.radius - .045);
      const root = new T.Group(); root.position.copy(origin); root.quaternion.setFromUnitVectors(Yv, n); root.name = `Khớp năng lượng ${index + 1}`; parent.add(root);
      cylinder(root, [0, .015, 0], .35, .1, M.dark); cylinder(root, [0, .095, 0], .37, .12, M.chrome);
      ringY(root, .158, .325, .025, M.glow); cylinder(root, [0, .21, 0], .285, .1, M.white);
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, x = Math.sin(a) * .32, z = Math.cos(a) * .32; cylinder(root, [x, .18, z], .027, .05, M.chrome); mesh(new T.BoxGeometry(.027, .003, .006), M.dark, root, [x, .208, z]); }
      cylinder(root, [0, .31, 0], .2, .14, M.chrome);
      for (let i = 0; i < 5; i++) ringY(root, .28 + i * .025, .205, .011);
      cylinder(root, [0, .43, 0], .235, .095, M.chrome);
      cylinder(root, [0, .67, 0], .159, .42, M.glass); cylinder(root, [0, .67, 0], .098, .4, material);
      for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) rod(root, [Math.sin(a) * .17, .44, Math.cos(a) * .17], [Math.sin(a) * .17, .89, Math.cos(a) * .17], .017, M.chrome);
      cylinder(root, [0, .91, 0], .23, .1, M.chrome); cylinder(root, [0, 1.03, 0], .19, .15, M.chrome);
      for (let i = 0; i < 6; i++) ringY(root, .97 + i * .023, .192, .012);
      cylinder(root, [0, 1.15, 0], .14, .12, M.white);
      for (const side of [-1, 1]) { rod(root, [side * .17, .9, 0], [side * .31, .84, 0], .035, M.chrome); rod(root, [side * .31, .84, 0], [side * .36, .64, 0], .026, M.chrome); sphere(root, [side * .31, .84, 0], .044, M.chrome); }
      return { root, origin, normal: n, start: origin.clone().addScaledVector(n, 1.2) };
    }
    function createConduits(parent, mount) {
      const root = new T.Group(); root.name = 'Ống năng lượng uốn chéo'; parent.add(root);
      /* [pa-1.5.0] ĐƯỜNG ĐI DÂY theo ảnh mẫu (render KV "4.png"): ở đây chỉ dựng khớp + mesh dây tạm (thẳng); hình dây thật do routeHoses()
         (khối "incubator/scene.js" bên dưới) đặt SAU khi lắp xong monitor / ngàm, vì đầu dây cắm vào monitor + ngàm. Khớp, màu, độ dày dây giữ nguyên. */
      const configs = [
        { n: [-.32, .947, .025], mat: M.green },
        { n: [.32, .944, .07], mat: M.blue },
        { n: [.836, .54, .09], mat: M.blue },
        { n: [.994, -.065, .085], mat: M.green },
      ];
      const streams = [], hoses = [], ports = [], collars = [];   // [pa-1.2.0] hoses: điểm gốc + mesh của từng dây → dựng lại khi chỉnh hướng / độ cong / uốn / chiều dài (shapeHose)
      const HOSE_NAMES = ['Ống 1 · vòng trên', 'Ống 2 · vòng lớn trái', 'Ống 3 · vào monitor phải', 'Ống 4 · vòng xuống monitor phải'];
      configs.forEach((config, index) => {
        const fitting = port(root, config.n, config.mat, index); ports.push(fitting);
        const tangent = fitting.start.clone().addScaledVector(fitting.normal, .3);
        const base = [fitting.start, tangent];
        const curve = new T.CatmullRomCurve3(base.map((p) => p.clone()));
        const glass = mesh(new T.TubeGeometry(curve, 120, .105, 12, false), M.glass, root); glass.name = `energy-hose-${index + 1}`;
        const core = mesh(new T.TubeGeometry(curve, 120, .025, 8, false), config.mat, root);
        const pulseMaterial = new T.MeshBasicMaterial({ color: config.mat.color, toneMapped: false });
        const particles = new T.InstancedMesh(new T.SphereGeometry(.068, 10, 8), pulseMaterial, 20); root.add(particles);
        particles.frustumCulled = false; particles.instanceMatrix.setUsage(T.DynamicDrawUsage);
        streams.push({ curve, particles, material: config.mat, index });
        hoses.push({ name: HOSE_NAMES[index], base, head: 2, tail: 1, curve, tubes: [[glass, 120, .105, 12], [core, 120, .025, 8]] });
      });
      const returnCurves = [];
      for (let i = 0; i < 2; i++) {
        const normal = new T.Vector3(-.8 + i * .13, -.58 - i * .12, -.12).normalize();
        const origin = new T.Vector3(...chamber.center).addScaledVector(normal, chamber.radius);
        const collar = new T.Group(); root.add(collar); collar.position.copy(origin); collar.quaternion.setFromUnitVectors(Yv, normal);
        cylinder(collar, [0, .04, 0], .22, .12, M.chrome); cylinder(collar, [0, .19, 0], .13, .2, M.chrome); ringY(collar, .12, .17, .017, M.glow);
        const start = origin.clone().addScaledVector(normal, .3); collars.push({ origin, normal, start });
        const base = [start, start.clone().addScaledVector(normal, .3)], curve = new T.CatmullRomCurve3(base.map((p) => p.clone()));
        const glass = mesh(new T.TubeGeometry(curve, 64, .083, 8, false), M.glass, root), core = mesh(new T.TubeGeometry(curve, 64, .014, 8, false), i ? M.blue : M.green, root);
        returnCurves.push(curve);
        hoses.push({ name: i ? 'Ống hồi 2 · vòng đáy' : 'Ống hồi 1 · vòng trái', base, head: 1, tail: 2, curve, tubes: [[glass, 64, .083, 8], [core, 64, .014, 8]] });
      }
      /* đặt lại đường đi 1 dây: pts = toàn bộ điểm (đã ở toạ độ của root ống), head / tail = số điểm đầu / cuối giữ cố định khi chỉnh hình (shapeHose).
         Số đoạn của ống theo chiều dài (≈ 12 đoạn / đơn vị) để dây dài vẫn tròn mượt. */
      function reroute(h, pts, head, tail) {
        h.base = pts.map((p) => p.clone()); h.head = head; h.tail = tail;
        // [pa-1.5.1] centripetal Catmull-Rom: điểm cách đều hay không vẫn uốn mềm, không vọt / thắt nút / gấp khúc như kiểu "uniform" mặc định
        h.curve.curveType = 'centripetal';
        h.curve.points = pts.map((p) => p.clone()); h.curve.updateArcLengths();
        const seg = Math.max(24, Math.round(h.curve.getLength() * 12));
        for (const t of h.tubes) { t[1] = seg; t[0].geometry.dispose(); t[0].geometry = new T.TubeGeometry(h.curve, seg, t[2], t[3], false); }
      }
      /* [pa-1.2.0] chỉnh hình dáng 1 dây — 2 đầu (chỗ gắn khớp / ngàm + đoạn ra thẳng) GIỮ NGUYÊN, các điểm giữa biến đổi theo:
           dir    Hướng (°)      xoay cả vòng dây quanh trục nối 2 đầu → dây vòng sang phía khác
           curve  Độ cong (×)    phóng / thu độ phình của dây so với đường thẳng nối 2 đầu (0 = gần thẳng, 1 = gốc)
           twist  Uốn (°)        xoắn dần dọc theo dây (nửa đầu xoay ngược nửa sau) → dây uốn lượn kiểu chữ S
           length Chiều dài (×)  đẩy phần giữa dây ra xa / kéo lại gần bình → dây dài / ngắn hơn
         Mức tác động giảm dần về 2 đầu (sin) để chỗ nối luôn mượt. Mặc định (0, 1, 0, 1) = đúng hình gốc. */
      const axis = new T.Vector3(), cen = new T.Vector3(...chamber.center), tmp = new T.Vector3(), off = new T.Vector3();
      function shapeHose(h, p) {
        const pts = h.curve.points, a = h.base[0], b = h.base[h.base.length - 1], n = h.base.length - 1;
        axis.subVectors(b, a); const len = axis.length() || 1; axis.normalize();
        for (let i = 0; i <= n; i++) {
          const q = pts[i].copy(h.base[i]);
          if (i < h.head || i > n - h.tail) continue;
          const s = i / n, w = Math.sin(Math.PI * s);
          const t = Math.min(1, Math.max(0, tmp.subVectors(q, a).dot(axis) / len));
          const c = tmp.copy(a).addScaledVector(axis, t * len);
          off.subVectors(q, c).multiplyScalar(1 + (p.curve - 1) * w)
            .applyAxisAngle(axis, T.MathUtils.degToRad(p.dir * w + p.twist * (s - .5) * 2 * w));
          q.copy(c).add(off);
          q.add(tmp.subVectors(q, cen).multiplyScalar((p.length - 1) * w));
        }
        h.curve.updateArcLengths();
        for (const [m, seg, r, radial] of h.tubes) { m.geometry.dispose(); m.geometry = new T.TubeGeometry(h.curve, seg, r, radial, false); }
      }
      const dummy = new T.Object3D(), point = new T.Vector3();
      return { root, streams, returnCurves, hoses, ports, collars, reroute, shapeHose, update(st) {
        for (const stream of streams) {
          stream.particles.material.color.copy(stream.material.color).multiplyScalar(1.3);
          for (let i = 0; i < 20; i++) {
            const u = 1 - ((i / 20 + st.time * st.flowSpeed * (.18 + st.energy * .24) / stream.curve.getLength()) % 1);
            stream.curve.getPointAt(u, point); dummy.position.copy(point);
            dummy.scale.setScalar(.65 + st.energy * .4 + st.pulse * .45); dummy.updateMatrix(); stream.particles.setMatrixAt(i, dummy.matrix);
          }
          stream.particles.instanceMatrix.needsUpdate = true;
        }
      } };
    }

    /* ---- incubator/monitors.js (vỏ trắng, màn đen chữ xanh số liệu mô phỏng) ---- */
    const INK = '#45ff90', DIM = '#24884c', BLACK = '#031009';
    const rounded = (w, h, d, r = .08) => new A.RoundedBoxGeometry(w, h, d, 4, r);
    function createTelemetry(kind) {
      const canvas = doc.createElement('canvas'); canvas.width = 1024; canvas.height = 640;
      const ctx = canvas.getContext('2d');
      const texture = new T.CanvasTexture(canvas); texture.colorSpace = T.SRGBColorSpace; texture.anisotropy = 4;
      const material = new T.MeshBasicMaterial({ map: texture, toneMapped: false });
      const readouts = { status: 'ONLINE', temperature: 37, pressure: 1.02, energy: 65, flow: 2.1 };
      let last = -Infinity, lastSignature = '';
      const text = (str, x, y, size = 20, color = INK, weight = 400) => { ctx.fillStyle = color; ctx.font = `${weight} ${size}px "SFMono-Regular",Consolas,monospace`; ctx.fillText(str, x, y); };
      const line = (x1, y1, x2, y2, color = DIM) => { ctx.strokeStyle = color; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
      function draw(st) {
        const { time: t, energy: e, pulse: p } = st;
        const signature = [e, p, st.running, st.flowSpeed, st.monitorBrightness, st.alertThreshold].join('/');
        if (Math.abs(t - last) < .12 && signature === lastSignature) return;
        last = t; lastSignature = signature;
        Object.assign(readouts, { temperature: 36.8 + e * .48 + Math.sin(t * .3) * .08, pressure: 1 + e * .045 + p * .03, energy: Math.round(e * 100), flow: (.9 + e * 2.4) * st.flowSpeed,
          status: !st.running ? 'HOLD' : p > .12 ? 'PULSE ACTIVE' : e > st.alertThreshold ? 'HIGH ENERGY' : e < .2 ? 'LOW FLOW' : 'CULTURE STABLE' });
        ctx.fillStyle = BLACK; ctx.fillRect(0, 0, 1024, 640);
        ctx.strokeStyle = '#0a2415'; ctx.lineWidth = 1;
        for (let x = 32; x < 1000; x += 32) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 640); ctx.stroke(); }
        for (let y = 24; y < 640; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1024, y); ctx.stroke(); }
        text(kind === 'culture' ? 'WY / INCUBATOR 01' : 'WY / ENERGY CONTROL', 36, 50, 24, INK, 600);
        text('LIVE', 890, 50, 20); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(872, 42, 5, 0, Math.PI * 2); ctx.fill();
        line(36, 74, 988, 74);
        if (kind === 'culture') {
          text('CULTURE VIABILITY', 36, 116, 19, DIM);
          text((97.6 + e * 1.55 + p * .2).toFixed(1), 32, 225, 100, INK, 500); text('%', 305, 220, 39);
          text('GROWTH / REAL TIME', 440, 116, 18, DIM);
          ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath();
          for (let i = 0; i < 160; i++) {
            const phase = i * .085 - t * st.flowSpeed, beat = Math.exp(-Math.pow((phase % (Math.PI * 2) - 3.1) * 3.7, 2)), y = 205 - Math.sin(phase) * 8 - beat * (50 + e * 30);
            if (i === 0) ctx.moveTo(442, y); else ctx.lineTo(442 + i * 3.35, y);
          }
          ctx.stroke(); line(36, 265, 988, 265);
          for (const [x, label, value, unit] of [[36, 'TEMPERATURE', readouts.temperature.toFixed(1), '°C'], [365, 'PRESSURE', readouts.pressure.toFixed(2), 'bar'], [694, 'OXYGEN', (96 + e * 3).toFixed(1), '%']]) {
            text(label, x, 310, 19, DIM); text(value, x, 370, 43, INK, 500); text(unit, x, 405, 18, DIM);
          }
          for (let i = 0; i < 36; i++) { ctx.fillStyle = i < Math.round((.7 + e * .3) * 36) ? INK : '#123420'; ctx.fillRect(36 + i * 26.5, 441, 20, 16); }
        } else {
          text('POWER DELIVERY', 36, 116, 19, DIM);
          text(String(readouts.energy).padStart(2, '0'), 32, 221, 100, INK, 500); text('%', 183, 218, 35);
          text('FLOW RATE', 420, 125, 18, DIM); text(readouts.flow.toFixed(2) + ' L/m', 420, 188, 45, INK, 500);
          text('4 CHANNELS / CONNECTED', 420, 229, 19, DIM);
          for (let i = 0; i < 4; i++) {
            const y = 285 + i * 46, fraction = Math.min(1, e * (.8 + i * .055) + p * .2);
            text('0' + (i + 1), 36, y + 20, 20); ctx.fillStyle = '#123420'; ctx.fillRect(110, y, 710, 19);
            ctx.fillStyle = INK; ctx.fillRect(110, y, 710 * fraction, 19); text(Math.round(fraction * 100) + '%', 864, y + 18, 20);
          }
        }
        const alert = readouts.status !== 'CULTURE STABLE' && readouts.status !== 'HOLD';
        ctx.fillStyle = alert ? '#15582d' : '#0b2e1a'; ctx.beginPath(); ctx.roundRect(28, 500, 968, 64, 9); ctx.fill();
        text((alert ? '△ ALERT / ' : '● ') + readouts.status, 48, 542, 27, INK, 600);
        text(st.running ? 'SYSTEM ONLINE' : 'SIMULATION PAUSED', 36, 607, 18, DIM);
        text('T+ ' + String(Math.floor(t)).padStart(5, '0') + ' s', 766, 607, 18, DIM);
        texture.needsUpdate = true; material.color.setScalar(st.monitorBrightness);
      }
      return { canvas, texture, material, readouts, draw };
    }
    /* [pa-1.9.4] MÀN HÌNH MÁY TÍNH CŨ (CRT): 2 màn monitor hiện ảnh người dùng gửi + nhiễu nhẹ, giật giật kiểu máy tính cũ.
       [pa-1.9.9] BỎ rung lắc (hình không còn xê dịch / kéo lệch / nảy — các dòng 'giật' và 'cơn nhiễu … kéo lệch' bên dưới chỉ còn là lịch sử);
       hạt nhiễu mạnh hơn (±7% thay ±3%, cộng thêm vào nền tối) + giảm tương phản (×0.78 quanh 0.5). Giữ: dòng quét, vệt sáng lăn, chớp sáng, tách màu, dải nhiễu.
       Vẫn là MeshBasicMaterial (giữ nguyên xử lý màu / lượt quầng sáng / biên dịch trước của three), chỉ chèn GLSL vào bước đọc ảnh (map_fragment):
         • giật: cả hình xê dịch ngang ±0.2% theo nhịp 12 bước / giây (không trượt mượt) + chớp sáng 95–100%;
         • cơn nhiễu: ~14% số nhịp 0.4s có 1 dải ngang (2.5–7.5% chiều cao) bị kéo lệch ngang tới ±4%, tách màu đỏ / xanh mạnh hơn, hình nảy dọc nhẹ;
         • nền: tách màu đỏ / xanh 0.18%, sóng ngang rất nhỏ, dòng quét (80 dòng, tự mờ đi khi màn nhỏ quá để không bị vân moiré),
           1 vệt sáng lăn từ trên xuống (~9s / vòng), hạt nhiễu theo điểm ảnh màn hình (chủ yếu nhân theo độ sáng ±10% → nền đen không bị bạc).
       Mỗi màn 1 hạt giống riêng (uCrtSeed) → 2 màn không giật cùng lúc. Đồng hồ crtTime chạy theo vòng vẽ KV (kv.update); giảm chuyển động → đứng yên. */
    const crtTime = { value: 0 };
    const CRT_MAP = `
      #ifdef USE_MAP
        float crtQ = floor(uCrtT * 12.0);
        vec2 crtUv = vMapUv;
        float crtEv = step(0.86, crtHash(vec2(floor(uCrtT * 2.5), uCrtSeed)));
        float crtBy = crtHash(vec2(crtQ, uCrtSeed + 1.3));
        float crtBand = crtEv * (1.0 - step(0.025 + 0.05 * crtHash(vec2(crtQ, uCrtSeed + 2.1)), abs(crtUv.y - crtBy)));
        // [pa-1.9.9] KHÔNG rung lắc: bỏ giật ngang, kéo lệch dải, nảy dọc, sóng ngang (hình đứng yên); cơn nhiễu chỉ còn tách màu + sáng nhẹ ở dải ngang
        float crtCa = 0.0018 + crtBand * 0.008;
        vec4 crtC = texture2D(map, crtUv);
        crtC.r = texture2D(map, crtUv + vec2(crtCa, 0.0)).r;
        crtC.b = texture2D(map, crtUv - vec2(crtCa, 0.0)).b;
        float crtL = vMapUv.y * 80.0;
        float crtScan = 1.0 - 0.18 * (0.5 + 0.5 * sin(crtL * 6.2832)) * (1.0 - smoothstep(0.25, 0.55, fwidth(crtL)));
        float crtRoll = 1.0 + 0.07 * (1.0 - smoothstep(0.0, 0.1, abs(fract(vMapUv.y + uCrtT * 0.11) - 0.5)));
        float crtFlick = 0.95 + 0.05 * crtHash(vec2(crtQ, uCrtSeed + 8.3));
        float crtGrain = (crtHash(floor(gl_FragCoord.xy) + fract(uCrtT * 7.0) * 113.0) - 0.5) * 0.14;   // [pa-1.9.9] hạt nhiễu mạnh hơn (0.06 → 0.14)
        crtC.rgb = (crtC.rgb - 0.5) * 0.78 + 0.5;   // [pa-1.9.9] giảm tương phản: đen → 0.11, trắng → 0.89
        crtC.rgb = max(crtC.rgb * crtScan * crtRoll * crtFlick * (1.0 + crtGrain * 1.6) + crtGrain * 0.05 + crtBand * 0.015, 0.0);
        diffuseColor *= crtC;
      #endif
    `;
    function crtScreenMaterial(tex, seed) {
      const m = new T.MeshBasicMaterial({ map: tex, toneMapped: false });
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uCrtT = crtTime; sh.uniforms.uCrtSeed = { value: seed };
        sh.fragmentShader = 'uniform float uCrtT;\nuniform float uCrtSeed;\nfloat crtHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }\n'
          + sh.fragmentShader.replace('#include <map_fragment>', CRT_MAP);
      };
      m.customProgramCacheKey = () => 'wy-crt-screen';
      return m;
    }
    function createMonitor(parent, { name, position, width = 2.7, rotation = 0, roll = 0, kind = 'culture' }) {
      const root = new T.Group(); root.name = name; root.position.set(...position); root.rotation.set(0, rotation, roll); parent.add(root);
      const head = new T.Group(); root.add(head);
      const h = width * .67;
      mesh(rounded(width, h, .42, .11), M.white, head);
      mesh(rounded(width - .2, h - .2, .04, .06), M.dark, head, [0, .015, .225]);
      const telemetry = createTelemetry(kind);
      // [pa-1.9.4] ảnh màn hình: trái = trái tim trên quả địa cầu (screen-left.jpg), phải = "VOTE NOW" (screen-right.jpg) — ảnh người dùng gửi
      // (trước: monitor-left.jpg / monitor-right.jpg, vẫn để trong assets/kv). Cùng tỉ lệ 1.494 như ảnh cũ → phủ màn y như trước.
      const imageTexture = new T.TextureLoader().load('assets/kv/' + (kind === 'culture' ? 'screen-left.jpg' : 'screen-right.jpg'));
      imageTexture.colorSpace = T.SRGBColorSpace; imageTexture.anisotropy = 4;
      const imageMaterial = crtScreenMaterial(imageTexture, kind === 'culture' ? 1.7 : 4.3);
      const display = mesh(new T.PlaneGeometry(width - .32, h - .33), imageMaterial, head, [0, .025, .25]); display.castShadow = false;
      const indicator = mesh(new T.SphereGeometry(.027, 12, 8), M.glow, head, [width * .38, -h * .44, .22]);
      for (const x of [-.18, -.06, .06]) { const b = cylinder(head, [x, -h * .44, .216], .018, .02, M.dark); b.rotation.x = Math.PI / 2; }
      mesh(rounded(width * .57, h * .63, .1, .06), M.white, head, [0, 0, -.23]);
      for (let i = 0; i < 8; i++) mesh(new T.BoxGeometry(.38, .026, .012), M.dark, head, [-width * .28, -.22 + i * .065, -.218]);
      for (const x of [-1, 1]) for (const y of [-1, 1]) { const screw = cylinder(head, [x * (width * .5 - .11), y * (h * .5 - .11), -.217], .027, .012, M.chrome); screw.rotation.x = Math.PI / 2; }
      const socket = cylinder(head, [0, 0, -.31], .17, .16, M.chrome); socket.rotation.x = Math.PI / 2;
      return { root, display, telemetry, update(st) { indicator.scale.setScalar(.85 + st.energy * .25 + st.pulse * .3); } };
    }

    /* ---- incubator/scene.js (lắp cụm, tư thế chéo) ---- */
    const root = new T.Group(); root.name = 'Incubator · cụm treo chéo'; scene.add(root);
    const vessel = createVessel(root, state), specimen = await createSpecimen(root), mount = createRearMount(root);
    const conduits = createConduits(root, mount);
    const monitors = new T.Group(); monitors.name = 'Monitor & tay đỡ gắn ngàm'; root.add(monitors);
    const screens = [
      createMonitor(monitors, { name: 'Monitor nuôi cấy', position: [-4.35, -1.35, .55], width: 2.6, rotation: .2, roll: .1, kind: 'culture' }),
      createMonitor(monitors, { name: 'Monitor năng lượng', position: [4.2, 1.55, .3], width: 2.4, rotation: -.12, roll: .08, kind: 'energy' }),
    ];
    createMonitorArm(monitors, screens[0], [-1.65, -.5, -3.2], [-3.55, -1.1, -1.6]);
    createMonitorArm(monitors, screens[1], [1.6, .65, -3.2], [3.45, 1.25, -1.55]);
    // [pa-1.5.2] rigRotX / [pa-1.5.3] rigRotZ = "Xoay X (°)" / "Xoay Z (°)" ở bảng chỉnh (Di chuyển → Toàn bộ hệ thống Incubator),
    // cộng thêm vào "Ngả trước / sau" (rigPitch) / "Góc nghiêng cụm" (rigTilt). Z mặc định +18° → tổng nghiêng 0°: monitor trái thấp, monitor phải cao
    // như ảnh demo hero 1920 / 1440 / 1280 (preset rigTilt −18° giữ nguyên).
    state.rigRotX = 0; state.rigRotZ = 18;
    const pose = () => { root.rotation.z = T.MathUtils.degToRad(state.rigTilt + state.rigRotZ); root.rotation.x = T.MathUtils.degToRad(state.rigPitch + state.rigRotX); };

    /* ---- PRESET MẶC ĐỊNH [pa-1.8.5] = "weyoung-incubator-scene (14).json" người dùng lưu từ bảng chỉnh (trước đó [pa-1.3.0] = scene (3).json;
       bản cũ hơn: preset 3 = src/incubator/default-preset.json, xem pa-wy26.js.pre-bubbles.backup) — đúng giá trị ui.js nạp qua lil-gui.
       So với scene (3): chỉ khác tab Camera (vị trí camera, tự xoay, độ bám xoay theo chuột, khung KV theo breakpoint — xem KV_FIT) và 3 dây dẫn
       (Ống 1, Ống 4, Ống hồi 2 — xem HOSE_SHAPE); các tab khác giữ nguyên số. Ngoại lệ có chủ ý (không phải thông số cảnh):
         • "Độ phân giải preview" (tệp: 1) — vẫn theo màn hình (min(1.7, devicePixelRatio) = mặc định của ui.js; số 1 trong tệp là màn lúc lưu có
           devicePixelRatio 1 → trên màn đó y hệt) để màn retina không bị mờ;
         • "Logo trung tâm" Vị trí Y (tệp: −0.35) / Xoay Y — logo tự lơ lửng + dao động mỗi khung (logoFloat / logoSwing) nên 2 số này chỉ là
           ảnh chụp lúc lưu, không có tác dụng. ---- */
    // 01 · Chuyển động
    Object.assign(state, { running: true, speed: .95, energy: .75, flowSpeed: 1.75, moleculeSpeed: 1.65, rigTilt: -18, rigPitch: 8, logoFloat: .3, logoSwing: .5, monitorBrightness: 1.5, alertThreshold: .42 });
    // 02 · Cảnh & render: phơi sáng .93, Neutral, sương 68 → 135. Nền: xem "NỀN" ngay dưới (o.bg = màu nền đơn, mặc định #f0f0f0 = màu khung trang)
    const exposure = .93; renderer.toneMapping = T.NeutralToneMapping; renderer.toneMappingExposure = exposure;
    scene.fog.near = 68; scene.fog.far = 135;
    /* ---- [pa-1.2.0] NỀN: màu đơn hoặc gradient tuyến tính (giống CSS linear-gradient: góc 0° = lên trên, 90° = sang phải, 180° = xuống dưới;
       điểm màu theo % dọc đường gradient, nội suy trong không gian sRGB như CSS). Ảnh cuối đi qua tone mapping (OutputPass) nên mỗi màu được
       "bù ngược" (tìm giá trị tuyến tính v sao cho ToneMap(v × phơi sáng) = màu đã chọn) → màu hiện ra ĐÚNG màu chọn (Neutral/Linear: khớp tuyệt đối;
       ACES: gần đúng với màu rất rực). Gradient = texture half-float 128×128 kéo phủ khung; tính theo tỉ lệ khung hiện tại (vẽ lại khi đổi tỉ lệ / phơi sáng). */
    // [pa-1.3.0] mặc định = gradient trong scene (3).json (người dùng chỉnh từ ảnh mẫu số 1 — bản ảnh 1: góc 160°, vị trí 36 / 55 / 70 / 86 / 100)
    const BG_DEMO = { mode: 'Gradient', solid: o.bg || '#f0f0f0', angle: 172,   // xám nhạt phía trên → bạc hà → dải xanh lá → ngọc → xanh dương sát đáy
      stops: [['#ececec', 59], ['#cdf5d6', 75], ['#a8f8b4', 87], ['#9de0c8', 97], ['#8cc2dc', 100]] };
    const bgSpec = { mode: BG_DEMO.mode, solid: BG_DEMO.solid, angle: BG_DEMO.angle, stops: BG_DEMO.stops.map((s) => s.slice()) };
    const TM_FWD = {
      [T.NeutralToneMapping]: (c, e) => {
        let r = c[0] * e, g = c[1] * e, b = c[2] * e; const x = Math.min(r, g, b), sh = x < .08 ? x - 6.25 * x * x : .04; r -= sh; g -= sh; b -= sh;
        const pk = Math.max(r, g, b); if (pk < .76) return [r, g, b];
        const np = 1 - .0576 / (pk - .52), s = np / pk, k = 1 - 1 / (.15 * (pk - np) + 1); r *= s; g *= s; b *= s;
        return [r + (np - r) * k, g + (np - g) * k, b + (np - b) * k];
      },
      [T.ACESFilmicToneMapping]: (c, e) => {
        const v = c.map((x) => x * e / .6), fit = (x) => (x * (x + .0245786) - .000090537) / (x * (.983729 * x + .432951) + .238081);
        const i = [.59719 * v[0] + .35458 * v[1] + .04823 * v[2], .076 * v[0] + .90834 * v[1] + .01566 * v[2], .0284 * v[0] + .13383 * v[1] + .83777 * v[2]].map(fit);
        return [1.60475 * i[0] - .53108 * i[1] - .07367 * i[2], -.10208 * i[0] + 1.10813 * i[1] - .00605 * i[2], -.00327 * i[0] - .07276 * i[1] + 1.07602 * i[2]].map((x) => Math.min(1, Math.max(0, x)));
      },
      [T.LinearToneMapping]: (c, e) => c.map((x) => Math.min(1, x * e)),
    };
    function unTone(lin) {   // lin: màu đích (tuyến tính) → giá trị đưa vào cảnh
      const f = TM_FWD[renderer.toneMapping] || ((c) => c.map((x) => Math.min(1, x))), e = renderer.toneMappingExposure, v = lin.slice();
      for (let k = 0; k < 40; k++) { const out = f(v, e); for (let i = 0; i < 3; i++) v[i] = out[i] > 1e-6 ? Math.min(64, Math.max(0, v[i] * Math.pow(lin[i] / out[i], .9))) : v[i] + .01; }
      return v;
    }
    const s2l = (x) => (x <= .04045 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4));
    const hexRGB = (h) => { const n = parseInt(String(h).replace('#', ''), 16) || 0; return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
    const BG_N = 128, bgData = new Uint16Array(BG_N * BG_N * 4), bgSolid = new T.Color();
    const bgTex = new T.DataTexture(bgData, BG_N, BG_N, T.RGBAFormat, T.HalfFloatType); bgTex.magFilter = bgTex.minFilter = T.LinearFilter; bgTex.generateMipmaps = false;
    let bgAspect = 16 / 9;
    function paintBackground() {
      if (bgSpec.mode !== 'Gradient') {
        const v = unTone(hexRGB(bgSpec.solid).map(s2l)); bgSolid.setRGB(v[0], v[1], v[2]);
        scene.background = bgSolid; scene.fog.color.copy(bgSolid); return;
      }
      // bảng 256 màu dọc đường gradient (nội suy sRGB giữa các điểm màu → tuyến tính → bù tone mapping)
      const st = bgSpec.stops.map(([c, p]) => [hexRGB(c), Math.min(100, Math.max(0, +p || 0)) / 100]).sort((x, y) => x[1] - y[1]);
      const LUT = new Float32Array(256 * 3), avg = [0, 0, 0];
      for (let j = 0; j < 256; j++) {
        const p = j / 255; let k = 0; while (k < st.length - 1 && st[k + 1][1] <= p) k++;
        const A = st[k], B = st[Math.min(k + 1, st.length - 1)], u = B[1] > A[1] ? Math.min(1, Math.max(0, (p - A[1]) / (B[1] - A[1]))) : (p >= B[1] ? 1 : 0);
        const v = unTone([0, 1, 2].map((i) => s2l(A[0][i] + (B[0][i] - A[0][i]) * u)));
        for (let i = 0; i < 3; i++) { LUT[j * 3 + i] = v[i]; avg[i] += v[i] / 256; }
      }
      const a = T.MathUtils.degToRad(bgSpec.angle), dx = Math.sin(a), dy = -Math.cos(a), W = bgAspect, Ln = Math.abs(W * dx) + Math.abs(dy) || 1;
      for (let j = 0; j < BG_N; j++) {
        const Y = 1 - (j + .5) / BG_N;   // hàng 0 của texture = mép DƯỚI khung
        for (let i = 0; i < BG_N; i++) {
          const X = (i + .5) / BG_N * W, p = Math.min(1, Math.max(0, ((X - W / 2) * dx + (Y - .5) * dy) / Ln + .5)) * 255;
          const j0 = Math.floor(p), j1 = Math.min(255, j0 + 1), f = p - j0, o4 = (j * BG_N + i) * 4;
          for (let c = 0; c < 3; c++) bgData[o4 + c] = T.DataUtils.toHalfFloat(LUT[j0 * 3 + c] + (LUT[j1 * 3 + c] - LUT[j0 * 3 + c]) * f);
          bgData[o4 + 3] = 15360;   // 1.0
        }
      }
      bgTex.needsUpdate = true; scene.background = bgTex; scene.fog.color.setRGB(avg[0], avg[1], avg[2]);
    }
    paintBackground();
    // 03 · Ánh sáng (xoay môi trường / hướng + độ cao đèn: cũng ghi vào editorLighting ở cuối hàm để bảng chỉnh hiện đúng)
    const LIGHT = { envRotation: -36, sunAzimuth: -76, sunElevation: 52 };
    scene.environmentIntensity = .45; scene.environmentRotation.y = T.MathUtils.degToRad(LIGHT.envRotation);
    key.intensity = 10.9; key.color.set('#ffffff');
    { const a = T.MathUtils.degToRad(LIGHT.sunAzimuth), e = T.MathUtils.degToRad(LIGHT.sunElevation); key.position.set(20 * Math.cos(e) * Math.sin(a), 20 * Math.sin(e), 20 * Math.cos(e) * Math.cos(a)); }
    hemisphere.intensity = 1.55; hemisphere.color.set('#ffffff'); hemisphere.groundColor.set('#ffffff');
    key.castShadow = true; key.shadow.normalBias = 0;
    // 04 · Vật liệu
    M.glow.color.set('#35ff80');
    const mat = (m, v) => { m.color.set(v.c); for (const k of ['roughness', 'metalness', 'transmission', 'thickness', 'ior', 'envMapIntensity', 'clearcoat', 'clearcoatRoughness']) if (v[k] !== undefined && typeof m[k] === 'number') m[k] = v[k]; if (v.opacity !== undefined) { m.opacity = v.opacity; m.transparent = v.opacity < 1; } m.needsUpdate = true; };
    mat(M.glass, { c: '#f5fffa', roughness: 0, metalness: .11, transmission: 1, thickness: 4, ior: 1.08, envMapIntensity: 2.2, clearcoat: 1, clearcoatRoughness: 0, opacity: 1 });
    mat(M.chrome, { c: '#ebebeb', roughness: .16, metalness: 1, envMapIntensity: 2 });
    mat(M.green, { c: '#0ce45b', roughness: .22, metalness: 0, transmission: 0, thickness: 0, ior: 1.5, envMapIntensity: 1.3, clearcoat: 1, clearcoatRoughness: .12, opacity: 1 });
    mat(M.blue, { c: '#dcebe9', roughness: .26, metalness: 0, transmission: 0, thickness: 0, ior: 1.5, envMapIntensity: 2.24, clearcoat: 1, clearcoatRoughness: .19, opacity: 1 });
    mat(M.white, { c: '#f4f5f6', roughness: .38, metalness: .02, envMapIntensity: 1 });
    mat(M.dark, { c: '#212121', roughness: .24, metalness: .25, envMapIntensity: 1 });
    Object.assign(state, { logoGlow: 2.85, logoScatter: 1.1, logoDensity: 3.6, logoPearl: .63, bloomStrength: .6, bloomRadius: .4, bloomThreshold: 2.2,
      logoFlowSpeed: 1.61, logoFlowScale: 1.65, logoFlowBlend: .68, logoFlowSoftness: 1, logoFlowDepth: 1.2, logoFlowGreen: '#0ce45b', logoFlowBlue: '#001e57' });
    // 05 · Chất lỏng & bọt khí
    vessel.uniforms.uTop.value.set('#00f900'); vessel.uniforms.uMid.value.set('#74a7fe'); vessel.uniforms.uBottom.value.set('#ffffff');
    Object.assign(state, { liquidLevel: -.16, waveAmplitude: .17, waveSpeed: 1, liquidFresnel: 0, liquidFoam: 0, bubbleCount: 47, bubbleSize: 2.05, bubbleSpeed: .35 });
    // 07 · Bố cục từng cụm: 03 ngàm treo ×1.17 · 04 ống năng lượng xoay Y 12° · 05 monitor ×1.14, xoay Y −4° (dây dẫn: giữ dáng gốc)
    mount.root.scale.setScalar(1.17);
    conduits.root.rotation.y = T.MathUtils.degToRad(12);
    monitors.scale.setScalar(1.14); monitors.rotation.y = T.MathUtils.degToRad(-4);
    pose(); root.updateMatrixWorld(true);
    // 06 · Camera: FOV 23.9, vị trí + điểm nhìn đã lưu (khung "Toàn cảnh" của cameras.js: màn dọc lùi xa theo 1.4 / tỉ lệ khung).
    // Tự xoay "Qua lại ± 19°", tốc độ −3 (spin — initHeroKV đọc; chạy cả khi trang không có bảng chỉnh). Xoay theo chuột: initHeroKV (follow).
    // [pa-1.8.5] camPos = vị trí camera của scene (14).json (trước: scene (3) = refCam bên dưới).
    // refCam = camera GỐC (scene (3)) — CHỈ dùng làm khung tham chiếu cho đường đi dây (routeHoses) + đo khung vừa 8 cột (fitTo): trong bảng chỉnh, đổi vị trí
    // camera không dựng lại dây / không đo lại khung → mọi số trong scene (14) (hình dây, KV_FIT) đều được chỉnh trên nền đó. Đổi refCam = dây + khung lệch khỏi tệp.
    const camera = new T.PerspectiveCamera(23.9, 1, .1, 160);
    const camPos = new T.Vector3(-8.170315015188327, -1.91100342971193, 18.04828848991795), camTarget = new T.Vector3(0, .15, 0);
    const refCam = new T.Vector3(-7.66940531453658, -1.859593593446685, 18.27249998523819);
    const spin = { on: true, speed: -2.4, mode: 'Qua lại ± góc', range: 21 };   // [pa-1.9.11] camPos + spin = bản chỉnh 04/12 (trước: camPos (1.015, −0.845, 19.868), tốc độ −3, ± 19°)
    routeHoses();
    /* [pa-1.8.5] HÌNH DÁNG DÂY mặc định = scene (14).json (tab 07 → "Dây dẫn năng lượng"; số như ô bảng chỉnh: Hướng °, Độ cong ×, Uốn °, Chiều dài ×).
       Dây không có ở đây = (0, 1, 0, 1) = đúng đường đi gốc. Uốn dây SAU khi đo khung vừa 8 cột (measureFit — xem dưới) như lúc chỉnh trong bảng. */
    const HOSE_SHAPE = {
      // [pa-1.9.11] bản chỉnh 04/12: Ống 1 về dáng gốc (trước: 33, .96, −14, 1.09) · Ống 2 mới · Ống 4 (trước: 44, .51, −6, .99)
      'Ống 2 · vòng lớn trái': { dir: -4, curve: .55, twist: -97, length: 2 },
      'Ống 4 · vòng xuống monitor phải': { dir: 107, curve: .7, twist: -61, length: .85 },
      'Ống hồi 2 · vòng đáy': { dir: 4, curve: 1.33, twist: 40, length: .88 },
    };
    for (const h of conduits.hoses) h.shape = Object.assign({ dir: 0, curve: 1, twist: 0, length: 1 }, HOSE_SHAPE[h.name]);

    /* ---- [pa-1.5.0] ĐƯỜNG ĐI DÂY theo ảnh mẫu KV (chỉ đổi đường đi; khớp, ngàm, monitor, màu, độ dày giữ nguyên):
         Ống 1  khớp trên trái → vòng cung lên trên bình → cắm vào khớp trên phải (1 vòng kín như ảnh mẫu)
         Ống 2  [pa-1.5.1] nguồn riêng: đầu ra số 3 của ngàm sau → nhô lên sau mép phải trên bình → vươn lên góc phải trên → vắt ngược qua đỉnh bình sang trái → uốn chữ S dọc mép trái → luồn sau bình về ngàm
         Ống 3  khớp phải trên → cắm thẳng vào góc trái monitor năng lượng (đoạn ngắn)
         Ống 4  khớp phải dưới → chạy ngang sang phải → vòng lên cắm vào đáy monitor năng lượng
         Hồi 1  cổ dưới trái → sau monitor nuôi cấy → chữ S mép trái (đi song song ống 2) → luồn sau bình về ngàm
         Hồi 2  cổ dưới trái → sau monitor nuôi cấy → vòng quanh mép trái monitor → chạy dọc đáy khung sang phải → vòng lên sau bình về ngàm
       Toạ độ điểm giữa viết theo KHUNG ẢNH MẪU: S(u, v, w) — u sang phải, v lên trên (đơn vị = đơn vị cảnh, bán kính bình 2.85, gốc = tâm bình),
       w = độ sâu (+ về phía camera). Đổi sang không gian cụm bằng hướng nhìn camera tham chiếu (refCam → camTarget), CHƯA tính góc nghiêng cụm (rigTilt /
       rigPitch) → nghiêng cụm thì dây nghiêng theo cùng khớp + monitor. Đầu dây cắm monitor / ngàm lấy từ vị trí thật của các cụm đó. */
    function routeHoses() {
      const C = conduits, V = (...a) => new T.Vector3(...a);
      root.updateMatrixWorld(true); C.root.updateMatrix();
      const d = refCam.clone().sub(camTarget).normalize(), r = V(0, 1, 0).cross(d).normalize(), u = d.clone().cross(r);
      const inv = C.root.matrix.clone().invert();
      const S = (x, y, z) => V().addScaledVector(r, x).addScaledVector(u, y).addScaledVector(d, z).applyMatrix4(inv);
      const at = (obj, x, y, z) => C.root.worldToLocal(obj.localToWorld(V(x, y, z)));   // điểm trên 1 cụm khác → toạ độ root ống
      const P = C.ports, out = (p, k) => p.start.clone().addScaledVector(p.normal, k);
      const mon = screens[1].root, monW = 2.4, monH = monW * .67;
      const mountOut = (i) => at(mount.root, ...mount.outputs[i]), mountBack = (i) => at(mount.root, ...mount.returns[i]);
      const toMount = (end) => [end.clone().add(V(0, -.5, 0)), end];   // vào ngàm từ phía dưới (như bản cũ)
      const H = C.hoses;
      // [pa-1.5.1] vòng trên: ra / vào 2 khớp THẲNG theo trục khớp (3 điểm dọc trục) rồi uốn 1 cung đều → không gấp khúc ở chỗ cắm
      // [pa-1.5.4] vòng trên = 1 đường Bézier bậc 3 (tay nắm dọc trục 2 khớp) lấy mẫu dày → cung tròn đều, không gãy góc ở 2 vai
      const bez = (a, b, c, e, n) => Array.from({ length: n + 1 }, (_, i) => { const s = i / n, z = 1 - s; return V().addScaledVector(a, z * z * z).addScaledVector(b, 3 * z * z * s).addScaledVector(c, 3 * z * s * s).addScaledVector(e, s * s * s); });
      const a0 = out(P[0], .7), a1 = out(P[1], .7);
      const loop = bez(a0, out(P[0], 3.3).add(V(-.5, 0, 0)), out(P[1], 3.3).add(V(.5, 0, 0)), a1, 16);
      C.reroute(H[0], [P[0].start, out(P[0], .35), ...loop, out(P[1], .35), P[1].start], 3, 3);
      // [pa-1.5.1] ống 2 có NGUỒN RIÊNG: ra từ đầu ra số 3 của ngàm sau (trước đây dùng chung khớp trên phải với ống 1) → vươn lên sau mép phải trên bình
      const m2 = mountOut(2);
      C.reroute(H[1], [m2, m2.clone().add(V(0, .6, 0)), S(2.2, 2.95, -3.1), S(2.45, 4.35, -1.8), S(2.7, 5.6, -.45), S(3.1, 6.55, -.15), S(2.95, 7.3, -.35), S(2.2, 7.4, -.6), S(1.45, 6.6, -.7), S(.5, 5.05, -.7),
        S(-1.5, 4.05, -.5), S(-3.7, 3.3, -.3), S(-4.95, 2.6, -.4), S(-5.65, 1.55, -.6), S(-5.85, .45, -.8), S(-5.2, -.3, -1), S(-4, -.35, -1.2), S(-2.9, -.1, -2.4),
        S(-1.6, .3, -3.6), ...toMount(mountOut(1))], 2, 2);
      const m3 = at(mon, -monW / 2 + .12, monH * .22, -.08);
      C.reroute(H[2], [P[2].start, out(P[2], .25), m3], 2, 1);
      C.reroute(H[3], [P[3].start, out(P[3], .4), out(P[3], .9), S(4.8, -.3, .3), S(5.45, -.15, .2), at(mon, monW * .38, -monH / 2 - .5, -.1), at(mon, monW * .38, -monH / 2 + .05, -.1)], 3, 2);
      // [pa-1.5.4] mọi đầu dây cắm vào bình: đi THẲNG theo trục cổ / khớp một đoạn ngắn (0 → 0.4 → 0.8) rồi mới bắt đầu uốn
      const c0 = C.collars[0], c1 = C.collars[1], cout = (c, k) => c.start.clone().addScaledVector(c.normal, k);
      C.reroute(H[4], [c0.start, cout(c0, .4), cout(c0, .8), cout(c0, 1.7).add(V(0, 0, -.5)), S(-4.3, -1.2, -1.3), S(-5.4, -.6, -1.3), S(-6.2, .5, -1.1), S(-5.95, 1.8, -.9), S(-5.15, 2.85, -.7),
        S(-3.75, 3.6, -.6), S(-2.1, 4.1, -1.2), S(-.8, 3.4, -3.3), ...toMount(mountBack(0))], 3, 2);
      // [pa-1.5.1] vòng đáy theo nét khoanh đỏ (ảnh 8): sau monitor nuôi cấy → vòng ra mép trái monitor, ôm xuống dưới → lượn dọc đáy (võng xuống giữa)
      //   → sang phải ôm 1 vòng chữ U lớn bên phải bình → móc ngược vào sau bình (cạnh mặt cười) → về ngàm
      C.reroute(H[5], [c1.start, cout(c1, .4), cout(c1, .8), cout(c1, 1.7).add(V(0, 0, -.5)), S(-4.6, -1.45, -1), S(-5.7, -1.1, -.8), S(-6.65, -1.45, -.45), S(-7.05, -2.5, -.1), S(-6.6, -3.55, .2),
        S(-5.3, -3.9, .35), S(-3.6, -3.35, .45), S(-1.6, -3.3, .5), S(.2, -3.7, .5), S(2.1, -3.45, .4), S(3.6, -3.05, .3), S(4.55, -2.25, .2),
        S(4.75, -1.3, 0), S(4.3, -.55, -.3), S(3.4, -.4, -1.3), S(2.5, -.6, -2.9), S(1.2, -.4, -3.8), ...toMount(mountBack(1))], 3, 2);
    }

    /* ---- incubator/effects.js (bloom chọn lọc: chỉ logo phát quang; màn hình đen + kim loại giữ nét) ---- */
    const size0 = renderer.getSize(new T.Vector2());
    const composer = new A.EffectComposer(renderer, new T.WebGLRenderTarget(size0.x, size0.y, { type: T.HalfFloatType, samples: 4 }));
    const glowComposer = new A.EffectComposer(renderer, new T.WebGLRenderTarget(size0.x, size0.y, { type: T.HalfFloatType }));
    glowComposer.renderToScreen = false;
    glowComposer.addPass(new A.RenderPass(scene, camera));
    const bloom = new A.UnrealBloomPass(size0, state.bloomStrength, state.bloomRadius, state.bloomThreshold);
    glowComposer.addPass(bloom);
    const mixPass = new A.ShaderPass({
      uniforms: { tDiffuse: { value: null }, bloomTexture: { value: bloom.renderTargetsHorizontal[0].texture } },
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform sampler2D tDiffuse,bloomTexture;varying vec2 vUv;void main(){vec4 base=texture2D(tDiffuse,vUv);gl_FragColor=vec4(base.rgb+texture2D(bloomTexture,vUv).rgb,base.a);}',
    });
    const outPass = new A.OutputPass();
    composer.addPass(new A.RenderPass(scene, camera)); composer.addPass(mixPass); composer.addPass(outPass);
    const darkMat = new T.MeshBasicMaterial({ color: 0x000000 }), black = new T.Color(0), saved = [];
    let cw = 0, ch = 0, cr = 0, fitPts = null, fitCam = null;
    /* đo khung bao cho fitTo: đỉnh lưới (≤ 160 đỉnh / mesh) theo toạ độ cụm root. [pa-1.8.5] đo NGAY khi dựng, lúc dây còn đường đi gốc, rồi mới uốn dây
       theo HOSE_SHAPE — y như bảng chỉnh (khung đo lúc tải trang, dây uốn sau đó không đo lại) → khung KV đúng số KV_FIT trong scene (14). */
    function measureFit() {
      fitPts = []; root.updateMatrixWorld(true);
      const inv = root.matrixWorld.clone().invert(), v = new T.Vector3();
      root.traverse((obj) => {
        if (!obj.isMesh || obj.isInstancedMesh || !obj.geometry?.attributes?.position) return;
        const pos = obj.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 160));
        for (let i = 0; i < pos.count; i += step) fitPts.push(v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld).applyMatrix4(inv).clone());
      });
    }
    measureFit();
    for (const h of conduits.hoses) conduits.shapeHose(h, h.shape);
    // [pa-1.9.11] góc cả cụm theo bản chỉnh 04/12 (Bố cục → Toàn bộ hệ thống Incubator: Xoay Y −28°, Xoay X −2°, Xoay Z 21°; trước: 0 / 0 / 18).
    // Đặt SAU khi đi dây + đo khung (như lúc chỉnh trong bảng: dây / khung dựng ở góc cũ rồi mới xoay cụm).
    state.rigRotX = -2; state.rigRotZ = 21; pose(); root.rotation.y = T.MathUtils.degToRad(-28); root.updateMatrixWorld(true);
    function effectsResize() {
      const next = renderer.getSize(new T.Vector2()), r = renderer.getPixelRatio();
      if (next.x === cw && next.y === ch && cr === r) return;
      cw = next.x; ch = next.y; cr = r;
      composer.setPixelRatio(cr); composer.setSize(cw, ch);
      glowComposer.setPixelRatio(Math.min(cr, 1)); glowComposer.setSize(cw * .5, ch * .5);
    }
    /* [pa-1.7.1] LƯỢT QUẦNG SÁNG CHỈ VẼ VẬT CÓ THỂ CHE LOGO: lượt này tô đen mọi vật (trừ logo) trên nền đen chỉ để che phần logo bị khuất
       → vật không chồng lên logo trên màn hình, hoặc nằm hẳn sau logo, không đổi được điểm ảnh nào → bỏ qua (~356 → vài chục lệnh vẽ / khung, hình y hệt).
       Đo bảo thủ: khung logo trên màn (hộp bao 8 góc, nới 10%) · vật = mặt cầu bao, bán kính chiếu × 1.5 theo điểm gần camera nhất.
       Không lọc: InstancedMesh, vật tắt frustumCulled (hình bao không đáng tin), logo cắt mặt phẳng gần camera. */
    const gv = new T.Vector3(), gBox = new T.Box3(), gSph = new T.Sphere();
    function logoView() {
      const lg = specimen.logo, g = lg.geometry;
      if (!g.boundingBox) g.computeBoundingBox();
      gBox.copy(g.boundingBox).applyMatrix4(lg.matrixWorld);
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, far = 0;
      for (let i = 0; i < 8; i++) {
        gv.set(i & 1 ? gBox.max.x : gBox.min.x, i & 2 ? gBox.max.y : gBox.min.y, i & 4 ? gBox.max.z : gBox.min.z).applyMatrix4(camera.matrixWorldInverse);
        if (-gv.z <= camera.near) return null;
        far = Math.max(far, -gv.z); gv.applyMatrix4(camera.projectionMatrix);
        x0 = Math.min(x0, gv.x); x1 = Math.max(x1, gv.x); y0 = Math.min(y0, gv.y); y1 = Math.max(y1, gv.y);
      }
      const mx = (x1 - x0) * .1 + .02, my = (y1 - y0) * .1 + .02;
      return { x0: x0 - mx, x1: x1 + mx, y0: y0 - my, y1: y1 + my, far };
    }
    function canCover(obj, L) {
      if (!L || obj.isInstancedMesh || obj.frustumCulled === false || !obj.geometry) return true;
      const g = obj.geometry; if (!g.boundingSphere) g.computeBoundingSphere();
      gSph.copy(g.boundingSphere).applyMatrix4(obj.matrixWorld);
      gv.copy(gSph.center).applyMatrix4(camera.matrixWorldInverse);
      const d = -gv.z - gSph.radius;   // khoảng cách điểm gần camera nhất của vật
      if (d >= L.far) return false;    // nằm hẳn sau logo
      if (d <= camera.near) return true;
      const P = camera.projectionMatrix.elements, k = 1.5 * gSph.radius / d;
      gv.applyMatrix4(camera.projectionMatrix);
      const rx = k * P[0], ry = k * P[5];
      return gv.x + rx >= L.x0 && gv.x - rx <= L.x1 && gv.y + ry >= L.y0 && gv.y - ry <= L.y1;
    }
    function glowMask(cull = false) {
      saved.length = 0;
      let L = null; if (cull) { scene.updateMatrixWorld(); camera.updateMatrixWorld(); L = logoView(); }
      scene.traverse((obj) => {
        if (!(obj.isMesh || obj.isLine) || obj === specimen.logo) return;
        saved.push([obj, obj.material, obj.visible]);
        if (obj.material?.transmission || obj.material?.transparent || obj.isLine) obj.visible = false;
        else { obj.material = darkMat; if (cull && obj.visible && !canCover(obj, L)) obj.visible = false; }
      });
    }

    return {
      scene, camera, state, root, key, hemisphere, materials: M,
      editorLighting: { ...L, environmentRotation: LIGHT.envRotation, sunAzimuth: LIGHT.sunAzimuth, sunElevation: LIGHT.sunElevation },
      vessel, specimen, mount, conduits, monitors, screens, cameraHome: camPos, cameraTarget: camTarget, spin,
      background: { spec: bgSpec, demo: BG_DEMO, paint: paintBackground },   // [pa-1.2.0] sửa bgSpec rồi gọi paint()
      center: (out) => specimen.root.getWorldPosition(out),
      /* khung hình: tỉ lệ khung, thu phóng, dời tâm KV tới (fx, fy) của khung (view offset) */
      frame(w, h, f, resetCamera = true) {
        camera.aspect = w / h; camera.zoom = f.zoom;
        if (Math.abs(w / h - bgAspect) > .004) { bgAspect = w / h; if (bgSpec.mode === 'Gradient') paintBackground(); }   // gradient tính theo tỉ lệ khung
        if (resetCamera) {
          // [pa-1.9.12] KHÔNG lùi camera theo tỉ lệ màn dọc nữa (trước: × max(1, 1.4 / tỉ lệ)) — bản chỉnh 04/12 (KV_FIT.mobile) được chỉnh khi camera
          // đứng đúng vị trí lưu (bảng chỉnh áp vị trí camera sau lần đặt khung đầu) → bản live không có bảng chỉnh phải đặt camera y như vậy.
          const scale = 1;
          camera.position.copy(camPos).sub(camTarget).multiplyScalar(scale).add(camTarget); camera.lookAt(camTarget);
        }
        camera.setViewOffset(w, h, (.5 - f.x) * w, (.5 - f.y) * h, w, h); camera.updateProjectionMatrix();
      },
      /* [pa-1.5.0] khung "vừa ô": tính { x, y, zoom } cho frame() để TOÀN BỘ cụm KV (bình, dây, monitor, ngàm) nằm gọn trong ô R = { x, y, w, h }
         (px trong khung w × h) — kể cả khi camera tự xoay qua lại ± range°. Đo bằng hình chiếu các đỉnh lưới (lấy mẫu ≤ 160 đỉnh / mesh, đo 1 lần,
         toạ độ theo cụm root) từ camera mặc định ở 5 góc xoay; chừa 3% lề cho phần nghiêng theo chuột. */
      // [pa-1.5.3] widthOnly: chỉ vừa BỀ NGANG ô (như ảnh demo — dây được tràn khỏi mép trên / dưới hero), tâm khung bao đặt giữa ô
      fitTo(w, h, R, range = 0, widthOnly = false) {
        if (!fitPts) measureFit();
        const cam = fitCam || (fitCam = new T.PerspectiveCamera());
        cam.fov = camera.fov; cam.near = camera.near; cam.far = camera.far; cam.aspect = w / h; cam.zoom = 1; cam.clearViewOffset(); cam.updateProjectionMatrix();
        // [pa-1.8.5] đo từ camera tham chiếu refCam (không phải camPos) — KV_FIT trong scene (14) được chỉnh trên khung đo này
        const off = refCam.clone().sub(camTarget).multiplyScalar(Math.max(1, 1.4 / cam.aspect)), v = new T.Vector3(), Y = new T.Vector3(0, 1, 0);
        root.updateMatrix();
        let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
        for (const k of [-1, -.5, 0, .5, 1]) {
          cam.position.copy(off).applyAxisAngle(Y, T.MathUtils.degToRad(range * k)).add(camTarget); cam.lookAt(camTarget); cam.updateMatrixWorld(true);
          for (const p of fitPts) { v.copy(p).applyMatrix4(root.matrix).project(cam); if (v.x < x0) x0 = v.x; if (v.x > x1) x1 = v.x; if (v.y < y0) y0 = v.y; if (v.y > y1) y1 = v.y; }
        }
        const bw = (x1 - x0) / 2 * w, bh = (y1 - y0) / 2 * h, zoom = (widthOnly ? R.w / bw : Math.min(R.w / bw, R.h / bh)) * .97;
        const cx = (x0 + x1) / 4 * w, cy = (y0 + y1) / 4 * h;   // tâm khung bao so với tâm hình (px, ở zoom 1)
        return { x: (R.x + R.w / 2 - cx * zoom) / w, y: (R.y + R.h / 2 + cy * zoom) / h, zoom };
      },
      fitReset() { fitPts = null; },
      update(dt) {
        tick(dt); pose(); crtTime.value = (crtTime.value + dt) % 1000;   // [pa-1.9.4] đồng hồ nhiễu màn CRT
        vessel.update(state); specimen.update(state); conduits.update(state); screens.forEach((sc) => sc.update(state));
      },
      render() {
        effectsResize(); bloom.strength = state.bloomStrength; bloom.radius = state.bloomRadius; bloom.threshold = state.bloomThreshold;
        const background = scene.background, fog = scene.fog;
        // [pa-1.7.0] lượt quầng sáng dùng lại bản đồ bóng của khung trước (chỉ ảnh hưởng quầng sáng mờ ½ độ phân giải quanh logo → không thấy khác);
        // khung đầu tiên chưa có bản đồ bóng thì vẽ ngay ở lượt này.
        if (!key.shadow.map) renderer.shadowMap.needsUpdate = true;
        try { scene.background = black; scene.fog = null; glowMask(true); glowComposer.render(); }
        finally { scene.background = background; scene.fog = fog; for (const [obj, m, v] of saved) { obj.material = m; obj.visible = v; } }
        renderer.shadowMap.needsUpdate = true;   // [pa-1.7.0] bóng đổ: vẽ lại đúng 1 lần / khung, ở lượt chính (như trước, cùng trạng thái vật thể)
        composer.render();
      },
      /* [pa-1.7.0] BIÊN DỊCH SHADER TRƯỚC, KHÔNG CHẶN TRANG: three.js mặc định biên dịch shader ĐỒNG BỘ ở khung vẽ đầu → luồng chính đứng ~3–4 giây
         ở lần tải đầu (đo trên Chrome/Windows, chưa có cache shader) → màn loading đứng hình. compileAsync dùng KHR_parallel_shader_compile: GPU biên dịch
         nền, trang vẫn chạy. Biên dịch đúng biến thể sẽ dùng: vẽ vào render target của composer (không tone mapping, màu tuyến tính) — lượt chính,
         rồi lượt quầng sáng (không sương mù, vật liệu đen). Lỗi / trình duyệt cũ → bỏ qua (khung đầu tự biên dịch như cũ).
         [pa-1.7.0] + 2 nhóm compileAsync KHÔNG tự lo (đo: ~0.5 giây biên dịch đồng bộ ở khung đầu nếu bỏ qua):
           • bản đồ bóng: three vẽ vật đổ bóng bằng MeshDepthMaterial nội bộ (side / map / alpha… chép từ vật liệu gốc — xem WebGLShadowMap
             getDepthMaterial) → dựng bản sao nhẹ của các vật đổ bóng mang vật liệu độ sâu y hệt, biên dịch với đèn của cảnh thật.
           • hậu kỳ: bloom (lọc sáng, 5 lượt làm mờ, gộp, cộng), lượt trộn quầng sáng, OutputPass (defines tone mapping / sRGB như OutputPass.render).
         Biến thể nào lệch (three đổi cách làm) → khung đầu tự biên dịch phần đó như cũ, không lỗi. */
      async precompile() {
        if (typeof renderer.compileAsync !== 'function') return;
        const prev = renderer.getRenderTarget(), background = scene.background, fog = scene.fog, jobs = [];
        try {
          effectsResize();   // render target đúng cỡ khung ngay từ đầu (khỏi cấp phát lại ở khung đầu)
          renderer.setRenderTarget(composer.renderTarget1);
          await renderer.compileAsync(scene, camera);
          try {
            scene.background = black; scene.fog = null; glowMask();
            for (const s of saved) if (!s[0].visible) s[0].material = darkMat;   // compile() duyệt cả vật đang ẩn → đừng biên dịch thừa vật liệu gốc của chúng (không sương mù)
            renderer.setRenderTarget(glowComposer.renderTarget1); jobs.push(renderer.compileAsync(scene, camera));
          } finally { scene.background = background; scene.fog = fog; for (const [obj, m, v] of saved) { obj.material = m; obj.visible = v; } }
          // bản đồ bóng (vẽ vào render target, không sương mù / môi trường; đèn lấy từ cảnh thật qua tham số targetScene)
          const SIDE = { [T.FrontSide]: T.BackSide, [T.BackSide]: T.FrontSide, [T.DoubleSide]: T.DoubleSide }, depthScene = new T.Scene(), dms = new Map();
          scene.traverseVisible((obj) => {
            const m = obj.material;
            if (!obj.castShadow || !(obj.isMesh || obj.isLine || obj.isPoints) || !m || Array.isArray(m) || !m.visible) return;
            let d = obj.customDepthMaterial || dms.get(m);
            if (!d) {
              d = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking }); dms.set(m, d);
              d.side = m.shadowSide ?? SIDE[m.side]; d.wireframe = !!m.wireframe;
              d.map = m.map || null; d.alphaMap = m.alphaMap || null; d.alphaTest = m.alphaTest || 0;
              d.displacementMap = m.displacementMap || null; d.displacementScale = m.displacementScale ?? 1; d.displacementBias = m.displacementBias || 0;
              d.clipShadows = !!m.clipShadows; d.clippingPlanes = m.clippingPlanes || null; d.clipIntersection = !!m.clipIntersection;
            }
            let p; try { p = obj.clone(false); } catch (e) { return; }   // lớp con tuỳ biến không clone được → bỏ qua vật đó
            p.material = d; depthScene.add(p);
          });
          // (KHÔNG dispose các vật liệu độ sâu tạm: dispose sẽ nhả luôn chương trình vừa biên dịch trước khi bản đồ bóng kịp dùng; bỏ đi thì GC tự dọn)
          renderer.setRenderTarget(composer.renderTarget1);
          if (depthScene.children.length) jobs.push(renderer.compileAsync(depthScene, camera, scene));
          // hậu kỳ (quad toàn khung; cảnh không đèn như FullScreenQuad)
          const TM = { [T.LinearToneMapping]: 'LINEAR', [T.ReinhardToneMapping]: 'REINHARD', [T.CineonToneMapping]: 'CINEON', [T.ACESFilmicToneMapping]: 'ACES_FILMIC', [T.AgXToneMapping]: 'AGX', [T.NeutralToneMapping]: 'NEUTRAL' };
          if (outPass._toneMapping !== renderer.toneMapping || outPass._outputColorSpace !== renderer.outputColorSpace) {
            outPass._toneMapping = renderer.toneMapping; outPass._outputColorSpace = renderer.outputColorSpace;
            const df = outPass.material.defines = {};
            if (T.ColorManagement.getTransfer(renderer.outputColorSpace) === T.SRGBTransfer) df.SRGB_TRANSFER = '';
            if (TM[renderer.toneMapping]) df[TM[renderer.toneMapping] + '_TONE_MAPPING'] = '';
            outPass.material.needsUpdate = true;
          }
          const fx = new T.Scene(), quad = new T.PlaneGeometry(2, 2);
          for (const m of [bloom.materialHighPassFilter, ...(bloom.separableBlurMaterials || []), bloom.compositeMaterial, bloom.blendMaterial, mixPass.material, outPass.material]) if (m) fx.add(new T.Mesh(quad, m));
          jobs.push(renderer.compileAsync(fx, camera));
          await Promise.all(jobs);
        } catch (e) { console.warn('[hero-kv] không biên dịch trước được shader (bỏ qua):', e); }
        finally { renderer.setRenderTarget(prev); }
      },
      pulse() { state.pulse = 1; },
    };
  }

  /* [HIỆU ỨNG] initHeroKV(THREE, A, hero, opts) — đặt KV Incubator vào hero. opts: { assets, bg, addons } · trả { celebrate, gush, hold(v), tune, dispose }
     [pa-1.1.0] BẢNG CHỈNH KV — chỉ dựng khi trang có section#kv-editor (xem [VIEW: KvEditor] trong pa-index.html):
       • Mặc định (KHÔNG chỉnh): KV không nhận chuột / con lăn / chạm → cuộn trang bình thường
         (trước đây OrbitControls luôn bật nên con lăn trên hero thành zoom object, không cuộn xuống được các khối dưới).
       • Bấm "Chỉnh KV 3D" → chế độ chỉnh: kéo = xoay, Shift + kéo = dời, Ctrl/⌘ + cuộn (hoặc chụm 2 ngón trên touchpad) = zoom;
         cuộn thường VẪN cuộn trang. Phím Space (tạm dừng) / H (thoát) / nhấp đúp (camera tới cụm) chỉ có tác dụng khi đang chỉnh.
         Esc: thu gọn thông số → Esc lần nữa: thoát chế độ chỉnh. Nút "Xong": thoát.
       • Bảng chỉnh lỗi (không nạp được ui.js / lil-gui…) → chỉ console.warn, KV vẫn chạy (không có bảng). */
  async function initHeroKV(THREE, A, hero, opts = {}) {
    const cv = doc.createElement('canvas'); cv.className = 'lab-cv kv-cv'; cv.setAttribute('aria-hidden', 'true'); hero.insertBefore(cv, hero.firstChild);
    /* [pa-1.7.0] antialias: false — mọi lượt vẽ đi qua EffectComposer (render target riêng, MSAA 4×); canvas chỉ nhận 1 lớp phủ kín khung (OutputPass)
       → khử răng cưa ở canvas là thừa: tốn thêm 1 bộ đệm đa mẫu cỡ cả hero + bước resolve mỗi khung. Hình không đổi. */
    const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance' });
    /* [pa-1.7.0] TỈ LỆ ĐIỂM ẢNH: tối đa min(1.7, devicePixelRatio) như preset "Độ phân giải preview" 1.7, NHƯNG tổng điểm ảnh canvas ≤ KV_PX_BUDGET
       (màn 2K/4K ở 150–200% không phải vẽ 6–8 triệu điểm / khung; không bao giờ thấp hơn 1 điểm ảnh / px CSS vì lý do này) × qScale (tự thích ứng, xem adapt()).
       Chỉnh tay "Độ phân giải preview" ở bảng chỉnh KV → dùng đúng số đó (manualRatio), bỏ tự thích ứng. Áp trong resize() bằng setDrawingBufferSize. */
    const KV_PX_BUDGET = 4.2e6;
    let manualRatio = null, qScale = 1;
    { const setPR = renderer.setPixelRatio.bind(renderer); renderer.setPixelRatio = (v) => { manualRatio = v; setPR(v); }; }
    const targetRatio = (w, h) => {
      if (manualRatio) return manualRatio;
      // [pa-1.9.13] màn nét cao (dpr ≥ 1.5): tự thích ứng KHÔNG giảm dưới 1.5 (trước: tới 0.8 → iPhone vẽ chậm hơn 55fps là KV mờ hẳn; localhost không bị vì
      // bản chỉnh lưu "Độ phân giải preview" 1.5 = khoá cứng 1.5). Điện thoại (≤ 760px, canvas nhỏ): trần 2 thay vì 1.7.
      const dpr = Math.max(1, devicePixelRatio || 1);
      const cap = Math.min(w <= 760 ? 2 : 1.7, dpr, Math.max(1, Math.sqrt(KV_PX_BUDGET / Math.max(1, w * h))));
      return Math.max(Math.min(cap, dpr >= 1.5 ? 1.5 : .8), Math.round(cap * qScale * 100) / 100);
    };
    let kv;
    try { kv = await buildIncubatorKV(THREE, A, renderer, { svg: (opts.assets || 'assets/') + 'kv/logo.svg', bg: opts.bg }); }
    catch (e) { renderer.dispose(); cv.remove(); throw e; }
    const panel = doc.getElementById('kv-editor');
    let editor = null, controls = null, editing = false;
    const rad = THREE.MathUtils.degToRad, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    /* [pa-1.2.0] KV XOAY THEO CHUỘT: cả cụm KV nằm trong nhóm pivot (gốc toạ độ = tâm KV) → nghiêng mượt về phía con trỏ khi rê trên hero
       (con trỏ ở tâm KV = đứng yên; ra khỏi hero = về giữa). Chuột / bút thôi — chạm (điện thoại) không có "rê" nên bỏ qua.
       Khi đang chỉnh: con trỏ trên bảng chỉnh hoặc đang kéo xoay camera → giữ nguyên góc. Chỉnh ở tab Camera → "Xoay theo chuột". */
    const follow = { on: true, yaw: 18, pitch: 18, smooth: 4 };   // [pa-1.9.11] bản chỉnh 04/12 (trước: 12, 6, 5.8)   // [pa-1.8.5] = scene (14).json (Độ bám 4 → 5.8)
    const pivot = new THREE.Group(); pivot.name = 'Xoay theo chuột'; kv.scene.add(pivot); pivot.add(kv.root);
    let ptr = null, fy = 0, fx = 0;
    /* [pa-1.9.8] con trỏ nằm trên NÚT / LINK có chức năng (menu, Bão Vote, nút Chỉnh KV, link…) → coi như không có con trỏ: KV thôi nghiêng theo chuột, về giữa và TỰ XOAY. */
    const CTL = 'a[href], button, [role="button"], input, select, textarea, label, summary, [tabindex]:not([tabindex="-1"])';
    const onCtl = (el) => !!(el && el.closest && el.closest(CTL));
    addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch') ptr = { x: e.clientX, y: e.clientY, t: e.target, b: e.buttons, ctl: onCtl(e.target) }; }, { passive: true });
    doc.documentElement.addEventListener('mouseleave', () => { ptr = null; });
    addEventListener('blur', () => { ptr = null; });
    /* [pa-1.9.7] ĐIỆN THOẠI: ngón tay chạm / kéo trên hero = "con trỏ" → KV nghiêng theo ngón tay (cả khi đang vuốt cuộn); nhấc tay 0.6s → thả,
       KV về giữa và tự xoay lại. (pointermove của cảm ứng bị trình duyệt huỷ khi bắt đầu cuộn → dùng touch events.) */
    let touchT = 0;
    const onTouch = (e) => { const p = e.touches && e.touches[0]; if (!p) return; clearTimeout(touchT); ptr = { x: p.clientX, y: p.clientY, t: e.target, b: 0, touch: true, ctl: onCtl(e.target) }; };
    const offTouch = (e) => { if (e.touches && e.touches.length) return; clearTimeout(touchT); touchT = setTimeout(() => { if (ptr && ptr.touch) ptr = null; }, 600); };
    hero.addEventListener('touchstart', onTouch, { passive: true }); hero.addEventListener('touchmove', onTouch, { passive: true });
    hero.addEventListener('touchend', offTouch, { passive: true }); hero.addEventListener('touchcancel', offTouch, { passive: true });
    /* [pa-1.9.7] TỰ XOAY ↔ CON TRỎ: con trỏ (chuột / ngón tay) đang ở trên màn hình → TẮT tự xoay (KV chỉ nghiêng theo con trỏ); chuột rời khỏi cửa sổ
       (hoặc nhấc tay) → tự xoay chạy lại. Tắt / bật mượt: spinGain 0 ↔ 1 (~0.25s), tự xoay dừng / chạy tiếp ĐÚNG góc đang có (không giật về góc đầu).
       Đang mở bảng chỉnh KV: không tắt (để xem trước tự xoay khi chỉnh). */
    let spinGain = 1;
    function followStep(dt) {
      if (!follow.on || !ptr || (ptr.ctl && !editing)) fy = fx = 0;   // [pa-1.9.8] trên nút → về giữa
      else if (!(panel && panel.contains(ptr.t)) && !(editing && ptr.b)) {
        const r = hero.getBoundingClientRect(), f = frameCurrent();
        if (ptr.x < r.left || ptr.x > r.right || ptr.y < r.top || ptr.y > r.bottom) fy = fx = 0;
        else { fy = clamp((ptr.x - r.left - r.width * f.x) / (r.width / 2), -1, 1) * rad(follow.yaw); fx = clamp((ptr.y - r.top - r.height * f.y) / (r.height / 2), -1, 1) * rad(follow.pitch); }
      }
      const k = 1 - Math.exp(-dt * follow.smooth);
      pivot.rotation.y += (fy - pivot.rotation.y) * k; pivot.rotation.x += (fx - pivot.rotation.x) * k;
    }
    /* [pa-1.2.0] TỰ XOAY CAMERA (tab Camera): "Liên tục 360°" = OrbitControls.autoRotate gốc; "Qua lại ± góc" = dao động quanh góc nhìn lúc bật
       từ +góc tới −góc; "Tới góc rồi về" = từ góc nhìn lúc bật xoay tới +góc rồi quay về, lặp lại. Tốc độ (đỉnh) = "Tốc độ xoay" × 6°/s như chế độ liên tục;
       tốc độ âm = đổi chiều. Hai chế độ lặp tự xoay camera quanh điểm nhìn (trục đứng) — kéo xoay tay khi đang chỉnh vẫn dùng được.
       [pa-1.3.0] thông số lấy từ preset (kv.spin: bật, tốc độ, kiểu, góc) và chạy CẢ KHI trang không có bảng chỉnh (không có OrbitControls → tự xoay
       vị trí camera quanh điểm nhìn). Có bảng chỉnh: "Tự xoay camera" / "Tốc độ xoay" gắn vào OrbitControls như cũ (giá trị đầu = preset). */
    const SPIN_MODES = ['Liên tục 360°', 'Qua lại ± góc', 'Tới góc rồi về'];
    const spin = kv.spin;
    if (!SPIN_MODES.includes(spin.mode)) spin.mode = SPIN_MODES[0];
    let spinPhase = 0, spinPrev = 0, spinMode = '';
    const spinOffset = new THREE.Vector3(), Yup = new THREE.Vector3(0, 1, 0);
    function orbitBy(target, a) { spinOffset.subVectors(kv.camera.position, target).applyAxisAngle(Yup, a); kv.camera.position.copy(target).add(spinOffset); }
    const cameras = { update(dt) {
      spinGain += ((ptr && !ptr.ctl && !editing ? 0 : 1) - spinGain) * (1 - Math.exp(-dt * 8)); if (spinGain < .002) spinGain = 0;   // [pa-1.9.7]
      dt *= spinGain;
      const target = controls ? controls.target : kv.cameraTarget;
      const on = controls ? controls.autoRotate : spin.on, sp = (controls ? controls.autoRotateSpeed : spin.speed) || 0;
      if (spin.mode !== spinMode) { spinMode = spin.mode; spinPhase = spinPrev = 0; }   // đổi kiểu → bắt đầu lại từ góc nhìn hiện tại (không giật)
      if (!on || spin.mode === SPIN_MODES[0]) {
        spinPhase = spinPrev = 0;
        if (controls) controls.update(dt);
        else if (on && sp) { orbitBy(target, -rad(sp * 6) * dt); kv.camera.lookAt(target); }   // cùng chiều + tốc độ autoRotate của OrbitControls (6°/s × tốc độ)
        return;
      }
      const A = rad(Math.max(1, spin.range)), oneWay = spin.mode === SPIN_MODES[2];
      spinPhase += dt * Math.abs(rad(sp * 6)) / A * (oneWay ? 2 : 1);
      const a = oneWay ? Math.sign(sp || 1) * A * (1 - Math.cos(spinPhase)) / 2 : Math.sign(sp || 1) * A * Math.sin(spinPhase);
      orbitBy(target, a - spinPrev); spinPrev = a;
      if (controls) { controls.autoRotate = false; controls.update(dt); controls.autoRotate = true; } else kv.camera.lookAt(target);
    } };
    /* [pa-1.7.0] BẢNG CHỈNH KV NẠP KHI CẦN: ui.js + lil-gui + editor-chrome.js + OrbitControls (~10 module) trước đây nạp + dựng ngay lúc tải trang
       dù chưa ai bấm → nay chỉ nạp khi bấm "Chỉnh KV 3D" (nút hiện ngay khi KV xong). Ngoại lệ: trình duyệt này có bản chỉnh lưu (localStorage LS_KV)
       → nạp ngay lúc tải để áp bản chỉnh trước khi màn loading gỡ (như pa-1.6.0). Lỗi nạp → console.warn, ẩn nút, KV vẫn chạy. */
    const LS_KV = 'wy26-kv-editor';
    let editorP = null;
    const ensureEditor = () => editorP || (editorP = loadEditor());
    async function loadEditor() {
      try {
        const base = new URL('weyoung-incubator/src/', doc.baseURI).href, addonBase = opts.addons || DEFAULTS.addons;
        const [{ setupUI }, { incubatorViews }, { fluidControls, fluidColors }, { OrbitControls }] = await Promise.all([
          import(base + 'ui.js'), import(base + 'incubator/state.js'), import(base + 'incubator/logo-fluid.js'), import(addonBase + 'controls/OrbitControls.js'),
        ]);
        controls = new OrbitControls(kv.camera, cv);
        controls.enableDamping = true; controls.dampingFactor = .08; controls.target.copy(kv.cameraTarget);
        controls.enabled = false; controls.enableZoom = false;
        controls.autoRotate = spin.on; controls.autoRotateSpeed = spin.speed;   // [pa-1.3.0] tự xoay theo preset
        cv.style.touchAction = '';   // OrbitControls tự đặt touch-action:none (chặn vuốt cuộn trang trên điện thoại) → chỉ bật lại khi đang chỉnh
        const views = { ...incubatorViews, overview: { position: kv.cameraHome.toArray(), target: kv.cameraTarget.toArray() } };
        Object.assign(cameras, {
          camera: kv.camera, controls,
          // [pa-1.3.0] về góc nhìn mới → nhịp "qua lại / tới góc rồi về" bắt đầu lại quanh góc đó (trước đây lệch tâm theo pha đang xoay dở)
          view(name) { const view = views[name] || views.overview; kv.camera.position.fromArray(view.position); controls.target.fromArray(view.target); spinPhase = spinPrev = 0; controls.update(); kv.render(); },
          cancelTransition() {},
        });
        const metadata = {
          id: 'weyoung-incubator', title: 'Incubator', openPanel: false,
          extraControls: [
            ['rigTilt','Góc nghiêng cụm (°)',-45,45,1], ['rigPitch','Ngả trước / sau (°)',-30,30,1],
            ['logoFloat','Biên độ lơ lửng',0,.3,.005], ['logoSwing','Góc dao động logo',0,.5,.01],
            ['monitorBrightness','Sáng màn hình',.2,1.5,.05], ['alertThreshold','Ngưỡng alert năng lượng',.25,1,.01],
          ],
          opticalControls: [
            ['logoGlow','Phát sáng bên trong',0,6,.05], ['logoScatter','Tán xạ dưới bề mặt',0,3,.05],
            ['logoDensity','Mật độ vật liệu',.2,5,.05], ['logoPearl','Ánh xanh giao thoa',0,1,.01],
            ['bloomStrength','Quầng sáng',0,1.5,.01], ['bloomRadius','Độ lan quầng sáng',0,1,.01],
            ['bloomThreshold','Ngưỡng quầng sáng',.5,4,.05], ...fluidControls,
          ], opticalColors: fluidColors, liquidRange: [-2.5,2.5], maxBubbles: 240,
          views: {'Toàn cảnh':'overview','Logo trong bình':'core','Khớp & ống năng lượng':'reactor','Monitor nuôi cấy':'monitor','Monitor năng lượng':'energy','Ngàm phía sau':'mount'},
          notes: {
            camera: 'Kéo để xoay · Shift + kéo để dời · Ctrl/⌘ + cuộn để zoom (cuộn thường vẫn cuộn trang). Tự xoay: liên tục, qua lại ± góc, hoặc tới góc rồi về. Xoay theo chuột: KV nghiêng theo con trỏ khi rê trên hero.',
            light: 'Nền gradient / màu đơn (màu hiện ra đúng màu chọn), đèn, phản xạ môi trường, phơi sáng.',
            move: 'Dây dẫn năng lượng: chỉnh hướng, độ cong, uốn, chiều dài từng dây (2 đầu dây giữ nguyên chỗ gắn). Bên dưới: vị trí / tỉ lệ / xoay từng cụm — nhấp đúp vào vật để đưa camera lại gần.',
          },
          customBackground: true, extendUI: extraControls, optionalControllers: [],
        };
        /* [pa-1.2.0] control riêng của trang (ui.js gọi qua metadata.extendUI, TRƯỚC khi chụp thông số ban đầu → Lưu / Mở / Khôi phục đều gồm):
             tab Ánh sáng & môi trường → "Nền · gradient / màu đơn" (đầu tab) · tab Camera → kiểu tự xoay + "Xoay theo chuột"
             tab Di chuyển → "Dây dẫn năng lượng" (đầu tab, mỗi dây 1 nhóm). optionalControllers: tệp JSON lưu từ bản cũ (chưa có các control này) vẫn mở được. */
        function extraControls({ folders: F, add, folder }) {
          const opt = metadata.optionalControllers, names = (f) => f.controllers.filter((c) => typeof c.getValue() !== 'function').map((c) => c._name);
          const chain = (c, fn) => { if (!c) return; const prev = c._onChange; c.onChange(function (v) { if (prev) prev.call(this, v); fn(v); }); };
          // ---- Nền
          const B = kv.background, spec = B.spec, bgF = folder('Nền · gradient / màu đơn', F.general); F.general.$children.prepend(bgF.domElement); bgF.open();
          let paintQ = false;   // Khôi phục / Mở JSON đổi ~13 control nền liền nhau → tính lại texture nền 1 lần
          const paintSoon = () => { if (!paintQ) { paintQ = true; queueMicrotask(() => { paintQ = false; B.paint(); }); } };
          const bo = { mode: spec.mode, solid: spec.solid, angle: spec.angle };
          spec.stops.forEach(([c, p], i) => { bo['c' + i] = c; bo['p' + i] = p; });
          const repaint = () => {
            Object.assign(spec, { mode: bo.mode, solid: bo.solid, angle: bo.angle }); spec.stops.forEach((s, i) => { s[0] = bo['c' + i]; s[1] = bo['p' + i]; });
            const g = bo.mode === 'Gradient'; solidC.show(!g); angleC.show(g); stopCs.forEach((c) => c.show(g));
            paintSoon();
          };
          bgF.add(bo, 'mode', ['Gradient', 'Màu đơn']).name('Kiểu nền').onChange(repaint);
          const solidC = bgF.addColor(bo, 'solid').name('Màu nền đơn').onChange(repaint);
          const angleC = add(bgF, bo, 'angle', 'Góc gradient (°)', 0, 360, 1).onChange(repaint);
          const stopCs = [];
          spec.stops.forEach((_, i) => stopCs.push(bgF.addColor(bo, 'c' + i).name(`Màu ${i + 1}`).onChange(repaint), add(bgF, bo, 'p' + i, `Vị trí màu ${i + 1} (%)`, 0, 100, 1).onChange(repaint)));
          bgF.add({ demo() {
            Object.assign(bo, { mode: 'Gradient', angle: B.demo.angle }); B.demo.stops.forEach(([c, p], i) => { bo['c' + i] = c; bo['p' + i] = p; });
            bgF.controllers.forEach((c) => c.updateDisplay()); repaint();
          } }, 'demo').name('Dùng lại gradient mặc định');   // [pa-1.3.0] = gradient của scene (3).json
          repaint();
          opt.push({ path: [F.general._title, bgF._title], controllers: names(bgF) });
          // phơi sáng / tone mapping đổi → tính lại màu nền cho đúng; ô "Tone mapping" hiển thị đúng chế độ đang dùng (trước đây luôn ghi ACES dù cảnh dùng Neutral)
          const gc = (p) => F.general.controllers.find((c) => c.property === p), toneC = gc('tone');
          chain(gc('toneMappingExposure'), paintSoon); chain(toneC, paintSoon);
          if (toneC) toneC.setValue({ [THREE.NeutralToneMapping]: 'Neutral', [THREE.ACESFilmicToneMapping]: 'ACES', [THREE.LinearToneMapping]: 'Linear' }[renderer.toneMapping] || 'Neutral');
          // ---- Camera: kiểu tự xoay (đặt ngay dưới "Tốc độ xoay") + xoay theo chuột
          const C = F.camera, speedC = C.controllers.find((c) => c.property === 'autoRotateSpeed');
          const modeC = C.add(spin, 'mode', SPIN_MODES).name('Kiểu tự xoay'), rangeC = add(C, spin, 'range', 'Xoay tới góc (°)', 5, 180, 1);
          if (speedC) speedC.domElement.after(modeC.domElement, rangeC.domElement);
          modeC.onChange((v) => rangeC.show(v !== SPIN_MODES[0])); rangeC.show(spin.mode !== SPIN_MODES[0]);
          opt.push({ path: [C._title], controllers: [modeC._name, rangeC._name] });
          const fF = folder('Xoay theo chuột', C); fF.open();
          add(fF, follow, 'on', 'Bật xoay theo chuột');
          add(fF, follow, 'yaw', 'Góc ngang tối đa (°)', 0, 45, .5);
          add(fF, follow, 'pitch', 'Góc dọc tối đa (°)', 0, 30, .5);
          add(fF, follow, 'smooth', 'Độ bám (cao = nhanh)', .5, 15, .1);
          opt.push({ path: [C._title, fF._title], controllers: names(fF) });
          // ---- Dây dẫn năng lượng (đầu tab Di chuyển)
          const wF = folder('Dây dẫn năng lượng', F.objects); F.objects.$children.prepend(wF.domElement); wF.open();
          const hoseFolders = kv.conduits.hoses.map((h) => {
            // [pa-1.8.5] giá trị đầu = hình dây mặc định (h.shape = HOSE_SHAPE của scene (14), đã uốn lúc dựng) → "Đặt lại" / "Khôi phục mặc định" về đúng số đó
            const p = h.shape || { dir: 0, curve: 1, twist: 0, length: 1 }, f = folder(h.name, wF), apply = () => kv.conduits.shapeHose(h, p);
            add(f, p, 'dir', 'Hướng (°)', -180, 180, 1).onChange(apply);
            add(f, p, 'curve', 'Độ cong (×)', 0, 2.5, .01).onChange(apply);
            add(f, p, 'twist', 'Uốn (°)', -180, 180, 1).onChange(apply);
            add(f, p, 'length', 'Chiều dài (×)', .5, 2, .01).onChange(apply);
            f.add({ reset() { f.controllers.forEach((c) => { if (typeof c.getValue() !== 'function') c.reset(); }); } }, 'reset').name('Đặt lại dây này');
            opt.push({ path: [F.objects._title, wF._title, f._title], controllers: names(f) });
            return f;
          });
          hoseFolders[0].open();
          wF.add({ resetAll() { hoseFolders.forEach((f) => f.controllers.forEach((c) => { if (typeof c.getValue() !== 'function') c.reset(); })); } }, 'resetAll').name('Đặt lại tất cả dây');
          // ---- [pa-1.5.2] "Toàn bộ hệ thống Incubator": thêm "Xoay X (°)" ngay dưới "Xoay Y (°)" — nghiêng cả cụm quanh trục ngang
          //      (cộng thêm vào "Ngả trước / sau" của tab Chuyển động; pose() áp mỗi khung). Tệp JSON cũ chưa có ô này vẫn mở được (optionalControllers).
          const sysF = F.objects.folders.find((f) => f._title === 'Toàn bộ hệ thống Incubator');
          if (sysF) {
            const rotX = add(sysF, kv.state, 'rigRotX', 'Xoay X (°)', -180, 180, 1).onChange(() => refit());
            const rotZ = add(sysF, kv.state, 'rigRotZ', 'Xoay Z (°)', -180, 180, 1).onChange(() => refit());   // [pa-1.5.3]
            const rotY = sysF.controllers.find((c) => c._name === 'Xoay Y (°)');
            if (rotY) rotY.domElement.after(rotX.domElement, rotZ.domElement);
            opt.push({ path: [F.objects._title, sysF._title], controllers: [rotX._name, rotZ._name] });
          }
          // ---- [pa-1.5.3] tab Camera → "Khung KV theo breakpoint": kiểu vừa 8 cột + dời / phóng to riêng từng breakpoint desktop (1920 / 1440 / 1280).
          //      Chỉnh ở breakpoint nào thì xem ở đúng bề ngang màn đó (≥ 1680 = 1920 · ≥ 1360 = 1440 · còn lại = 1280). Chép số vào KV_FIT để làm mặc định.
          const kF = folder('Khung KV theo breakpoint', C); kF.open();
          kF.add(KV_FIT, 'mode', ['Vừa bề ngang 8 cột (như demo)', 'Trọn 8 cột (cả chiều cao)']).name('Kiểu vừa 8 cột').onChange(() => refit());
          const kNames = [];
          // [pa-1.9.0] + "Breakpoint mobile" (màn ≤ 760 — xem trên điện thoại / chế độ giả lập điện thoại của trình duyệt). Tệp JSON cũ chưa có nhóm này vẫn mở được.
          for (const bp of ['1920', '1440', '1280', 'mobile']) {
            const bF = folder('Breakpoint ' + bp, kF);
            add(bF, KV_FIT[bp], 'dx', 'Dời ngang (%)', -40, 40, .5).onChange(() => refit());
            add(bF, KV_FIT[bp], 'dy', 'Dời dọc (%)', -40, 40, .5).onChange(() => refit());
            add(bF, KV_FIT[bp], 'zoom', 'Phóng to (×)', .5, 2, .01).onChange(() => refit());
            opt.push({ path: [C._title, kF._title, bF._title], controllers: names(bF) });
            if (bp === kvBreakpoint()) bF.open();
          }
          opt.push({ path: [C._title, kF._title], controllers: ['Kiểu vừa 8 cột'] });
        }
        editor = setupUI({
          canvas: cv, world: { scene: kv.scene, renderer, key: kv.key, hemisphere: kv.hemisphere, hasGround: false }, cameras,
          logo: { group: kv.specimen.group, uniforms: kv.vessel.uniforms },
          lab: { root: kv.root, specimen: kv.specimen, vessel: kv.vessel, mount: kv.mount, conduits: kv.conduits, screens: kv.screens, metadata },
          resize, render: () => kv.render(), state: kv.state, materials: kv.materials, lighting: kv.editorLighting,
          isActive: () => editing, onHide: () => setEditing(false),
        });
        // [pa-1.2.0] gộp vẽ lại: trước đây MỖI control đổi (và mỗi lần OrbitControls cập nhật) vẽ ngay 1 khung → Khôi phục / Mở JSON (~150 control)
        // vẽ ~150 khung liền, đứng hình vài giây; khi vòng vẽ đang chạy thì vẽ thừa gấp đôi. Nay: hẹn 1 lần vẽ ở khung kế tiếp, và chỉ khi vòng vẽ đang dừng.
        /* [pa-1.6.0] TỰ LƯU BẢN CHỈNH: mỗi lần đổi thông số trong bảng chỉnh → ghi toàn bộ (giống tệp "Lưu thông số JSON") vào localStorage của trình duyệt;
           tải lại trang (F5) → tự áp bản chỉnh mới nhất, không cần mở lại tệp JSON. "Khôi phục mặc định" cũng được lưu (= quay về mặc định).
           Chỉ có trên máy / trình duyệt đã chỉnh (localStorage). Muốn đưa lên web cho mọi người: Lưu JSON rồi chép vào preset mặc định như cũ. */
        editor._applySaved = () => {   // gọi ở cuối initHeroKV (khi refit / requestRender đã sẵn sàng), trước khi màn loading gỡ
          try {
            const saved = JSON.parse(localStorage.getItem(LS_KV) || 'null');
            if (saved && saved.v === 1 && saved.settings && saved.settings.controllers) {
              editor.gui.load(saved.settings);
              Object.assign(KV_FIT['1440'], { dx: -6, dy: -4.5, zoom: 1.19 }); // 1440 breakpoint defaults are authoritative over stale local settings — [pa-1.8.5] = KV_FIT['1440'] mặc định (scene (14).json)
              editor.gui.controllersRecursive().filter((c) => c.object === KV_FIT['1440']).forEach((c) => c.updateDisplay());
              // lil-gui bỏ qua ô không có trong bản lưu (bản lưu cũ hơn code vẫn mở được)
              cameras.cancelTransition(); controls.update(); if (editor.chrome && editor.chrome.refresh) editor.chrome.refresh();
              refit();
              console.info('[hero-kv] đã áp bản chỉnh lưu lúc', new Date(saved.at).toLocaleString());
            }
          } catch (e) { console.warn('[hero-kv] bản chỉnh đã lưu không đọc được → dùng mặc định:', e); }
        };
        let lsT = 0;
        const persist = () => { clearTimeout(lsT); lsT = setTimeout(() => { try { localStorage.setItem(LS_KV, JSON.stringify({ v: 1, at: Date.now(), settings: editor.gui.save() })); } catch (e) {} }, 350); };
        editor.gui.onChange(() => { requestRender(); persist(); });
        controls.addEventListener('change', requestRender);
        // con lăn: chỉ zoom khi đang chỉnh VÀ giữ Ctrl/⌘ — chạy ở pha capture trên hero, TRƯỚC listener của OrbitControls trên canvas
        hero.addEventListener('wheel', (e) => { if (controls) controls.enableZoom = editing && (e.ctrlKey || e.metaKey); }, { capture: true, passive: true });
        // Esc: lần 1 editor-chrome thu gọn thông số; lần 2 (thông số đã gọn) → thoát chế độ chỉnh. Pha capture để đọc trạng thái TRƯỚC khi editor-chrome thu gọn.
        doc.addEventListener('keydown', (e) => { if (e.key === 'Escape' && editing && !editor.chrome.open) setEditing(false); }, true);
        editor._applySaved();   // [pa-1.6.0] bản chỉnh lưu trên máy (localStorage) — không có thì bỏ qua
        return true;
      } catch (e) {
        console.warn('[hero-kv] không dựng được bảng chỉnh KV (KV vẫn chạy, không có bảng):', e);
        if (controls) controls.dispose(); controls = null; cv.style.touchAction = '';
        if (editor && editor.gui) editor.gui.destroy(); editor = null;
        if (panel) panel.classList.remove('ready');   // không có bảng → ẩn nút "Chỉnh KV 3D"
        return false;
      }
    }
    /* bật/tắt chế độ chỉnh: OrbitControls + touch-action của canvas + class trạng thái (CSS: editor-chrome.css) */
    function setEditing(on) {
      if (!controls || !editor) return;
      editing = !!on;
      controls.enabled = editing; controls.enableZoom = false; cv.style.touchAction = editing ? 'none' : '';
      panel.classList.toggle('on', editing); doc.body.classList.toggle('kv-editing', editing);
      const openBtn = panel.querySelector('.kve-open'); if (openBtn) openBtn.setAttribute('aria-expanded', String(editing));
      if (editing) {
        const top = hero.getBoundingClientRect().top;
        if (Math.abs(top) > 40) {
          const target = Math.max(0, scrollY + top - 12);
          if (lenis) lenis.scrollTo(target);
          else scrollTo({ top: target, behavior: reducedScrollMotion.matches ? 'instant' : 'smooth' });
        }
      }
      else if (editor.chrome && editor.chrome.open) editor.chrome.collapse();
      kick();
    }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* [pa-1.7.0] primed: chưa biên dịch trước xong (kv.precompile ở cuối hàm) thì KHÔNG chạy vòng vẽ — IntersectionObserver / visibilitychange gọi kick()
       ngay khi gắn → trước đây vòng vẽ chạy song song lúc đang biên dịch nền → khung đầu vẫn tự biên dịch đồng bộ phần quầng sáng / bóng / hậu kỳ (~0.9 giây). */
    let W = 0, H = 0, visible = true, held = false, raf = 0, disposed = false, primed = false;
    const tuning = { x: null, y: null, zoom: null, scale: 1, rotation: 0 };
    let baseFrame = KV_FRAME.land;
    function frameCurrent() {
      return { ...baseFrame, x: tuning.x ?? baseFrame.x, y: tuning.y ?? baseFrame.y, zoom: tuning.zoom ?? baseFrame.zoom };
    }
    function applyTuning(values = {}) {
      Object.assign(tuning, values);
      kv.root.scale.setScalar(tuning.scale);
      kv.root.rotation.y = THREE.MathUtils.degToRad(tuning.rotation);
      if (W && H) kv.frame(W, H, frameCurrent(), false);
      kv.render(); kick();
      return { ...tuning };
    }
    function resize() {
      const w = Math.max(2, hero.clientWidth), h = Math.max(2, hero.clientHeight), r = targetRatio(w, h);
      if (w === W && h === H && r === renderer.getPixelRatio()) return;
      const sized = w !== W || h !== H, resetCamera = !W || !H; W = w; H = h;
      renderer.setDrawingBufferSize(w, h, r);   // [pa-1.7.0] = setPixelRatio(r) + setSize(w, h, false) trong 1 lần (đổi cỡ canvas 1 lần thay vì 2)
      if (sized) refit(resetCamera);
      if (reduce && primed) kv.render();
    }
    /* [pa-1.5.0] desktop màn ngang: KV nằm trong 8 cột lưới bên phải (cột 5 → 12, heroGrid).
       [pa-1.5.3] như ảnh demo 1920 / 1440 / 1280: mặc định chỉ vừa BỀ NGANG 8 cột (dây tràn khỏi mép trên / dưới hero như demo); kiểu "trọn 8 cột"
       = vừa cả chiều cao (bản pa-1.5.0). Sau đó cộng chỉnh tay THEO BREAKPOINT (KV_FIT[bp], bảng chỉnh → tab Camera → "Khung KV theo breakpoint"):
       dời ngang / dọc (% bề ngang / bề cao hero) + phóng to (×). Breakpoint theo bề ngang màn: ≥ 1680 → "1920" · ≥ 1360 → "1440" · còn lại → "1280". */
    // [pa-1.9.0] ≤ 760 → "mobile" (refit chỉ dùng 1920 / 1440 / 1280 ở nhánh > 760 nên không đổi desktop)
    function kvBreakpoint() { const vw = doc.documentElement.clientWidth || VP.w; return vw <= 760 ? 'mobile' : vw >= 1680 ? '1920' : vw >= 1360 ? '1440' : '1280'; }
    function refit(resetCamera = false) {
      if (!W || !H) return;
      const w = W, h = H;
      baseFrame = w / h >= 1.05 ? KV_FRAME.land : KV_FRAME.port;
      if (baseFrame === KV_FRAME.land && (doc.documentElement.clientWidth || VP.w) > 760) {
        const g = heroGrid(), hr = hero.getBoundingClientRect(), t = KV_FIT[kvBreakpoint()];
        const f = kv.fitTo(w, h, { x: g.left(4) - hr.left, y: g.edge, w: g.span(8), h: h - g.edge * 2 }, spin.on ? spin.range : 0, KV_FIT.mode !== 'Trọn 8 cột (cả chiều cao)');
        baseFrame = { x: f.x + t.dx / 100, y: f.y + t.dy / 100, zoom: f.zoom * t.zoom };
      } else if ((doc.documentElement.clientWidth || VP.w) <= 760) {
        // [pa-1.9.0] điện thoại: chỉnh tay theo breakpoint "mobile" (bảng chỉnh → tab Camera → "Khung KV theo breakpoint" → "Breakpoint mobile")
        const t = KV_FIT.mobile;
        baseFrame = { x: baseFrame.x + t.dx / 100, y: baseFrame.y + t.dy / 100, zoom: baseFrame.zoom * t.zoom };
      }
      kv.frame(w, h, frameCurrent(), resetCamera);
    }
    const ro = new ResizeObserver(resize); ro.observe(hero); resize();
    const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; if (panel) panel.classList.toggle('in-view', visible); kick(); }, { threshold: 0 }); io.observe(hero);
    const clock = new THREE.Clock();
    /* [pa-1.7.0] ĐỘ PHÂN GIẢI TỰ THÍCH ỨNG (máy yếu): đo khoảng cách giữa các khung KV thật sự vẽ; trung bình > 18ms (< ~55fps) trong 2 cửa sổ ~1 giây
       liên tiếp → giảm qScale 15% (tỉ lệ điểm ảnh giảm theo, thấp nhất 0.8). Không tự nâng lại (tránh nhấp nháy lên / xuống).
       [pa-1.7.1] ngưỡng 22ms → 18ms: đo trên GTX 1650 SUPER, màn ≥ 1440 chạy ~54fps (cứ vài khung rớt 1 khung = giật thấy rõ) mà ngưỡng cũ (< 45fps) không bắt.
       Màn 60Hz chạy đủ: TB 16.7ms (59Hz: 16.9ms) → không bị giảm oan.
       Chỉ đo sau khi màn loading + lớp phủ tan 1.5 giây (lúc đó GPU còn bận biên dịch shader / hiệu ứng mở màn), bỏ qua khung bị ngắt quãng (> 250ms),
       khi đang chỉnh KV và khi đã chỉnh tay "Độ phân giải preview". */
    const perf = { on: false, sum: 0, n: 0, slow: 0 };
    revealed.then(() => setTimeout(() => { perf.on = true; }, 1500));
    setTimeout(() => { perf.on = true; }, 10000);   // trang không gọi initLoader → revealed không bao giờ xong
    function adapt(ms) {
      if (!perf.on || manualRatio || editing || !ms || ms > 250) return;
      perf.sum += ms; perf.n++;
      if (perf.sum < 1000) return;
      const avg = perf.sum / perf.n; perf.sum = perf.n = 0;
      perf.slow = avg > 18 ? perf.slow + 1 : 0;
      if (perf.slow < 2 || qScale <= .5) return;
      perf.slow = 0; qScale = Math.max(.5, qScale * .85);
      const r = targetRatio(W, H);
      if (Math.abs(r - renderer.getPixelRatio()) > .005) { renderer.setDrawingBufferSize(W, H, r); console.info('[hero-kv] máy chậm (~' + Math.round(1000 / avg) + 'fps) → giảm độ phân giải KV còn ×' + r); }
    }
    let lastT = 0;
    function loop(now) {
      raf = 0; if (disposed || !visible || held || doc.hidden) return;
      if (!lastT || now - lastT >= MIN_FRAME_MS) {   // [pa-1.7.0] ≤ ~60fps (màn 120/144Hz bỏ qua khung xen kẽ — xem MIN_FRAME_MS)
        adapt(lastT ? now - lastT : 0); lastT = now;
        const dt = Math.min(clock.getDelta(), .05);
        followStep(dt); cameras.update(dt); kv.update(dt); kv.render();
      }
      raf = requestAnimationFrame(loop);
    }
    function kick() { if (!primed || reduce || disposed || raf || !visible || held || doc.hidden) return; clock.getDelta(); lastT = 0; raf = requestAnimationFrame(loop); }
    let renderPending = 0;
    function requestRender() { if (!primed || disposed || raf || renderPending) return; renderPending = requestAnimationFrame(() => { renderPending = 0; if (!raf && !disposed) { kv.update(0); kv.render(); } }); }
    doc.addEventListener('visibilitychange', kick);
    if (panel) {
      panel.classList.add('ready');   // nút "Chỉnh KV 3D" hiện ngay; bảng chỉnh nạp khi bấm (ensureEditor)
      const openBtn = panel.querySelector('.kve-open'), doneBtn = panel.querySelector('.kve-done');
      if (openBtn) openBtn.addEventListener('click', async () => {
        if (!editor) { openBtn.setAttribute('aria-busy', 'true'); openBtn.style.cursor = 'progress'; }
        const ok = await ensureEditor();
        openBtn.removeAttribute('aria-busy'); openBtn.style.cursor = '';
        if (ok) setEditing(true);
      });
      if (doneBtn) doneBtn.addEventListener('click', () => setEditing(false));
      let hasSaved = false; try { hasSaved = !!localStorage.getItem(LS_KV); } catch (e) {}
      if (hasSaved) await ensureEditor();   // có bản chỉnh lưu trên máy → nạp bảng ngay để áp trước khi màn loading gỡ (như pa-1.6.0)
    }
    kv.update(0);
    await Promise.race([kv.precompile(), new Promise((r) => setTimeout(r, 8000))]);   // [pa-1.7.0] biên dịch shader nền (tối đa 8s, quá thì khung đầu tự biên dịch)
    primed = true;
    kv.render(); kick();
    return {
      celebrate() { kv.pulse(); }, gush() { kv.pulse(); },
      hold(v) { held = !!v; kick(); },
      tune: applyTuning,
      state() { return { ratio: renderer.getPixelRatio(), qScale, spinGain: +spinGain.toFixed(3), pointer: !!ptr, tilt: [+pivot.rotation.x.toFixed(4), +pivot.rotation.y.toFixed(4)], cam: kv.camera.position.toArray().map((v) => +v.toFixed(3)) }; },   // [pa-1.9.7] đọc trạng thái (kiểm tra)
      dispose() { setEditing(false); disposed = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); if (controls) controls.dispose(); if (editor) editor.gui.destroy(); if (panel) panel.classList.remove('ready', 'in-view'); renderer.dispose(); cv.remove(); },
      get disposed() { return disposed; },
    };
  }



})(window);
