/* 랜딩 블록 설계 프롬프트.
 *
 *   지금까지는 AI 가 텍스트만 내고 코드가 고정 5섹션에 끼워서
 *   손 제작 랜딩(섹션 15~20 · 카드 55~88)과 격차가 컸다.
 *   이제 AI 가 "어떤 블록을 어떤 순서로 쓸지"까지 설계한다.
 */
window.DaolLandingPrompt = {

  /* 블록 사양 — 시스템 프롬프트에 그대로 들어간다 */
  spec: `
[모든 블록에 근거를 적는다 — src 필드]
블록마다 **"src"** 필드를 넣는다. 그 블록 내용의 **강사 원본 근거**를 원문에서 그대로 인용한다.
  · 원본 문장을 20자 안팎으로 잘라 넣는다. 요약하지 말고 **있는 그대로**.
  · 근거가 없으면 그 블록을 만들지 않는다. src 를 지어내는 것은 최악이다.
  · 학원 공통 정보(전화·주소·상호)나 일반 상식은 "시스템" 이라고 적는다.
  · 표(table)는 **행마다** 근거가 필요하다. 근거 없는 행은 통째로 뺀다.
    → row_src 배열에 각 행의 근거를 같은 순서로 넣는다.
이 필드는 페이지에 보이지 않는다. 인포데스크가 검수할 때만 쓴다.

[랜딩 = 블록 배열] landing.blocks 에 아래 블록을 **12~16개** 골라 순서대로 넣는다.
같은 블록을 두 번 써도 된다(비유 2개, 표 2개 등). 자료에 근거가 없는 블록은 넣지 않는다.

hero      {type,badge,headline,sub,photo,meta}
          headline 은 \\n 으로 2줄. 학부모가 속으로 하던 말. photo 는 사진 번호(1부터).
hook      {type,text,sub}            큰 한 문장. 따옴표 인용도 좋다.
stats     {type,kicker,title,items:[{n,unit,label,desc}],note}
          n 은 짧은 숫자/글자. 지어낸 성과 수치 금지 — 운영 사실만(대비 학교 수, 회차 등).
types     {type,kicker,title,sub,items:[{no,title,desc,tag}]}   유형 3~4개.
checklist {type,kicker,title,items:["",""],note}                자가진단 4~6개.
analogy   {type,kicker,title,emoji,story:["",""],punch}
          일상 비유. story 는 2~3문단, punch 는 한 방 문장.
compare   {type,kicker,title,left_title,right_title,left_items:[],right_items:[],note}
          왼쪽=흔한 방식, 오른쪽=다올105. 각 3~5개.
steps     {type,title,sub,items:[{title,desc}]}                 3~5단계.
cards     {type,kicker,title,items:[{icon,title,desc}]}         방식·특징 3~6개. icon 은 이모지 1개.
table     {type,src,title,sub,headers:[],rows:[[]],row_src:[],note}  학교별·학년별 비교. row_src 는 행마다 근거.
profile   {type,kicker,title,name,role,photo,items:[],say}      강사. items 는 이력(자료 그대로).
courses   {type,title,items:[{name,target,time,fee}],note}      개설 강좌.
coupon    {type,label,text,cond}                                혜택.
faq       {type,title,items:[{q,a}]}                            5~8개. 학부모가 진짜 묻는 것.
closing   {type,text,sub}                                       마무리 한 문장(남색 배경).
note      {type,text}                                           정직성 고지.
cta       {type,title,sub,addr}                                 전화 유도. 전화번호는 자동으로 붙는다.

[순서 원칙 — 설득 7비트를 블록으로 태운다]
hero → hook(공감) → checklist 또는 types(진단) → analogy(원인) → compare(판을 바꾸는 방식)
→ steps/cards(구체 방법) → table(우리 학교) → profile(신뢰) → courses/coupon(실행)
→ faq(불안 해소) → closing → note → cta

[글쓰기 규칙 — 이걸 어기면 페이지가 텍스트 벽이 된다]
- 한 문장 60자 이내. **200자 넘는 문단을 만들지 말 것.** 길면 블록을 쪼갠다.
- 강조는 **별표 두 개**로 감싼다. 줄바꿈은 \\n. (HTML 태그 쓰지 말 것)
- 제목에 이모지 1개까지 허용(🥊 📋 🧑‍🏫 등). 남발 금지.
- 숫자·성과·합격 실적은 **자료에 있는 것만**. 없으면 stats 대신 다른 블록을 쓴다.
- 단정 금지("무조건","반드시 1등급") → "~하기 쉽습니다","~할 수 있습니다".
- page_title 은 60자 이내, meta_description 은 90~110자(검색 노출용).
`,

  /* 출력 스키마 — 기존 blog/instagram/youtube/cardnews 는 그대로 두고 landing 만 바꾼다 */
  schema: `{
 "landing":{"page_title":"","meta_description":"","blocks":[{"type":"hero","src":"원본 근거 인용","badge":"","headline":"","sub":""}]},
 "blog":{"title":"","body":"소제목(h2/h3)과 문단으로 구성, 이미지 배치는 [사진1] 처럼 표기","hashtags":["",""],"cautions":["",""],"seo_notes":["",""]},
 "instagram":{"caption":"","hashtags":["",""]},
 "youtube":{"title":"","post":"","hashtags":["",""],"pinned_comment":""},
 "cardnews":[{"n":1,"tone":"dark|light","kicker":"","headline":"","sub":"","big":""}]
}`,

  /* 인포데스크가 자료 없이 최소 정보만 넣었을 때 — 무엇을 물어야 하는지 */
  minimalHint: `
[입력이 짧을 때]
인포데스크가 강사 자료 없이 최소 정보만 넣은 경우다. 없는 사실을 지어내지 말고,
**학부모가 그 과목·학년에서 실제로 겪는 문제**를 중심으로 설득 구조를 세운다.
강사 이력·성과가 없으면 profile 블록의 items 는 담당 범위만 적고, stats 블록은 넣지 않는다.
대신 checklist·analogy·compare·faq 를 두텁게 쓴다 — 이건 자료 없이도 정직하게 쓸 수 있다.
마지막 note 블록에 "자세한 이력과 커리큘럼은 상담에서 안내드립니다"를 넣는다.
`
};
