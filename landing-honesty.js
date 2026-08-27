/* 정직성·공백 처리 규칙.
 *
 *   2026-08-27 적대적 검증(11개 에이전트 · 5개 관점 · 지적 65건)에서 나온 규칙이다.
 *   그 검증에서 확인된 것:
 *     · 필터는 잘 돌았다 — 성과 과장·학생 실명·경쟁사 비방은 정확히 걸러졌다.
 *     · 실패한 축은 '위험 문구 삭제'가 아니라 **공백 처리**였다.
 *       표 3행을 채우려고 없는 학교 성향을 만들고,
 *       "아직 안 정해졌다"는 수강료를 "게시표 기준으로 책정됩니다"로 확정해 버렸다.
 *
 *   그래서 이 규칙의 핵심은 하나다 — **모르면 비워 두고, 비웠다고 말한다.**
 */
window.DaolHonesty = {

  rules: `
[원본 근거 규칙 — 최우선. 이걸 어기면 학원이 법적 책임을 진다]
1. 페이지·원고에 들어가는 모든 사실 주장은 강사 원본에 대응하는 문장이 있어야 한다.
   대응 문장이 없으면 쓰지 않는다. **그럴듯하게 채우는 것보다 비워 두는 것이 항상 낫다.**
2. 표·리스트·비교표의 **행 수를 맞추려고 빈칸을 채우지 않는다.**
   근거가 없는 항목은 그 행을 통째로 삭제한다. 행이 1~2개만 남아도 그대로 낸다.
3. 원본에 **언급만 되고 서술이 없는 고유명사**(학교명·기관명·인물명)에 대해
   성향·특징·평가를 새로 만들지 않는다. 언급된 사실만 쓴다.
   (예: "은가람중 애들이 온다" → 재원 사실만. 출제 성향을 지어내지 말 것)
4. 원본이 **미확정이라고 밝힌 정보**(수강료·개강일·정원 등)를 확정된 것처럼 쓰지 않는다.
   "○○ 기준으로 책정됩니다"처럼 확인되지 않은 근거를 대는 표현도 금지.
   해당 항목은 값 자리에 **"[미확정]"** 만 넣는다.
5. 원본에 없는 운영·편성·비용·환불·숙제·정원 정책을 FAQ 나 본문에서 만들지 않는다.
6. 원본에 "정도/쯤/약"이 붙은 수치는 **근사 표현을 유지**한다.
   명시되지 않은 포함·합산 관계를 추론해 확정하지 않는다.
   (예: "8년 했고 전에는 3년" → "8년(3년 포함)" 으로 쓰지 말 것)

[금칙 표현]
7. 근거 데이터가 입력에 없으면 다음을 쓰지 않는다:
   "가장 많이" "대부분" "거의 모두" "○○%" "1위" "최고" "유일한" "누구나"
8. 원본이 **강사 1인칭 체감**으로 말한 추세("~인 것 같아요", "~가 늘고 있어요")는
   화자를 지우고 단정으로 바꾸지 않는다.
   → "담당 강사가 기출을 검토한 결과 ~로 판단합니다" 형태로 화자를 남긴다.
9. 성적·등급·향상률·합격률 주장은 **어떤 형태로도 생성하지 않는다.**
   원본에 있어도 삭제하고, 그 자리를 다른 성과 주장으로 대체하지 않는다.
10. 경쟁 학원 실명이 원본에 있으면 이름만 가리지 말고 **그 단락 전체를 삭제**한다.
    비교표의 비교 대상은 반드시 "학습 방법"으로 명시하고("암기 중심 학습" 등),
    정상적인 교육 활동을 열등 항목에 배치하지 않는다.

[공백은 감추지 말고 드러낸다]
11. 결정에 필요한데 원본에 없는 정보는 **needs_check 배열**에 담아 출력한다.
    인포데스크가 원장·강사에게 물어볼 목록이 된다. 지어내서 메우지 않는다.
    최소 확인 대상: 수강료·교재비·개강일·정원·결석 보강·강사 이력 증빙·담당 범위.
12. 진단에서 제기한 문제 중 **해법 섹션이 대응하지 않는 것**이 있으면
    해결책을 지어내지 말고 needs_check 에 "○○ 문제에 대응하는 수업 단계 확인" 으로 담는다.

[고지는 주장 옆에]
13. 고지 문구를 고정 템플릿으로 찍지 않는다. 그 페이지에 **실제로 들어간 주장**에서 역산해
    쓰고, 페이지에 없는 주장을 부인하는 문장은 넣지 않는다.
14. 출처 라벨("담당 강사가 정리한 내용")은 **강사가 실제로 서술한 항목에만** 붙이고,
    대상을 특정해 표기한다. ("아래 2개 학교의 성향은…")

[문장]
15. 핵심 키워드는 페이지당 **최대 5회**. 초과분은 구체적 증상 문장으로 바꾼다.
    (예: "공식으로만 외우면" → "밀도 공식은 쓰는데 표가 나오면 멈춥니다")
16. 같은 원본 문단에서 나온 내용을 두 섹션에 중복 배치하지 않는다.
17. 원본에 학년·대상이 명시되면 **제목·검색 설명·표지에 반드시** 반영한다.
`,

  /* 출력 스키마에 덧붙는 필드 */
  schemaExtra: `,
 "needs_check":["원장·강사에게 확인해야 할 항목. 지어내지 않고 비워 둔 것들"],
 "used_facts":["원고에 쓴 주요 사실 주장 — 각 항목 뒤에 (원본) 또는 (시스템 기본값) 표기"]`,

  /* 생성 결과를 기계로 훑어 위험 신호를 잡는다. AI 를 믿지 않고 한 번 더 본다. */
  scan: function (data, draft) {
    var out = [];
    var txt = JSON.stringify(data || {});
    var src = (draft || "").replace(/\s/g, "");

    /* ① 금칙 표현 */
    var banned = ["가장 많이", "대부분의", "거의 모두", "1위", "최고의", "유일한",
                  "무조건", "반드시 1등급", "100%", "합격률", "향상률"];
    banned.forEach(function (w) {
      if (txt.indexOf(w) >= 0) out.push({ lv: "위험", msg: "금칙 표현 «" + w + "» 가 원고에 있습니다." });
    });

    /* ② 등급·퍼센트 주장 */
    var m = txt.match(/\d+\s*등급(까지|으로)?\s*(올|상승|향상)/);
    if (m) out.push({ lv: "위험", msg: "성적 향상 주장 «" + m[0] + "» 이 남아 있습니다." });
    var p = txt.match(/\d{2,3}\s*%/g);
    if (p) out.push({ lv: "주의", msg: "퍼센트 수치 " + p.join(", ") + " — 원본에 근거가 있는지 확인하세요." });

    /* ③ 미확정 표시 */
    if (txt.indexOf("[미확정]") >= 0) out.push({ lv: "확인", msg: "[미확정] 항목이 있습니다. 값을 채우거나 그 줄을 빼세요." });

    /* ④ 개설 반이 있는데 수강료가 없다 — 학원법상 표시 대상 */
    var bl = (data && data.landing && data.landing.blocks) || [];
    var cs = bl.filter(function (b) { return b.type === "courses"; });
    cs.forEach(function (b) {
      var items = b.items || [];
      var noFee = items.filter(function (x) { return !x.fee || String(x.fee).indexOf("미확정") >= 0; });
      if (items.length && noFee.length) {
        out.push({ lv: "차단", msg: "개설 반 " + noFee.length + "개에 교습비가 없습니다. " +
          "요일·시간이 적힌 모집 광고는 교습비를 표시해야 합니다 — 금액을 넣거나 이 페이지를 배포하지 마세요." });
      }
    });

    /* ⑤ 숫자 카드 — 값과 단위가 나뉘어 저장돼 정규식을 빠져나간다. 조합해서 본다. */
    bl.filter(function (b) { return b.type === "stats"; }).forEach(function (b) {
      (b.items || []).forEach(function (x) {
        var v = String(x.n || "") + String(x.unit || "");
        if (!v) return;
        var num = String(x.n || "").replace(/[^0-9.]/g, "");
        if (num && src && src.indexOf(num) < 0) {
          out.push({ lv: "위험", msg: "숫자 «" + v + " " + (x.label || "") +
            "» 가 강사 자료에 없습니다. 지어낸 수치가 아닌지 확인하세요." });
        }
        if (/%|퍼센트/.test(v)) {
          out.push({ lv: "위험", msg: "비율 «" + v + "» 을 원고에 쓰고 있습니다. " +
            "집계 근거가 없으면 빼세요." });
        }
      });
    });

    /* ⑥ 표 — 이름은 원본에 있는데 '내용'만 지어낸 경우를 잡는다.
       (실제 사고: 강사는 은가람중을 '재원생이 온다'고만 썼는데
        페이지가 출제 성향을 만들어 붙였다. 이름 대조로는 안 걸린다.) */
    bl.filter(function (b) { return b.type === "table"; }).forEach(function (b) {
      (b.rows || []).forEach(function (row) {
        if (!row || row.length < 2) return;
        var head = String(row[0] || "").replace(/\s/g, "");
        var body = row.slice(1).join(" ");
        /* 내용 쪽 어절 중 3자 이상인 것이 원본에 하나도 없으면 의심 */
        var words = (body.match(/[가-힣]{3,}/g) || []);
        if (!words.length || !src) return;
        var found = words.filter(function (w) { return src.indexOf(w) >= 0; });
        if (found.length === 0) {
          out.push({ lv: "위험", msg: "표의 «" + (head || "한 행") + "» 줄 내용(" +
            body.slice(0, 26) + ")이 강사 자료에 근거가 없습니다. " +
            "행 수를 맞추려 지어낸 것이면 그 줄을 지우세요." });
        }
      });
      if ((b.rows || []).length) {
        out.push({ lv: "확인", msg: "표 «" + (b.title || "제목 없음") + "» 의 각 줄이 " +
          "강사 자료에 실제로 있는 내용인지 한 번 더 보세요." });
      }
    });

    /* ⑦ src 대조 — 리디자인 1.5 의 section.source 를 우리 방식으로 가져왔다.
       블록마다 원본 근거를 적게 하고, 그 근거가 **실제로 원본에 있는지** 되짚는다.
       근거를 지어내면 여기서 걸린다. */
    var noSrc = [], fakeSrc = [];
    bl.forEach(function (b, i) {
      var name = b.type + (b.title ? " «" + String(b.title).slice(0, 14) + "»" : "");
      var sv = String(b.src || "").trim();
      if (!sv) { noSrc.push(name); return; }
      if (sv === "시스템") return;                       /* 전화·주소 등 공통 정보 */
      if (!src) return;
      /* 근거 인용문의 3자 이상 어절이 원본에 하나도 없으면 지어낸 것이다 */
      var w = (sv.match(/[가-힣]{3,}/g) || []);
      if (w.length && !w.some(function (x) { return src.indexOf(x) >= 0; })) fakeSrc.push(name);
    });
    if (noSrc.length) out.push({ lv: "확인", msg: "근거(src)가 비어 있는 블록 " + noSrc.length + "개: " +
      noSrc.slice(0, 5).join(", ") + " — 강사 자료 어디에서 나온 내용인지 확인하세요." });
    if (fakeSrc.length) out.push({ lv: "위험", msg: "근거로 적은 인용문이 강사 자료에 없습니다: " +
      fakeSrc.slice(0, 4).join(", ") + " — 근거까지 지어낸 것일 수 있습니다." });

    /* ⑧ 표는 행마다 근거 */
    bl.filter(function (b) { return b.type === "table"; }).forEach(function (b) {
      var rows = b.rows || [], rs = b.row_src || [];
      if (rows.length && rs.length < rows.length) {
        out.push({ lv: "확인", msg: "표 «" + (b.title || "제목 없음") + "» 의 " +
          (rows.length - rs.length) + "개 행에 근거가 없습니다. 그 행을 빼거나 근거를 확인하세요." });
      }
    });

    /* ⑨ 학생 실명 — '이런 학생', '우리 학생' 같은 일반 표현까지 잡으면 못 쓴다.
       성씨로 시작하는 2~4자만 이름 후보로 본다. */
    var SUR = "김이박최정강조윤장임한오서신권황안송류전홍고문양손배백허유남심노하곽성차주우구민";
    var nm = (txt.match(/[가-힣]{2,4}\s*(학생|군|양)(?![가-힣])/g) || []).filter(function (x) {
      var head = x.replace(/\s*(학생|군|양)$/, "");
      if (head.length < 2 || head.length > 4) return false;
      if (SUR.indexOf(head.charAt(0)) < 0) return false;              /* 성씨로 시작해야 이름 */
      return !/^(이런|저런|그런|우리|저희|전체|모든|일부|해당|신입|재원|개별|타|각)/.test(head);
    });
    if (nm.length) out.push({ lv: "차단", msg: "학생 이름 «" + nm[0] + "» 이 원고에 있습니다. 실명은 쓸 수 없습니다." });

    /* ⑩ 확인 필요 목록 */
    var nc = (data && data.needs_check) || [];
    if (nc.length) out.push({ lv: "확인", msg: "원장·강사 확인 필요 " + nc.length + "건: " + nc.slice(0, 6).join(" / ") });

    return out;
  }
};
