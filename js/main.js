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
    revision: 1,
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
      card_view_new: "打开文件 ↗",
      badge_ready: "已上线", badge_pending: "开发中 · 预留入口", module_open: "打开工具",
      foot_team_suffix: " 项目组",
      doc_pdf: "PDF 文档", doc_image: "图片",
      viewer_open_file: "打开 / 下载文件",
      viewer_no_preview: "此类型文件无法在网页内预览，请点上方按钮打开或下载。",
      viewer_pdf_loading: "正在载入文档，请稍候…", viewer_pdf_page: "页",
      viewer_pdf_prev: "上一页", viewer_pdf_next: "下一页",
      viewer_pdf_failed: "在线预览加载失败，请点「打开 / 下载文件」查看原件。",
      viewer_use_pdfjs: "用网页预览", viewer_use_native: "用系统预览",
      viewer_office_hint: "正在通过在线预览服务打开。若长时间空白，请点「打开 / 下载文件」。",
      viewer_zoom_hint: "双指可缩放，点击图片可放大查看",
      viewer_sheet_loading: "正在本地解析表格…",
      viewer_sheet_failed: "表格解析失败，请点「打开 / 下载文件」用表格软件查看。",
      viewer_sheet_hint: "表格在网页内本地解析，不会上传到任何外部服务。",
      viewer_text_loading: "正在读取文件内容…",
      viewer_text_failed: "文件读取失败，请点「打开 / 下载文件」。",
      viewer_ppt_hint: "演示文稿 / Word 文档无法在网页内还原排版，请点「打开 / 下载文件」用 Office 或 WPS 查看。",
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
    preview: {
      mobile_auto: true, pdf_engine: "pdfjs", office_online: false,
      desktop_pdfjs: true, local_office: true, max_dpr: 2,
      open_new_tab: false
    },
    subpages: { back_link: true, label: "← 返回主界面" },
    /* 水印在后台「水印 / 打开方式」中维护。主站不叠加任何 CSS 水印层：
       水印在上传时已真正写进 PDF / 图片文件内部，这里只保留结构以便兜底。 */
    watermark: {
      enabled: true, text: "互融共创 · 项目资料", sub: "",
      color: "#1f1f22", opacity: 0.16, size: 30, rotate: -30,
      mode: "tile", on_html: false, keep_source: true
    },
    docTypes: [
      { id: "pdf", label: "", ext: "pdf" },
      { id: "image", label: "", ext: "png,jpg,jpeg,gif,webp,svg,bmp" },
      { id: "ppt", label: "PPT 演示", ext: "ppt,pptx,pps,pot,ppsx,pptm" },
      { id: "html", label: "HTML 网页", ext: "html,htm" },
      { id: "excel", label: "Excel 表格", ext: "xls,xlsx,xlsm,xlsb,csv" }
    ],
    docs: [
      { id: "shenbao", title: "大赛申报书", file: "files/shenbao.pdf", type: "pdf", date: "2026-11-06", desc: "2026 年全国青少年科学研究探究建模能力大赛申报书", summary: "项目基本信息、研究背景与选题依据、研究方案与预期成果的正式申报材料。" },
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
    /* 类型名称优先取后台「文件类型管理」里配置的 label；
       pdf / image 留空时沿用文字设置里的 doc_pdf / doc_image，
       自定义类型未填名称时回退显示类型 id。 */
    var list = (CFG && CFG.docTypes) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === t && list[i].label) return list[i].label;
    }
    if (t === "image") return L("doc_image");
    if (t === "pdf") return L("doc_pdf");
    return String(t || "文件").toUpperCase();
  }

  function previewable(t) {
    return t === "pdf" || t === "image" || t === "html";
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

  /* 后台「水印 / 打开方式」里的开关：开启后点击卡片直接用新标签页打开原文件。
     水印已在上传时写进文件内部，所以用浏览器自带的 PDF / 图片查看器打开也带着水印。 */
  function openNewTabOn() {
    return !!(CFG && CFG.preview && CFG.preview.open_new_tab);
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
    var direct = openNewTabOn();
    if (grid) {
      (CFG.docs || []).forEach(function (doc) {
        if (!doc || doc.hidden) return;
        var a = el("a", "doc-card");
        if (direct) {
          a.href = doc.file;
          a.target = "_blank";
          a.rel = "noopener";
          a.setAttribute("data-direct-open", "1");
        } else {
          a.href = "viewer.html?id=" + encodeURIComponent(doc.id);
        }
        a.setAttribute("data-preload-id", doc.id);
        a.appendChild(el("span", "doc-type", typeLabel(doc.type)));
        a.appendChild(el("h3", null, doc.title));
        a.appendChild(el("div", "doc-desc", doc.desc || ""));
        if (doc.summary) a.appendChild(el("div", "doc-summary", doc.summary));
        var foot = el("div", "doc-foot");
        foot.appendChild(el("span", null, L("card_updated") + (doc.date || "")));
        foot.appendChild(el("span", null, direct ? L("card_view_new") : L("card_view")));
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
          /* 站内 HTML 子页在新标签打开，避免访客离开主界面后无法返回 */
          if (m.kind === "html" || !/^https?:\/\//i.test(String(m.entry))) {
            link.target = "_blank";
            link.rel = "noopener";
          }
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

  /* ============================================================
     移动端在线预览
     - PDF：手机 / 小屏改用本地 PDF.js 逐页渲染到 canvas，绕开
       iOS Safari、微信等浏览器不内嵌 PDF 的限制；桌面保持原生 iframe。
     - Office（PPT / Excel / Word）：通过在线预览服务内嵌，并保留
       「打开 / 下载文件」按钮兜底。
     - 图片：沿用预览图，补双指缩放与点击放大。
     所有增强可在后台「移动预览」一键关闭，关闭后完全回到旧行为。
     ============================================================ */
  var PV_KEY = "hrgc_preview_mode_v1";
  var pvToken = 0;
  var pdfLibPromise = null;
  var OFFICE_EXT = /^(doc|docx|dot|dotx|xls|xlsx|xlt|xlsm|xlsb|csv|ppt|pptx|pps|ppsx|pot|pptm|odt|ods|odp)$/i;
  var sheetLibPromise = null;
  var SHEET_EXT = /^(xls|xlsx|xlsm|xlsb|ods|csv)$/i;
  var TEXT_EXT = /^(txt|md|json|js|css|xml|log|yml|yaml|ini|bat|sh|py)$/i;
  var LOCAL_EXT = /^(xls|xlsx|xlsm|xlsb|ods|csv|txt|md|json|js|css|xml|log|yml|yaml|ini|bat|sh|py|doc|docx|dot|dotx|xlt|ppt|pptx|pps|ppsx|pot|pptm|odt|odp)$/i;

  function pvSettings() {
    var d = DEFAULT.preview, s = (CFG && CFG.preview) || {}, o = {};
    Object.keys(d).forEach(function (k) { o[k] = s[k] === undefined ? d[k] : s[k]; });
    o.max_dpr = Math.max(1, Math.min(3, Number(o.max_dpr) || 2));
    return o;
  }
  function extOf(f) {
    return String(f || "").split(/[?#]/)[0].split(".").pop().toLowerCase();
  }
  function absUrl(f) {
    if (/^https?:\/\//i.test(String(f))) return String(f);
    var base = String((typeof location !== "undefined" && location.href) || "").split(/[?#]/)[0];
    return base.replace(/\/[^/]*$/, "/") + String(f).replace(/^\//, "");
  }
  function pvQueryMode() {
    try {
      var m = new URLSearchParams(location.search).get("pv");
      return (m === "js" || m === "native") ? m : "";
    } catch (e) { return ""; }
  }
  function pvStoredMode() {
    try {
      var m = localStorage.getItem(PV_KEY);
      return (m === "js" || m === "native") ? m : "";
    } catch (e) { return ""; }
  }
  function pvIsMobile() {
    try {
      var ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
      if (/Android|iPhone|iPad|iPod|Mobile|MicroMessenger|QQBrowser|HarmonyOS|Windows Phone/i.test(ua)) return true;
      if (typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches) return true;
      if (typeof window !== "undefined" && window.innerWidth && window.innerWidth <= 820) return true;
    } catch (e) {}
    return false;
  }
  /* 'js' = 网页内逐页预览；'native' = 浏览器原生 iframe。
     优先级：URL 参数 pv > 访客手动选择 > 设备自动判定。 */
  function pvMode(doc) {
    if (!doc || doc.type !== "pdf") return "native";
    var P = pvSettings();
    if (!P.mobile_auto && !P.desktop_pdfjs) return "native";
    var forced = pvQueryMode() || pvStoredMode();
    if (forced) return forced;
    if (pvIsMobile()) return P.mobile_auto && P.pdf_engine !== "native" ? "js" : "native";
    return P.desktop_pdfjs ? "js" : "native";
  }
  function pvToggle(mode) {
    try { localStorage.setItem(PV_KEY, mode); } catch (e) {}
    try {
      var parts = [];
      new URLSearchParams(location.search).forEach(function (v, k) {
        if (k !== "pv") parts.push(encodeURIComponent(k) + "=" + encodeURIComponent(v));
      });
      location.href = String(location.pathname || "") + (parts.length ? "?" + parts.join("&") : "") + String(location.hash || "");
    } catch (e) { try { location.reload(); } catch (e2) {} }
  }

  function loadPdfLib() {
    if (pdfLibPromise) return pdfLibPromise;
    pdfLibPromise = new Promise(function (resolve, reject) {
      if (typeof pdfjsLib !== "undefined") { resolve(pdfjsLib); return; }
      var sc = document.createElement("script");
      sc.src = "vendor/pdfjs/pdf.min.js";
      sc.async = true;
      sc.onload = function () {
        if (typeof pdfjsLib === "undefined") { reject(new Error("pdf.js 未就绪")); return; }
        try { pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdfjs/pdf.worker.min.js"; } catch (e) {}
        resolve(pdfjsLib);
      };
      sc.onerror = function () { reject(new Error("pdf.js 加载失败")); };
      (document.head || document.body).appendChild(sc);
    });
    return pdfLibPromise;
  }

  function renderPdfJs(stage, doc) {
    var token = ++pvToken;
    var P = pvSettings();
    var view = el("div", "pdf-view");

    var bar = el("div", "pdf-bar");
    var prev = el("button", "pdf-btn", L("viewer_pdf_prev"));
    var next = el("button", "pdf-btn", L("viewer_pdf_next"));
    var info = el("span", "pdf-info", L("viewer_pdf_loading"));
    prev.type = next.type = "button";
    bar.appendChild(prev); bar.appendChild(info); bar.appendChild(next);
    view.appendChild(bar);

    var msg = el("div", "pdf-msg", L("viewer_pdf_loading"));
    view.appendChild(msg);
    var list = el("div", "pdf-pages");
    view.appendChild(list);
    stage.appendChild(view);

    var pdf = null, total = 0, current = 1, pages = [], rendering = {}, done = {};

    function showInfo() {
      info.textContent = total ? (current + " / " + total + " " + L("viewer_pdf_page")) : L("viewer_pdf_loading");
      prev.disabled = current <= 1;
      next.disabled = !total || current >= total;
    }
    function renderPage(n) {
      if (token !== pvToken || !pdf || n < 1 || n > pages.length || rendering[n] || done[n]) return;
      rendering[n] = 1;
      pdf.getPage(n).then(function (page) {
        if (token !== pvToken) { rendering[n] = 0; return null; }
        var avail = Math.max(240, (list.clientWidth || (typeof window !== "undefined" && window.innerWidth) || 360) - 24);
        var v1 = page.getViewport({ scale: 1 });
        var dpr = Math.min(P.max_dpr, (typeof window !== "undefined" && window.devicePixelRatio) || 1);
        var vp = page.getViewport({ scale: (avail / v1.width) * dpr });
        var cv = document.createElement("canvas");
        cv.className = "pdf-canvas";
        cv.width = Math.max(1, Math.floor(vp.width));
        cv.height = Math.max(1, Math.floor(vp.height));
        cv.style.width = "100%"; cv.style.height = "auto";
        pages[n - 1].appendChild(cv);
        return page.render({ canvasContext: cv.getContext("2d"), viewport: vp }).promise.then(function () {
          done[n] = 1; rendering[n] = 0;
        });
      }).catch(function () { rendering[n] = 0; });
    }
    function go(n) {
      if (n < 1 || (total && n > total)) return;
      current = n; showInfo();
      var box = pages[n - 1];
      if (box && box.scrollIntoView) {
        try { box.scrollIntoView({ behavior: "smooth", block: "start" }); }
        catch (e) { try { box.scrollIntoView(); } catch (e2) {} }
      }
      renderPage(n); renderPage(n + 1);
    }
    if (typeof prev.addEventListener === "function") {
      prev.addEventListener("click", function () { go(current - 1); });
      next.addEventListener("click", function () { go(current + 1); });
    }

    loadPdfLib().then(function (lib) {
      if (token !== pvToken) return null;
      return lib.getDocument({
        url: doc.file,
        onProgress: function (d) {
          if (token !== pvToken || !d || !d.total) return;
          msg.textContent = L("viewer_pdf_loading") + " " + Math.round(d.loaded / d.total * 100) + "%";
        }
      }).promise;
    }).then(function (pdfDoc) {
      if (token !== pvToken || !pdfDoc) return;
      pdf = pdfDoc; total = pdfDoc.numPages;
      msg.style.display = "none";
      for (var i = 1; i <= total; i++) {
        var box = el("div", "pdf-page");
        box.setAttribute("data-n", String(i));
        box.appendChild(el("div", "pdf-page-num", i + " / " + total + " " + L("viewer_pdf_page")));
        list.appendChild(box); pages.push(box);
      }
      showInfo();
      if (typeof IntersectionObserver === "function") {
        try {
          var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
              if (!en.isIntersecting) return;
              var n = Number(en.target.getAttribute("data-n"));
              renderPage(n); renderPage(n + 1);
            });
          }, { rootMargin: "300px 0px" });
          pages.forEach(function (b) { io.observe(b); });
        } catch (e) { renderPage(1); renderPage(2); }
      } else { renderPage(1); renderPage(2); }
    }).catch(function () {
      if (token !== pvToken) return;
      msg.textContent = L("viewer_pdf_failed");
      var fb = el("a", "btn primary", L("viewer_open_file"));
      fb.href = doc.file; fb.target = "_blank"; fb.rel = "noopener";
      msg.appendChild(document.createElement("br"));
      msg.appendChild(fb);
    });
    showInfo();
  }

  function renderImagePreview(stage, doc) {
    var img = el("img", "v-image");
    img.src = previewOf(doc.file); img.alt = doc.title; img.loading = "lazy";
    var fellBack = false;
    img.onerror = function () { if (!fellBack) { fellBack = true; img.src = doc.file; } };
    if (typeof img.addEventListener === "function") {
      img.addEventListener("click", function () {
        if (img.classList && img.classList.toggle) img.classList.toggle("zoomed");
      });
    }
    stage.appendChild(img);
    stage.appendChild(el("p", "v-zoom-hint", L("viewer_zoom_hint")));
  }

  /* 本地预览：彻底移除微软在线预览服务（国内线路极慢且常被拦）。
     - Excel / CSV：站内 SheetJS 解析成可滚动表格，多工作表切换
     - 文本类：直接读取并显示原文
     - PPT / Word：无法在网页内还原排版，给明确的打开 / 下载提示
     全部在访客浏览器内完成，文件不上传任何第三方服务。 */
  function loadSheetLib() {
    if (sheetLibPromise) return sheetLibPromise;
    sheetLibPromise = new Promise(function (resolve, reject) {
      if (typeof XLSX !== "undefined") { resolve(XLSX); return; }
      var sc = document.createElement("script");
      sc.src = "vendor/xlsx/xlsx.full.min.js";
      sc.async = true;
      sc.onload = function () {
        if (typeof XLSX === "undefined") { reject(new Error("SheetJS 未就绪")); return; }
        resolve(XLSX);
      };
      sc.onerror = function () { reject(new Error("SheetJS 加载失败")); };
      (document.head || document.body).appendChild(sc);
    });
    return sheetLibPromise;
  }
  function localWrap(stage, hint) {
    var wrap = el("div", "local-view");
    if (hint) wrap.appendChild(el("p", "local-hint", hint));
    var msg = el("div", "local-msg", "");
    var body = el("div", "local-body");
    wrap.appendChild(msg); wrap.appendChild(body);
    stage.appendChild(wrap);
    return { wrap: wrap, msg: msg, body: body };
  }
  function localFail(box, text, doc) {
    box.msg.textContent = text;
    var a = el("a", "btn primary", L("viewer_open_file"));
    a.href = doc.file; a.target = "_blank"; a.rel = "noopener";
    box.msg.appendChild(document.createElement("br"));
    box.msg.appendChild(a);
  }
  function renderFallbackCard(stage, doc) {
    var box = el("div", "v-nopreview");
    box.appendChild(el("p", null, L("viewer_ppt_hint")));
    var a = el("a", "btn primary", L("viewer_open_file"));
    a.href = doc.file; a.target = "_blank"; a.rel = "noopener";
    box.appendChild(a);
    stage.appendChild(box);
  }
  function renderText(stage, doc) {
    var box = localWrap(stage, "");
    box.msg.textContent = L("viewer_text_loading");
    if (typeof fetch !== "function") { localFail(box, L("viewer_text_failed"), doc); return; }
    fetch(doc.file).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.text();
    }).then(function (t) {
      box.msg.style.display = "none";
      var pre = el("pre", "text-pre");
      pre.textContent = t;
      box.body.appendChild(pre);
    }).catch(function () { localFail(box, L("viewer_text_failed"), doc); });
  }
  function renderSheet(stage, doc) {
    var box = localWrap(stage, L("viewer_sheet_hint"));
    box.msg.textContent = L("viewer_sheet_loading");
    if (typeof fetch !== "function") { localFail(box, L("viewer_sheet_failed"), doc); return; }
    Promise.all([
      loadSheetLib(),
      fetch(doc.file).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.arrayBuffer();
      })
    ]).then(function (res) {
      var XLSX = res[0], wb = XLSX.read(new Uint8Array(res[1]), { type: "array" });
      var names = wb.SheetNames || [];
      if (!names.length) throw new Error("empty workbook");
      box.msg.style.display = "none";
      var tabs = el("div", "sheet-tabs");
      var scroll = el("div", "sheet-scroll");
      box.body.appendChild(tabs); box.body.appendChild(scroll);
      var btns = [], byName = {};
      function show(name) {
        scroll.textContent = "";
        btns.forEach(function (b) { if (b.classList && b.classList.remove) b.classList.remove("active"); });
        if (byName[name] && byName[name].classList && byName[name].classList.add) byName[name].classList.add("active");
        var rows = XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1, defval: "", blankrows: false });
        var maxR = Math.min(rows.length, 150), maxC = 0, i, j;
        for (i = 0; i < maxR; i++) maxC = Math.max(maxC, (rows[i] || []).length);
        maxC = Math.min(maxC, 30);
        var table = el("table", "sheet-table");
        for (i = 0; i < maxR; i++) {
          var tr = el("tr");
          for (j = 0; j < maxC; j++) {
            var cell = el(i === 0 ? "th" : "td");
            var v = (rows[i] || [])[j];
            cell.textContent = v == null ? "" : String(v);
            tr.appendChild(cell);
          }
          table.appendChild(tr);
        }
        scroll.appendChild(table);
        if (rows.length > maxR) scroll.appendChild(el("p", "local-limit", "仅显示前 " + maxR + " 行，完整内容请打开原文件。"));
      }
      names.forEach(function (name) {
        var b = el("button", "sheet-tab", name);
        b.type = "button"; byName[name] = b; btns.push(b);
        if (typeof b.addEventListener === "function") b.addEventListener("click", function () { show(name); });
        tabs.appendChild(b);
      });
      show(names[0]);
    }).catch(function () { localFail(box, L("viewer_sheet_failed"), doc); });
  }
  function renderLocalViewer(stage, doc, ext) {
    if (SHEET_EXT.test(ext)) return renderSheet(stage, doc);
    if (TEXT_EXT.test(ext)) return renderText(stage, doc);
    return renderFallbackCard(stage, doc);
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
    /* 任何类型都保留原件入口：在线预览失败时仍可打开 / 下载 */
    var openLabel = doc.type === "pdf" ? L("viewer_open_pdf")
      : doc.type === "image" ? "查看原图" : L("viewer_open_file");
    var open = el("a", "btn primary", openLabel);
    open.href = doc.file; open.target = "_blank"; open.rel = "noopener";
    actions.appendChild(open);
    /* PDF 可随时在「网页内预览」与「浏览器原生预览」间切换，选择记在本机 */
    if (doc.type === "pdf") {
      var mode = pvMode(doc);
      var toggle = el("button", "btn", mode === "js" ? L("viewer_use_native") : L("viewer_use_pdfjs"));
      toggle.type = "button";
      toggle.setAttribute("id", "btn-toggle-preview");
      if (typeof toggle.addEventListener === "function") {
        toggle.addEventListener("click", function () { pvToggle(mode === "js" ? "native" : "js"); });
      }
      actions.appendChild(toggle);
    }
    head.appendChild(actions);

    var P = pvSettings();
    var ext = extOf(doc.file);
    if (doc.type === "image") {
      renderImagePreview(stage, doc);
    } else if (doc.type === "pdf" && pvMode(doc) === "js") {
      renderPdfJs(stage, doc);
    } else if (doc.type === "pdf" || doc.type === "html") {
      var f = el("iframe");
      f.src = doc.file;
      f.title = doc.title;
      f.setAttribute("allow", "fullscreen");
      stage.appendChild(f);
    } else if (P.local_office && LOCAL_EXT.test(ext)) {
      renderLocalViewer(stage, doc, ext);
    } else {
      var box = el("div", "v-nopreview");
      box.appendChild(el("p", null, L("viewer_no_preview")));
      var direct = el("a", "btn primary", L("viewer_open_file"));
      direct.href = doc.file; direct.target = "_blank"; direct.rel = "noopener";
      box.appendChild(direct);
      stage.appendChild(box);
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
     - smart（默认）：首屏加载完成后，于浏览器空闲时预热查看页骨架与
       展板预览图（合计约 170KB）；鼠标悬停 / 键盘聚焦 / 触摸某张文档
       卡片时，提前把该文档拉进浏览器 HTTP 缓存，点击时直接命中。
     - all：加载完成后串行预载全部文档（约 8.5MB），即「打开网页就
       开始预载所有文件」。功能可行，但会长时间占满带宽，默认不启用。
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
    if (!doc || !doc.file) return;
    /* PPT / Excel / 自定义类型无法内嵌预览，自动下载只会占带宽，跳过 */
    if (!previewable(doc.type)) return;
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
    /* 新标签页直开模式下不会进入查看页，预热骨架只是浪费一次请求 */
    if (P.prefetch_viewer && !openNewTabOn()) enqueue("viewer.html");
    if (P.prefetch_previews) {
      ((CFG && CFG.docs) || []).forEach(function (d) {
        if (d && d.type === "image") enqueue(previewOf(d.file));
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
    pvToken++;   /* 配置重绘时作废进行中的异步预览，避免写入已移除的节点 */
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

    /* 带随机参数 + no-cache 请求头，绕过 GitHub Pages 的 CDN 缓存；
       后台每次保存都会递增 revision，若某 CDN 节点仍返回更旧的配置，
       则忽略该响应，避免刷新后「看起来恢复成初始值」。 */
    fetch("config.json?t=" + Date.now(), {
      cache: "no-store",
      headers: { "Cache-Control": "no-cache", "Pragma": "no-cache" }
    })
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
      .then(function (j) {
        var cached = readCache();
        var stale = cached && Number(cached.revision || 0) > Number(j.revision || 0);
        if (!stale) {
          writeCache(j);
          var next = merge(DEFAULT, j);
          if (JSON.stringify(next) !== JSON.stringify(CFG)) { CFG = next; start(false); }
        }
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
