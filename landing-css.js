/* 다올105 랜딩 블록 — 스타일.
   손으로 만든 국어·영어·수학 랜딩(github.io/daol105-gukeo · -english · -math)의
   실측 골격에서 뽑아냈다. 남색+골드+크림, 제목은 명조, 본문은 Pretendard.
   배포되는 랜딩 HTML 안에 인라인으로 들어간다(외부 CSS 의존 없음). */
window.DaolLandingCSS = `
:root{
  --navy:#0F2038; --navy2:#16304F; --navy3:#1F4570;
  --gold:#C8A24A; --gold2:#E3C877; --gold3:#8C6D1F;
  --cream:#F6F1E7; --paper:#FBF8F2; --white:#fff;
  --ink:#1C2733; --body:#3D4A59; --mut:#5B6572; --mut2:#7C8794;
  --line:#E4DCCB; --line2:#EFE8DA;
  --ok:#0B7A55; --warn:#A16207; --bad:#B42318;
  --sh:0 8px 28px -10px rgba(20,30,50,.16);
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;font-family:Pretendard,-apple-system,BlinkMacSystemFont,"Malgun Gothic",sans-serif;
  color:var(--body);background:var(--cream);line-height:1.75;letter-spacing:-.01em;
  padding-bottom:82px;overflow-x:hidden}
img{max-width:100%;display:block}
.wrap{max-width:840px;margin:0 auto;padding:0 20px}
section{padding:60px 0}
.sec-h{font-family:"Nanum Myeongjo",serif;font-size:27px;line-height:1.42;color:var(--navy);
  text-align:center;margin:0 0 12px;letter-spacing:-.02em;font-weight:800}
.sec-s{font-size:15px;color:var(--mut);text-align:center;margin:0 auto 30px;max-width:600px;line-height:1.8}
.kicker{display:block;font-size:12.5px;font-weight:800;color:var(--gold3);letter-spacing:.08em;
  text-align:center;margin-bottom:10px}
b,strong{font-weight:800;color:var(--ink)}
/* 원고의 **강조** 는 em 으로 들어온다. 기울임이 아니라 '강조'로 보여야 한다. */
em{font-style:normal;font-weight:800;color:var(--gold3)}
.hero em,.closing em,.analogy .punch em,.scta em{color:var(--gold2)}
.type h3 em,.sec-h em,.hook .q em,.cta .big em{color:var(--gold3)}
.cmp-col.good .cmp-b em{color:var(--gold3)}
.coupon em{color:#2A2010;text-decoration:underline;text-underline-offset:3px}
.reveal{opacity:0;transform:translateY(24px);transition:.68s cubic-bezier(.2,.7,.2,1)}
.reveal.on{opacity:1;transform:none}

/* ── hero ─────────────────────────────────── */
.hero{background:linear-gradient(165deg,#0F2038 0%,#16304F 58%,#1F4570 100%);color:#fff;
  padding:66px 0 58px;text-align:center;position:relative;overflow:hidden}
.hero:after{content:'';position:absolute;left:50%;top:-120px;width:520px;height:520px;
  transform:translateX(-50%);background:radial-gradient(circle,rgba(200,162,74,.16),transparent 68%);pointer-events:none}
.hero .wrap{position:relative;z-index:1}
.hero .badge{display:inline-block;background:rgba(200,162,74,.16);border:1px solid rgba(227,200,119,.55);
  color:var(--gold2);padding:7px 17px;border-radius:999px;font-weight:800;font-size:12.5px;margin-bottom:20px;
  letter-spacing:-.01em}
.hero h1{font-family:"Nanum Myeongjo",serif;font-size:36px;line-height:1.36;margin:0 0 15px;
  color:#fff;font-weight:800;letter-spacing:-.03em;word-break:keep-all}
.hero p{font-size:16.5px;color:rgba(233,237,243,.92);max-width:580px;margin:0 auto;line-height:1.8;word-break:keep-all}
.hero .heroimg{width:132px;height:132px;object-fit:cover;border-radius:50%;
  border:3px solid var(--gold);margin:26px auto 0;box-shadow:0 10px 30px -8px rgba(0,0,0,.5)}
.hero .meta{margin-top:20px;font-size:13px;color:rgba(227,200,119,.9);font-weight:700;letter-spacing:.02em}

/* ── hook · closing ───────────────────────── */
.hook{background:var(--paper);text-align:center}
.hook .q{font-family:"Nanum Myeongjo",serif;font-size:25px;line-height:1.62;color:var(--navy);
  font-weight:800;max-width:660px;margin:0 auto;word-break:keep-all;letter-spacing:-.025em}
.hook .q em{font-style:normal;color:var(--gold3);border-bottom:2px solid var(--gold);padding-bottom:1px}
.hook .sub{font-size:15px;color:var(--mut);margin-top:16px;line-height:1.85;max-width:560px;
  margin-left:auto;margin-right:auto;word-break:keep-all}
.closing{background:linear-gradient(160deg,#0F2038,#16304F);color:#fff;text-align:center}
.closing .q{font-family:"Nanum Myeongjo",serif;font-size:24px;line-height:1.65;color:#fff;
  font-weight:800;max-width:640px;margin:0 auto;word-break:keep-all}
.closing .q em{font-style:normal;color:var(--gold2)}
.closing .sub{color:rgba(233,237,243,.85);font-size:14.5px;margin-top:15px}

/* ── 숫자 카드 ─────────────────────────────── */
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.stat{background:var(--white);border:1px solid var(--line);border-radius:16px;padding:24px 18px;text-align:center;
  box-shadow:var(--sh)}
.stat .n{font-family:"Nanum Myeongjo",serif;font-size:40px;font-weight:800;color:var(--navy);
  line-height:1;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.stat .n small{font-size:19px;margin-left:2px;color:var(--gold3)}
.stat .l{font-size:13.5px;font-weight:800;color:var(--ink);margin-top:11px}
.stat .d{font-size:12.5px;color:var(--mut);margin-top:5px;line-height:1.65;word-break:keep-all}

/* ── 유형 진단 ─────────────────────────────── */
.types{display:grid;gap:13px}
.type{background:var(--white);border:1px solid var(--line);border-radius:18px;padding:26px 24px;
  position:relative;overflow:hidden;box-shadow:var(--sh)}
.type .no{position:absolute;top:2px;right:20px;font-family:"Nanum Myeongjo",serif;font-size:72px;
  font-weight:800;color:rgba(200,162,74,.16);line-height:1;letter-spacing:-.04em}
.type h3{font-size:19px;color:var(--navy);margin:0 0 9px;font-weight:800;position:relative;
  word-break:keep-all;letter-spacing:-.02em;padding-right:48px}
.type p{margin:0;font-size:14.5px;color:var(--body);line-height:1.85;word-break:keep-all}
.type .tag{display:inline-block;margin-top:13px;font-size:12px;font-weight:800;color:var(--gold3);
  background:rgba(200,162,74,.12);border-radius:7px;padding:5px 11px}

/* ── 체크리스트 ────────────────────────────── */
.checks{background:var(--white);border:1px solid var(--line);border-radius:18px;padding:8px 22px;box-shadow:var(--sh)}
.check{display:flex;gap:13px;align-items:flex-start;padding:16px 0;border-bottom:1px solid var(--line2)}
.check:last-child{border-bottom:0}
.check i{flex:0 0 auto;width:23px;height:23px;border-radius:7px;background:rgba(200,162,74,.15);
  color:var(--gold3);font-style:normal;font-weight:900;font-size:13px;display:grid;place-items:center;margin-top:2px}
.check span{font-size:15px;color:var(--ink);line-height:1.75;word-break:keep-all;font-weight:600}
.checks-note{font-size:13px;color:var(--mut);text-align:center;margin-top:15px;line-height:1.75;word-break:keep-all}
.checks-note b{color:var(--gold3)}

/* ── 비유 ─────────────────────────────────── */
.analogy{background:var(--paper)}
.analogy .em{font-size:44px;text-align:center;line-height:1;margin-bottom:16px}
.analogy .story{background:var(--white);border:1px solid var(--line);border-radius:18px;padding:28px 24px;
  font-size:15.5px;line-height:1.9;color:var(--body);word-break:keep-all;box-shadow:var(--sh)}
.analogy .story p{margin:0 0 14px}
.analogy .story p:last-child{margin:0}
.analogy .punch{margin-top:16px;background:var(--navy);color:#fff;border-radius:16px;padding:22px 22px;
  text-align:center;font-size:17px;font-weight:800;line-height:1.7;word-break:keep-all;letter-spacing:-.02em}
.analogy .punch em{font-style:normal;color:var(--gold2)}

/* ── 한눈에 비교 ───────────────────────────── */
.cmp{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.cmp-col{border-radius:18px;overflow:hidden;border:1px solid var(--line);box-shadow:var(--sh)}
.cmp-col.bad{background:#fff}
.cmp-col.good{background:#fff;border-color:var(--gold)}
.cmp-h{padding:16px 14px;text-align:center;font-weight:800;font-size:14.5px;line-height:1.45;word-break:keep-all}
.cmp-col.bad .cmp-h{background:#F1F3F5;color:var(--mut)}
.cmp-col.good .cmp-h{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#2A2010}
.cmp-b{padding:6px 15px 15px}
.cmp-b div{padding:13px 0;border-bottom:1px solid var(--line2);font-size:13.5px;line-height:1.7;
  word-break:keep-all;color:var(--body)}
.cmp-b div:last-child{border-bottom:0}
.cmp-col.bad .cmp-b div:before{content:'✕ ';color:#C0C6CE;font-weight:800}
.cmp-col.good .cmp-b div:before{content:'✓ ';color:var(--gold3);font-weight:800}
.cmp-col.good .cmp-b div{color:var(--ink);font-weight:600}

/* ── 단계 ─────────────────────────────────── */
.steps{position:relative;padding-left:6px}
.step{display:grid;grid-template-columns:44px 1fr;gap:16px;align-items:flex-start;padding-bottom:26px;position:relative}
.step:last-child{padding-bottom:0}
.step:not(:last-child):after{content:'';position:absolute;left:21px;top:46px;bottom:8px;width:2px;
  background:linear-gradient(180deg,var(--gold),rgba(200,162,74,.15))}
.step .n{width:44px;height:44px;border-radius:50%;background:var(--navy);color:var(--gold2);
  display:grid;place-items:center;font-weight:800;font-size:16px;font-family:"Nanum Myeongjo",serif;
  position:relative;z-index:1;box-shadow:0 4px 12px -4px rgba(15,32,56,.5)}
.step h3{margin:9px 0 7px;font-size:17px;color:var(--navy);font-weight:800;word-break:keep-all;letter-spacing:-.02em}
.step p{margin:0;font-size:14.5px;color:var(--body);line-height:1.85;word-break:keep-all}

/* ── 방식 카드 ─────────────────────────────── */
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:13px}
.card{background:var(--white);border:1px solid var(--line);border-radius:18px;padding:24px 22px;box-shadow:var(--sh)}
.card .ic{font-size:27px;line-height:1;margin-bottom:13px}
.card h3{margin:0 0 8px;font-size:16.5px;color:var(--navy);font-weight:800;word-break:keep-all;letter-spacing:-.02em}
.card p{margin:0;font-size:14px;color:var(--body);line-height:1.8;word-break:keep-all}

/* ── 표 ───────────────────────────────────── */
.tblwrap{overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:16px;border:1px solid var(--line);
  background:var(--white);box-shadow:var(--sh)}
table.mx{width:100%;border-collapse:collapse;font-size:13.5px;min-width:460px}
table.mx th{background:var(--navy);color:var(--gold2);font-weight:800;padding:14px 12px;text-align:left;
  white-space:nowrap;font-size:13px}
table.mx td{padding:13px 12px;border-bottom:1px solid var(--line2);color:var(--body);line-height:1.7;
  word-break:keep-all;vertical-align:top}
table.mx tr:last-child td{border-bottom:0}
table.mx td:first-child{font-weight:800;color:var(--navy);white-space:nowrap}
.tbl-note{font-size:12px;color:var(--mut);text-align:center;margin-top:11px;line-height:1.7}

/* ── 강사 프로필 ───────────────────────────── */
.prof{background:var(--white);border:1px solid var(--line);border-radius:20px;padding:28px 24px;
  display:grid;grid-template-columns:112px 1fr;gap:22px;align-items:start;box-shadow:var(--sh)}
.prof .ph{width:112px;height:112px;border-radius:16px;object-fit:cover;border:2px solid var(--gold)}
.prof .noph{width:112px;height:112px;border-radius:16px;background:var(--navy);color:var(--gold2);
  display:grid;place-items:center;font-family:"Nanum Myeongjo",serif;font-size:34px;font-weight:800}
.prof h3{margin:0 0 4px;font-size:21px;color:var(--navy);font-weight:800;letter-spacing:-.02em}
.prof .role{font-size:13.5px;color:var(--gold3);font-weight:800;margin-bottom:13px}
.prof ul{margin:0;padding:0;list-style:none}
.prof li{font-size:14px;color:var(--body);line-height:1.8;padding-left:15px;position:relative;
  margin-bottom:5px;word-break:keep-all}
.prof li:before{content:'';position:absolute;left:0;top:11px;width:5px;height:5px;border-radius:50%;background:var(--gold)}
.prof .say{margin-top:15px;padding-top:15px;border-top:1px solid var(--line2);font-size:14.5px;
  color:var(--navy);font-weight:700;line-height:1.8;word-break:keep-all;font-family:"Nanum Myeongjo",serif}

/* ── 강좌 ─────────────────────────────────── */
.courses{display:grid;gap:11px}
.course{background:var(--white);border:1px solid var(--line);border-radius:16px;padding:20px 22px;
  display:flex;gap:14px;align-items:center;flex-wrap:wrap;box-shadow:var(--sh)}
.course .nm{font-size:16px;font-weight:800;color:var(--navy);flex:1 1 160px;word-break:keep-all;letter-spacing:-.02em}
.course .nm small{display:block;font-size:12.5px;color:var(--mut);font-weight:600;margin-top:4px}
.course .tm{font-size:13.5px;color:var(--body);font-weight:700;flex:0 0 auto}
.course .fee{font-size:15px;font-weight:800;color:var(--gold3);flex:0 0 auto;font-variant-numeric:tabular-nums}

/* ── 쿠폰 ─────────────────────────────────── */
.coupon{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#2A2010;border-radius:20px;
  padding:30px 24px;text-align:center;max-width:600px;margin:0 auto;position:relative;
  box-shadow:0 14px 34px -12px rgba(200,162,74,.6)}
.coupon .lb{font-size:12.5px;font-weight:800;letter-spacing:.1em;opacity:.75;margin-bottom:11px}
.coupon .big{font-family:"Nanum Myeongjo",serif;font-size:27px;font-weight:800;line-height:1.42;
  word-break:keep-all;letter-spacing:-.02em}
.coupon .cond{font-size:13px;margin-top:13px;opacity:.82;line-height:1.7;word-break:keep-all}

/* ── FAQ ──────────────────────────────────── */
.faq{background:var(--white);border:1px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:var(--sh)}
.faq details{border-bottom:1px solid var(--line2)}
.faq details:last-child{border-bottom:0}
.faq summary{padding:19px 22px;font-size:15px;font-weight:800;color:var(--navy);cursor:pointer;
  list-style:none;position:relative;padding-right:48px;line-height:1.6;word-break:keep-all;min-height:56px;
  display:flex;align-items:center}
.faq summary::-webkit-details-marker{display:none}
.faq summary:after{content:'+';position:absolute;right:22px;top:50%;transform:translateY(-50%);
  font-size:21px;color:var(--gold);font-weight:400;transition:transform .18s}
.faq details[open] summary:after{content:'−'}
.faq details[open] summary{color:var(--gold3)}
.faq .a{padding:0 22px 20px;font-size:14.5px;color:var(--body);line-height:1.9;word-break:keep-all}

/* ── 시험 개요 (기출분석) ──────────────────── */
.einfo{background:var(--white);border:1px solid var(--line);border-radius:18px;padding:6px 22px;box-shadow:var(--sh)}
.ei{display:flex;gap:14px;align-items:baseline;padding:15px 0;border-bottom:1px solid var(--line2)}
.ei:last-child{border-bottom:0}
.ei .l{flex:0 0 92px;font-size:13px;font-weight:800;color:var(--gold3)}
.ei .v{flex:1;font-size:14.5px;color:var(--ink);line-height:1.75;word-break:keep-all;font-weight:600}

/* ── 일정표 (이벤트) ───────────────────────── */
.schs{background:var(--white);border:1px solid var(--line);border-radius:18px;padding:6px 22px;box-shadow:var(--sh)}
.sch{display:grid;grid-template-columns:120px 1fr;gap:16px;padding:16px 0;border-bottom:1px solid var(--line2)}
.sch:last-child{border-bottom:0}
.sch .when{font-size:14px;font-weight:800;color:var(--navy);line-height:1.6;word-break:keep-all}
.sch .what{font-size:14.5px;color:var(--body);line-height:1.75;word-break:keep-all}
.sch .what small{display:block;font-size:12.5px;color:var(--mut);margin-top:4px}

/* ── 정원·마감 (이벤트) ────────────────────── */
.cap{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px}
.cap-i{background:var(--white);border:1px solid var(--line);border-radius:16px;padding:22px 14px;
  text-align:center;box-shadow:var(--sh)}
.cap-i.hi{border-color:var(--gold);background:linear-gradient(160deg,#fff,#FFFBF0)}
.cap-i b{display:block;font-family:"Nanum Myeongjo",serif;font-size:30px;font-weight:800;color:var(--navy);
  line-height:1;letter-spacing:-.03em}
.cap-i.hi b{color:var(--gold3)}
.cap-i span{display:block;font-size:12.5px;font-weight:800;color:var(--mut);margin-top:9px}

/* ── 신청 방법 (이벤트) ────────────────────── */
.aps{display:grid;gap:11px}
.ap{background:var(--white);border:1px solid var(--line);border-radius:16px;padding:20px 22px;
  display:grid;grid-template-columns:36px 1fr;gap:15px;align-items:start;box-shadow:var(--sh)}
.ap .n{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--gold),var(--gold2));
  color:#2A2010;display:grid;place-items:center;font-weight:800;font-size:15px}
.ap h3{margin:6px 0 5px;font-size:16px;color:var(--navy);font-weight:800;word-break:keep-all}
.ap p{margin:0;font-size:14px;color:var(--body);line-height:1.8;word-break:keep-all}

/* ── 문자 신청 양식 ────────────────────────── */
.smsbox{margin-top:14px;background:var(--white);border:1.5px solid var(--gold);border-radius:18px;
  padding:20px 20px 17px;box-shadow:var(--sh)}
.smsh{font-size:13px;font-weight:800;color:var(--gold3);margin-bottom:11px}
.smsf{margin:0 0 14px;background:var(--paper);border:1px solid var(--line2);border-radius:12px;
  padding:16px 17px;font-family:Pretendard,-apple-system,sans-serif;font-size:14.5px;line-height:2;
  color:var(--ink);white-space:pre-wrap;word-break:keep-all;font-weight:600}
.smsb{display:flex;gap:8px;flex-wrap:wrap}
.sb{flex:1 1 130px;text-align:center;font-family:inherit;font-size:14px;font-weight:800;
  color:var(--navy);background:#fff;border:1.5px solid var(--line);border-radius:11px;
  padding:13px 12px;cursor:pointer;text-decoration:none;min-height:48px;
  display:inline-flex;align-items:center;justify-content:center}
.sb.go{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#2A2010;border-color:var(--gold)}
.smsn{font-size:12px;color:var(--mut);margin-top:11px;line-height:1.7;word-break:keep-all}

/* ── CTA ──────────────────────────────────── */
.cta{background:var(--paper);text-align:center}
.cta .big{font-family:"Nanum Myeongjo",serif;font-size:25px;color:var(--navy);font-weight:800;
  line-height:1.5;margin-bottom:11px;word-break:keep-all;letter-spacing:-.025em}
.cta .sub{font-size:15px;color:var(--mut);margin-bottom:26px;line-height:1.8;word-break:keep-all}
.cta a.tel{display:inline-flex;align-items:center;gap:9px;background:linear-gradient(135deg,var(--gold),var(--gold2));
  color:#2A2010;font-weight:800;font-size:18px;padding:17px 38px;border-radius:999px;text-decoration:none;
  box-shadow:0 12px 30px -10px rgba(200,162,74,.7);min-height:56px}
.cta .addr{font-size:13px;color:var(--mut);margin-top:20px;line-height:1.8}
footer{background:var(--navy);color:#9FB0C4;text-align:center;padding:34px 0;font-size:12.5px;line-height:1.9}
footer b{color:var(--gold2)}
.scta{position:fixed;left:0;right:0;bottom:0;background:rgba(15,32,56,.97);padding:11px 16px;
  display:flex;justify-content:center;align-items:center;gap:13px;z-index:60;
  box-shadow:0 -4px 18px rgba(0,0,0,.24);backdrop-filter:saturate(160%) blur(6px)}
.scta span{color:#E9EDF3;font-weight:700;font-size:13.5px;letter-spacing:-.01em}
.scta a{background:linear-gradient(135deg,var(--gold),var(--gold2));color:#2A2010;font-weight:800;
  padding:12px 24px;border-radius:999px;text-decoration:none;font-size:14.5px;white-space:nowrap;min-height:46px;
  display:inline-flex;align-items:center}
.note{font-size:12px;color:var(--mut);line-height:1.85;background:var(--paper);border:1px solid var(--line2);
  border-radius:14px;padding:16px 18px;word-break:keep-all}
.note b{color:var(--ink)}

@media(min-width:820px){
  .hero{padding:82px 0 72px}
  .hero h1{font-size:44px}
  .hero p{font-size:18px}
  section{padding:72px 0}
  .sec-h{font-size:31px}
  .hook .q,.closing .q{font-size:29px}
  .types{grid-template-columns:repeat(3,1fr)}
  .courses{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:600px){
  section{padding:46px 0}
  .hero{padding:52px 0 46px}
  .hero h1{font-size:28px}
  .hero p{font-size:15px}
  .sec-h{font-size:22px}
  .hook .q,.closing .q{font-size:20px}
  .cta .big{font-size:21px}
  .coupon .big{font-size:22px}
  .stat .n{font-size:34px}
  .prof{grid-template-columns:1fr;gap:16px;justify-items:center;text-align:center}
  .prof .ph,.prof .noph{width:104px;height:104px}
  .prof li{text-align:left}
  .prof ul{width:100%}
  .cmp{grid-template-columns:1fr}
  .sch{grid-template-columns:1fr;gap:5px}
  .ei{flex-direction:column;gap:4px}
  .ei .l{flex:none}
  .scta span{display:none}
}
@media(max-width:360px){
  .hero h1{font-size:25px}
  .sec-h{font-size:20px}
}
/* ── 인쇄·PDF 저장 ──────────────────────────
   리디자인 마법사에 넣을 원본으로 쓰려고 PDF 로 뽑는다.
   스크롤 페이드인(.reveal)이 opacity:0 이라 그대로 인쇄하면 백지가 나온다. */
@media print{
  .reveal{opacity:1!important;transform:none!important;transition:none!important}
  .scta{display:none!important}
  body{padding-bottom:0;background:#fff}
  section{padding:34px 0;break-inside:avoid}
  .hero{break-after:avoid}
  .faq details{open:true}
  .faq .a{display:block!important}
  .type,.card,.stat,.cmp-col,.prof,.course,.coupon,.checks,.einfo,.schs,.aps{break-inside:avoid}
  .tblwrap{overflow:visible}
  table.mx{min-width:0}
  a[href^="tel:"]{text-decoration:none}
}
@media(prefers-reduced-motion:reduce){
  .reveal{opacity:1;transform:none;transition:none}
}
`;
