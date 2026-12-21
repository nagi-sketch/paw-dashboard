/* Hotel Paw — 宿泊者専用コンシェルジュ（/stay）ホームと各項目の画面
   第1段階：見た目と操作だけ。AI・予約・鍵にはつないでいない。 */
(function () {
  "use strict";

  var lang = "ja";
  try {
    lang = localStorage.getItem("hp-stay-lang") === "en" ? "en" : "ja";
  } catch (e) {}
  if (location.hash === "#en") lang = "en";

  /* 日本語の原文を控えてから、英語と入れ替える（文は自分で書いた固定の文だけ） */
  var nodes = document.querySelectorAll("[data-en]");
  for (var i = 0; i < nodes.length; i++) {
    nodes[i].setAttribute("data-ja", nodes[i].innerHTML);
  }

  var NEXT = {
    ja: "ただいま準備中です。",
    en: "Coming soon."
  };

  function apply() {
    document.documentElement.lang = lang;
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].innerHTML = nodes[i].getAttribute(lang === "en" ? "data-en" : "data-ja");
    }
    var img = document.getElementById("room-photo");
    if (img) img.alt = img.getAttribute("data-alt-" + lang);
    var gv = document.getElementById("greet");
    if (gv) gv.setAttribute("aria-label", gv.getAttribute("data-alt-" + lang));
    document.getElementById("lang-ja").setAttribute("aria-pressed", String(lang === "ja"));
    document.getElementById("lang-en").setAttribute("aria-pressed", String(lang === "en"));
    document.title = lang === "en" ? "Hotel Paw Guest Concierge" : "Hotel Paw ご滞在のご案内";
  }

  function setLang(l) {
    lang = l;
    try {
      localStorage.setItem("hp-stay-lang", l);
    } catch (e) {}
    apply();
    if (current !== "home") render(current);
  }

  document.getElementById("lang-ja").addEventListener("click", function () { setLang("ja"); });
  document.getElementById("lang-en").addEventListener("click", function () { setLang("en"); });

  /* 写真が読めないときは外観に替え、それも無ければ枠ごと消す（空白を残さない） */
  var photo = document.getElementById("room-photo");
  if (photo) {
    photo.addEventListener("error", function () {
      if (photo.getAttribute("data-fallback")) {
        photo.closest("figure").hidden = true;
        return;
      }
      photo.setAttribute("data-fallback", "1");
      photo.src = "assets/img/entrance.jpg";
    });
  }

  /* あいさつ映像：開いたときに1回だけ流す。動きを減らす設定では静止画のまま */
  var greet = document.getElementById("greet");
  if (greet && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    greet.muted = true;
    var played = greet.play();
    if (played && played.catch) played.catch(function () {});
  }

  /* ヘッダー：スクロールしたら細い罫線 */
  var nav = document.getElementById("nav");
  function ground() {
    nav.setAttribute("data-ground", window.scrollY > 4 ? "solid" : "clear");
  }
  window.addEventListener("scroll", ground, { passive: true });
  ground();

  /* まだ作っていない画面は、短いお知らせを出す */
  var toast = document.getElementById("toast");
  var timer = 0;
  function notice() {
    toast.textContent = NEXT[lang];
    toast.classList.add("is-on");
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove("is-on"); }, 2600);
  }

  /* ---------------------------------------------------- 各項目の画面 */
  var PAGES = window.HP_PAGES || {};
  var home = document.getElementById("top");
  var page = document.getElementById("page");
  var current = "home";
  var homeY = 0;
  var UI = {
    back: ["ご滞在の|ご案内", "Guide to your stay"],
    plan: ["予定", "Provisional"],
    wait: ["準備中", "Coming soon"],
    waitTitle: ["準備中の|ご案内", "Coming soon"],
    waitNote: ["決まりしだい、|こちらに|掲載します。", "Details will appear here once confirmed."],
    way: ["場所", "Where"],
    open: ["時間", "Hours"],
    more: ["詳しく見る", "More details"],
    helpQ: ["お困りのときは", "Need help?"],
    help: ["サポートを見る", "Go to Support"],
    foot: ["開業準備中の|見本です。|302号室は|表示例です。", "Sample screen while we prepare to open. Room 302 is an example."]
  };

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  /* 「|」で区切った文節ごとに折り返す */
  function tx(pair) {
    if (lang === "en") return esc(pair[1]).replace(/\n/g, "<br>");
    return pair[0].split("|").map(function (s) {
      if (s === "\n") return "<br>";
      return '<span class="nb">' + esc(s) + "</span>";
    }).join("");
  }
  function tag(k) {
    return k ? '<span class="tag tag--' + k + '">' + tx(UI[k]) + "</span>" : "";
  }
  function head(b) {
    return b.title ? '<h2 class="sec__h">' + "<span>" + tx(b.title) + "</span>" + tag(b.tag) + "</h2>" : "";
  }
  var ARROW = '<span class="btn__arrow" aria-hidden="true"></span>';

  var BLOCK = {
    facts: function (b) {
      return head(b) + (b.lead ? '<p class="sec__p sec__lead">' + tx(b.lead) + "</p>" : "") + '<dl class="rows">' + b.rows.map(function (r) {
        var v = r.v ? '<span class="rows__v">' + tx(r.v) + "</span>" : "";
        var s = r.s ? '<span class="rows__s">' + tx(r.s) + "</span>" : "";
        var n = r.n ? '<span class="rows__n">' + tx(r.n) + "</span>" : "";
        return "<div><dt>" + tx(r.k) + "</dt><dd>" + v + s + tag(r.tag) + n + "</dd></div>";
      }).join("") + "</dl>" + (b.foot ? '<p class="sec__foot">' + tx(b.foot) + "</p>" : "");
    },
    steps: function (b) {
      return head(b) + '<ol class="steps">' + b.items.map(function (s, i) {
        return '<li><span class="steps__n" aria-hidden="true">' + (i + 1) + '</span><div><h3>' + tx(s.t) + "</h3><p>" + tx(s.b) + "</p></div></li>";
      }).join("") + "</ol>";
    },
    text: function (b) {
      return head(b) + '<p class="sec__p">' + tx(b.body) + "</p>" + (b.note ? '<p class="sec__p">' + tx(b.note) + "</p>" : "");
    },
    list: function (b) {
      return head(b) + '<ul class="items">' + b.items.map(function (x) {
        return "<li>" + tx(x) + "</li>";
      }).join("") + "</ul>";
    },
    spots: function (b) {
      return head(b) + '<ul class="spots">' + b.items.map(function (x) {
        return "<li><h3>" + tx(x.n) + "</h3><p>" + tx(x.d) + "</p><dl><div><dt>" + tx(UI.way) + "</dt><dd>" + tx(x.w) + "</dd></div><div><dt>" + tx(UI.open) + "</dt><dd>" + tx(x.h) +
          '</dd></div></dl><a href="' + esc(x.url) + '" target="_blank" rel="noopener" aria-label="' + esc(x.n[lang === "en" ? 1 : 0].replace(/\|/g, " ")) + " " + UI.more[lang === "en" ? 1 : 0] + '">' + tx(UI.more) + ARROW + "</a></li>";
      }).join("") + "</ul>" + (b.foot ? '<p class="sec__foot">' + tx(b.foot) + "</p>" : "");
    },
    links: function (b) {
      return head(b) + '<ul class="links">' + b.items.map(function (x) {
        return '<li><button type="button" data-next="' + x.to + '" data-at="' + (x.at || "") + '"><span>' + tx(x.t) + "</span>" + ARROW + "</button></li>";
      }).join("") + "</ul>";
    },
    sos: function (b) {
      return head(b) + '<div class="sos">' + b.items.map(function (x) {
        return '<a href="tel:' + x.tel + '"><span class="sos__k">' + tx(x.k) + '</span><span class="sos__n">' + x.tel + "</span></a>";
      }).join("") + '</div><p class="sos__addr"><span>' + tx(b.addrLabel) + "</span>" + tx(b.addr) + (lang === "en" ? '<br><span lang="ja">' + esc(b.addrLocal) + "</span>" : "") + "</p>";
    },
    wait: function (b) {
      return '<h2 class="sec__h sec__h--wait"><span>' + tx(UI.waitTitle) + "</span></h2>" + '<ul class="waits">' + b.items.map(function (x) {
        return "<li>" + tx(x) + "</li>";
      }).join("") + '</ul><p class="sec__foot">' + tx(UI.waitNote) + "</p>";
    }
  };

  function render(id) {
    var d = PAGES[id];
    var h = '<button class="back" type="button" data-next="home">' + ARROW + "<span>" + tx(UI.back) + "</span></button>";
    h += '<header class="page__head">' + (d.eyebrow === d.title[lang === "en" ? 1 : 0] ? "" : '<p class="hp-eyebrow">' + esc(d.eyebrow) + "</p>") + '<h1 class="welcome__title" id="page-h" tabindex="-1">' + tx(d.title) + "</h1>";
    if (d.lead) h += '<p class="welcome__lead">' + tx(d.lead) + "</p>";
    h += "</header>";
    if (d.photo) {
      h += '<figure class="photo page__photo"><img src="' + d.photo.src + '" alt="' + esc(d.photo.alt[lang === "en" ? 1 : 0]) + '" width="1200" height="800"><figcaption>' + tx(d.photo.cap) + "</figcaption></figure>";
    }
    h += d.blocks.map(function (b) {
      return '<section class="sec sec--' + b.type + '"' + (b.at ? ' id="at-' + b.at + '" tabindex="-1"' : "") + ">" + BLOCK[b.type](b) + "</section>";
    }).join("");
    if (id !== "help") {
      h += '<div class="page__end"><p>' + tx(UI.helpQ) + '</p><button class="btn btn--line" type="button" data-next="help"><span>' + tx(UI.help) + "</span>" + ARROW + "</button></div>";
    }
    h += '<footer class="foot"><p class="foot__brand">Hotel Paw</p><p>' + tx(UI.foot) + "</p></footer>";
    page.innerHTML = h;
    var im = page.querySelector("img");
    if (im) im.addEventListener("error", function () { im.closest("figure").hidden = true; });
  }

  function tabs(id) {
    var on = id === "help" ? "help" : "home";
    var bs = document.querySelectorAll(".tabs button");
    for (var i = 0; i < bs.length; i++) {
      if (bs[i].getAttribute("data-next") === on) bs[i].setAttribute("aria-current", "page");
      else bs[i].removeAttribute("aria-current");
    }
  }

  /* 画面の切り替え。端末の「戻る」でも1つ前に戻れる */
  function show(id, push, at) {
    if (!PAGES[id]) id = "home";
    if (current === "home" && id !== "home") homeY = window.scrollY;
    var back = current !== "home" && id === "home";
    current = id;
    home.hidden = id !== "home";
    page.hidden = id === "home";
    if (id !== "home") render(id);
    tabs(id);
    if (push) {
      try { history.pushState({ p: id }, "", id === "home" ? "#top" : "#" + id); } catch (e) {}
    }
    window.scrollTo(0, back ? homeY : 0);
    var spot = at && document.getElementById("at-" + at);
    if (spot) spot.scrollIntoView({ block: "start" });
    if (id !== "home") (spot || document.getElementById("page-h")).focus({ preventScroll: true });
    ground();
  }
  function follow() {
    var id = location.hash.slice(1);
    if (!PAGES[id]) id = "home";
    if (id !== current) show(id, false);
  }
  window.addEventListener("popstate", follow);
  window.addEventListener("hashchange", follow);

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-next]");
    if (!b) return;
    var to = b.getAttribute("data-next");
    if (to === "home" && current === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (to === "home" || PAGES[to]) {
      if (b.closest(".tabs") && to === "home") homeY = 0;
      if (to !== current) show(to, true, b.getAttribute("data-at"));
      else window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      notice();
    }
  });
  document.querySelector(".nav__brand").addEventListener("click", function (e) {
    e.preventDefault();
    homeY = 0;
    if (current === "home") window.scrollTo({ top: 0, behavior: "smooth" });
    else show("home", true);
  });

  apply();
  if (PAGES[location.hash.slice(1)]) show(location.hash.slice(1), false);
})();
