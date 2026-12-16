/* 深圳KTV订房 · Flybirdzh 前端渲染：数据在 assets/data.js，页面只是壳 */
(function () {
  var S = window.SITE, CITIES = window.CITIES, VENUES = window.VENUES, POSTS = window.POSTS;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function city(id) { return CITIES.filter(function (c) { return c.id === id; })[0]; }
  function venuesOf(id) { return VENUES.filter(function (v) { return v.city === id; }); }
  function qs(name) { return new URLSearchParams(location.search).get(name); }

  function renderChrome(active) {
    var nav = [
      ["index.html", "首页", "home"],
      ["shenzhen.html", "深圳门店", "cities"],
      ["index.html#notes", "探店笔记", "notes"],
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
      '<span class="slogan">' + esc(S.slogan) + " · 订房微信 " + esc(S.wechat) + "</span>" +
      '<a class="btn btn-sm" href="#top">回到顶部 ↑</a></div>';
  }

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

  function venueCard(v) {
    var c = city(v.city);
    return '<article class="card venue-card">' +
      '<a href="venue.html?id=' + v.id + '"><img class="venue-cover" src="' + v.photos[0] +
      '" alt="' + esc(v.name) + '包厢实拍" loading="lazy"></a>' +
      '<div class="venue-body">' +
      '<div class="venue-head"><h3><a href="venue.html?id=' + v.id + '">' + esc(v.name) + " ↗</a></h3>" +
      '<span class="tag">' + esc(v.type) + "</span></div>" +
      '<div class="venue-meta">' + esc(c.name) + " · " + esc(v.area) + "</div>" +
      "<p>" + esc(v.desc) + "</p>" +
      '<div class="venue-params">' +
      '<div><div class="k">地址</div><div class="v">' + esc(v.address) + "</div></div>" +
      '<div><div class="k">消费预算</div><div class="v">' + esc(v.priceText) + "</div></div></div>" +
      '<div class="venue-foot"><a class="btn btn-sm" href="venue.html?id=' + v.id + '">看实拍详情 →</a>' +
      '<span class="wechat">订房微信 ' + esc(v.contact) +
      ' <span class="id mono">' + esc(v.wechat) + "</span>" + copyBtn(v.wechat) + "</span></div>" +
      "</div></article>";
  }

  function postRow(p) {
    return '<a class="post-row" href="post.html?id=' + p.id + '">' +
      '<span class="date mono">' + esc(p.date) + "</span><span><h3>" + esc(p.title) +
      "</h3><p>" + esc(p.summary) + "</p></span></a>";
  }

  function pageHome() {
    renderChrome("home");
    document.getElementById("venue-list").innerHTML = VENUES.map(venueCard).join("");
    document.getElementById("talk-rows").innerHTML =
      POSTS.filter(function (p) { return p.cat === "talks"; }).map(postRow).join("");
  }

  function pageCity(id) {
    renderChrome("cities");
    var c = city(id), vs = venuesOf(id);
    document.title = c.name + "KTV探店与订房指南 · " + S.name;
    document.getElementById("crumb-city").textContent = c.name + "KTV";
    document.getElementById("city-hero").style.background = c.hex;
    document.getElementById("city-title").textContent = c.name + "KTV";
    document.getElementById("city-intro").textContent = c.intro;
    document.getElementById("venue-list").innerHTML = vs.map(venueCard).join("");
  }

  function pageBooking() {
    renderChrome("");
    document.getElementById("updated").textContent = "更新于 " + S.updated;
    document.getElementById("consult-wechat").innerHTML =
      '<span class="wechat">订房微信 ' + esc(S.wechatName) +
      ' <span class="id mono">' + esc(S.wechat) + "</span>" + copyBtn(S.wechat) + "</span>";
    document.getElementById("booking-groups").innerHTML = CITIES.map(function (c) {
      var vs = venuesOf(c.id);
      return '<section class="section" id="city-' + c.id + '">' +
        '<div class="section-head"><h2>' + esc(c.name) + "（" + vs.length + ' 家）</h2>' +
        '<a class="more" href="' + c.id + '.html">去' + esc(c.name) + "门店页 →</a></div>" +
        vs.map(venueCard).join("") + "</section>";
    }).join("");
  }

  function pageTalks() {
    renderChrome("talks");
    document.getElementById("talk-list").innerHTML =
      POSTS.filter(function (p) { return p.cat === "talks"; }).map(postRow).join("");
  }

  function pageVenue() {
    renderChrome("notes");
    var v = VENUES.filter(function (x) { return x.id === qs("id"); })[0] || VENUES[0];
    var c = city(v.city);
    document.title = v.name + " · " + c.name + "KTV探店 · " + S.name;
    document.getElementById("crumb").innerHTML =
      '<a href="index.html">首页</a> / <a href="' + c.id + '.html">' + esc(c.name) +
      "KTV</a> / " + esc(v.name);
    document.getElementById("detail-left").style.background = c.hex;
    document.getElementById("d-eyebrow").textContent = c.name + " · " + v.type;
    document.getElementById("d-name").textContent = v.name;
    document.getElementById("d-area").textContent = v.area + " · " + v.address;
    document.getElementById("d-price").textContent = v.priceText + "，按日期/包厢/套餐浮动";
    document.getElementById("d-wechat").innerHTML =
      esc(v.contact) + ' <span class="mono">' + esc(v.wechat) + "</span> " + copyBtn(v.wechat);
    document.getElementById("d-cover").src = v.photos[0];
    document.getElementById("d-cover").alt = v.name + "包厢实拍";
    document.getElementById("d-gallery").innerHTML = v.photos.map(function (src, i) {
      return '<img src="' + src + '" alt="' + esc(v.name) + "实拍" + (i + 1) + '" loading="lazy">';
    }).join("");
    document.getElementById("d-review").innerHTML =
      v.review.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      '<p>订房前建议先看<a href="booking-guide.html"><strong>订房指南</strong></a>，把日期、人数和总预算一次说清，报价最准。</p>';
    var alt = venuesOf(c.id).filter(function (x) { return x.id !== v.id; });
    document.getElementById("alt").innerHTML =
      "<strong>同城备选：</strong>" + alt.map(function (x) {
        return '<a class="btn btn-sm" href="venue.html?id=' + x.id + '">' + esc(x.name) + " →</a>";
      }).join("");
  }

  function pagePost() {
    renderChrome("");
    var p = POSTS.filter(function (x) { return x.id === qs("id"); })[0] || POSTS[0];
    document.title = p.title + " · KTV杂谈 · " + S.name;
    document.getElementById("a-date").textContent = p.date + " · KTV杂谈";
    document.getElementById("a-title").textContent = p.title;
    document.getElementById("a-body").innerHTML =
      p.body.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") +
      '<p class="sign">—— ' + esc(S.name) + "，订房微信 " + esc(S.wechat) + "</p>";
    document.getElementById("a-related").innerHTML =
      '<h3>继续看</h3><a href="talks.html"><strong>继续看 KTV杂谈 →</strong></a>' +
      '<p style="margin-top:8px"><a href="booking-guide.html"><strong>订房指南 ↗</strong></a></p>';
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    if (page === "home") pageHome();
    else if (page === "city") pageCity(document.body.getAttribute("data-city"));
    else if (page === "booking") pageBooking();
    else if (page === "talks") pageTalks();
    else if (page === "venue") pageVenue();
    else if (page === "post") pagePost();
  });
})();
