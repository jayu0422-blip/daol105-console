/* 다올105 랜딩 블록 렌더러.
 *
 *   AI 가 블록 배열을 설계하고, 이 파일이 각 블록을 HTML 로 그린다.
 *   지금까지는 AI 가 텍스트만 만들고 코드가 고정 5섹션에 끼워 넣어서
 *   손으로 만든 랜딩(섹션 15~20 · 카드 55~88)과 격차가 컸다.
 *
 *   블록 종류는 상상이 아니라 실측이다 — daol105-gukeo / -english / -math
 *   세 랜딩을 훑어 실제로 반복되는 구조만 뽑았다.
 */
(function () {
  "use strict";

  function esc(t) {
    return String(t == null ? "" : t)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* **강조** → <em>, 줄바꿈 → <br>. 원고에서 강조를 표시할 유일한 수단이다. */
  function rich(t) {
    return esc(t).replace(/\*\*(.+?)\*\*/g, "<em>$1</em>").replace(/\n/g, "<br>");
  }

  function head(b) {
    var h = "";
    if (b.kicker) h += '<span class="kicker">' + esc(b.kicker) + "</span>";
    if (b.title) h += '<h2 class="sec-h">' + rich(b.title) + "</h2>";
    if (b.sub) h += '<p class="sec-s">' + rich(b.sub) + "</p>";
    return h;
  }

  function sec(inner, cls) {
    return '<section class="reveal' + (cls ? " " + cls : "") + '"><div class="wrap">' + inner + "</div></section>";
  }

  function arr(x) { return Array.isArray(x) ? x : []; }

  /* ── 블록별 렌더러 ─────────────────────────────────────────
     각 함수는 (block, ctx) 를 받아 HTML 문자열을 돌려준다.
     ctx = {teacher, subject, phone, school, photos:[url], academy} */
  var R = {

    /* 표지 */
    hero: function (b, c) {
      var img = b.photo && c.photos[b.photo - 1]
        ? '<img class="heroimg" src="' + esc(c.photos[b.photo - 1]) + '" alt="' + esc(c.teacher) + '">' : "";
      return '<div class="hero"><div class="wrap">' +
        (b.badge ? '<span class="badge">' + esc(b.badge) + "</span>" : "") +
        "<h1>" + rich(b.headline) + "</h1>" +
        (b.sub ? "<p>" + rich(b.sub) + "</p>" : "") + img +
        (b.meta ? '<div class="meta">' + esc(b.meta) + "</div>" : "") +
        "</div></div>";
    },

    /* 공감 훅 — 큰 한 문장 */
    hook: function (b) {
      return sec('<div class="q">' + rich(b.text) + "</div>" +
        (b.sub ? '<div class="sub">' + rich(b.sub) + "</div>" : ""), "hook");
    },

    /* 마무리 한 문장 (남색 배경) */
    closing: function (b) {
      return sec('<div class="q">' + rich(b.text) + "</div>" +
        (b.sub ? '<div class="sub">' + rich(b.sub) + "</div>" : ""), "closing");
    },

    /* 숫자 카드 */
    stats: function (b) {
      var items = arr(b.items).map(function (x) {
        return '<div class="stat"><div class="n">' + esc(x.n) +
          (x.unit ? "<small>" + esc(x.unit) + "</small>" : "") + "</div>" +
          '<div class="l">' + esc(x.label) + "</div>" +
          (x.desc ? '<div class="d">' + esc(x.desc) + "</div>" : "") + "</div>";
      }).join("");
      return sec(head(b) + '<div class="stats">' + items + "</div>" +
        (b.note ? '<div class="tbl-note">' + rich(b.note) + "</div>" : ""));
    },

    /* 유형 진단 카드 */
    types: function (b) {
      var items = arr(b.items).map(function (x, i) {
        return '<div class="type"><div class="no">' + esc(x.no || ("0" + (i + 1))) + "</div>" +
          "<h3>" + rich(x.title) + "</h3><p>" + rich(x.desc) + "</p>" +
          (x.tag ? '<span class="tag">' + esc(x.tag) + "</span>" : "") + "</div>";
      }).join("");
      return sec(head(b) + '<div class="types">' + items + "</div>");
    },

    /* 자가진단 체크리스트 */
    checklist: function (b) {
      var items = arr(b.items).map(function (x) {
        return '<div class="check"><i>✓</i><span>' + rich(x) + "</span></div>";
      }).join("");
      return sec(head(b) + '<div class="checks">' + items + "</div>" +
        (b.note ? '<div class="checks-note">' + rich(b.note) + "</div>" : ""));
    },

    /* 비유 — 이모지 + 이야기 + 한 방 */
    analogy: function (b) {
      var ps = arr(b.story).map(function (p) { return "<p>" + rich(p) + "</p>"; }).join("");
      return sec(head(b) +
        (b.emoji ? '<div class="em">' + esc(b.emoji) + "</div>" : "") +
        '<div class="story">' + ps + "</div>" +
        (b.punch ? '<div class="punch">' + rich(b.punch) + "</div>" : ""), "analogy");
    },

    /* 한눈에 비교 — 2열 */
    compare: function (b) {
      var L = arr(b.left_items).map(function (x) { return "<div>" + rich(x) + "</div>"; }).join("");
      var Rt = arr(b.right_items).map(function (x) { return "<div>" + rich(x) + "</div>"; }).join("");
      return sec(head(b) + '<div class="cmp">' +
        '<div class="cmp-col bad"><div class="cmp-h">' + rich(b.left_title) + '</div><div class="cmp-b">' + L + "</div></div>" +
        '<div class="cmp-col good"><div class="cmp-h">' + rich(b.right_title) + '</div><div class="cmp-b">' + Rt + "</div></div>" +
        "</div>" + (b.note ? '<div class="tbl-note">' + rich(b.note) + "</div>" : ""));
    },

    /* 단계 타임라인 */
    steps: function (b) {
      var items = arr(b.items).map(function (x, i) {
        return '<div class="step"><div class="n">' + (i + 1) + "</div><div>" +
          "<h3>" + rich(x.title) + "</h3><p>" + rich(x.desc) + "</p></div></div>";
      }).join("");
      return sec(head(b) + '<div class="steps">' + items + "</div>");
    },

    /* 방식 카드 */
    cards: function (b) {
      var items = arr(b.items).map(function (x) {
        return '<div class="card">' + (x.icon ? '<div class="ic">' + esc(x.icon) + "</div>" : "") +
          "<h3>" + rich(x.title) + "</h3><p>" + rich(x.desc) + "</p></div>";
      }).join("");
      return sec(head(b) + '<div class="cards">' + items + "</div>");
    },

    /* 학교별·학년별 표 */
    table: function (b) {
      var th = arr(b.headers).map(function (x) { return "<th>" + esc(x) + "</th>"; }).join("");
      var tr = arr(b.rows).map(function (row) {
        return "<tr>" + arr(row).map(function (c) { return "<td>" + rich(c) + "</td>"; }).join("") + "</tr>";
      }).join("");
      return sec(head(b) + '<div class="tblwrap"><table class="mx"><thead><tr>' + th +
        "</tr></thead><tbody>" + tr + "</tbody></table></div>" +
        (b.note ? '<div class="tbl-note">' + rich(b.note) + "</div>" : ""));
    },

    /* 강사 프로필 */
    profile: function (b, c) {
      var url = b.photo && c.photos[b.photo - 1] ? c.photos[b.photo - 1] : "";
      var ph = url ? '<img class="ph" src="' + esc(url) + '" alt="' + esc(b.name) + '">'
        : '<div class="noph">' + esc((b.name || c.teacher || "다올").slice(0, 1)) + "</div>";
      var li = arr(b.items).map(function (x) { return "<li>" + rich(x) + "</li>"; }).join("");
      return sec(head(b) + '<div class="prof">' + ph + "<div>" +
        "<h3>" + esc(b.name || c.teacher) + "</h3>" +
        (b.role ? '<div class="role">' + esc(b.role) + "</div>" : "") +
        "<ul>" + li + "</ul>" +
        (b.say ? '<div class="say">' + rich(b.say) + "</div>" : "") +
        "</div></div>");
    },

    /* 개설 강좌 */
    courses: function (b) {
      var items = arr(b.items).map(function (x) {
        return '<div class="course"><div class="nm">' + rich(x.name) +
          (x.target ? "<small>" + esc(x.target) + "</small>" : "") + "</div>" +
          (x.time ? '<div class="tm">' + esc(x.time) + "</div>" : "") +
          (x.fee ? '<div class="fee">' + esc(x.fee) + "</div>" : "") + "</div>";
      }).join("");
      return sec(head(b) + '<div class="courses">' + items + "</div>" +
        (b.note ? '<div class="tbl-note">' + rich(b.note) + "</div>" : ""));
    },

    /* 쿠폰 */
    coupon: function (b) {
      return sec('<div class="coupon">' +
        '<div class="lb">' + esc(b.label || "첫 등록 혜택") + "</div>" +
        '<div class="big">' + rich(b.text) + "</div>" +
        (b.cond ? '<div class="cond">' + rich(b.cond) + "</div>" : "") + "</div>");
    },

    /* FAQ */
    faq: function (b) {
      var items = arr(b.items).map(function (x) {
        return "<details><summary>" + rich(x.q) + '</summary><div class="a">' + rich(x.a) + "</div></details>";
      }).join("");
      return sec(head(b) + '<div class="faq">' + items + "</div>");
    },

    /* 고지 · 주의 */
    note: function (b) {
      return sec('<div class="note">' + rich(b.text) + "</div>");
    },

    /* 시험 개요 — 기출분석 전용 */
    examinfo: function (b) {
      var items = arr(b.items).map(function (x) {
        return '<div class="ei"><span class="l">' + esc(x.label) + '</span>' +
          '<span class="v">' + rich(x.value) + "</span></div>";
      }).join("");
      return sec(head(b) + '<div class="einfo">' + items + "</div>" +
        (b.note ? '<div class="tbl-note">' + rich(b.note) + "</div>" : ""));
    },

    /* 일정표 — 이벤트 전용 */
    schedule: function (b) {
      var items = arr(b.items).map(function (x) {
        return '<div class="sch"><div class="when">' + rich(x.when) + "</div>" +
          '<div class="what">' + rich(x.what) +
          (x.note ? "<small>" + rich(x.note) + "</small>" : "") + "</div></div>";
      }).join("");
      return sec(head(b) + '<div class="schs">' + items + "</div>" +
        (b.foot ? '<div class="tbl-note">' + rich(b.foot) + "</div>" : ""));
    },

    /* 정원·마감 — 이벤트 전용. 자료에 있을 때만 AI 가 넣는다 */
    capacity: function (b) {
      var bits = "";
      if (b.total) bits += '<div class="cap-i"><b>' + esc(b.total) + "</b><span>정원</span></div>";
      if (b.left) bits += '<div class="cap-i hi"><b>' + esc(b.left) + "</b><span>남은 자리</span></div>";
      if (b.deadline) bits += '<div class="cap-i"><b>' + esc(b.deadline) + "</b><span>마감</span></div>";
      return sec(head(b) + '<div class="cap">' + bits + "</div>" +
        (b.note ? '<div class="tbl-note">' + rich(b.note) + "</div>" : ""));
    },

    /* 신청 방법 — 이벤트 전용.
       form 이 있으면 문자 앱을 양식까지 채워서 열어 준다.
       학부모가 무엇을 적어야 하는지 몰라 되묻는 일이 가장 흔한 마찰이다. */
    apply: function (b, c) {
      var items = arr(b.items).map(function (x, i) {
        return '<div class="ap"><div class="n">' + (i + 1) + "</div><div>" +
          "<h3>" + rich(x.title) + "</h3>" + (x.desc ? "<p>" + rich(x.desc) + "</p>" : "") +
          "</div></div>";
      }).join("");

      var sms = "";
      if (b.form) {
        var ph = (b.phone || c.phone || "").replace(/[^0-9]/g, "");
        var body = encodeURIComponent(b.form);
        sms = '<div class="smsbox">' +
          '<div class="smsh">문자에 이렇게만 적어 주세요</div>' +
          '<pre class="smsf" id="smsForm">' + esc(b.form) + "</pre>" +
          '<div class="smsb">' +
            '<a class="sb go" href="sms:' + esc(ph) + '?&body=' + body + '">💬 문자 앱 열기</a>' +
            '<button type="button" class="sb" onclick="daolCopyForm(this)">📋 양식 복사</button>' +
            '<a class="sb" href="tel:' + esc(b.phone || c.phone) + '">☎ 전화로 신청</a>' +
          "</div>" +
          '<div class="smsn">「문자 앱 열기」를 누르면 위 양식이 채워진 채로 문자 창이 열립니다.</div>' +
          "</div>";
      }
      return sec(head(b) + '<div class="aps">' + items + "</div>" + sms +
        (b.foot ? '<div class="tbl-note">' + rich(b.foot) + "</div>" : ""));
    },

    /* 전화 CTA */
    cta: function (b, c) {
      var ph = b.phone || c.phone;
      return sec('<div class="big">' + rich(b.title) + "</div>" +
        (b.sub ? '<div class="sub">' + rich(b.sub) + "</div>" : "") +
        '<a class="tel" href="tel:' + esc(ph) + '">☎ ' + esc(ph) + "</a>" +
        (b.addr ? '<div class="addr">' + rich(b.addr) + "</div>" : ""), "cta");
    }
  };

  /* ── 조립 ──────────────────────────────────────────────── */
  function renderBlocks(blocks, ctx) {
    return arr(blocks).map(function (b) {
      var f = R[b.type];
      if (!f) return "";                       /* 모르는 블록은 조용히 버린다 */
      try { return f(b, ctx); } catch (e) { return ""; }
    }).join("\n");
  }

  function buildPage(data, ctx) {
    var blocks = (data && data.blocks) || [];
    var title = (data && data.page_title) ||
      ("다올105 " + (ctx.subject || "") + " · " + (ctx.teacher || ""));
    var desc = (data && data.meta_description) || "";
    var body = renderBlocks(blocks, ctx);
    var ph = esc(ctx.phone || "");

    return '<!doctype html><html lang="ko"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      "<title>" + esc(title) + "</title>" +
      (desc ? '<meta name="description" content="' + esc(desc) + '">' : "") +
      '<meta property="og:title" content="' + esc(title) + '">' +
      (desc ? '<meta property="og:description" content="' + esc(desc) + '">' : "") +
      '<meta property="og:type" content="website">' +
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
      '<link href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css" rel="stylesheet">' +
      '<link href="https://fonts.googleapis.com/css2?family=Nanum+Myeongjo:wght@400;700;800&display=swap" rel="stylesheet">' +
      "<style>" + window.DaolLandingCSS + "</style></head><body>" +
      body +
      "<footer>" + esc(ctx.academy || "다올105") +
      (ctx.subject ? " · " + esc(ctx.subject) : "") +
      (ctx.teacher ? " · " + esc(ctx.teacher) : "") +
      (ctx.school ? " (" + esc(ctx.school) + ")" : "") +
      "<br>하남 미사 · ☎ <b>" + ph + "</b></footer>" +
      '<div class="scta"><span>' + esc(ctx.teacher || ctx.academy || "다올105") +
      (ctx.subject ? " · " + esc(ctx.subject) : "") + "</span>" +
      '<a href="tel:' + ph + '">☎ 지금 상담하기</a></div>' +
      "<scr" + "ipt>window.daolCopyForm=function(b){var t=document.getElementById('smsForm');if(!t)return;navigator.clipboard.writeText(t.textContent).then(function(){if(!b.dataset.o)b.dataset.o=b.textContent;b.textContent='✓ 복사됨';setTimeout(function(){b.textContent=b.dataset.o},1600)})};(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){" +
      "if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}});},{threshold:.12});" +
      "document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});})();<\/scr" + "ipt>" +
      "</body></html>";
  }

  window.DaolLanding = {
    types: Object.keys(R),
    renderBlocks: renderBlocks,
    buildPage: buildPage,
    esc: esc
  };
})();
