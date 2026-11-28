/* ============================================================
   站点渲染逻辑（配置驱动）
   - 全部文字、颜色、图标、开关、文档清单均来自 config.json
   - config.json 由独立后台（admin 子域名）维护，本文件不存放业务文案
   - 读取失败时使用下方 DEFAULT 兜底，保证页面永远可用
   ============================================================ */
(function () {
  "use strict";

  /* 兜底默认配置：仅在 config.json 无法读取时使用 */
  var DEFAULT = {
    version: 1,
    enabled: true,
    site: {
      title: "郑州上街中铝产业园绿色改造方案",
      subtitle: "2026 年全国青少年科学研究探究建模能力大赛 · 项目资料站",
      brand: "中铝产业园绿色改造 · 项目资料站",
      team: "互通首创",
      members: "靳桐（总体梳理与完善报告）｜李武燊（实地调研与日志整理）｜张乐天（项目思路与方案组织）",
      school: "郑州市第二高级中学 · 高中组 · 科学与工程创新实践",
      foot_domain: "hrgc.cc.cd",
      foot_note: ""
    },
    labels: {
      title_suffix: " · 项目资料站",
      nav_docs: "文档资料", nav_modules: "计算工具",
      sec_docs: "文档资料", sec_docs_hint: "点击卡片查看文件内容",
      sec_modules: "工具模块", sec_modules_hint: "预留扩展入口",
      meta_team: "团队：", card_updated: "更新 ", card_view: "查看 →",
      badge_ready: "已上线", badge_pending: "开发中 · 预留入口", module_open: "打开工具",
      foot_team_suffix: " 项目组",
      doc_pdf: "PDF 文档", doc_image: "图片",
      viewer_brand: "← 项目资料站", viewer_back: "← 返回主界面",
      viewer_open_pdf: "在新标签页打开 PDF",
      viewer_not_found: "未找到对应文档",
      viewer_not_found_desc: "请从主界面选择要查看的文件。",
      viewer_date: "更新日期 ", viewer_file: "文件 ",
      loading: "正在加载…", config_error: "配置读取失败，已显示默认设置。"
    },
    theme: {
      accent: "#0a6640", accent_text: "#ffffff",
      bg: "#f5f5f7", surface: "#ffffff",
      text: "#1d1d1f", text2: "#6e6e73", text3: "#aeaeb2", line: "#e2e2e7",
      radius_page: 20, radius_card: 16, radius_ctrl: 10, radius_chip: 6
    },
    icon: { mode: "text", text: "铝", color: "", url: "" },
    maintenance: { title: "站点暂时关闭", note: "页面正在维护，请稍后再访问。", contact: "" },
    preload: {
      mode: "smart", on_idle: true, on_hover: true,
      prefetch_viewer: true, prefetch_previews: true, hover_delay_ms: 250
    },
    docs: [
      { id: "shenbao", title: "大赛申报书", file: "files/shenbao.pdf", type: "pdf",
        pages: ["files/shenbao_p1.webp", "files/shenbao_p2.webp", "files/shenbao_p3.webp", "files/shenbao_p4.webp",
                "files/shenbao_p5.webp", "files/shenbao_p6.webp", "files/shenbao_p7.webp", "files/shenbao_p8.webp"],
        date: "2026-11-06", desc: "2026 年全国青少年科学研究探究建模能力大赛申报书", summary: "项目基本信息、研究背景与选题依据、研究方案与预期成果的正式申报材料。" },
      { id: "report", title: "研究报告", file: "files/report.pdf", type: "pdf", date: "2026-11-06", desc: "郑州上街中铝产业园绿色改造方案 · 研究报告", summary: "围绕废水梯级利用与集中回用、熔炼余热回收与园区热网、铝灰及固废集中资源化三大循环系统，构建产业循环共生链，并给出投资与回收期测算。" },
      { id: "log", title: "科学探究日志", file: "files/log.pdf", type: "pdf", date: "2026-11-06", desc: "郑州上街中铝产业园绿色改造方案 · 科学探究日志", summary: "记录实地调研、访谈、建模与方案迭代全过程的探究日志。" },
      { id: "zhanban", title: "项目展板", file: "files/zhanban.jpg", type: "image", date: "2026-11-06", desc: "项目展板（一图速览）", summary: "核心创新点、三大循环系统流程、园区循环共生链与预期指标总览。" }
    ],
    modules: [
      { id: "calc", name: "项目数据计算工具", status: "pending", entry: "", note: "预留模块：用于后续接入项目数据计算工具。接入后此卡片将自动变为可点击入口。" }
    ]
  };

  var CFG = null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function merge(base, over) {
    var out = {};
    Object.keys(base).forEach(function (k) { out[k] = base[k]; });
    if (!over || typeof over !== "object") return out;
    Object.keys(over).forEach(function (k) {
      var v = over[k];
      if (v && typeof v === "object" && !Array.isArray(v) && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) {
        var sub = {};
        Object.keys(base[k]).forEach(function (kk) { sub[kk] = base[k][kk]; });
        Object.keys(v).forEach(function (kk) { sub[kk] = v[kk]; });
        out[k] = sub;
      } else {
        out[k] = v;
      }
    });
    return out;
  }

  function L(key) {
    var v = CFG && CFG.labels ? CFG.labels[key] : null;
    if (v == null) v = DEFAULT.labels[key];
    return v == null ? key : v;
  }

  function typeLabel(t) {
    if (t === "image") return L("doc_image");
    if (t === "pdf") return L("doc_pdf");
    return String(t || "").toUpperCase();
  }

  /* ---------- 文字 ---------- */
  function applyText() {
    var nodes = document.querySelectorAll("[data-t]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = L(nodes[i].getAttribute("data-t"));
    }
    var s = CFG.site;
    document.title = s.title + L("title_suffix");
    var kicker = document.getElementById("hero-kicker");
    if (kicker) kicker.textContent = s.subtitle;
    var h1 = document.getElementById("hero-title");
    if (h1) h1.textContent = s.title;
    var brand = document.getElementById("topbar-brand");
    if (brand) brand.textContent = s.brand;
    var fd = document.getElementById("foot-domain");
    if (fd) fd.textContent = s.foot_domain;
    var fn = document.getElementById("foot-note");
    if (fn) fn.textContent = s.foot_note || "";
  }

  /* ---------- 颜色 / 圆角 ---------- */
  function parseHex(h) {
    h = String(h || "").trim().replace(/^#/, "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }

  function mix(a, b, weightB) {
    var x = parseHex(a), y = parseHex(b);
    if (!x || !y) return a;
    var c = x.map(function (v, i) { return Math.round(v * (1 - weightB) + y[i] * weightB); });
    return "#" + c.map(function (v) { return ("0" + v.toString(16)).slice(-2); }).join("");
  }

  function applyTheme() {
    var t = CFG.theme || DEFAULT.theme;
    var r = document.documentElement.style;
    var set = function (k, v) { if (v != null && v !== "") r.setProperty(k, v); };
    set("--accent", t.accent);
    set("--accent-text", t.accent_text);
    set("--accent-weak", mix(t.accent, t.surface || "#ffffff", 0.90));
    set("--bg", t.bg);
    set("--surface", t.surface);
    set("--text", t.text);
    set("--text-2", t.text2);
    set("--text-3", t.text3);
    set("--line", t.line);
    set("--r-page", (t.radius_page != null ? t.radius_page : 20) + "px");
    set("--r-card", (t.radius_card != null ? t.radius_card : 16) + "px");
    set("--r-ctrl", (t.radius_ctrl != null ? t.radius_ctrl : 10) + "px");
    set("--r-chip", (t.radius_chip != null ? t.radius_chip : 6) + "px");
  }

  /* ---------- 网页图标 ---------- */
  function escapeXml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  }

  function iconHref() {
    var ic = CFG.icon || {};
    if (ic.mode === "file" && ic.url) return ic.url;
    var ch = String(ic.text || "铝").slice(0, 2);
    var color = ic.color || (CFG.theme && CFG.theme.accent) || "#0a6640";
    var fs = ch.length > 1 ? 34 : 52;
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>" +
      "<rect width='100' height='100' rx='22' fill='" + escapeXml(color) + "'/>" +
      "<text x='50' y='68' font-size='" + fs + "' text-anchor='middle' fill='#ffffff' " +
      "font-family='sans-serif'>" + escapeXml(ch) + "</text></svg>";
    return "data:image/svg+xml," + encodeURIComponent(svg);
  }

  function applyIcon() {
    var href = iconHref();
    var link = document.querySelector('link[rel="icon"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = href;
  }

  /* ---------- 主界面 ---------- */
  function renderHome() {
    var s = CFG.site;
    var meta = document.getElementById("hero-meta");
    if (meta) {
      [L("meta_team") + s.team, s.school, s.members].forEach(function (t) {
        if (t) meta.appendChild(el("span", "chip", t));
      });
    }

    var grid = document.getElementById("doc-grid");
    if (grid) {
      (CFG.docs || []).forEach(function (doc) {
        if (!doc || doc.hidden) return;
        var a = el("a", "doc-card");
        a.href = "viewer.html?id=" + encodeURIComponent(doc.id);
        a.setAttribute("data-preload-id", doc.id);
        a.appendChild(el("span", "doc-type", typeLabel(doc.type)));
        a.appendChild(el("h3", null, doc.title));
        a.appendChild(el("div", "doc-desc", doc.desc || ""));
        if (doc.summary) a.appendChild(el("div", "doc-summary", doc.summary));
        var foot = el("div", "doc-foot");
        foot.appendChild(el("span", null, L("card_updated") + (doc.date || "")));
        foot.appendChild(el("span", null, L("card_view")));
        a.appendChild(foot);
        grid.appendChild(a);
      });
    }

    var ml = document.getElementById("module-list");
    if (ml) {
      (CFG.modules || []).forEach(function (m) {
        var card = el("div", "module-card");
        var info = el("div", "module-info");
        info.appendChild(el("h3", null, m.name));
        info.appendChild(el("p", null, m.note || ""));
        card.appendChild(info);
        if (m.status === "ready" && m.entry) {
          card.appendChild(el("span", "badge ready", L("badge_ready")));
          var link = el("a", "module-open", L("module_open"));
          link.href = m.entry;
          card.appendChild(link);
        } else {
          card.appendChild(el("span", "badge", L("badge_pending")));
        }
        ml.appendChild(card);
      });
    }

    var ft = document.getElementById("foot-team");
    if (ft) ft.textContent = s.team + L("foot_team_suffix");
    var fs = document.getElementById("foot-school");
    if (fs) fs.textContent = s.school;
  }

  /* ---------- 查看页 ---------- */
  function renderViewer() {
    var q = new URLSearchParams(location.search);
    var id = q.get("id");
    var doc = null;
    (CFG.docs || []).forEach(function (d) { if (d && d.id === id) doc = d; });

    var head = document.getElementById("viewer-head");
    var stage = document.getElementById("viewer-stage");
    if (!head || !stage) return;

    if (!doc) {
      document.title = L("viewer_not_found") + L("title_suffix");
      head.appendChild(el("h1", null, L("viewer_not_found")));
      head.appendChild(el("p", "v-desc", L("viewer_not_found_desc")));
      var acts = el("div", "viewer-actions");
      var back0 = el("a", "btn", L("viewer_back"));
      back0.href = "index.html";
      acts.appendChild(back0);
      head.appendChild(acts);
      return;
    }

    document.title = doc.title + L("title_suffix");
    head.appendChild(el("span", "doc-type", typeLabel(doc.type)));
    head.appendChild(el("h1", null, doc.title));
    head.appendChild(el("p", "v-desc", doc.desc || ""));
    head.appendChild(el("p", "v-meta",
      L("viewer_date") + (doc.date || "—") + "　|　" + L("viewer_file") + String(doc.file).split("/").pop()));

    var actions = el("div", "viewer-actions");
    var back = el("a", "btn", L("viewer_back"));
    back.href = "index.html";
    actions.appendChild(back);
    if (doc.type === "pdf") {
      var open = el("a", "btn primary", L("viewer_open_pdf"));
      open.href = doc.file; open.target = "_blank"; open.rel = "noopener";
      actions.appendChild(open);
    }
    head.appendChild(actions);

    /* 逐页轻量预览：配置中给出 pages 数组时优先使用。
       扫描件类大 PDF 在当前托管线路下整份下载极慢，改为逐页 WebP，
       首屏只取第一页（约 60KB），其余滚动时按需加载；原始文件仍可
       通过上方按钮在新标签页打开，内容与原件完全一致。 */
    var pages = Array.isArray(doc.pages)
      ? doc.pages.filter(function (p) { return typeof p === "string" && p; })
      : [];
    if (pages.length) {
      var pager = el("div", "page-stack");
      var fellBack = false;
      /* 轻量页缺失或线路中断时自动回退到原始 PDF，页面永远不会白屏 */
      var fallbackToPdf = function () {
        if (fellBack) return;
        fellBack = true;
        clearNode(stage);
        var ff = el("iframe");
        ff.src = doc.file; ff.title = doc.title;
        ff.setAttribute("allow", "fullscreen");
        stage.appendChild(ff);
      };
      pages.forEach(function (src, i) {
        var item = el("div", "page-item");
        var pimg = el("img", "page-img");
        pimg.src = src;
        pimg.alt = doc.title + " · 第 " + (i + 1) + " 页";
        pimg.loading = i === 0 ? "eager" : "lazy";
        pimg.decoding = "async";
        pimg.onerror = fallbackToPdf;
        item.appendChild(pimg);
        item.appendChild(el("div", "page-num", "第 " + (i + 1) + " / " + pages.length + " 页"));
        pager.appendChild(item);
      });
      stage.appendChild(pager);
    } else if (doc.type === "image") {
      var img = el("img");
      var preview = String(doc.file).replace(/\.(jpe?g|png)$/i, "_preview.webp");
      img.src = preview; img.alt = doc.title; img.loading = "lazy";
      img.onerror = function () { if (img.src !== doc.file) img.src = doc.file; };
      stage.appendChild(img);
      var openImg = el("a", "btn", "查看原图");
      openImg.href = doc.file; openImg.target = "_blank"; openImg.rel = "noopener";
      actions.appendChild(openImg);
    } else {
      var f = el("iframe");
      f.src = doc.file;
      f.title = doc.title;
      f.setAttribute("allow", "fullscreen");
      stage.appendChild(f);
    }
  }

  /* ---------- 关闭状态：维护页 ---------- */
  function renderMaintenance() {
    var tb = document.querySelector(".topbar");
    if (tb) tb.style.display = "none";
    var wrap = document.querySelector("main.wrap") || document.body;
    wrap.innerHTML = "";
    var box = el("div", "maintenance");
    box.appendChild(el("div", "m-mark", "—"));
    box.appendChild(el("h1", null, CFG.maintenance.title || "站点暂时关闭"));
    box.appendChild(el("p", null, CFG.maintenance.note || ""));
    if (CFG.maintenance.contact) box.appendChild(el("p", "m-contact", CFG.maintenance.contact));
    wrap.appendChild(box);
    document.title = (CFG.maintenance.title || "站点暂时关闭") + L("title_suffix");
  }

  /* ============================================================
     资源预载（分层策略，可在后台「预载策略」中切换）
     - smart（默认）：首屏加载完成后，于浏览器空闲时预热查看页骨架、
       展板预览图与各文档首页轻量图（合计约 250KB）；鼠标悬停 / 键盘
       聚焦 / 触摸某张文档卡片时，提前把该文档的轻量页拉进 HTTP 缓存，
       点击时直接命中。原始大文件永远只在访客主动点击「打开原件」时下载。
     - all：加载完成后串行预载全部轻量页（约 1MB），即「打开网页就
       开始预载」，但不再自动下载原始大文件，避免占满慢速线路。
     - off：完全关闭。
     约束：所有自动预载都在 window.load 之后、浏览器空闲时串行执行，
     不与首屏字体 / CSS 抢带宽；省流量模式或 2G 网络自动降级为 off。
     线上资源带 Cache-Control: max-age=600 与 ETag，预取的结果可直接
     被后续 <img> / <iframe> 复用。
     ============================================================ */
  var PRELOAD_DEFAULT = {
    mode: "smart", on_idle: true, on_hover: true,
    prefetch_viewer: true, prefetch_previews: true, hover_delay_ms: 250
  };
  var P = PRELOAD_DEFAULT;
  var preloadStarted = false, warmed = {}, queued = {};
  var preloadQueue = [], pumping = false, hoverTimer = null;

  function preloadSettings() {
    var src = (CFG && CFG.preload) || {}, out = {};
    Object.keys(PRELOAD_DEFAULT).forEach(function (k) {
      out[k] = src[k] === undefined ? PRELOAD_DEFAULT[k] : src[k];
    });
    if (["off", "smart", "all"].indexOf(out.mode) < 0) out.mode = "smart";
    var d = Number(out.hover_delay_ms);
    out.hover_delay_ms = isFinite(d) ? Math.max(0, Math.min(2000, d)) : 250;
    return out;
  }

  function saveDataOn() {
    try {
      if (typeof navigator === "undefined") return false;
      var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (!c) return false;
      if (c.saveData) return true;
      return /^(slow-?2g|2g)$/.test(String(c.effectiveType || ""));
    } catch (e) { return false; }
  }

  function previewOf(file) {
    return String(file).replace(/\.(jpe?g|png)$/i, "_preview.webp");
  }

  /* 取回完整响应体，确保整份资源写入浏览器 HTTP 缓存 */
  function warm(url) {
    if (!url || warmed[url]) return Promise.resolve(null);
    warmed[url] = 1;
    if (typeof fetch !== "function") return Promise.resolve(null);
    return fetch(url, { credentials: "same-origin" })
      .then(function (r) {
        return (r && r.ok && typeof r.blob === "function") ? r.blob() : null;
      })
      .catch(function () { return null; });
  }

  /* 串行队列：同一时刻只下载一个，避免并发挤占本就不宽的线路 */
  function pump() {
    if (pumping) return;
    var url = preloadQueue.shift();
    if (!url) return;
    pumping = true;
    var done = function () {
      pumping = false;
      if (typeof setTimeout === "function") setTimeout(pump, 80);
    };
    warm(url).then(done, done);
  }

  function enqueue(url, front) {
    if (!url || warmed[url] || queued[url]) return;
    queued[url] = 1;
    if (front) preloadQueue.unshift(url); else preloadQueue.push(url);
    pump();
  }

  function docById(id) {
    var out = null;
    ((CFG && CFG.docs) || []).forEach(function (d) { if (d && d.id === id) out = d; });
    return out;
  }

  function preloadDoc(doc, front) {
    if (!doc) return;
    var pages = Array.isArray(doc.pages)
      ? doc.pages.filter(function (p) { return typeof p === "string" && p; })
      : [];
    if (pages.length) {
      /* 有逐页轻量预览时只预热这些小图，绝不自动拉取原始大文件 */
      if (front) {
        for (var i = pages.length - 1; i >= 0; i--) enqueue(pages[i], true);
      } else {
        pages.forEach(function (u) { enqueue(u, false); });
      }
      return;
    }
    if (!doc.file) return;
    if (doc.type === "image") {
      enqueue(previewOf(doc.file), front);
      if (P.mode === "all") enqueue(doc.file, front);
    } else {
      enqueue(doc.file, front);
    }
  }

  function scheduleIdle(fn) {
    try {
      if (typeof requestIdleCallback === "function") {
        requestIdleCallback(fn, { timeout: 2500 });
        return;
      }
    } catch (e) {}
    if (typeof setTimeout === "function") setTimeout(fn, 500);
  }

  function buildIdleQueue() {
    P = preloadSettings();          // 以最终线上配置为准，避免用默认策略抢跑
    if (P.mode === "off" || !P.on_idle) return;
    if (P.prefetch_viewer) enqueue("viewer.html");
    if (P.prefetch_previews) {
      ((CFG && CFG.docs) || []).forEach(function (d) {
        if (!d) return;
        if (d.type === "image") enqueue(previewOf(d.file));
        else if (Array.isArray(d.pages) && d.pages.length) enqueue(d.pages[0]);
      });
    }
    if (P.mode === "all") {
      ((CFG && CFG.docs) || []).forEach(function (d) { preloadDoc(d, false); });
    }
  }

  /* 事件委托：配置重绘会替换卡片，绑在 document 上不会失效 */
  function bindHover() {
    if (!P.on_hover || P.mode === "off") return;
    try {
      var h = function (e) {
        P = preloadSettings();      // 配置可能在首屏之后才更新
        if (P.mode === "off" || !P.on_hover) return;
        var t = e && e.target;
        if (!t || typeof t.closest !== "function") return;
        var card = t.closest("[data-preload-id]");
        if (!card) return;
        var id = card.getAttribute("data-preload-id");
        if (typeof clearTimeout === "function") clearTimeout(hoverTimer);
        if (typeof setTimeout !== "function") return;
        hoverTimer = setTimeout(function () { preloadDoc(docById(id), true); }, P.hover_delay_ms);
      };
      document.addEventListener("mouseover", h, { passive: true });
      document.addEventListener("focusin", h, { passive: true });
      document.addEventListener("touchstart", h, { passive: true });
    } catch (e) {}
  }

  function initPreload() {
    if (preloadStarted) return;
    preloadStarted = true;
    try {
      if (typeof window === "undefined" || typeof window.addEventListener !== "function") return;
      if (typeof document === "undefined" || !document.getElementById("doc-grid")) return;
      if (saveDataOn()) return;
      P = preloadSettings();
      if (P.mode === "off") return;
      bindHover();
      var kicked = false;
      var kick = function () {
        if (kicked) return;
        kicked = true;
        scheduleIdle(buildIdleQueue);
      };
      if (document.readyState === "complete") {
        kick();                       // load 已过去，首屏资源已就位，可安全预热
      } else {
        window.addEventListener("load", kick, { once: true });
        /* 兜底：若 config.json 比 load 更早返回、或 load 迟迟不触发，
           3 秒后也会启动（此时首屏早已渲染完毕，不会抢带宽）。 */
        if (typeof setTimeout === "function") setTimeout(kick, 3000);
      }
    } catch (e) {}
  }

  /* ---------- 启动 ---------- */
  function clearNode(n) {
    if (!n) return;
    if ("innerHTML" in n) { n.innerHTML = ""; return; }
    if (n.children && typeof n.children.length === "number") { n.children.length = 0; }
  }

  function start(fallback) {
    ["doc-grid", "module-list", "viewer-head", "viewer-stage"].forEach(function (id) {
      clearNode(document.getElementById(id));
    });
    applyText();
    applyTheme();
    applyIcon();
    if (CFG.enabled === false) { renderMaintenance(); return; }
    if (document.getElementById("doc-grid")) renderHome();
    if (document.getElementById("viewer-stage")) renderViewer();
    if (fallback) {
      var n = document.createElement("div");
      n.className = "config-warn";
      n.textContent = L("config_error");
      document.body.appendChild(n);
    }
  }

  /* 先显示、后更新：首屏不等 config.json，用本机缓存或内置默认立即渲染；
     线上配置异步取回后若有变化再重绘。后台改完点「强制刷新」(?t=...) 会绕过缓存。 */
  var CACHE_KEY = "hrgc_config_v1";
  function readCache() {
    try {
      if (typeof localStorage === "undefined") return null;
      var raw = localStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function writeCache(j) {
    try {
      if (typeof localStorage !== "undefined") localStorage.setItem(CACHE_KEY, JSON.stringify(j));
    } catch (e) {}
  }

  function boot() {
    var force = /[?&]t=\d+/.test(String(location.search || ""));
    var cached = force ? null : readCache();
    CFG = merge(DEFAULT, cached || DEFAULT);
    start(false);
    /* 预载策略必须等线上 config.json 确定后再启动：
       若用内置默认策略抢跑，后台把模式设为 off / all 时会出现误判。 */

    fetch("config.json?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) {
        writeCache(j);
        var next = merge(DEFAULT, j);
        if (JSON.stringify(next) !== JSON.stringify(CFG)) { CFG = next; start(false); }
        initPreload();
      })
      .catch(function () { initPreload(); /* 页面已用缓存/默认渲染，静默即可 */ });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
