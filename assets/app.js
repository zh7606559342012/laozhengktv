/* 老郑KTV 前端渲染：数据在 assets/data.js，页面只是壳 */
(function () {
  var S = window.SITE, CITIES = window.CITIES, VENUES = window.VENUES,
      POSTS = window.POSTS, ROUTES = window.ROUTES;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function city(id) { return CITIES.filter(function (c) { return c.id === id; })[0]; }
  function venuesOf(id) { return VENUES.filter(function (v) { return v.city === id; }); }
  function qs(name) { return new URLSearchParams(location.search).get(name); }

  /* ---------- 导航与页脚 ---------- */
  function renderChrome(active) {
    var nav = [
      ["index.html", "首页", "home"],
      ["index.html#cities", "按城市", "cities"],
      ["index.html#notes", "探店笔记", "notes"],
      ["city-life.html", "城市吃喝玩乐", "city-life"],
      ["talks.html", "KTV杂谈", "talks"]
    ].map(function (n) {
      return '<a href="' + n[0] + '"' + (n[2] === active ? ' class="active"' : "") + ">" + n[1] + "</a>";
    }).join("");
    document.getElementById("site-nav").innerHTML =
      '<div class="wrap nav-in">' +
      '<a class="logo" href="index.html"><span class="logo-mark">🎤</span>' + esc(S.name) + "</a>" +
      '<nav class="main">' + nav + "</nav>" +
      '<a class="btn btn-yellow" href="booking-guide.html">订房指南 ↗</a></div>';
    document.getElementById("site-foot").innerHTML =
      '<div class="wrap foot-in">' +
      '<a class="logo" href="index.html"><span class="logo-mark">🎤</span>' + esc(S.name) + "</a>" +
      '<span class="slogan">' + esc(S.slogan) + "</span>" +
      '<a class="btn btn-sm" href="#top">回到顶部 ↑</a></div>';
  }

  /* ---------- 复制微信 ---------- */
  function copyBtn(id) {
    return '<button class="btn btn-sm copy-btn" data-copy="' + esc(id) + '">复制</button>';
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".copy-btn");
    if (!b) return;
    var text = b.getAttribute("data-copy");
    function done() {
      var t = document.getElementById("toast");
      t.textContent = "微信号已复制：" + text;
      t.classList.add("show");
      setTimeout(function () { t.classList.remove("show"); }, 2200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta);
      ta.select(); try { document.execCommand("copy"); } catch (err) {}
      ta.remove(); done();
    }
  });

  /* ---------- 店铺卡 ---------- */
  function venueCard(v, withBanner) {
    var c = city(v.city);
    return '<article class="card venue-card" data-type="' + esc(v.type) + '" data-price="' + v.price + '">' +
      '<div class="venue-top" style="background:' + c.hex + '"></div>' +
      '<div class="venue-body">' +
      '<div class="venue-head"><h3><a href="venue.html?id=' + v.id + '">' + esc(v.name) + " ↗</a></h3>" +
      '<span class="tag">' + esc(v.type) + "</span></div>" +
      '<div class="venue-meta">' + esc(c.name) + " · " + esc(v.area) + " · " + esc(v.type) + "</div>" +
      "<p>" + esc(v.desc) + "</p>" +
      '<div class="venue-params">' +
      '<div><div class="k">人均参考</div><div class="v">¥' + v.price + "</div></div>" +
      '<div><div class="k">适合人数</div><div class="v">' + esc(v.people) + "</div></div>" +
      '<div><div class="k">包厢低消</div><div class="v">' + esc(v.minSpend) + "</div></div></div>" +
      '<div class="venue-foot"><a class="btn btn-sm" href="venue.html?id=' + v.id + '">看详情 →</a>' +
      '<span class="wechat">订房微信 ' + esc(v.contact) +
      ' <span class="id mono">' + esc(v.wechat) + "</span>" + copyBtn(v.wechat) + "</span></div>" +
      "</div>" +
      (withBanner ? '<div class="venue-banner" style="background:' + c.hex + '">🎤 🎶 🍻</div>' : "") +
      "</article>";
  }

  function switchCity(current) {
    var links = CITIES.map(function (c) {
      return '<a class="city-btn ' + c.color + '" href="' + c.id + '.html">' + esc(c.name) + "</a>";
    }).join("") + '<a class="city-btn c-other" href="other-cities.html">其他城市</a>';
    return '<div class="switch-city"><span class="lbl">切换城市</span>' + links + "</div>";
  }

  /* ---------- 首页 ---------- */
  function pageHome() {
    renderChrome("home");
    document.getElementById("city-btns").innerHTML =
      CITIES.map(function (c) {
        return '<a class="city-btn ' + c.color + '" href="' + c.id + '.html">' + esc(c.name) + "KTV</a>";
      }).join("") + '<a class="city-btn c-other" href="other-cities.html">其他城市</a>';

    var life = POSTS.filter(function (p) { return p.cat === "city-life"; }).slice(0, 2);
    document.getElementById("life-cards").innerHTML = life.map(function (p) {
      var c = city(p.city);
      return '<a class="card wide-card" href="post.html?id=' + p.id + '">' +
        '<div class="txt"><span class="tag">' + esc(c.name) + " · 吃喝</span>" +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.summary) + '</p><p><strong>看笔记 →</strong></p></div>' +
        '<div class="thumb" style="background:' + c.hex + '">🍜</div></a>';
    }).join("");

    document.getElementById("notes-groups").innerHTML = CITIES.map(function (c) {
      var vs = venuesOf(c.id);
      if (!vs.length) return "";
      return '<div class="city-group"><div class="city-group-head">' +
        '<span class="dot" style="background:' + c.hex + '"></span><h3>' + esc(c.name) + "</h3>" +
        '<a class="more" href="' + c.id + '.html">看' + esc(c.name) + "全部 " + vs.length + " 家 →</a></div>" +
        '<div class="mini-grid">' + vs.map(function (v) {
          return '<a class="card mini-card" href="venue.html?id=' + v.id + '">' +
            '<span class="name">' + esc(v.name) + '</span><span class="tag">' + esc(v.type) + "</span></a>";
        }).join("") + "</div></div>";
    }).join("");

    var talks = POSTS.filter(function (p) { return p.cat === "talks"; }).slice(0, 2);
    document.getElementById("talk-rows").innerHTML = talks.map(postRow).join("");
  }

  function postRow(p) {
    return '<a class="post-row" href="post.html?id=' + p.id + '">' +
      '<span class="date mono">' + esc(p.date) + "</span><span><h3>" + esc(p.title) +
      "</h3><p>" + esc(p.summary) + "</p></span></a>";
  }

  /* ---------- 城市页 ---------- */
  function pageCity(id) {
    renderChrome("cities");
    var c = city(id), vs = venuesOf(id);
    document.title = c.name + "KTV探店与消费指南 · " + S.name;
    document.getElementById("crumb-city").textContent = c.name + "KTV";
    var hero = document.getElementById("city-hero");
    hero.style.background = c.hex;
    document.getElementById("city-title").textContent = c.name + "KTV";
    document.getElementById("city-intro").textContent = c.intro;
    document.getElementById("venue-list").innerHTML =
      vs.map(function (v) { return venueCard(v, true); }).join("");
    document.getElementById("switch").innerHTML = switchCity(id);
    document.getElementById("guide-city").textContent = c.name;

    var typeSel = document.getElementById("f-type"),
        budgetSel = document.getElementById("f-budget"),
        count = document.getElementById("f-count");
    function apply() {
      var t = typeSel.value, b = Number(budgetSel.value), n = 0;
      document.querySelectorAll(".venue-card").forEach(function (card) {
        var ok = (t === "all" || card.dataset.type === t) &&
                 (b === 0 || Number(card.dataset.price) <= b);
        card.style.display = ok ? "" : "none";
        if (ok) n++;
      });
      count.textContent = n + " 家符合条件";
    }
    typeSel.addEventListener("change", apply);
    budgetSel.addEventListener("change", apply);
    apply();
  }

  /* ---------- 订房指南 ---------- */
  function pageBooking() {
    renderChrome("");
    document.getElementById("updated").textContent = "更新于 " + S.updated;
    document.getElementById("chips").innerHTML = CITIES.map(function (c) {
      return '<a class="chip" href="#city-' + c.id + '">' + esc(c.name) + "</a>";
    }).join("");
    document.getElementById("consult-wechat").innerHTML =
      '<span class="wechat">站长微信 ' + esc(S.wechatName) +
      ' <span class="id mono">' + esc(S.wechat) + "</span>" + copyBtn(S.wechat) + "</span>";
    document.getElementById("booking-groups").innerHTML = CITIES.map(function (c) {
      var vs = venuesOf(c.id);
      return '<section class="section" id="city-' + c.id + '">' +
        '<div class="section-head"><h2>' + esc(c.name) + "（" + vs.length + ' 家）</h2>' +
        '<a class="more" href="' + c.id + '.html">去' + esc(c.name) + "城市页 →</a></div>" +
        vs.map(function (v) { return venueCard(v, false); }).join("") + "</section>";
    }).join("");
  }

  /* ---------- 吃喝玩乐 ---------- */
  function pageCityLife() {
    renderChrome("city-life");
    document.getElementById("routes").innerHTML = ROUTES.map(function (r) {
      var c = city(r.city);
      return '<section class="card route" id="route-' + r.city + '">' +
        '<div class="route-head" style="background:' + c.hex + '"><h3>' + esc(r.name) + "</h3>" +
        "<span><strong>路线：</strong>" + esc(r.crumb) + "</span></div>" +
        '<div class="route-grid">' +
        '<div class="route-cell" style="background:#ffe3ec"><h4>🏨 住宿</h4><p>' + esc(r.stay) + "</p></div>" +
        '<div class="route-cell" style="background:#fff3c4"><h4>🍜 吃喝</h4><p>' + esc(r.eat) + "</p></div>" +
        '<div class="route-cell" style="background:#dcf5e6"><h4>🎡 玩乐</h4><p>' + esc(r.play) + "</p></div></div>" +
        '<p class="route-tip">💡 ' + esc(r.tip) + "</p></section>";
    }).join("");
    var notes = POSTS.filter(function (p) { return p.cat === "city-life"; });
    document.getElementById("life-notes").innerHTML = notes.map(function (p) {
      var c = city(p.city);
      return '<a class="card note-card" href="post.html?id=' + p.id + '">' +
        '<div class="thumb" style="background:' + c.hex + '">🌃</div>' +
        '<div class="txt"><span class="date mono">' + esc(p.date) + "</span>" +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.summary) + "</p></div></a>";
    }).join("");
  }

  /* ---------- 杂谈列表 ---------- */
  function pageTalks() {
    renderChrome("talks");
    document.getElementById("talk-list").innerHTML =
      POSTS.filter(function (p) { return p.cat === "talks"; }).map(postRow).join("");
  }

  /* ---------- 店铺详情 ---------- */
  function pageVenue() {
    renderChrome("notes");
    var v = VENUES.filter(function (x) { return x.id === qs("id"); })[0] || VENUES[0];
    var c = city(v.city);
    document.title = v.name + " · " + c.name + "KTV探店 · " + S.name;
    document.getElementById("crumb").innerHTML =
      '<a href="index.html">首页</a> / <a href="' + c.id + '.html">' + esc(c.name) +
      "KTV</a> / " + esc(v.name);
    var left = document.getElementById("detail-left");
    left.style.background = c.hex;
    document.getElementById("d-eyebrow").textContent = c.name + " · " + v.type;
    document.getElementById("d-name").textContent = v.name;
    document.getElementById("d-area").textContent = "商圈：" + v.area;
    document.getElementById("d-price").textContent =
      "人均参考 ¥" + v.price + " · " + v.people + " · " + v.minSpend;
    document.getElementById("d-wechat").innerHTML =
      esc(v.contact) + ' <span class="mono">' + esc(v.wechat) + "</span> " + copyBtn(v.wechat);
    document.getElementById("d-review").innerHTML =
      v.review.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      '<p>订房前建议先看<a href="booking-guide.html"><strong>订房指南</strong></a>，把城市、日期、人数和总预算一次说清，报价最准。</p>';
    var alt = venuesOf(c.id).filter(function (x) { return x.id !== v.id; }).slice(0, 2);
    document.getElementById("alt").innerHTML =
      "<strong>同城备选：</strong>" + alt.map(function (x) {
        return '<a class="btn btn-sm" href="venue.html?id=' + x.id + '">' + esc(x.name) + " →</a>";
      }).join("");
  }

  /* ---------- 文章详情 ---------- */
  function pagePost() {
    renderChrome("");
    var p = POSTS.filter(function (x) { return x.id === qs("id"); })[0] || POSTS[0];
    var catName = p.cat === "talks" ? "KTV杂谈" : "城市吃喝玩乐";
    document.title = p.title + " · " + catName + " · " + S.name;
    document.getElementById("a-date").textContent = p.date + " · " + catName;
    document.getElementById("a-title").textContent = p.title;
    document.getElementById("a-body").innerHTML =
      p.body.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      '<p class="sign">—— ' + esc(S.name) + "，" + esc(S.slogan) + "</p>";
    var back = p.cat === "talks"
      ? '<a href="talks.html"><strong>继续看 KTV杂谈 →</strong></a>'
      : '<a href="city-life.html"><strong>继续看城市吃喝玩乐 →</strong></a>';
    document.getElementById("a-related").innerHTML = "<h3>继续看</h3>" + back +
      '<p style="margin-top:8px"><a href="booking-guide.html"><strong>订房指南 ↗</strong></a></p>';
  }

  function pageOther() {
    renderChrome("cities");
    document.getElementById("switch").innerHTML = switchCity("other");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    if (page === "home") pageHome();
    else if (page === "city") pageCity(document.body.getAttribute("data-city"));
    else if (page === "booking") pageBooking();
    else if (page === "city-life") pageCityLife();
    else if (page === "talks") pageTalks();
    else if (page === "venue") pageVenue();
    else if (page === "post") pagePost();
    else if (page === "other") pageOther();
  });
})();
