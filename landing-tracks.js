/* 콘텐츠 트랙 — 무엇을 알리는 글인가.
 *
 *   같은 블록 라이브러리를 쓰더라도 설득 순서와 필요한 블록이 다르다.
 *   지금까지는 자료 본문에 '킬러문항' 같은 단어가 있는지로 기출분석 모드를 눈치껏
 *   감지했다. 인포데스크는 그 규칙을 알 수 없어서, 트랙을 직접 고르게 바꾼다.
 */
window.DaolTracks = {

  subject: {
    key: "subject",
    label: "과목·강사 안내",
    hint: "새 과목/강사를 알릴 때. 학부모 설득용 상세페이지",
    /* 블록 순서 가이드 */
    flow: `[이 글의 목적] 학부모에게 **이 과목을 왜 여기서 해야 하는지** 설득한다.
[블록 순서] hero → hook(공감) → checklist 또는 types(진단) → analogy(원인)
→ compare(판을 바꾸는 방식) → steps/cards(구체 방법) → table(우리 학교)
→ profile(강사 신뢰) → courses/coupon(실행) → faq → closing → note → cta`,
    extra: ""
  },

  exam: {
    key: "exam",
    label: "기출분석 보고서",
    hint: "특정 학교 지난 시험 분석. 학교명·학년·시험명이 제목에 들어간다",
    flow: `[이 글의 목적] **우리 학교 이번 시험이 어떻게 나왔는지**를 보여주고,
"이 학교는 이렇게 대비해야 한다"까지 데려간다. 학원 자랑이 아니라 **분석 보고서**다.

[블록 순서] hero(학교명+학년+시험명 특정) → hook(난이도 한 줄 또는 등급을 가른 그 문항)
→ examinfo(시험 개요) → stats(출처·영역 비중 숫자) → table(문항 분석)
→ analogy 또는 compare(왜 이렇게 갈렸나) → steps(다음 시험 대비 순서)
→ cards(우리 대비법) → profile(분석한 사람) → faq → closing → note → cta

[기출분석 전용 규칙]
- **학교명을 반복 노출**한다. '남의 학교'가 아니라 '내 아이 학교' 이야기로 읽혀야 한다.
- 등급컷·평균은 자료에 있을 때만. 미공개 수치는 **'체감'**, 추정은 **'강사 추정'** 이라고 라벨을 붙인다.
- 문항 번호·배점·출처는 자료 그대로. **없는 문항을 만들지 않는다.**
- CTA 는 자료의 '다음 실행'만. 없으면 상담 유도로만 끝낸다.`,
    extra: ""
  },

  event: {
    key: "event",
    label: "학원 이벤트·특강",
    hint: "설명회·특강·모집·시즌 프로그램. 언제·누가·어떻게 신청하는지가 핵심",
    flow: `[이 글의 목적] **지금 신청해야 하는 이유**와 **어떻게 신청하는지**를 분명히 한다.
설득보다 **정보가 정확한 것**이 먼저다. 날짜·시간·대상·정원·비용이 빠지면 실패한 페이지다.

[블록 순서] hero(무엇을·언제) → hook(왜 지금인가) → checklist(이런 학생에게)
→ schedule(일정표) → cards 또는 steps(프로그램 내용) → capacity(정원·마감)
→ courses(비용) → apply(신청 방법) → faq → coupon → closing → note → cta

[이벤트 전용 규칙]
- **날짜·시간·대상·정원·비용**은 자료에 있는 것만 쓴다. 하나라도 비면 그 항목을 빼고,
  note 블록에 "자세한 일정은 상담에서 안내드립니다"를 넣는다.
- **마감·정원은 자료에 있을 때만** 쓴다. 없는 '선착순 O명', '오늘 마감'을 만들어내지 않는다.
  (허위 긴박감은 표시광고법 위반 소지가 있다)
- 할인·혜택은 **조건을 반드시 함께** 적는다.`,
    extra: ""
  }
};

/* 트랙별 추가 블록 사양 — 공통 사양 뒤에 붙는다 */
window.DaolTrackBlocks = {
  exam: `
examinfo  {type,title,items:[{label,value}],note}   시험 개요 — 범위·문항수·배점·시간 등 라벨/값 쌍.`,
  event: `
schedule  {type,title,items:[{when,what,note}],foot} 일정표 — 날짜·시간과 내용.
capacity  {type,title,total,left,deadline,note}      정원·마감. 자료에 있을 때만 쓴다.
apply     {type,title,items:[{title,desc}],foot}     신청 방법 단계.`
};
