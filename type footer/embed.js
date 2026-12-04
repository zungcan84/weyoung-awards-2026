/* Layered Type — website embed.
   Usage:
     <script type="module" src="./layered-type/embed.js"></script>
     <layered-type text="WeYoung|2026" replay="view"
                   style="display:block;width:100%;aspect-ratio:16/9"></layered-type>

   Attributes
     preset      URL of a preset JSON exported from the editor (or put the JSON
                 inside a child <script type="application/json">…</script>)
     text        text to draw; use "|" for a line break. Default: the element's own text
                 (new lines and <br> become line breaks), else the preset text.
     replay      load (default) – types in on page load
                 view – types in the first time it scrolls into view
                 none – shown complete, no typing
     loop        seconds; re-type every N seconds (0 = off)
     background  transparent (default) | preset | any CSS colour
   JS: el.replay() · el.setAttribute('text', 'NEW|TEXT')
*/
import * as core from './core.js';

const presetCache = new Map();
// pictures inside a saved piece (drawn layer images / blob fills) travel in the JSON as data URLs: p._imgs = {id: url}
const IMGS = new Map();
core.setImageResolver(id => IMGS.get(id) || null);
function fetchPreset(url){
  if (!presetCache.has(url)) presetCache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(r.status + ' ' + url); return r.json(); }));
  return presetCache.get(url);
}

const instances = new Set();
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let last = performance.now();
function tick(now){
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  for (const el of instances) if (el._visible) el._frame(dt);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

class LayeredType extends HTMLElement {
  static get observedAttributes(){ return ['text', 'preset', 'background', 'replay']; }
  constructor(){
    super();
    const sh = this.attachShadow({mode:'open'});
    sh.innerHTML = '<style>:host{display:block;position:relative;min-height:1em}canvas{position:absolute;inset:0;width:100%;height:100%;display:block}</style><canvas></canvas>';
    this._cv = sh.querySelector('canvas');
    this._ctx = this._cv.getContext('2d');
    this._t = 0; this._cam = {S:0, ox:0, oy:0, init:false};
    this._letters = []; this._s = null; this._visible = false; this._played = false;
    this._w = 0; this._h = 0; this._dpr = 1; this._lastReplay = 0;
  }
  connectedCallback(){
    if (!this.hasAttribute('role')) this.setAttribute('role', 'img');
    this._ro = new ResizeObserver(() => this._resize()); this._ro.observe(this);
    this._io = new IntersectionObserver(es => {
      for (const e of es){
        const was = this._visible; this._visible = e.isIntersecting;
        if (this._visible && !was && this._mode() === 'view' && !this._played && this._s){ this._played = true; this.replay(); }
      }
    });
    this._io.observe(this);
    instances.add(this);
    this._load();
  }
  disconnectedCallback(){ instances.delete(this); this._ro?.disconnect(); this._io?.disconnect(); }
  attributeChangedCallback(){ if (this.isConnected) this._load(); }
  _mode(){ return reduceMotion.matches ? 'none' : (this.getAttribute('replay') || 'load'); }

  _childText(){
    let t = '';
    const walk = n => {
      for (const c of n.childNodes){
        if (c.nodeType === 3) t += c.textContent;
        else if (c.nodeName === 'BR') t += '\n';
        else if (c.nodeType === 1 && c.nodeName !== 'SCRIPT' && c.nodeName !== 'STYLE') walk(c);
      }
    };
    walk(this);
    const lines = t.split('\n').map(l => l.replace(/\s+/g, ' ').trim());
    while (lines.length && !lines[0]) lines.shift();
    while (lines.length && !lines[lines.length-1]) lines.pop();
    return lines.join('\n');
  }

  async _load(){
    const token = this._loadToken = {};
    let p = {};
    try {
      const inline = this.querySelector('script[type="application/json"]');
      if (inline) p = JSON.parse(inline.textContent);
      else if (this.getAttribute('preset')) p = await fetchPreset(new URL(this.getAttribute('preset'), document.baseURI).href);
    } catch(e){ console.warn('[layered-type] preset không tải được:', e); }
    if (token !== this._loadToken) return;
    for (const [id, url] of Object.entries(p._imgs || {})) if (!IMGS.has(id) && typeof url === 'string'){ const im = new Image(); im.src = url; IMGS.set(id, im); }
    const s = {...core.DEFAULTS, ...p};
    s.layers = (s.layers || core.DEFAULTS.layers).map(l => ({...l}));
    s.fit = true;
    if (reduceMotion.matches) s.breathAmp = 0;
    const bg = this.getAttribute('background') || 'transparent';
    if (bg === 'transparent') this._opaque = false;
    else if (bg === 'preset') this._opaque = !s.transparent;
    else { this._opaque = true; s.bg = bg; }
    this._s = s;
    let text = this.getAttribute('text');
    text = text != null ? text.replace(/\s*\|\s*/g, '\n') : this._childText();
    if (!text) text = s.text || '';
    this._setText(text);
    this._resize();
  }

  _setText(text){
    const s = this._s;
    text = text.normalize('NFC');
    const same = text === (s.text || '').normalize('NFC');
    this._letters = [...text].map((ch, i) => ({
      ch, birth: -10, _seen: false,
      ovr: same ? (s.overrides?.[i] ?? -1) : -1,
      xf: same ? (s.xforms?.[i] || null) : null,
      col: same ? (s.lcols?.[i] || null) : null,
      g: ch === '\n' ? null : core.getGlyph(s.caseMode === 'upper' ? ch.toUpperCase() : ch, s.glyphSet, (s.xScale ?? 100)/100, s.slant || 0),
    }));
    core.assignCombos(this._letters, s);
    this.setAttribute('aria-label', text.replace(/\n/g, ' '));
    this._cam.init = false;
    const mode = this._mode();
    if (mode === 'load'){ this._played = true; this.replay(); }
    else if (mode === 'view'){
      if (this._visible){ this._played = true; this.replay(); }
      else { this._played = false; for (const L of this._letters) L.birth = Infinity; }
    }
  }

  replay(){
    if (!this._s) return;
    const t0 = this._t + 0.15; let k = 0;
    for (const L of this._letters){ L.birth = t0 + k / this._s.cps; L._seen = false; k++; }
    this._lastReplay = this._t;
  }

  _resize(){
    const r = this.getBoundingClientRect();
    if (r.height < 2 && this._s && !this.style.aspectRatio) this.style.aspectRatio = `${this._s.W} / ${this._s.H}`;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    this._w = w; this._h = h; this._dpr = dpr;
    this._cv.width = Math.round(w * dpr); this._cv.height = Math.round(h * dpr);
    if (this._s){
      // keep the editor's max-size proportional to the element (preset size is in preset-canvas pixels)
      this._rs = {...this._s, size: this._s.size * h / (this._s.H || 1080)};
      this._cam.init = false;
      this._frame(0);
    }
  }

  _frame(dt){
    if (!this._rs) return;
    this._t += dt;
    const loop = +this.getAttribute('loop') || 0;
    if (loop > 0 && this._mode() !== 'none' && this._t - this._lastReplay > loop) this.replay();
    core.renderScene(this._ctx, this._rs, this._letters, this._t, this._cam, dt, this._w, this._h, this._opaque, new DOMMatrix().scale(this._dpr));
  }
}

if (!customElements.get('layered-type')) customElements.define('layered-type', LayeredType);
export { LayeredType };
