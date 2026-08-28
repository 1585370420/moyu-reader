// ==UserScript==
// @name         工作助手 · 摸鱼小说阅读器
// @namespace    moyu-reader
// @version      1.4.0
// @description  低调小说阅读器：右下角假广告角标，跨标签页/跨网站同步，支持滚动与翻页双模式。
// @author       1585370420
// @match        *://*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_addValueChangeListener
// @run-at       document-idle
// @updateURL    https://cdn.jsdelivr.net/gh/1585370420/moyu-reader@main/moyu-reader.user.js
// @downloadURL  https://cdn.jsdelivr.net/gh/1585370420/moyu-reader@main/moyu-reader.user.js
// @homepageURL  https://github.com/1585370420/moyu-reader
// @supportURL   https://github.com/1585370420/moyu-reader/issues
// ==/UserScript==

(function () {
  'use strict';
  if (window.top !== window) return;
  var HOST_ID = '__moyu_host__';
  if (document.getElementById(HOST_ID)) return;
  if (!document.documentElement) return;

  var host = document.createElement('div');
  host.id = HOST_ID;
  document.documentElement.appendChild(host);
  var shadow = host.attachShadow({ mode: 'closed' });

  shadow.innerHTML =
'<style>' +
':host{all:initial;}' +
'*{box-sizing:border-box;}' +
'#adWidget{position:fixed;right:18px;bottom:18px;z-index:2147483646;width:298px;background:#fff;border:1px solid #e6e6e6;border-radius:12px;box-shadow:0 8px 28px rgba(0,0,0,.16);overflow:hidden;cursor:pointer;font-family:system-ui,"Microsoft YaHei",sans-serif;}' +
'#adWidget:hover{box-shadow:0 12px 34px rgba(0,0,0,.2);}' +
'#adWidget.stashed{display:none;}' +
'#adTop{display:flex;align-items:center;gap:8px;background:linear-gradient(135deg,#f6c945,#e89a1a);padding:8px 12px;color:#5a3c00;font-weight:600;font-size:13px;}' +
'#adTop .tag{background:rgba(255,255,255,.85);color:#a06a00;font-size:11px;border-radius:4px;padding:1px 6px;}' +
'#adTop .spacer{flex:1;}' +
'#adTop .x{cursor:pointer;font-size:13px;color:rgba(90,60,0,.7);padding:2px 6px;border-radius:4px;}' +
'#adTop .x:hover{background:rgba(255,255,255,.6);}' +
'#adBody{display:flex;gap:10px;padding:12px;align-items:center;}' +
'#adBody .ic{font-size:26px;}' +
'#adBody .t{font-size:15px;font-weight:700;color:#222;}' +
'#adBody .s{font-size:12px;color:#777;margin-top:3px;line-height:1.5;}' +
'#reader{position:fixed;right:18px;bottom:18px;z-index:2147483647;width:min(520px,94vw);height:min(680px,88vh);background:var(--rbg,#fffdf6);border:1px solid #d7d7d7;border-radius:10px;box-shadow:0 16px 48px rgba(0,0,0,.28);display:none;flex-direction:column;overflow:hidden;color:var(--rfg,#3b3b3b);font-family:system-ui,"Microsoft YaHei",sans-serif;}' +
'#reader.open{display:flex;}' +
'#reader .resize-h{position:absolute;right:2px;bottom:2px;width:18px;height:18px;z-index:12;cursor:nwse-resize;}' +
'#reader .resize-h::after{content:"";position:absolute;right:4px;bottom:4px;width:0;height:0;border-left:5px solid transparent;border-top:5px solid transparent;border-right:5px solid rgba(0,0,0,.28);border-bottom:5px solid rgba(0,0,0,.28);border-radius:1px;}' +
'#reader .resize-h:hover::after{border-right-color:#5b8def;border-bottom-color:#5b8def;}' +
'#rHead{height:36px;flex:none;display:flex;align-items:center;gap:8px;background:var(--rh,#f3f3f3);border-bottom:1px solid #e3e3e3;padding:0 10px;font-size:13px;cursor:grab;color:#444;}' +
'#rHead .appdot{width:16px;height:16px;border-radius:4px;background:linear-gradient(135deg,#5b8def,#3d6ac9);flex:none;}' +
'#rHead .tm{font-weight:600;color:#444;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}' +
'#rHead .apex{font-size:15px;color:#666;cursor:pointer;line-height:1;padding:4px 7px;border-radius:6px;}' +
'#rHead .apex:hover{background:rgba(0,0,0,.07);}' +
'#rHead .meta{display:flex;gap:2px;}' +
'#rContent{flex:1;position:relative;overflow:hidden;}' +
'#pageView{position:absolute;inset:0;padding:18px 22px;}' +
'#reader.mode-scroll #pageView{overflow-y:auto;padding:18px 22px 60px 22px;}' +
'#reader.mode-page #pageView{overflow-y:hidden;}' +
'#pageView::-webkit-scrollbar{width:6px;}' +
'#pageView::-webkit-scrollbar-thumb{background:rgba(0,0,0,.18);border-radius:3px;}' +
'#pageView p{margin:0 0 14px;line-height:var(--rline,1.85);font-size:var(--rsize,18px);font-family:Georgia,"Songti SC",SimSun,serif;text-align:justify;white-space:pre-wrap;word-wrap:break-word;color:var(--rfg,#3b3b3b);}' +
'#pageView p:last-child{margin-bottom:0;}' +
'.zone{position:absolute;top:0;bottom:0;width:33%;z-index:3;cursor:pointer;}' +
'#zoneL{left:0;}#zoneR{right:0;}' +
'#reader.mode-scroll .zone{display:none;}' +
'#nextBar{position:absolute;left:0;right:0;bottom:0;z-index:5;display:none;padding:12px;text-align:center;cursor:pointer;font-size:13px;color:#8a6d1a;font-weight:600;background:linear-gradient(180deg,rgba(255,253,246,0),var(--rbg,#fffdf6) 45%);}' +
'#nextBar.show{display:block;}' +
'#reader.mode-page #nextBar{display:none!important;}' +
'#rFoot{height:34px;flex:none;display:flex;align-items:center;gap:6px;background:#fafafa;border-top:1px solid #ececec;padding:0 10px;font-size:12px;color:#777;}' +
'#rFoot button{background:#fff;border:1px solid #e0e0e0;border-radius:6px;height:24px;padding:0 11px;font-size:13px;color:#555;cursor:pointer;}' +
'#rFoot button:hover{background:#f2f2f2;}' +
'#rFoot .info{flex:1;text-align:center;}' +
'.drawer{position:absolute;inset:36px 0 34px 0;background:#fff;z-index:6;transform:translateX(100%);transition:transform .2s ease;overflow:hidden;display:flex;flex-direction:column;}' +
'.drawer.open{transform:translateX(0);}' +
'.drawer .dHead{height:40px;flex:none;display:flex;align-items:center;padding:0 12px;border-bottom:1px solid #eee;font-weight:600;color:#444;}' +
'.drawer .dHead .spacer{flex:1;}' +
'.drawer .dHead button{background:#fff;border:1px solid #ddd;border-radius:6px;width:24px;height:24px;cursor:pointer;color:#666;}' +
'#toc{flex:1;overflow-y:auto;}' +
'#toc div{padding:10px 14px;font-size:13px;color:#444;border-bottom:1px solid #f4f4f4;cursor:pointer;}' +
'#toc div:hover{background:#f7f7f7;}' +
'#toc div.cur{background:#fdf4d8;color:#8a6d1a;font-weight:600;}' +
'#settings{flex:1;overflow-y:auto;padding:4px 16px 18px;font-size:13px;color:#444;}' +
'.sgroup{padding:14px 0;border-bottom:1px solid #f0f0f0;}' +
'.sgroup:last-child{border-bottom:none;}' +
'.slabel{font-size:12px;color:#8a8f99;margin-bottom:8px;font-weight:600;}' +
'.sel{position:relative;}' +
'.sel-t{display:flex;align-items:center;justify-content:space-between;height:38px;padding:0 12px;background:#fff;border:1px solid #d9d9d9;border-radius:8px;cursor:pointer;font-size:13px;color:#333;transition:border-color .15s,box-shadow .15s;}' +
'.sel-t:hover{border-color:#b7c9ef;}' +
'.sel.open .sel-t{border-color:#5b8def;box-shadow:0 0 0 3px rgba(91,141,239,.14);}' +
'.sel-t .caret{color:#a7a7a7;font-size:12px;transition:transform .18s;}' +
'.sel.open .sel-t .caret{transform:rotate(180deg);}' +
'.sel-p{position:absolute;left:0;right:0;top:calc(100% + 5px);background:#fff;border:1px solid #e6e6e6;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.12);z-index:30;display:none;overflow:hidden;}' +
'.sel.open .sel-p{display:block;}' +
'.sel-p .opt{padding:10px 12px;cursor:pointer;font-size:13px;color:#444;transition:background .1s;}' +
'.sel-p .opt:hover{background:#f0f5ff;}' +
'.sel-p .opt.on{background:#eaf1fe;color:#2b5aa6;font-weight:600;}' +
'.sel-p .opt.on::before{content:"✓ ";color:#5b8def;}' +
'.rangewrap{display:flex;align-items:center;gap:12px;}' +
'.rangewrap input[type=range]{flex:1;accent-color:#5b8def;}' +
'.rn{min-width:52px;text-align:right;font-size:12px;color:#666;font-family:Consolas,Menlo,monospace;}' +
'.btnrow{display:flex;gap:8px;flex-wrap:wrap;}' +
'.btnrow button{flex:1;min-width:118px;height:36px;background:#fff;border:1px solid #d9d9d9;border-radius:8px;cursor:pointer;font-size:13px;color:#444;transition:border-color .15s,color .15s;}' +
'.btnrow button:hover{border-color:#5b8def;color:#2b5aa6;}' +
'#toast{position:fixed;top:16px;left:50%;transform:translateX(-50%) translateY(-20px);background:rgba(30,30,30,.92);color:#fff;padding:10px 18px;border-radius:8px;font-size:13px;z-index:2147483647;opacity:0;transition:all .25s ease;pointer-events:none;max-width:80vw;line-height:1.6;font-family:system-ui,"Microsoft YaHei",sans-serif;}' +
'#toast.show{opacity:1;transform:translateX(-50%) translateY(0);}' +
'#dropHint{position:fixed;inset:0;z-index:2147483646;display:none;align-items:center;justify-content:center;background:rgba(60,110,170,.18);border:3px dashed #5b8def;box-sizing:border-box;color:#2b5aa6;font-size:20px;font-weight:700;font-family:system-ui,"Microsoft YaHei",sans-serif;pointer-events:none;text-shadow:0 1px 4px rgba(255,255,255,.8);}' +
'#dropHint.show{display:flex;}' +
'#books{flex:1;overflow-y:auto;}' +
'#books div{padding:11px 14px;font-size:13px;color:#444;border-bottom:1px solid #f4f4f4;cursor:pointer;display:flex;align-items:center;gap:8px;}' +
'#books div:hover{background:#f7f7f7;}' +
'#books div.cur{background:#fdf4d8;color:#8a6d1a;font-weight:600;}' +
'#books div .del{margin-left:auto;color:#aaa;font-size:13px;padding:2px 6px;border-radius:4px;}' +
'#books div .del:hover{color:#c0392b;background:#fbeaea;}' +
'</style>' +

'<div id="adWidget">' +
'  <div id="adTop"><span class="tag">广告</span><span>限时福利</span><span class="spacer"></span><span class="x" title="关闭">✕</span></div>' +
'  <div id="adBody"><div class="ic">📖</div><div><div class="t">今日阅读有好礼</div><div class="s">点击领取你的专属阅读特权，随时可看</div></div></div>' +
'</div>' +

'<div id="reader">' +
'  <div id="rHead"><span class="appdot"></span><span class="tm" id="title">工作助手 — 备忘录</span><span class="meta"><span class="apex" id="btnShelf" title="书架">▤</span><span class="apex" id="btnToc" title="目录">☰</span><span class="apex" id="btnSet" title="设置">⚙</span><span class="apex" id="btnClose" title="收起">─</span></span></div>' +
'  <div id="rContent">' +
'    <div id="pageView"></div>' +
'    <div class="zone" id="zoneL"></div>' +
'    <div class="zone" id="zoneR"></div>' +
'    <div id="nextBar">↓ 继续阅读：下一章 ▸</div>' +
'    <div class="drawer" id="tocDrawer"><div class="dHead"><span>目录</span><span class="spacer"></span><button id="btnTocClose">✕</button></div><div id="toc"></div></div>' +
'    <div class="drawer" id="setDrawer"><div class="dHead"><span>设置</span><span class="spacer"></span><button id="btnSetClose">✕</button></div><div id="settings">' +
'      <div class="sgroup"><div class="slabel">阅读模式</div><div class="sel" id="selMode"><div class="sel-t"><span class="sel-val"></span><span class="caret">▾</span></div><div class="sel-p"></div></div></div>' +
'      <div class="sgroup"><div class="slabel">字号</div><div class="rangewrap"><input type="range" id="setFont" min="14" max="28" step="1"><span class="rn" id="fontN"></span></div></div>' +
'      <div class="sgroup"><div class="slabel">行距</div><div class="rangewrap"><input type="range" id="setLine" min="1.4" max="2.6" step="0.1"><span class="rn" id="lineN"></span></div></div>' +
'      <div class="sgroup"><div class="slabel">字体</div><div class="sel" id="selFontFam"><div class="sel-t"><span class="sel-val"></span><span class="caret">▾</span></div><div class="sel-p"></div></div></div>' +
'      <div class="sgroup"><div class="slabel">主题</div><div class="sel" id="selTheme"><div class="sel-t"><span class="sel-val"></span><span class="caret">▾</span></div><div class="sel-p"></div></div></div>' +
'      <div class="sgroup"><div class="slabel">书库导入</div><div class="btnrow"><button id="btnImport2">选择 txt / epub</button><button id="btnImportDir">选择文件夹</button></div></div>' +
'    </div></div>' +
'    <div class="drawer" id="bookDrawer"><div class="dHead"><span>书架</span><span class="spacer"></span><button id="btnBookClose">✕</button></div><div id="books"></div></div>' +
'  </div>' +
'  <div id="rFoot"><button id="btnPrev" title="上一页/上一屏">‹</button><button id="btnPrevCh" title="上一章">⤒</button><span class="info" id="pageInfo"></span><button id="btnNextCh" title="下一章">⤓</button><button id="btnNext" title="下一页/下一屏">›</button></div>' +
'  <span class="resize-h" id="resizeH"></span>' +
'</div>' +
'<div id="dropHint">松开鼠标，导入书籍 📚</div>' +
'<input type="file" id="fileInput" accept=".txt,.epub" style="display:none">' +
'<input type="file" id="folderInput" webkitdirectory style="display:none">' +
'<div id="toast"></div>';

  var q = function (sel) { return shadow.querySelector(sel); };
  var adWidget = q('#adWidget'), adTopX = q('#adTop .x');
  var reader = q('#reader'), pageView = q('#pageView'), pageInfo = q('#pageInfo'), nextBar = q('#nextBar');
  var tocDrawer = q('#tocDrawer'), setDrawer = q('#setDrawer'), toc = q('#toc');
  var bookDrawer = q('#bookDrawer'), books = q('#books');
  var fileInput = q('#fileInput'), folderInput = q('#folderInput'), toastEl = q('#toast'), dropHint = q('#dropHint');
  var selMode = null, selFont = null, selTheme = null;

  var state = { book: null, chapterIndex: 0, pageIndex: 0, pages: [] };
  var lastWasReader = false, toastTimer = null;
  var DEFAULTS = { size: 18, line: 1.85, fontFam: 0, theme: 'paper', mode: 'scroll', rw: 0, rh: 0 };
  var settings = Object.assign({}, DEFAULTS);
  var _resizeTimer = null;

  // ---------- 油猴跨站存储 ----------
  function gs(key, val) { try { if (typeof GM_setValue === 'function') { GM_setValue(key, val); return; } localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function gg(key, def) { try { if (typeof GM_getValue === 'function') { var v = GM_getValue(key); return v === undefined || v === null ? def : v; } var r = localStorage.getItem(key); return r ? JSON.parse(r) : def; } catch (e) { return def; } }
  var _lastSig = '';
  function saveState() {
    var sig = (state.book ? state.book.name : '') + '|' + state.chapterIndex + '|' + state.pageIndex + '|' + Math.round(pageView.scrollTop || 0) + '|' + settings.mode;
    if (sig === _lastSig) return;
    _lastSig = sig;
    gs('moyu', { book: state.book, chapterIndex: state.chapterIndex, pageIndex: state.pageIndex, scrollTop: pageView.scrollTop, mode: settings.mode });
  }
  function saveSettings() { gs('moyu_settings', settings); }

  // 跨标签页同步：另一标签页/站点改了进度，本页实时跟随
  if (typeof GM_addValueChangeListener === 'function') {
    try {
      GM_addValueChangeListener('moyu', function (name, oldV, newV, remote) {
        if (!remote || !newV || !newV.book) return;
        var curName = state.book ? state.book.name : null;
        if (newV.book.name !== curName) {
          state.book = newV.book; state.chapterIndex = newV.chapterIndex || 0; showChapter(state.chapterIndex, newV.pageIndex || 0, newV.scrollTop || 0);
        } else if (newV.chapterIndex !== state.chapterIndex) {
          showChapter(newV.chapterIndex, newV.pageIndex || 0, newV.scrollTop || 0);
        }
      });
    } catch (e) {}
  }

  // ---------- 设置 ----------
  function loadSettings() { settings = Object.assign({}, DEFAULTS, gg('moyu_settings', {})); }
  function applySettings() {
    if (settings.theme === 'dark') { reader.style.setProperty('--rbg', '#1e2430'); reader.style.setProperty('--rfg', '#cfd6e4'); reader.style.setProperty('--rh', '#2a3242'); }
    else if (settings.theme === 'green') { reader.style.setProperty('--rbg', '#e7f2e5'); reader.style.setProperty('--rfg', '#2f4230'); reader.style.setProperty('--rh', '#dcead9'); }
    else { reader.style.setProperty('--rbg', '#fffdf6'); reader.style.setProperty('--rfg', '#3b3b3b'); reader.style.setProperty('--rh', '#f3f3f3'); }
    reader.style.setProperty('--rsize', settings.size + 'px');
    reader.style.setProperty('--rline', settings.line);
    if (settings.rw) reader.style.width = settings.rw + 'px';
    if (settings.rh) reader.style.height = settings.rh + 'px';
    q('#setFont').value = settings.size;
    q('#setLine').value = settings.line;
    q('#fontN').textContent = settings.size + 'px';
    q('#lineN').textContent = (settings.line).toFixed(1);
    if (selMode) selMode.set(settings.mode);
    if (selFont) selFont.set(String(settings.fontFam));
    if (selTheme) selTheme.set(settings.theme);
    reader.classList.toggle('mode-scroll', settings.mode === 'scroll');
    reader.classList.toggle('mode-page', settings.mode === 'page');
    if (state.book) requestAnimationFrame(function(){ showChapter(state.chapterIndex, state.pageIndex || 0, pageView.scrollTop || 0); });
  }

  // ---------- 自定义 Select 组件（组件库风格，Shadow DOM 隔离，无外部依赖） ----------
  function findOpt(options, v) { for (var i = 0; i < options.length; i++) if (options[i].value === v) return options[i]; return null; }
  function makeSelect(selEl, options, current, onChange) {
    var t = selEl.querySelector('.sel-t'), val = selEl.querySelector('.sel-val'), p = selEl.querySelector('.sel-p');
    function render() {
      p.innerHTML = '';
      options.forEach(function (o) {
        var d = document.createElement('div');
        d.className = 'opt' + (o.value === current ? ' on' : '');
        d.textContent = o.label;
        d.onclick = function (e) { e.stopPropagation(); current = o.value; val.textContent = o.label; render(); selEl.classList.remove('open'); if (onChange) onChange(o.value); };
        p.appendChild(d);
      });
    }
    function set(v) { current = v; var o = findOpt(options, v); val.textContent = o ? o.label : ''; render(); }
    t.onclick = function (e) { e.stopPropagation(); var open = selEl.classList.contains('open'); closeAllSels(); if (!open) selEl.classList.add('open'); };
    set(current);
    return { set: set, get: function () { return current; } };
  }
  function closeAllSels() {
    ['#selMode', '#selFontFam', '#selTheme'].forEach(function (id) { var el = q(id); if (el) el.classList.remove('open'); });
  }
  function initSelects() {
    selMode = makeSelect(q('#selMode'), [{ value: 'scroll', label: '滚动阅读' }, { value: 'page', label: '分页阅读' }], settings.mode, function (v) { settings.mode = v; saveSettings(); applySettings(); });
    selFont = makeSelect(q('#selFontFam'), [{ value: '0', label: '宋体 / 衬线' }, { value: '1', label: '黑体 / 无衬线' }], String(settings.fontFam), function (v) { settings.fontFam = +v; saveSettings(); applySettings(); });
    selTheme = makeSelect(q('#selTheme'), [{ value: 'paper', label: '米色(纸质)' }, { value: 'dark', label: '深色(夜间)' }, { value: 'green', label: '护眼绿' }], settings.theme, function (v) { settings.theme = v; saveSettings(); applySettings(); });
  }

  // ---------- 工具 ----------
  function toast(msg, ms) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastTimer); if (ms !== 0) toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, ms || 3200); }
  function basename(p) { var s = p.split('/'); return s[s.length - 1] || p; }
  function resolvePath(base, href) { if (/^https?:/.test(href)) return href; var dir = base.split('/').slice(0, -1).join('/'); var parts = (dir ? dir + '/' : '') + href; var out = []; parts.split('/').forEach(function (seg) { if (seg === '..') out.pop(); else if (seg !== '.' && seg !== '') out.push(seg); }); return out.join('/'); }
  function decodeTxt(buffer) { var b = new Uint8Array(buffer); try { return new TextDecoder('utf-8', { fatal: true }).decode(b); } catch (e) { try { return new TextDecoder('gbk').decode(b); } catch (e2) { return new TextDecoder('utf-8').decode(b); } } }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  // ---------- ZIP ----------
  async function inflate(data) { if (typeof DecompressionStream === 'undefined') throw new Error('epub 解压需要新版浏览器'); for (var k = 0; k < 2; k++) { try { var ds = new DecompressionStream(k === 0 ? 'deflate-raw' : 'deflate'); return new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(ds)).arrayBuffer()); } catch (e) {} } throw new Error('无法解压 EPUB 内容'); }
  async function unzip(arrayBuffer) {
    var view = new DataView(arrayBuffer), bytes = new Uint8Array(arrayBuffer), eocd = -1, start = Math.max(0, bytes.length - 22 - 65536);
    for (var i = bytes.length - 22; i >= start; i--) { if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; } }
    if (eocd < 0) throw new Error('无效的 ZIP/EPUB 文件');
    var total = view.getUint16(eocd + 10, true), cdOffset = view.getUint32(eocd + 16, true), td = new TextDecoder('utf-8'), files = new Map(), p = cdOffset;
    for (var n = 0; n < total; n++) {
      if (view.getUint32(p, true) !== 0x02014b50) break;
      var method = view.getUint16(p + 10, true), compSize = view.getUint32(p + 20, true), nameLen = view.getUint16(p + 28, true), extraLen = view.getUint16(p + 30, true), commentLen = view.getUint16(p + 32, true), localOff = view.getUint32(p + 42, true), name = td.decode(bytes.subarray(p + 46, p + 46 + nameLen));
      p += 46 + nameLen + extraLen + commentLen;
      var content = null;
      if (method === 8 || method === 0) { var lNameLen = view.getUint16(localOff + 26, true), lExtraLen = view.getUint16(localOff + 28, true), dataStart = localOff + 30 + lNameLen + lExtraLen; content = method === 8 ? await inflate(bytes.subarray(dataStart, dataStart + compSize)) : bytes.subarray(dataStart, dataStart + compSize); }
      if (content) files.set(name, content);
    }
    return files;
  }

  // ---------- EPUB / TXT ----------
  function getRootfile(containerXml) { var d = new DOMParser().parseFromString(containerXml, 'application/xml'); var rf = d.querySelector('rootfile'); return rf ? rf.getAttribute('full-path') : null; }
  function parseOpf(opfXml, opfDir) { var d = new DOMParser().parseFromString(opfXml, 'application/xml'), manifest = {}, spine = []; d.querySelectorAll('item').forEach(function (it) { manifest[it.getAttribute('id')] = it.getAttribute('href'); }); d.querySelectorAll('spine itemref').forEach(function (ref) { var id = ref.getAttribute('idref'); if (id && manifest[id]) spine.push(resolvePath(opfDir, manifest[id])); }); return spine; }
  function extractTitle(doc) { var sels = ['h1','h2','h3','h4','h5','h6','title']; for (var i = 0; i < sels.length; i++) { var el = doc.querySelector(sels[i]); if (el && el.textContent.trim()) return el.textContent.trim(); } return ''; }
  function extractParas(doc) { var paras = []; doc.querySelectorAll('p,li,h1,h2,h3,h4,h5,h6').forEach(function (el) { var t = el.textContent.replace(/\s+/g, ' ').trim(); if (t) paras.push(t); }); if (!paras.length && doc.body) { var c = doc.body.cloneNode(true); c.querySelectorAll('script,style').forEach(function (x) { x.remove(); }); c.querySelectorAll('br').forEach(function (x) { x.replaceWith(doc.createTextNode('\n')); }); c.textContent.split(/[\n\r]+/).forEach(function (l) { var s = l.replace(/\s+/g, ' ').trim(); if (s) paras.push(s); }); } return paras; }
  async function parseEpub(buffer) { var files = await unzip(buffer), td = new TextDecoder('utf-8'), container = td.decode(files.get('META-INF/container.xml') || new Uint8Array()), opfPath = getRootfile(container); if (!opfPath) throw new Error('EPUB 缺少 container.xml'); var spine = parseOpf(td.decode(files.get(opfPath) || new Uint8Array()), opfPath), chapters = []; spine.forEach(function (href) { var raw = files.get(href); if (!raw) return; var doc = new DOMParser().parseFromString(td.decode(raw), 'text/html'); var paras = extractParas(doc); if (!paras.length) return; chapters.push({ title: extractTitle(doc) || basename(href).replace(/\.[^.]+$/, ''), paras: paras }); }); if (!chapters.length) throw new Error('EPUB 中没有可读文本'); return chapters; }
  function parseTxt(text) {
    var lines = text.replace(/\r\n/g, '\n').split('\n');
    var re = /^(第\s*[0-9零一二三四五六七八九十百千万两〇]+[章节回卷部集篇]|Chapter\s*\d+|序章|楔子|前言|引子|后记|尾声|番外|正文|完结|终章)(.*)$/;
    var badNext = ['的','里','上','下','中','时','后','前','就','都','还','那','这','了','着'];
    function isHeading(line) { var m = line.match(re); if (!m) return false; var next = (m[2] || '').charAt(0); if (/[。！？；…]$/.test(line)) return false; if (next && badNext.indexOf(next) >= 0) return false; return true; }
    var chapters = [], cur = null;
    lines.forEach(function (raw) { var line = raw.trim(); if (!line) return; if (isHeading(line)) { if (cur) chapters.push(cur); cur = { title: line, paras: [] }; return; } if (!cur) cur = { title: '正文', paras: [] }; cur.paras.push(line); });
    if (cur) chapters.push(cur);
    if (!chapters.length) chapters.push({ title: basename(text) || '正文', paras: [] });
    return chapters;
  }

  // ---------- 书架（跨站存储） ----------
  function getBooks() { return gg('moyu_books', []) || []; }
  function setBooks(b) { gs('moyu_books', b); }
  function addBookToShelf(book) {
    if (!book || !book.name) return;
    var list = getBooks(), idx = -1;
    list.forEach(function (b, i) { if (b.name === book.name) idx = i; });
    if (idx >= 0) list[idx] = book; else list.push(book);
    setBooks(list);
  }
  function renderBooks() {
    books.innerHTML = '';
    var list = getBooks(), curName = state.book ? state.book.name : null;
    list.forEach(function (b) {
      var d = document.createElement('div');
      var nm = document.createElement('span'); nm.textContent = b.name;
      var del = document.createElement('span'); del.className = 'del'; del.textContent = '✕'; del.title = '从书架移除';
      del.onclick = function (e) { e.stopPropagation(); setBooks(getBooks().filter(function (x) { return x.name !== b.name; })); renderBooks(); };
      d.appendChild(nm); d.appendChild(del);
      if (b.name === curName) d.className = 'cur';
      d.onclick = function () { toggleBook(false); loadBook(b.name); };
      books.appendChild(d);
    });
  }
  function loadBook(name) {
    var list = getBooks(), b = null;
    list.forEach(function (x) { if (x.name === name) b = x; });
    if (!b) return;
    state.book = b; state.chapterIndex = 0; state.pageIndex = 0;
    openReader(); showChapter(0, 0, 0); buildToc(); saveState(); renderBooks();
    toast('已打开《' + b.name + '》，共 ' + b.chapters.length + ' 章');
  }
  function toggleBook(force) {
    var on = typeof force === 'boolean' ? force : !bookDrawer.classList.contains('open');
    bookDrawer.classList.toggle('open', on);
    tocDrawer.classList.remove('open'); setDrawer.classList.remove('open');
    if (on) renderBooks();
  }

  // ---------- 导入 ----------
  async function parseFile(file) {
    var ext = (file.name.split('.').pop() || '').toLowerCase();
    if (ext === 'txt') return { name: file.name, format: 'txt', chapters: parseTxt(decodeTxt(await file.arrayBuffer())) };
    if (ext === 'epub') return { name: file.name, format: 'epub', chapters: await parseEpub(await file.arrayBuffer()) };
    return null;
  }
  async function handleFiles(files) {
    if (!files || !files.length) return;
    var arr = Array.prototype.slice.call(files), done = 0;
    for (var i = 0; i < arr.length; i++) {
      var f = arr[i], ext = (f.name.split('.').pop() || '').toLowerCase();
      if (ext !== 'txt' && ext !== 'epub') continue;
      try {
        var book = await parseFile(f);
        if (!book) continue;
        if (book.chapters.length && book.chapters[0].paras.length === 0 && book.chapters.length === 1) book.chapters[0].paras = book.chapters[0].title.split('\n');
        addBookToShelf(book);
        state.book = book; state.chapterIndex = 0; state.pageIndex = 0;
        openReader(); showChapter(0, 0, 0); buildToc(); saveState(); renderBooks();
        toast('已加载《' + book.name + '》，共 ' + book.chapters.length + ' 章');
        done++;
      } catch (err) { toast('《' + f.name + '》导入失败：' + err.message); }
    }
    if (done > 1) toast('已把 ' + done + ' 本书加入书架');
  }

  // ---------- 渲染 ----------
  function buildToc() {
    toc.innerHTML = ''; if (!state.book) return;
    var curTitle = state.book.chapters[state.chapterIndex] && state.book.chapters[state.chapterIndex].title;
    state.book.chapters.forEach(function (ch, i) { var d = document.createElement('div'); d.textContent = (i + 1) + ' · ' + ch.title; if (ch.title === curTitle) d.className = 'cur'; d.onclick = function () { toggleToc(false); showChapter(i, 0, 0); }; toc.appendChild(d); });
  }
  function paginate(paras) {
    var w = pageView.clientWidth || 420, h = pageView.clientHeight || 520;
    var contentW = w - 44, contentH = h - 36;
    if (contentW < 120) contentW = 356; if (contentH < 200) contentH = 464;
    var size = settings.size, gap = Math.round(size * 0.85);
    var meas = document.createElement('div');
    meas.style.cssText = 'position:absolute;top:-9999px;left:-9999px;visibility:hidden;width:' + contentW + 'px;';
    document.body.appendChild(meas);
    var pages = [], cur = [], curH = 0;
    paras.forEach(function (text) {
      var p = document.createElement('p');
      p.textContent = text; p.style.margin = '0'; p.style.lineHeight = settings.line; p.style.fontSize = size + 'px';
      p.style.fontFamily = settings.fontFam === 1 ? 'system-ui,"Microsoft YaHei",sans-serif' : 'Georgia,"Songti SC",SimSun,serif';
      p.style.whiteSpace = 'pre-wrap';
      meas.innerHTML = ''; meas.appendChild(p);
      var hh = p.offsetHeight + gap;
      if (curH + hh > contentH && cur.length > 0) { pages.push(cur.slice()); cur = []; curH = 0; }
      cur.push(text); curH += hh;
    });
    if (cur.length) pages.push(cur.slice());
    document.body.removeChild(meas);
    return pages;
  }
  function showChapter(chIndex, pageIndex, scrollTop) {
    if (!state.book || chIndex < 0 || chIndex >= state.book.chapters.length) return;
    state.chapterIndex = chIndex;
    var ch = state.book.chapters[chIndex];
    if (settings.mode === 'page') {
      state.pages = paginate(ch.paras); if (!state.pages.length) state.pages = [[]];
      state.pageIndex = clamp(typeof pageIndex === 'number' ? pageIndex : 0, 0, state.pages.length - 1);
      renderPage();
    } else {
      pageView.innerHTML = '';
      ch.paras.forEach(function (text) { var p = document.createElement('p'); p.textContent = text; pageView.appendChild(p); });
      pageView.scrollTop = (typeof scrollTop === 'number') ? scrollTop : 0;
      onScroll();
    }
    updateInfo(); buildToc(); saveState();
  }
  function renderPage() {
    var page = state.pages[state.pageIndex] || [];
    pageView.innerHTML = '';
    page.forEach(function (text) { var p = document.createElement('p'); p.textContent = text; pageView.appendChild(p); });
    pageView.scrollTop = 0;
    updateInfo();
  }
  function updateInfo() {
    if (!state.book) return;
    var total = state.book.chapters.length;
    if (settings.mode === 'page') {
      pageInfo.textContent = (state.chapterIndex + 1) + '/' + total + ' 章 · ' + (state.pageIndex + 1) + '/' + state.pages.length + ' 页';
    } else {
      var max = pageView.scrollHeight - pageView.clientHeight, pct = max > 0 ? Math.round(pageView.scrollTop / max * 100) : 0;
      pageInfo.textContent = (state.chapterIndex + 1) + '/' + total + ' 章 · 已读 ' + pct + '%';
    }
    var ch = state.book.chapters[state.chapterIndex];
    q('#title').textContent = '工作助手 — ' + (ch ? ch.title : '备忘录');
  }
  function atBottom() { return pageView.scrollTop + pageView.clientHeight >= pageView.scrollHeight - 24; }
  function atTop() { return pageView.scrollTop <= 0; }
  // 跨章节防抖：避免按住方向键/多次触发时连续狂跳章节
  var lastChapterNav = 0;
  function chapterNavOk() { var now = Date.now(); if (now - lastChapterNav < 400) return false; lastChapterNav = now; return true; }
  function onScroll() {
    if (settings.mode === 'page') { nextBar.classList.remove('show'); return; }
    nextBar.classList.toggle('show', atBottom() && state.book && state.chapterIndex < state.book.chapters.length - 1);
    updateInfo();
  }

  // 翻页/滚动统一入口
  function nextStep() {
    if (!state.book) return;
    if (settings.mode === 'page') {
      if (state.pageIndex < state.pages.length - 1) { state.pageIndex++; renderPage(); saveState(); }
      else if (state.chapterIndex < state.book.chapters.length - 1 && chapterNavOk()) showChapter(state.chapterIndex + 1, 0, 0);
    } else {
      if (atBottom() && state.chapterIndex < state.book.chapters.length - 1) { if (chapterNavOk()) showChapter(state.chapterIndex + 1, 0, 0); }
      else { pageView.scrollTop += Math.round(settings.size * settings.line * 3); onScroll(); saveState(); }
    }
  }
  function prevStep() {
    if (!state.book) return;
    if (settings.mode === 'page') {
      if (state.pageIndex > 0) { state.pageIndex--; renderPage(); saveState(); }
      else if (state.chapterIndex > 0 && chapterNavOk()) showChapter(state.chapterIndex - 1, 999999, 0);
    } else {
      if (atTop() && state.chapterIndex > 0) { if (chapterNavOk()) showChapter(state.chapterIndex - 1, 0, 999999); }
      else { pageView.scrollTop -= Math.round(settings.size * settings.line * 3); onScroll(); saveState(); }
    }
  }
  function nextChapter() { if (state.book && state.chapterIndex < state.book.chapters.length - 1) showChapter(state.chapterIndex + 1, 0, 0); }
  function prevChapter() { if (state.book && state.chapterIndex > 0) showChapter(state.chapterIndex - 1, 0, 0); }

  // ---------- 打开/关闭/隐身 ----------
  function openReader() { lastWasReader = true; reader.classList.add('open'); adWidget.style.display = 'none'; if (state.book) showChapter(state.chapterIndex, state.pageIndex, pageView.scrollTop || 0); }
  function closeReaderToWidget() { reader.classList.remove('open'); adWidget.style.display = ''; }
  function hideAllStealth() { reader.classList.remove('open'); adWidget.classList.add('stashed'); }
  function restoreFromStealth() { adWidget.classList.remove('stashed'); if (lastWasReader) { adWidget.style.display = 'none'; reader.classList.add('open'); } else { adWidget.style.display = ''; } }
  function toggleToc(force) { var on = typeof force === 'boolean' ? force : !tocDrawer.classList.contains('open'); tocDrawer.classList.toggle('open', on); setDrawer.classList.remove('open'); if (on) buildToc(); }
  function toggleSet(force) { var on = typeof force === 'boolean' ? force : !setDrawer.classList.contains('open'); setDrawer.classList.toggle('open', on); tocDrawer.classList.remove('open'); }

  // ---------- 拖拽 ----------
  (function initDrag() { var head = q('#rHead'), sx = 0, sy = 0, ox = 0, oy = 0, dragging = false; head.addEventListener('mousedown', function (e) { if (e.target.classList && e.target.classList.contains('apex')) return; dragging = true; sx = e.clientX; sy = e.clientY; var r = reader.getBoundingClientRect(); ox = r.left; oy = r.top; e.preventDefault(); }); window.addEventListener('mousemove', function (e) { if (!dragging) return; reader.style.left = Math.max(0, ox + (e.clientX - sx)) + 'px'; reader.style.top = Math.max(0, oy + (e.clientY - sy)) + 'px'; reader.style.right = 'auto'; reader.style.bottom = 'auto'; }); window.addEventListener('mouseup', function () { dragging = false; }); })();

  // ---------- 右下角拖拽缩放 ----------
  (function initResize() {
    var h = q('#resizeH'), sx = 0, sy = 0, sw = 0, sh = 0, active = false;
    h.addEventListener('mousedown', function (e) { active = true; sx = e.clientX; sy = e.clientY; sw = reader.offsetWidth; sh = reader.offsetHeight; e.preventDefault(); e.stopPropagation(); });
    window.addEventListener('mousemove', function (e) {
      if (!active) return;
      var w = Math.max(320, sw + (e.clientX - sx));
      var hh = Math.max(300, sh + (e.clientY - sy));
      w = Math.min(w, window.innerWidth - 6);
      hh = Math.min(hh, window.innerHeight - 6);
      reader.style.width = w + 'px'; reader.style.height = hh + 'px';
      if (state.book && settings.mode === 'page') showChapter(state.chapterIndex, state.pageIndex, pageView.scrollTop || 0);
    });
    window.addEventListener('mouseup', function () {
      if (!active) return;
      active = false;
      settings.rw = reader.offsetWidth; settings.rh = reader.offsetHeight;
      saveSettings();
      if (state.book) showChapter(state.chapterIndex, state.pageIndex, pageView.scrollTop || 0);
    });
  })();

  // ---------- 事件 ----------
  adWidget.addEventListener('click', function (e) { if (e.target === adTopX) { hideAllStealth(); toast('已隐藏，按 Esc 可重新显示'); return; } openReader(); });
  adTopX.onclick = function (e) { e.stopPropagation(); hideAllStealth(); toast('已隐藏，按 Esc 可重新显示'); };
  document.addEventListener('click', function (e) { if (!host.contains(e.target)) { tocDrawer.classList.remove('open'); setDrawer.classList.remove('open'); bookDrawer.classList.remove('open'); } });

  q('#btnClose').onclick = closeReaderToWidget;
  q('#btnShelf').onclick = function () { toggleBook(); };
  q('#btnToc').onclick = function () { toggleToc(); };
  q('#btnSet').onclick = function () { toggleSet(); };
  q('#btnBookClose').onclick = function () { toggleBook(false); };
  q('#btnTocClose').onclick = function () { toggleToc(false); };
  q('#btnSetClose').onclick = function () { toggleSet(false); };
  q('#btnPrev').onclick = prevStep; q('#btnNext').onclick = nextStep;
  q('#btnPrevCh').onclick = prevChapter; q('#btnNextCh').onclick = nextChapter;
  q('#zoneL').onclick = prevStep; q('#zoneR').onclick = nextStep;
  nextBar.onclick = nextStep;
  q('#btnImport2').onclick = function () { fileInput.click(); };
  q('#btnImportDir').onclick = function () { folderInput.click(); };
  pageView.addEventListener('scroll', onScroll);
  q('#setFont').onchange = function () { settings.size = +this.value; q('#fontN').textContent = settings.size + 'px'; saveSettings(); applySettings(); };
  q('#setLine').onchange = function () { settings.line = +this.value; q('#lineN').textContent = settings.line.toFixed(1); saveSettings(); applySettings(); };
  window.addEventListener('resize', function () { clearTimeout(_resizeTimer); _resizeTimer = setTimeout(function () { if (state.book) showChapter(state.chapterIndex, state.pageIndex, pageView.scrollTop || 0); }, 200); });

  fileInput.addEventListener('change', function () { handleFiles(this.files); this.value = ''; });
  folderInput.addEventListener('change', function () { handleFiles(this.files); this.value = ''; });
  function hasFiles(e) { return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0; }
  document.addEventListener('dragenter', function (e) { if (hasFiles(e)) dropHint.classList.add('show'); }, true);
  document.addEventListener('dragover', function (e) { if (hasFiles(e)) { e.preventDefault(); dropHint.classList.add('show'); } }, true);
  document.addEventListener('dragleave', function (e) { if (!e.relatedTarget) dropHint.classList.remove('show'); }, true);
  document.addEventListener('drop', function (e) { e.preventDefault(); dropHint.classList.remove('show'); if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) handleFiles(e.dataTransfer.files); }, true);

  window.addEventListener('keydown', function (e) {
    // Esc 任何时候都能隐身/唤出（boss key），不受“阅读器必须打开”限制
    if (e.key === 'Escape') {
      e.preventDefault();
      if (adWidget.classList.contains('stashed') && !reader.classList.contains('open')) restoreFromStealth();
      else { lastWasReader = reader.classList.contains('open'); hideAllStealth(); }
      return;
    }
    var tag = e.target && e.target.tagName; if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!reader.classList.contains('open')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); nextStep(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prevStep(); }
    else if (e.key === 'ArrowDown' || e.key === ' ') { e.preventDefault(); nextStep(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); prevStep(); }
    else if (e.key === '+' || e.key === '=') { settings.size = Math.min(28, settings.size + 1); saveSettings(); applySettings(); }
    else if (e.key === '-') { settings.size = Math.max(14, settings.size - 1); saveSettings(); applySettings(); }
  });

  // 点击任何非下拉面板的位置，关闭已打开的下拉
  document.addEventListener('click', function () { closeAllSels(); });

  // ---------- 初始化 ----------
  loadSettings();
  initSelects();
  applySettings();
  var init = gg('moyu', null);
  if (init && init.book) { state.book = init.book; state.chapterIndex = init.chapterIndex || 0; state.pageIndex = init.pageIndex || 0; showChapter(state.chapterIndex, state.pageIndex, init.scrollTop || 0); }
})();
