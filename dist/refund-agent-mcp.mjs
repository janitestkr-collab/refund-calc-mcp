// 자동 생성 파일: scripts/bundle.ts. 직접 고치지 말고 src·mcp·rules.json을 고친 뒤 다시 묶는다.
// 환불 받기 에이전트 규칙 명세 2026-12-03.9 · 외부 의존성·파일 읽기 없음
// ---- src/rational.ts
const __m_src_rational = (() => {
// 원 단위 금액을 마지막까지 분수로 보존하는 BigInt 유리수(F10: 원 미만 처리 근거가 없으면 반올림하지 않는다).
                                                             

function gcd(a        , b        )         {
  if (a < 0n) a = -a;
  if (b < 0n) b = -b;
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function rat(n                 , d                  = 1n)      {
  let nn = BigInt(n);
  let dd = BigInt(d);
  if (dd === 0n) throw new RangeError('분모 0');
  if (dd < 0n) {
    nn = -nn;
    dd = -dd;
  }
  const g = gcd(nn, dd) || 1n;
  return { n: nn / g, d: dd / g };
}

const ZERO = rat(0);
const add = (a     , b     )      => rat(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a     , b     )      => rat(a.n * b.d - b.n * a.d, a.d * b.d);
const mul = (a     , b     )      => rat(a.n * b.n, a.d * b.d);
const div = (a     , b     )      => rat(a.n * b.d, a.d * b.n);
const isInt = (a     )          => a.d === 1n;
const isNeg = (a     )          => a.n < 0n;
const cmp = (a     , b     )         => {
  const x = a.n * b.d - b.n * a.d;
  return x < 0n ? -1 : x > 0n ? 1 : 0;
};
const minRat = (a     , b     )      => (cmp(a, b) <= 0 ? a : b);

function floor(a     )         {
  const q = a.n / a.d;
  return a.n % a.d !== 0n && a.n < 0n ? q - 1n : q;
}

function ceil(a     )         {
  const q = a.n / a.d;
  return a.n % a.d !== 0n && a.n > 0n ? q + 1n : q;
}

const MAX = BigInt(Number.MAX_SAFE_INTEGER);

function safe(x        )         {
  if (x > MAX || x < -MAX) throw new RangeError('금액이 안전한 정수 범위를 넘음');
  return Number(x);
}

function toInt(a     )                {
  return isInt(a) ? safe(a.n) : null;
}

function exact(a     )                                             {
  return { numerator: safe(a.n), denominator: safe(a.d) };
}

function bracket(a     )                   {
  return [safe(floor(a)), safe(ceil(a))];
}
return { rat, ZERO, add, sub, mul, div, isInt, isNeg, cmp, minRat, floor, ceil, safe, toInt, exact, bracket };
})();
// ---- src/rules-data.ts
const __m_src_rules_data = (() => {
const RULES_DATA = {"title":"환불 받기 에이전트 규칙 명세","version":"2026-12-03.9","asOf":"2026-11-28","nextCheckOn":"2026-12-10","currency":"KRW","disclaimer":"공개 법령·기준을 대입한 참고 결과이며 최종 판단은 한국소비자원·법원","generatedFrom":{"schema":"../rules.schema.json#/x-engine","spec":"../rules.md","script":"scripts/build-rules.ts"},"sources":{"A":{"title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","effectiveDate":"2025-12-18","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","verifiedOn":"2026-11-28","verifiedFormat":"official_pdf","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함"},"AB":{"title":"공정위 고시 제2025-14호 본문·부칙","effectiveDate":"2025-12-18","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000270136","verifiedOn":"2026-11-28","verifiedFormat":"official_html_body_and_supplement"},"B":{"title":"소비자기본법 제16조 제3항","effectiveDate":"2026-09-11","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031519529","verifiedOn":"2026-11-28"},"BR":{"title":"소비자기본법 시행령 제9조, 제36804호 판본","effectiveDate":"2026-11-10","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261110&lsiSeq=291763","verifiedOn":"2026-11-28"},"D":{"title":"방문판매법 제2조 제10호·제4조·제31~32조·제52조","effectiveDate":"2026-10-02","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261002&lsiSeq=290239","verifiedOn":"2026-11-28"},"DR":{"title":"방문판매법 시행령 제40조","effectiveDate":"2026-11-24","url":"https://law.go.kr/lsLinkCommonInfo.do?lspttninfSeq=58606","verifiedOn":"2026-11-27"},"DR41":{"title":"방문판매법 시행령 제41조","effectiveDate":"2026-11-24","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lspttninfSeq=58607","verifiedOn":"2026-11-27"},"DM":{"title":"방문판매법 시행규칙 제22조","effectiveDate":"2026-03-17","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lspttninfSeq=58671","verifiedOn":"2026-11-27"},"N":{"title":"공정위 고시 제2019-9호 제1~8조 및 부칙","effectiveDate":"2019-11-19","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","verifiedOn":"2026-11-28"},"NT":{"title":"제2019-9호 별표 원본 첨부의 목록 (원본 미확인)","effectiveDate":"2019-11-19","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","verifiedOn":null,"use":"unread_attachment_no_computed_output","verifiedFormat":null},"S":{"title":"체육시설법 제22조 제1항 제4호","effectiveDate":"2026-07-29","effectiveUntil":"2026-12-02","supersededBy":"S1203","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032754577","verifiedOn":"2026-11-28"},"S1203":{"title":"체육시설법 제22조 제1항 제4호, 법률 제21750호 판본","effectiveDate":"2026-12-03","supersedes":"S","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286369","verifiedOn":"2026-11-28"},"SR":{"title":"체육시설법 시행령 제21조의3","effectiveDate":"2026-03-26","url":"https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lspttninfSeq=132032","verifiedOn":"2026-11-28"},"ST":{"title":"같은 영 별표 3의2, 표 개정 2024-08-27","effectiveDate":"2026-03-26","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=150387269&bylClsCd=110201","verifiedOn":"2026-11-28","verifiedFormat":"official_pdf","locator":"별표 3의2 제1·2호 및 비고"},"SM":{"title":"체육시설법 제18조, 제17조 제1항의 모집 회원","effectiveDate":"2026-07-29","effectiveUntil":"2026-12-02","supersededBy":"SM1203","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1034180071","verifiedOn":"2026-11-28"},"SM1203":{"title":"체육시설법 제18조, 법률 제21750호 판본","effectiveDate":"2026-12-03","supersedes":"SM","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286369","verifiedOn":"2026-11-28"},"SMR":{"title":"체육시설법 시행령 제19조 제1호, 회원자격 양도","effectiveDate":"2026-03-26","url":"https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1025190787","verifiedOn":"2026-11-27"},"H":{"title":"할부거래법 제2·3·5·6·16·43조","effectiveDate":"2026-09-08","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260908&lsiSeq=289407","verifiedOn":"2026-11-28"},"HR":{"title":"할부거래법 시행령 제2·4·11조","effectiveDate":"2026-07-01","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260701&lsiSeq=287001","verifiedOn":"2026-11-27"},"E":{"title":"전자상거래법 제17조","effectiveDate":"2026-07-21","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027063337","verifiedOn":"2026-11-27"},"ER":{"title":"전자상거래법 제18조","effectiveDate":"2026-07-21","url":"https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1021872753","verifiedOn":"2026-11-28"},"ED":{"title":"전자상거래법 시행령 제21~24조(가지조문 포함)","effectiveDate":"2026-07-21","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260721&lsiSeq=288143","verifiedOn":"2026-11-28"},"I1":{"title":"법제처 19-0300, 불일치를 알거나 알 수 있던 날의 의미","effectiveDate":null,"url":"https://law.go.kr/LSW/expcInfoP.do?expcSeq=329951","publicationDate":"2019-08-30","verifiedOn":"2026-11-27"},"I2":{"title":"법제처 20-0108, 두 인지 기산점","effectiveDate":null,"url":"https://law.go.kr/LSW/expcInfoP.do?expcSeq=326503","publicationDate":"2020-05-28","verifiedOn":"2026-11-27"},"T1":{"title":"민법 제157조, 초일","effectiveDate":"2026-03-17","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1019421805","verifiedOn":"2026-11-27"},"T2":{"title":"민법 제159~161조, 말일·역산·휴일","effectiveDate":"2026-03-17","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031678511","verifiedOn":"2026-11-27"},"K":{"title":"한국소비자원 피해구제 요건 및 양식","effectiveDate":null,"url":"https://www.kca.go.kr/odr/pg/ma/pgProcssInfo1.do","verifiedOn":"2026-11-27"},"KP":{"title":"한국소비자원 피해구제 절차 안내","effectiveDate":null,"url":"https://www.kca.go.kr/odr/pg/ma/pgProcssInfo.do","verifiedOn":"2026-11-27"},"K1":{"title":"한국소비자원 소비자시대, 헬스 계약의 프로모션 기간·사업자 해지","effectiveDate":null,"url":"https://www.kca.go.kr/webzine/board/view?div=kca_2606&linkId=1023&menuId=MENU00307","publicationDate":"2026-06","verifiedOn":"2026-11-27"},"K2":{"title":"한국소비자원 분쟁조정 결정, 시작하지 않은 시설 PT","effectiveDate":null,"url":"https://www.kca.go.kr/odr/bj/br/osBjDecisionExamDetW.do?brdId=00000007&dataStts=Y&seq=1001600281","publicationDate":"2014-11-14","verifiedOn":"2026-11-27"},"K3":{"title":"한국소비자원 분쟁조정 결정, 요가 횟수권과 환불 제한","effectiveDate":null,"url":"https://www.kca.go.kr/odr/bj/br/osBjDecisionExamDetW.do?brdId=00000007&dataStts=Y&seq=1001115366","publicationDate":"2011-07-20","verifiedOn":"2026-11-27"},"K4":{"title":"한국소비자원 소비자시대, 필라테스 개인 레슨 중도해지 상담","effectiveDate":null,"url":"https://www.kca.go.kr/webzine/fileDownload?fileGubun=prewebzine&menuId=journal&systemFileName=20160601020643850.pdf&userFileName=41+%EB%AC%B4%EC%97%87%EC%9D%B4%EB%93%A0+%EB%AC%BC%EC%96%B4%EB%B3%B4%EC%84%B8%EC%9A%94.pdf","verifiedOn":"2026-11-27","verifiedFormat":"official_pdf_page_41"},"DR13":{"title":"방문판매법 시행령 제13조, 법 제9조 제2항 정의와 연결","effectiveDate":"2026-11-24","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261124&lsiSeq=291995","verifiedOn":"2026-11-27"},"SU":{"title":"체육시설법 제27조, 영업양도 등 승계","effectiveDate":"2026-07-29","effectiveUntil":"2026-12-02","supersededBy":"SU1203","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260729&lsiSeq=285605","verifiedOn":"2026-11-28"},"SU1203":{"title":"체육시설법 제27조, 법률 제21750호 판본","effectiveDate":"2026-12-03","supersedes":"SU","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286369","verifiedOn":"2026-11-28"},"K5":{"title":"한국소비자원 조정, 제작 전 취소한 주문 상품","effectiveDate":null,"url":"https://www.kca.go.kr/odr/bj/br/osBjDecisionExamDetW.do?brdId=00000007&dataStts=Y&seq=1003938970","publicationDate":"2025-10-27","verifiedOn":"2026-11-27"},"MOVE":{"title":"법제처 찾기쉬운 생활법령정보, 이사로 시설 이용이 어려운 일반이용자","effectiveDate":null,"url":"https://easylaw.go.kr/CSP/EasyLawInfoR.laf?csmSeq=1453&easySeq=1528","publicationDate":"2026-09-15","verifiedOn":"2026-11-27"},"ccn1372":{"title":"1372소비자상담센터 공식 홈페이지","effectiveDate":null,"url":"https://www.ccn.go.kr/index.ccn","verifiedOn":"2026-11-27"},"KCONTACT":{"title":"한국소비자원 상담신청 방법, 1372 번호·주소·상담 시간","effectiveDate":null,"url":"https://www.kca.go.kr/odr/pg/ma/cnsutInfo1.do","verifiedOn":"2026-11-27"},"KWAIT":{"title":"한국소비자원 온라인 피해구제 신청, 대기제 운영 공지 및 상담 안내 요건","effectiveDate":null,"url":"https://www.kca.go.kr/odr/pg/pr/aiCnSutList.do","verifiedOn":"2026-11-27"},"KONLINE":{"title":"한국소비자원 피해구제 접수방법, 온라인 신청 안내","effectiveDate":null,"url":"https://www.kca.go.kr/odr/pg/ma/pgProcssInfo2.do","verifiedOn":"2026-11-27"},"HOLREG":{"title":"관공서의 공휴일에 관한 규정 제2·3조","effectiveDate":"2026-05-11","url":"https://www.law.go.kr/LSW/lsInfoR.do?ancYnChk=0&chrClsCd=010202&efYd=20260511&lsiSeq=285779&urlMode=lsInfoR","verifiedOn":"2026-11-27"},"CAL26":{"title":"우주항공청 2026년 월력요항 발표, 12월 기독탄신일","effectiveDate":null,"url":"https://www.kasa.go.kr/prog/plcyBrf/brief/kor/sub01_01_04/view.do?plcyBrfNo=202","publicationDate":"2025-06-30","verifiedOn":"2026-11-27"},"CAL27":{"title":"우주항공청 공고 제2026-0078호, 2027년 월력요항","effectiveDate":null,"url":"https://www.kasa.go.kr/bbs/BBSMSTR_000000000018/B000000003234Li6nD2.do?mno=sub01_03_03","publicationDate":"2026-06-29","verifiedOn":"2026-11-27"},"CAL27B":{"title":"우주항공청 2027년 월력요항 발표, 공휴일 및 연휴 검산","effectiveDate":null,"url":"https://www.kasa.go.kr/prog/plcyBrf/brief/kor/sub01_01_04/view.do?plcyBrfNo=431","publicationDate":"2026-06-29","verifiedOn":"2026-11-27"},"ASTRO27":{"title":"한국천문연구원 2027년 국경일과 관공서의 공휴일 날짜표","effectiveDate":null,"url":"https://astro.kasi.re.kr/kor/life/post/calendarData?search_year=2027","verifiedOn":"2026-11-27"},"B55":{"title":"소비자기본법 제35조 제2항·제55조·제59조","effectiveDate":"2026-09-11","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260911&lsiSeq=283837","verifiedOn":"2026-11-28"},"BR43":{"title":"소비자기본법 시행령 제28·43조","effectiveDate":"2026-11-10","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261110&lsiSeq=291763","verifiedOn":"2026-11-28"},"E13":{"title":"전자상거래법 제13조 제2항, 서면 교부","effectiveDate":"2026-07-21","url":"https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1024961369","verifiedOn":"2026-11-27"},"E15":{"title":"전자상거래법 제15조 제1항, 재화 등의 공급 조치","effectiveDate":"2026-07-21","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031806207","verifiedOn":"2026-11-27"},"T111":{"title":"민법 제111조 제1항, 상대방 있는 의사표시의 도달","effectiveDate":"2026-03-17","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","verifiedOn":"2026-11-27"},"T731":{"title":"민법 제731·732조, 당사자의 화해","effectiveDate":"2026-03-17","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","verifiedOn":"2026-11-28"},"J111":{"title":"대법원 2008다19973, 민법상 의사표시 도달의 의미","effectiveDate":null,"publicationDate":"2008-06-12","url":"https://law.go.kr/LSW/precInfoP.do?evtNo=2008%EB%8B%A419973","verifiedOn":"2026-11-27","use":"civil_arrival_principle_only_not_a_card_defense_holding"},"B67":{"title":"소비자기본법 제57조·제67조, 합의권고와 분쟁조정의 효력","effectiveDate":"2026-09-11","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260911&lsiSeq=283837","verifiedOn":"2026-11-28"},"T105":{"title":"민법 제105조, 임의규정과 당사자의 의사","effectiveDate":"2026-03-17","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","verifiedOn":"2026-11-28"},"ACACT":{"title":"학원법 제2·5조의2·6·14·15·17·18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=285147","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},"ACDEC":{"title":"학원법 시행령 제3조의2·제18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=290261","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},"ACTABLE":{"title":"학원법 시행령 별표 4 제1~3호 및 비고 1·2","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169688127&bylClsCd=110201","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28","annexRevision":"2020-03-31","pages":[1,2]},"ACFEES":{"title":"학원법 시행령 별표 1 기타경비 여섯 항목","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169688107&bylClsCd=110201","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28","annexRevision":"2011-10-25"},"ACREMOTE":{"title":"법제처 15-0260 원격교습 자진포기 반환 산정","url":"https://www.law.go.kr/LSW/expcInfoP.do?expcSeq=315124","effectiveDate":null,"verifiedOn":"2026-11-28","publicationDate":"2015-06-23"},"ACHALF":{"title":"교육과학기술부 질의회신 사례집, 20시간 중 10시간 종료 후 다음 교습 시작 전","url":"https://www.moe.go.kr/upload/filedown/2010mestqnaexample1.pdf","effectiveDate":null,"verifiedOn":"2026-11-28","use":"exact_half_of_scheduled_academy_hours_only; historical administrative interpretation, not a court decision","responseDate":"2009-10-15","locator":"인쇄 333쪽(PDF 342쪽), 일러두기 PDF 2쪽","publicationMonth":"2010-12"},"ACMAN":{"title":"경기도교육청 2024 학원업무편람, 교재비·5일 기한·유리한 반환약정","url":"https://www.goe.go.kr/resource/old/BBSMSTR_000000030142/BBS_202409120542384900.pdf","effectiveDate":null,"verifiedOn":"2026-11-28","use":"교육부 질의회신 2012-04-09, 2014-06-13, 2020-01-23"},"ACKCA":{"title":"한국소비자원 조정 사례, 인터넷교육 해지 시 수강 기록과 추가 공제","url":"https://www.kca.go.kr/odr/bj/br/osBjDecisionExamDetW.do?brdId=00000007&dataStts=Y&seq=1001711179","effectiveDate":null,"verifiedOn":"2026-11-28","use":"evidence_guidance_only"},"ACCIV":{"title":"민법 제5·111·114·155~161·387·397·909·911·920조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-28"},"LEACT":{"title":"평생교육법 제2조·제28조 제4항","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260512&lsiSeq=279615","effectiveDate":"2026-05-12","effectiveUntil":"2026-12-02","supersededBy":"LEACT1203","verifiedOn":"2026-11-29"},"LEACT1203":{"title":"평생교육법 제2조·제28조 제4항, 법률 제21721호 판본","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286439","effectiveDate":"2026-12-03","supersedes":"LEACT","verifiedOn":"2026-11-29"},"LEDEC":{"title":"평생교육법 시행령 제23조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260324&lsiSeq=284897","effectiveDate":"2026-03-24","verifiedOn":"2026-11-28"},"LETABLE":{"title":"평생교육법 시행령 별표 3 제1·2호 및 비고 1~5","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=162749675&bylClsCd=110201","effectiveDate":"2026-03-24","verifiedOn":"2026-11-28","annexRevision":"2024-04-16"},"LESESSION":{"title":"교육부 평생학습지원과-2685 회차 단위 해석 지침, 인천교육청 수록 23~24쪽","url":"https://www.ice.go.kr/upload/ice/na/bbs_2078/2025/12/48d3dc1d5a1dcc0454a70e1d660b822f.pdf","effectiveDate":null,"verifiedOn":"2026-11-28","publicationDate":"2024-04-19","appliesToRequestsFrom":"2024-04-19"},"AEDU":{"title":"공정위 고시 제2025-14호 별표 Ⅱ, ②학원운영업·③평생교육시설운영업","effectiveDate":"2025-12-18","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","verifiedOn":"2026-11-28","verifiedFormat":"official_pdf","locator":"인쇄 100쪽"},"ANET":{"title":"공정위 고시 제2025-14호 별표 Ⅱ, ④인터넷콘텐츠업 원격교습 적용 제외","effectiveDate":"2025-12-18","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","verifiedOn":"2026-11-28","verifiedFormat":"official_pdf","locator":"인쇄 50쪽"},"ACREG":{"title":"학원법 시행규칙 제2조의3·제15조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260716&lsiSeq=288263","effectiveDate":"2026-07-16","verifiedOn":"2026-11-28","locator":"제2조의3 격리 사유·기간 고지, 제15조 제2항 영수증"}},"rules":{"P0":{"title":"적용 순서와 서로 다른 청구 경로","summary":"성립한 법정 청약철회를 먼저 본다. 그다음 계속거래 여부와 같은 사항을 정한 특별법(방문판매법 제4조 제3항, 체육시설법 제22조 제1항 제4호)을 가리고, F9가 성립하면 체육시설 법정 반환기준을, 아니면 유효한 약정과 계속거래 상한을, 다른 분쟁해결 의사표시가 없을 때 별표 Ⅱ 권고를 쓴다. 경로가 정해지지 않으면 환급액을 확정하지 않고 비교액만 따로 표시하며, 서로 다른 제도의 항목을 섞거나 이중 청구하지 않는다.","locator":"기본법 16③·영 9, 방문판매법 4①③·31 단서·32·52, 고시 3②, 체육시설법 22①4; 민법 105·731·732, 기본법 57·67","asOf":"2026-11-28","sources":["B","BR","AB","D","N","S","S1203","SR","ST","A","T731","B67","T105"],"citations":[{"id":"B","title":"소비자기본법 제16조 제3항","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031519529","effectiveDate":"2026-09-11","verifiedOn":"2026-11-28"},{"id":"BR","title":"소비자기본법 시행령 제9조, 제36804호 판본","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261110&lsiSeq=291763","effectiveDate":"2026-11-10","verifiedOn":"2026-11-28"},{"id":"AB","title":"공정위 고시 제2025-14호 본문·부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000270136","effectiveDate":"2025-12-18","verifiedOn":"2026-11-28"},{"id":"D","title":"방문판매법 제2조 제10호·제4조·제31~32조·제52조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261002&lsiSeq=290239","effectiveDate":"2026-10-02","verifiedOn":"2026-11-28"},{"id":"N","title":"공정위 고시 제2019-9호 제1~8조 및 부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","effectiveDate":"2019-11-19","verifiedOn":"2026-11-28"},{"id":"S","title":"체육시설법 제22조 제1항 제4호","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032754577","effectiveDate":"2026-07-29","effectiveUntil":"2026-12-02","verifiedOn":"2026-11-28"},{"id":"S1203","title":"체육시설법 제22조 제1항 제4호, 법률 제21750호 판본","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286369","effectiveDate":"2026-12-03","verifiedOn":"2026-11-28"},{"id":"SR","title":"체육시설법 시행령 제21조의3","url":"https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lspttninfSeq=132032","effectiveDate":"2026-03-26","verifiedOn":"2026-11-28"},{"id":"ST","title":"같은 영 별표 3의2, 표 개정 2024-08-27","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=150387269&bylClsCd=110201","effectiveDate":"2026-03-26","locator":"별표 3의2 제1·2호 및 비고","verifiedOn":"2026-11-28"},{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"},{"id":"T731","title":"민법 제731·732조, 당사자의 화해","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-28"},{"id":"B67","title":"소비자기본법 제57조·제67조, 합의권고와 분쟁조정의 효력","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260911&lsiSeq=283837","effectiveDate":"2026-09-11","verifiedOn":"2026-11-28"},{"id":"T105","title":"민법 제105조, 임의규정과 당사자의 의사","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-28"}],"parameters":{"first":"valid_statutory_withdrawal","then":["classify_continuous_and_special_law_issue","apply_sports_statutory_default_when_F9_satisfied","otherwise_apply_valid_terms_and_applicable_continuous_limits","annex_recommendation_if_no_other_dispute_resolution_intent"],"favorableOverlap":"evaluate_special_law_first_then_compare_only_independently_available_complete_routes","duplicateRecovery":false,"uncertainRoute":"requestedRefundKrw and refundKrw null; if Annex calculation is supported, separately label its reference nature even when fault and units are undisputed","paidVersusAgreed":"P_and_A_can_differ; do_not_stop_if_controlling_route_and_its_own_base_proved","appliesTo":"substantive_settlement_or_comparison_only; never_auto_attach_to_kca_eligibility","requestBasis":["verified_statutory_route","verified_valid_case_specific_contract","verified_bilateral_settlement","effective_case_specific_mediation"],"annexOnly":"F1,F2,F4,F5 and their alternatives, conditional figures, fractions and components -> annex_reference only; never authorize vendor deductions or a collection deadline","individualResolutionGate":"same parties, same transaction, amount and scope established; terms effective under applicable mandatory law; legal settlement additionally needs mutual concessions and agreed termination of dispute; mediation needs acceptance or statutory deemed acceptance by all parties (B67). A proposal, single signature of proponent, unrelated published decision or unknown acceptance is insufficient","reportedCase":"fixture-only published decisions or consultation -> reportedCaseAmountKrw only; never another user's entitlement or proof of actual receipt","incorporatedFormula":"Only where same-case valid agreement expressly incorporates the applicable Annex formula, inputs/trigger are proved and applicable mandatory protection preserved, use case_contract and compute. For F2 remedies with alternatives, require established monetary election; selection of equivalent facility is not a cash claim. If amount and formula conflict, withhold pending interpretation.","annexMethodGate":"B16(3): confirmed no different dispute-resolution intent -> ordinary Annex settlement/recommendation; unknown -> only expressly conditional benchmark; applicable different method -> no automatic Annex recommendation, resolve that method and any independent legal entitlement. An express contractual incorporation uses the contract gate.","laterResolution":"Check the time and scope of a verified binding settlement/effective mediation after the underlying transaction. Within its valid, documented scope use the resulting amount once, even if the earlier statute/benchmark produces a different amount; unresolved scope, validity or performance -> review. Distinguish a prior agreement subject to mandatory consumer protection from an effective post-dispute resolution.","educationOverlap":"For the same paid course compare substantiated L/E rights and any valid more favorable terms; never add original principals, duplicate dates or penalties. An unexercised alternative belongs in options only."}},"F0":{"title":"시설·이용자의 자격","summary":"별표 Ⅱ 체육시설업(체력단련장 등)과 그 시설이 판매한 PT는 품목 기준을 쓴다. 요가·필라테스업은 체육시설업에 포함되지 않아 계속거래 경로(C1~C4)를 따르고, 독립 강사·학원·회원제는 계약 구조를 확인한다.","locator":"별표 Ⅱ 체육시설업 비고·업종 / 고시 3①3","asOf":"2026-11-28","sources":["A","N","K2","K3","K4"],"citations":[{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"},{"id":"N","title":"공정위 고시 제2019-9호 제1~8조 및 부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","effectiveDate":"2019-11-19","verifiedOn":"2026-11-28"},{"id":"K2","title":"한국소비자원 분쟁조정 결정, 시작하지 않은 시설 PT","url":"https://www.kca.go.kr/odr/bj/br/osBjDecisionExamDetW.do?brdId=00000007&dataStts=Y&seq=1001600281","effectiveDate":null,"publicationDate":"2014-11-14","verifiedOn":"2026-11-27"},{"id":"K3","title":"한국소비자원 분쟁조정 결정, 요가 횟수권과 환불 제한","url":"https://www.kca.go.kr/odr/bj/br/osBjDecisionExamDetW.do?brdId=00000007&dataStts=Y&seq=1001115366","effectiveDate":null,"publicationDate":"2011-07-20","verifiedOn":"2026-11-27"},{"id":"K4","title":"한국소비자원 소비자시대, 필라테스 개인 레슨 중도해지 상담","url":"https://www.kca.go.kr/webzine/fileDownload?fileGubun=prewebzine&menuId=journal&systemFileName=20160601020643850.pdf&userFileName=41+%EB%AC%B4%EC%97%87%EC%9D%B4%EB%93%A0+%EB%AC%BC%EC%96%B4%EB%B3%B4%EC%84%B8%EC%9A%94.pdf","effectiveDate":null,"verifiedOn":"2026-11-27"}],"parameters":{"annex":["fitness_facility","facility_pt"],"continuousNotice":["fitness_facility","facility_pt_if_gym_contract","yoga","pilates"],"stop":["statutory_membership","unverified_provider","academy","mixed_unpriced"],"industryNote":"2025-14 별표 Ⅱ 참고에서 요가·필라테스업은 체육시설법상 체육시설업에 포함되지 않는다고 명시. 해당 신고시설과 계약한 강습인지 별도로 확인.","academyHandoff":"End fitness computation; verified academy or lifelong provider hands off to L0, mixed/unknown course or legal form awaits evidence."}},"F1":{"title":"계약·광고와 실제 시설·강습 불일치","summary":"시설이나 강습이 계약·광고와 다르다고 확인되면 결제한 이용료 전액을 환급 기준으로 하며 이용분·10%를 공제하지 않는다.","locator":"별표 Ⅱ 체육시설업 1","asOf":"2026-11-28","sources":["A"],"citations":[{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"}],"parameters":{"refundFactor":[1,1],"usedDeduction":false,"penalty":false,"recommendationOnly":"use_annexReferenceKrw_when_annex_is_only_established_basis","annexOnly":"P0 basis gate applies uniformly: only annexReferenceKrw (or conditional or fractional annex fields), never a requestable amount, deduction approval, or actual receipt"}},"F2":{"title":"고장·이전·휴업·정원 초과 등으로 정상 이용 곤란","summary":"고장·이전·휴업·정원 초과 등으로 정상 이용이 곤란하면 사업자 책임 산식(F4)에 따른 환급과 동급 시설 대체를 선택지로 함께 제시한다.","locator":"별표 Ⅱ 2, 체육시설법 22①4나","asOf":"2026-11-28","sources":["A","S","S1203","SR","ST"],"citations":[{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"},{"id":"S","title":"체육시설법 제22조 제1항 제4호","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032754577","effectiveDate":"2026-07-29","effectiveUntil":"2026-12-02","verifiedOn":"2026-11-28"},{"id":"S1203","title":"체육시설법 제22조 제1항 제4호, 법률 제21750호 판본","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286369","effectiveDate":"2026-12-03","verifiedOn":"2026-11-28"},{"id":"SR","title":"체육시설법 시행령 제21조의3","url":"https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lspttninfSeq=132032","effectiveDate":"2026-03-26","verifiedOn":"2026-11-28"},{"id":"ST","title":"같은 영 별표 3의2, 표 개정 2024-08-27","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=150387269&bylClsCd=110201","effectiveDate":"2026-03-26","locator":"별표 3의2 제1·2호 및 비고","verifiedOn":"2026-11-28"}],"parameters":{"options":["annex_reference_using_F4_or_independently_established_refund","equivalent_facility"],"exclusive":true,"need":"normal_use_impaired","annexOnly":"P0 basis gate applies uniformly: only annexReferenceKrw (or conditional or fractional annex fields), never a requestable amount, deduction approval, or actual receipt","election":"Even an elected cash alternative is a negotiation figure until an independent basis is established"}},"F3":{"title":"신체 피해","summary":"이용 중 신체 피해의 배상은 별도 쟁점이고 정액·비율이 없어 금액을 자동 산정하지 않는다.","locator":"별표 Ⅱ 3","asOf":"2026-11-28","sources":["A"],"citations":[{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"}],"parameters":{"status":"review","tariff":null}},"F4":{"title":"사업자 책임, 개시 전·후","summary":"사업자 책임: 개시 전 P + P/10, 개시 후 P − P×u/n + P/10. 가산의 분모는 전체 이용료다.","locator":"별표 Ⅱ 4, 별표 3의2 제2호","asOf":"2026-11-28","sources":["A","ST"],"citations":[{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"},{"id":"ST","title":"같은 영 별표 3의2, 표 개정 2024-08-27","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=150387269&bylClsCd=110201","effectiveDate":"2026-03-26","locator":"별표 3의2 제1·2호 및 비고","verifiedOn":"2026-11-28"}],"parameters":{"before":"P + P/10","afterPeriod":"P - P*u/n + P/10","afterSession":"P - P*u/n + P/10","annexOnly":"P0 basis gate applies uniformly: only annexReferenceKrw (or conditional or fractional annex fields), never a requestable amount, deduction approval, or actual receipt","sportsWhenF9":"Use mandatory ST when F9 proven, irrespective of numerically identical A formula"}},"F5":{"title":"소비자 사유, 개시 전·후","summary":"소비자 사유: 개시 전 P − P/10, 개시 후 P − P×u/n − P/10. F9가 성립하면 P/10은 법정 산식이고, 별표 Ⅱ만 근거일 때는 개별 채권이 아닌 비교액(annexReferenceKrw)으로만 보인다.","locator":"별표 Ⅱ 5, 별표 3의2 제1호","asOf":"2026-11-28","sources":["A","ST"],"citations":[{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"},{"id":"ST","title":"같은 영 별표 3의2, 표 개정 2024-08-27","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=150387269&bylClsCd=110201","effectiveDate":"2026-03-26","locator":"별표 3의2 제1·2호 및 비고","verifiedOn":"2026-11-28"}],"parameters":{"before":"P - P/10","afterPeriod":"P - P*u/n - P/10","afterSession":"P - P*u/n - P/10","annexOnly":"P0 basis gate applies uniformly: only annexReferenceKrw (or conditional or fractional annex fields), never a requestable amount, deduction approval, or actual receipt","sportsWhenF9":"P/10 is the statutory formula even without agreedPenaltyKrw"}},"F6":{"title":"실납부 이용료·시작·계약단위","summary":"P는 계약 시 낸 이용료(가입비 등 포함, 환급성 보증금 제외), n은 계약 총일수·총횟수, u는 경과일수·실제 이용횟수다. 기간권은 약정 첫날, 횟수권은 첫 실제 이용일에 개시한다.","locator":"별표 Ⅱ 2-1 비고, 별표 3의2 비고","asOf":"2026-11-28","sources":["A","ST"],"citations":[{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"},{"id":"ST","title":"같은 영 별표 3의2, 표 개정 2024-08-27","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=150387269&bylClsCd=110201","effectiveDate":"2026-03-26","locator":"별표 3의2 제1·2호 및 비고","verifiedOn":"2026-11-28"}],"parameters":{"base":"actually_paid_at_contract_including_ancillaries_less_refundable_deposit","periodStart":"first_contract_day","sessionStart":"first_use","usageNumerator":{"period":"elapsed_days","session":"completed_sessions"},"denominator":{"period":"contract_days","session":"contract_sessions"},"startDayDisputed":"show_used_units_0_and_1_if_both_plausible; do_not_infer_one_from_visits","penaltyBase":"full_P_before_proration_not_unused_P","outputBasis":"used cost and additions/deductions carry the same nature as their calculation; route-specific authority required to permit a vendor deduction"}},"F7":{"title":"사은품 귀책별 반환","summary":"소비자 사유면 미사용 사은품은 반납(포장 개봉은 미사용), 사용했고 품목·가격이 기재되면 가치 정산, 기재가 없으면 현 상태 반환이다. 사업자 귀책이면 별표상 반환 의무가 없고, 일률 감가로 공제하지 않는다.","locator":"별표 Ⅱ 2-2 사은품 / 고시 6","asOf":"2026-11-28","sources":["A","N"],"citations":[{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"},{"id":"N","title":"공정위 고시 제2019-9호 제1~8조 및 부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","effectiveDate":"2019-11-19","verifiedOn":"2026-11-28"}],"parameters":{"provider":"no_return_under_annex","consumer":{"unused":"return","inspectionOnly":"return_as_unused","usedDocumented":"same_kind_or_value_adjustment","undocumented":"as_is"},"autoDeduct":false}},"F8":{"title":"계약에 포함된 증정기간, 양도만 가능하다는 회신","summary":"계약서에 포함된 증정기간은 분모에 한 번만 넣는다. 업체의 \"양도만 가능\" 회신은 적용 가능한 해지권을 대체하지 못한다.","locator":"별표 Ⅱ 비고·계약기간, 방문판매법 31·52, 체육시설법 18/영19","asOf":"2026-11-28","sources":["A","N","D","K1","K3","SM","SM1203","SMR","SU","SU1203"],"citations":[{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"},{"id":"N","title":"공정위 고시 제2019-9호 제1~8조 및 부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","effectiveDate":"2019-11-19","verifiedOn":"2026-11-28"},{"id":"D","title":"방문판매법 제2조 제10호·제4조·제31~32조·제52조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261002&lsiSeq=290239","effectiveDate":"2026-10-02","verifiedOn":"2026-11-28"},{"id":"K1","title":"한국소비자원 소비자시대, 헬스 계약의 프로모션 기간·사업자 해지","url":"https://www.kca.go.kr/webzine/board/view?div=kca_2606&linkId=1023&menuId=MENU00307","effectiveDate":null,"publicationDate":"2026-06","verifiedOn":"2026-11-27"},{"id":"K3","title":"한국소비자원 분쟁조정 결정, 요가 횟수권과 환불 제한","url":"https://www.kca.go.kr/odr/bj/br/osBjDecisionExamDetW.do?brdId=00000007&dataStts=Y&seq=1001115366","effectiveDate":null,"publicationDate":"2011-07-20","verifiedOn":"2026-11-27"},{"id":"SM","title":"체육시설법 제18조, 제17조 제1항의 모집 회원","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1034180071","effectiveDate":"2026-07-29","effectiveUntil":"2026-12-02","verifiedOn":"2026-11-28"},{"id":"SM1203","title":"체육시설법 제18조, 법률 제21750호 판본","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286369","effectiveDate":"2026-12-03","verifiedOn":"2026-11-28"},{"id":"SMR","title":"체육시설법 시행령 제19조 제1호, 회원자격 양도","url":"https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1025190787","effectiveDate":"2026-03-26","verifiedOn":"2026-11-27"},{"id":"SU","title":"체육시설법 제27조, 영업양도 등 승계","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260729&lsiSeq=285605","effectiveDate":"2026-07-29","effectiveUntil":"2026-12-02","verifiedOn":"2026-11-28"},{"id":"SU1203","title":"체육시설법 제27조, 법률 제21750호 판본","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286369","effectiveDate":"2026-12-03","verifiedOn":"2026-11-28"}],"parameters":{"documentedBonus":"include_in_denominator_once","disputedBonus":"review","transferOnly":"does_not_override_applicable_termination","userSeeksTransfer":"review_contract_and_membership","bonusStartEnd":"use_contract_dates_and_documented_freeze_agreement; no_fixed_days_per_month","businessTransfer":"check_operator_succession_under_art27; not_a_consumer_transfer_fee"}},"F9":{"title":"일반이용자 반환사유·금액 약정이 없을 때 법정 반환기준","summary":"반환사유·금액을 따로 약정하지 않았고(확인된 false), 일반이용자가 본인 사정으로 실제 이용할 수 없게 되었거나(personalReasonPreventsUse) 사업자가 영업을 계속할 수 없는 경우, 그 사유 발생일(reasonOn)부터 3영업일 안에 F5·F4와 같은 산식으로 반환한다. 조건이 빠지면 F9 기한과 F9 금액을 보류하고 따로 입증된 권리나 비교액만 보인다. 무효·다툼 약정을 약정 부재로 바꾸지 않는다. 지연 시 연 15%.","locator":"체육시설법 22①4가·나, 영 21의3","asOf":"2026-11-28","sources":["S","S1203","SR","ST","MOVE","D"],"citations":[{"id":"S","title":"체육시설법 제22조 제1항 제4호","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1032754577","effectiveDate":"2026-07-29","effectiveUntil":"2026-12-02","verifiedOn":"2026-11-28"},{"id":"S1203","title":"체육시설법 제22조 제1항 제4호, 법률 제21750호 판본","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286369","effectiveDate":"2026-12-03","verifiedOn":"2026-11-28"},{"id":"SR","title":"체육시설법 시행령 제21조의3","url":"https://law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lspttninfSeq=132032","effectiveDate":"2026-03-26","verifiedOn":"2026-11-28"},{"id":"ST","title":"같은 영 별표 3의2, 표 개정 2024-08-27","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=150387269&bylClsCd=110201","effectiveDate":"2026-03-26","locator":"별표 3의2 제1·2호 및 비고","verifiedOn":"2026-11-28"},{"id":"MOVE","title":"법제처 찾기쉬운 생활법령정보, 이사로 시설 이용이 어려운 일반이용자","url":"https://easylaw.go.kr/CSP/EasyLawInfoR.laf?csmSeq=1453&easySeq=1528","effectiveDate":null,"publicationDate":"2026-09-15","verifiedOn":"2026-11-27"},{"id":"D","title":"방문판매법 제2조 제10호·제4조·제31~32조·제52조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261002&lsiSeq=290239","effectiveDate":"2026-10-02","verifiedOn":"2026-11-28"}],"parameters":{"required":["covered_operator","ordinary_user","no_agreement_on_reason_and_amount","user_cannot_use_or_operator_cannot_continue"],"deadlineBusinessDays":3,"anchor":"occurrence_of_reason","lateRateAnnual":[15,100],"primarySources":["S","S1203","SR","ST"],"articleVersionsByAsOf":["S","S1203"],"personalReasonExample":"MOVE","separateRefundTerms":{"confirmed_none":false,"present":true,"unknown_or_partial":null},"consumerGround":"personalReasonPreventsUse=true; fault=consumer by itself is insufficient","operatorGround":"operator_cannot_continue; normal_use_impaired_only_is_insufficient","onMissingCondition":"withhold_F9_deadline_and_F9_amount; keep_separately_proved_independent_entitlement_or_label_annex_comparator","onMissingOccurrenceDate":"withhold_date_ask_reasonOn","dateBasis":"reasonOn; never infer from draft, purchase or mere last visit","invalidOrDisputedAgreement":"do_not_convert_void_term_into_confirmed_absence; assess_severability_and_surviving_terms; separate_C_rules_if_established","requestBasis":"statutory_sports"}},"F10":{"title":"원 미만과 음수 결과","summary":"산식의 원 미만 처리 방식이 확인되지 않아 분수와 이웃한 두 원 단위를 표시한다. 이용분 원 미만 버림은 K1 재현에만 쓰고, 음수 결과를 소비자 채무로 바꾸지 않는다.","locator":"별표 Ⅱ 4·5, 별표 3의2 산식 및 KCA 산례","asOf":"2026-11-28","sources":["A","ST","K1"],"citations":[{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"},{"id":"ST","title":"같은 영 별표 3의2, 표 개정 2024-08-27","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=150387269&bylClsCd=110201","effectiveDate":"2026-03-26","locator":"별표 3의2 제1·2호 및 비고","verifiedOn":"2026-11-28"},{"id":"K1","title":"한국소비자원 소비자시대, 헬스 계약의 프로모션 기간·사업자 해지","url":"https://www.kca.go.kr/webzine/board/view?div=kca_2606&linkId=1023&menuId=MENU00307","effectiveDate":null,"publicationDate":"2026-06","verifiedOn":"2026-11-27"}],"parameters":{"default":"retain_rational_and_integer_bracket","precedentOnly":{"source":"K1","floor":"used_amount_only"},"negative":"review_no_consumer_debt","floorOrCeilIsPresentationOnly":true,"output":"Annex only: annexReferenceExact, annexReferenceBracketKrw; independent authority: refundExact, integerBracketKrw; integer field stays null when unresolved fraction"}},"C1":{"title":"계속거래 및 임의해지 범위","summary":"1개월 이상 계속 공급되고 환급 제한이나 위약금 약정이 있는 계속거래는 계약기간 중 해지할 수 있다. 학원법 적용 사건과 법정 청약철회가 성립한 경우는 제외한다.","locator":"법 2.10·31·52, 영 40, 고시 3·부칙","asOf":"2026-11-28","sources":["D","DR","N"],"citations":[{"id":"D","title":"방문판매법 제2조 제10호·제4조·제31~32조·제52조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261002&lsiSeq=290239","effectiveDate":"2026-10-02","verifiedOn":"2026-11-28"},{"id":"DR","title":"방문판매법 시행령 제40조","url":"https://law.go.kr/lsLinkCommonInfo.do?lspttninfSeq=58606","effectiveDate":"2026-11-24","verifiedOn":"2026-11-27"},{"id":"N","title":"공정위 고시 제2019-9호 제1~8조 및 부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","effectiveDate":"2019-11-19","verifiedOn":"2026-11-28"}],"parameters":{"minCalendarMonths":1,"requiresRefundRestrictionOrPenalty":true,"noticeContractFrom":"2019-11-19","excluded":["academy_rule_applies","valid_statutory_withdrawal"],"specialOrderException":["individual_order","irreparable_serious_loss","advance_separate_notice","written_consent"],"academyHandoff":"2019-9 article 3(1) proviso excludes contracts to which academy decree art18 applies; assess education rights via L0. A lifelong provider is a separate legal category."}},"C2":{"title":"위약금 상한과 반환원금","summary":"계속거래 위약금 상한은 총계약대금 A(보증금 제외)의 1/10이며 공급분 공제 전 전체 A가 기준이다. 상한은 공제액이 아니다: 위약금은 약정액(0원 포함)이나 유효한 사후 합의로 확인된 금액만 공제하고, 근거가 없으면 인정 공제와 환급액을 null로 둔다. 사업자 귀책이면 위약금을 공제하지 않는다.","locator":"법 32①③④, 고시 2.1·2.2·3·4, 2025-14 별표 Ⅱ 인쇄 102쪽 참고(19-9호 표 재수록)","asOf":"2026-11-28","sources":["D","N","A","T731"],"citations":[{"id":"D","title":"방문판매법 제2조 제10호·제4조·제31~32조·제52조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261002&lsiSeq=290239","effectiveDate":"2026-10-02","verifiedOn":"2026-11-28"},{"id":"N","title":"공정위 고시 제2019-9호 제1~8조 및 부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","effectiveDate":"2019-11-19","verifiedOn":"2026-11-28"},{"id":"A","title":"공정위 고시 제2025-14호 별표 Ⅱ, 인쇄 101~102쪽(④체육시설업 등 2-1·2-2)","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 101~102쪽, 102쪽 참고란 고시 19-9호 업종별 표 포함","verifiedOn":"2026-11-28"},{"id":"T731","title":"민법 제731·732조, 당사자의 화해","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-28"}],"parameters":{"base":"agreed_total_excluding_deposit","penaltyCap":[1,10],"charge":"supported_penalty_at_most_cap","providerDefault":"no_consumer_penalty_under_art4","sellerProves":"disputed_performance","percentageSource":"A","definitionAndCeilingEffectSource":"N","penaltyBase":"full_agreed_total_before_supply_deduction","unsupportedPenalty":{"consumerDeductionKrw":null,"refundKrw":null,"penaltyCeilingKrw":"A/10_if_known"},"assessedCharge":"confirmed_charge_or_valid_zero; cap_never_creates_automatic_charge","lossLimit":"a_charge_under_the_cap_may_still_be_excessive_under_D32_1","permittedSources":["N","A","D","T731"],"supportedPenaltyInput":"agreedPenaltyKrw (including explicit zero) or supportedPenaltyKrw with verified valid settlement; no double charge; conflicting bases -> review; bare penaltyClaimKrw does not establish amount"}},"C3":{"title":"도달 시점까지 공급한 약정 단위","summary":"환급액 = 실납부액 − 해지 도달 시점까지 공급한 약정 단위 대금 − 인정된 부가상품가 − 인정 위약금 + 반환가치. 사후 정상가로 다시 계산하지 않고, 단위 다툼은 사업자가 입증한다.","locator":"고시 2.3~4·5①, 법 32①③","asOf":"2026-11-28","sources":["D","N","K4"],"citations":[{"id":"D","title":"방문판매법 제2조 제10호·제4조·제31~32조·제52조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261002&lsiSeq=290239","effectiveDate":"2026-10-02","verifiedOn":"2026-11-28"},{"id":"N","title":"공정위 고시 제2019-9호 제1~8조 및 부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","effectiveDate":"2019-11-19","verifiedOn":"2026-11-28"},{"id":"K4","title":"한국소비자원 소비자시대, 필라테스 개인 레슨 중도해지 상담","url":"https://www.kca.go.kr/webzine/fileDownload?fileGubun=prewebzine&menuId=journal&systemFileName=20160601020643850.pdf&userFileName=41+%EB%AC%B4%EC%97%87%EC%9D%B4%EB%93%A0+%EB%AC%BC%EC%96%B4%EB%B3%B4%EC%84%B8%EC%9A%94.pdf","effectiveDate":null,"verifiedOn":"2026-11-27"}],"parameters":{"terminationCutoff":"seller_received","unit":["month","day","session","hour"],"dueAndAvailable":"may_count_when_proved","sellerProves":"disputed_unit","refund":"paid - supplied_unit_amount - supported_accessory_value - allowed_penalty + returned_value_credit","precondition":"documented_unit_price_or_supported_allocation; do_not_reprice_unilaterally"}},"C4":{"title":"보증금·부가상품·환급 지연","summary":"보증금은 별도 약정이 없으면 전액 환급한다. 부가상품은 가격 고지와 서면 동의가 있어야 공제하고 반환 물품 가치는 한 번만 반영하며, 그 가감분만 반환물 수령일부터 3영업일 안에 정산한다. 일반 차액의 지연배상은 따로 확인된 이행기와 3영업일 이상 지연이 있을 때 지연일수 전체에 연 15%를 적용한다.","locator":"법 32②③, 영 41, 시행규칙 22, 고시 5②·6","asOf":"2026-11-28","sources":["D","DR41","DM","N","DR13"],"citations":[{"id":"D","title":"방문판매법 제2조 제10호·제4조·제31~32조·제52조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261002&lsiSeq=290239","effectiveDate":"2026-10-02","verifiedOn":"2026-11-28"},{"id":"DR41","title":"방문판매법 시행령 제41조","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lspttninfSeq=58607","effectiveDate":"2026-11-24","verifiedOn":"2026-11-27"},{"id":"DM","title":"방문판매법 시행규칙 제22조","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lspttninfSeq=58671","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"},{"id":"N","title":"공정위 고시 제2019-9호 제1~8조 및 부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","effectiveDate":"2019-11-19","verifiedOn":"2026-11-28"},{"id":"DR13","title":"방문판매법 시행령 제13조, 법 제9조 제2항 정의와 연결","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261124&lsiSeq=291995","effectiveDate":"2026-11-24","verifiedOn":"2026-11-27"}],"parameters":{"deposit":"return_in_full_unless_other_agreement","returnedAccessory":"credit_once","returnedGoodsCreditBusinessDays":3,"creditAnchor":"returned_goods_received","delayThresholdBusinessDays":3,"annualInterest":[15,100],"returnedGoodsResult":"returnedGoodsAdjustmentDueOn for adjustment alone","generalRefundDueOn":"require_independent_due_basis; no automatic_termination_plus_3","accessoryAudit":"when evidence missing -> null; if proved use evidenced charge less returned credit once or record a distinct credit once","generalDelay":"only if art32_3 applies; 3 business days of established delay triggers actual delay days, not a universal due date","generalDelayFormula":"if proved due and at least 3 business days late: unpaid difference × 0.15 × all calendar days late / supported annual denominator; fractional amount -> interval, unknown due/causation -> null"}},"H1":{"title":"직접·간접 할부 정의 및 적용제외","summary":"2개월 이상의 기간에 걸쳐 3회 이상 나누어 내고 완납 전에 공급받기로 한 계약이 할부계약이다. 간접할부(신용카드 포함)는 그 구매대금에 신용을 제공한 약정이 거래 자료로 확인돼야 하고, 일시불 후 카드사 분할전환만 확인되면 제외한다. 상행위 목적은 소비자와 같은 지위·조건이 배제될 때만 제외하고, 불명확한 서면은 소비자에게 불리하게 해석하지 않으며, 제16조에 반하는 불리한 특약은 무효다.","locator":"법 2.1·2.5~6·3.1 단서·5·6④·43, 영 2.2·4·11","asOf":"2026-11-28","sources":["H","HR"],"citations":[{"id":"H","title":"할부거래법 제2·3·5·6·16·43조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260908&lsiSeq=289407","effectiveDate":"2026-09-08","verifiedOn":"2026-11-28"},{"id":"HR","title":"할부거래법 시행령 제2·4·11조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260701&lsiSeq=287001","effectiveDate":"2026-07-01","verifiedOn":"2026-11-27"}],"parameters":{"minCalendarMonths":2,"minPayments":3,"supplyBeforeFullPayment":true,"indirectCreditRequirement":"credit_provider_by_agreements_with_consumer_and_installment_seller_supplies_credit_toward_this_purchase_price","cardAndOtherIndirectSameEvidenceGate":true,"channelAloneProvesArrangement":false,"qualifyingEvidence":["verified_full_statutory_facts","matched_original_installment_records","issuer_confirms_purchase_credit"],"issuerOnlyConversionWhenProven":"ineligible_for_creditor_defense_on_this_sale","unknownOrConflict":"review_no_definitive_ceiling","direct":"no_credit_provider_test","thresholdSource":"H2","businessPurpose":"exclude_only_when_consumer_equivalent_position_and_identical_terms_ruled_out; otherwise_review","contractInterpretation":"art6_4_missing_or_uncertain_art6_1_terms_and_no_special_agreement_cannot_be_interpreted_against_consumer","adverseWaiver":"art43_unfavorable_agreement_violating_art16_ineffective; still_check_art16_facts"}},"H2":{"title":"채권자 유형별 할부가격 경계","summary":"카드사에 대항하는 간접할부는 할부가격(계약금 + 전체 할부금)이 신용카드 200,000원 이상, 그 밖의 간접할부 100,000원 이상이어야 한다. 직접할부에는 금액 문턱이 없다.","locator":"법 16①②, 영 11","asOf":"2026-11-28","sources":["H","HR"],"citations":[{"id":"H","title":"할부거래법 제2·3·5·6·16·43조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260908&lsiSeq=289407","effectiveDate":"2026-09-08","verifiedOn":"2026-11-28"},{"id":"HR","title":"할부거래법 시행령 제2·4·11조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260701&lsiSeq=287001","effectiveDate":"2026-07-01","verifiedOn":"2026-11-27"}],"parameters":{"installmentPrice":"deposit_plus_all_installments","thresholdKrw":{"credit_card":200000,"other_indirect":100000,"direct":null},"comparison":"inclusive"}},"H3":{"title":"항변 사유","summary":"항변 사유는 계약 불성립·무효, 취소·해제·해지, 약정 시기까지 미공급, 하자담보 불이행, 목적 달성 불가 채무불이행, 다른 법률에 따른 정당한 청약철회다.","locator":"법 16①1~6","asOf":"2026-11-28","sources":["H"],"citations":[{"id":"H","title":"할부거래법 제2·3·5·6·16·43조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260908&lsiSeq=289407","effectiveDate":"2026-09-08","verifiedOn":"2026-11-28"}],"parameters":{"any":["not_formed_or_void","cancelled_rescinded_or_terminated","supply_missing_by_due_date","warranty_not_performed","default_defeats_purpose","valid_statutory_withdrawal"]}},"H4":{"title":"거절 시점의 미지급 잔여할부금, 서면 발송","summary":"할부거래업자(가맹점)에 대한 서면 항변은 발송한 날 효력이 생긴다. 신용제공자(카드사)에게는 지급거절 의사를 통지한 뒤 거절하며, 발송일을 카드사에 대한 효력·출금 차단일로 보지 않는다. 상한은 거절 당시 남은 할부금 합계이고 현금 환급이 아니다.","locator":"법 16①~④·43, 민법 111①","asOf":"2026-11-28","sources":["H","T111"],"citations":[{"id":"H","title":"할부거래법 제2·3·5·6·16·43조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260908&lsiSeq=289407","effectiveDate":"2026-09-08","verifiedOn":"2026-11-28"},{"id":"T111","title":"민법 제111조 제1항, 상대방 있는 의사표시의 도달","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"}],"parameters":{"amount":"sum_unpaid_installments_at_refusal","cashRecovery":false,"requiresNoticeToCreditor":true,"writtenDispatch":"art16_4_refers_to_paragraph1","neverAutoDebitStop":true,"scheduleReconciliation":"upfront_paid + sum(paid_installments) + sum(unpaid_installments) = installment_price_before_adjustments; require reconciled ledger for credits or reversals","merchantWrittenEffect":"merchant_under_paragraph1_dispatch","creditorNotice":"paragraph2_notice_before_refusal; no_automatic_dispatch_effect_or_debit_stop; obtain_receipt_or_equivalent_evidence","dispatchOn":"proof_of_sending_only","output":"defenseCeilingKrw only; cashRefundFromDefenseKrw=0 is a rule property, not actualReceivedKrw"}},"H5":{"title":"서면 수령 이후 확인·거절 통지 및 불이익 금지","summary":"서면을 받은 가맹점은 5영업일, 카드사는 7영업일 안에 불수용 사유를 서면으로 알려야 한다. 수신인별 수령일·기한·회신 결과를 따로 보며, 기한 안에 유효한 통지가 없었다는 사실이 확인되면 수용한 것으로 본다. 우편함만 비었거나 송달이 다투어지면 보류하고, 법정 우편 유예일은 더하지 않는다.","locator":"법 16⑤~⑦","asOf":"2026-11-28","sources":["H","T111","J111"],"citations":[{"id":"H","title":"할부거래법 제2·3·5·6·16·43조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260908&lsiSeq=289407","effectiveDate":"2026-09-08","verifiedOn":"2026-11-28"},{"id":"T111","title":"민법 제111조 제1항, 상대방 있는 의사표시의 도달","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"},{"id":"J111","title":"대법원 2008다19973, 민법상 의사표시 도달의 의미","url":"https://law.go.kr/LSW/precInfoP.do?evtNo=2008%EB%8B%A419973","effectiveDate":null,"publicationDate":"2008-06-12","verifiedOn":"2026-11-27","use":"civil_arrival_principle_only_not_a_card_defense_holding"}],"parameters":{"from":"recipient_received_written_objection","refusalBusinessDays":{"merchant":5,"credit_provider":7},"ifNoStatutoryResponse":"deemed_acceptance_when_evidence_complete","adverseTreatmentWhileDisputed":false,"receiptInputs":{"merchant":"merchantReceivedOn","credit_provider":"creditorReceivedOn","legacyReceivedOn":"single_named_recipient_only"},"ifBoth":"calculate_each_independently; missing_receipt_null_for_that_party; no_global_deemed_status_from_one_party","fixedPostalGraceDays":null,"postalAssessment":"no_statutory_postal_grace_or_seller_dispatch_exception; pending_or_conflicting_service_evidence_requires_review","silenceEvidence":"actual absence of qualifying notice by that party's deadline; an empty inbox or posting date alone cannot decide","legacyRefusalNoticeDueOn":"single_named_recipient_alias; null_for_both","legacyEvidence":"both legacy flags may establish absence only for the sole named recipient with complete records, verifiedNoRefusal and responseCheckedThrough past deadline; unresolved delivery overrides","deemedAcceptanceGate":"recipient written receipt + elapsed full 5/7 business day window + proved absence of qualifying notice through deadline; no additional fixed postal days","receiptEvidenceMeaning":"civil arrival is the objective ability to know; a later personal opening date need not delay receipt; evidence disputes require review"}},"E1":{"title":"일반 철회 기산일·연장 약정","summary":"계약서면을 받은 날(공급이 늦으면 공급일)부터 7일이며 마지막 날을 포함한다. 서면 미수령·주소 누락·주소 변경은 주소를 알았거나 알 수 있었던 날부터, 방해가 있었으면 방해 종료일부터 7일이다. 서면 수령 여부가 미확인이면 기한을 내지 않고, 수령만 확인되면 공급일 기준 조건부 하한만 표시한다. 철회 당시 미배송이면 주소일만으로 만료시키지 않고, 주소 기산이 공급과 충돌하거나 실제 안 날만 있으면 검토로 남긴다.","locator":"법 17①1~3","asOf":"2026-11-28","sources":["E","T1","T2","E13","ER","I2"],"citations":[{"id":"E","title":"전자상거래법 제17조","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027063337","effectiveDate":"2026-07-21","verifiedOn":"2026-11-27"},{"id":"T1","title":"민법 제157조, 초일","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1019421805","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"},{"id":"T2","title":"민법 제159~161조, 말일·역산·휴일","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031678511","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"},{"id":"E13","title":"전자상거래법 제13조 제2항, 서면 교부","url":"https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1024961369","effectiveDate":"2026-07-21","verifiedOn":"2026-11-27"},{"id":"ER","title":"전자상거래법 제18조","url":"https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1021872753","effectiveDate":"2026-07-21","verifiedOn":"2026-11-28"},{"id":"I2","title":"법제처 20-0108, 두 인지 기산점","url":"https://law.go.kr/LSW/expcInfoP.do?expcSeq=326503","effectiveDate":null,"publicationDate":"2020-05-28","verifiedOn":"2026-11-27"}],"parameters":{"calendarDays":7,"anchor":"later_document_or_supply_start","addressException":"known_or_could_know_address","addressTriggers":["no_contract_document","document_missing_seller_address","changed_address_or_similar_blocked_normal_window"],"obstruction":"prohibited_obstruction_ended","longerAgreement":true,"notYetSupplied":"assess_at_effective_notice_or_as_of; open_subject_to_restrictions; if_supply_disputed_review_never_expired_from_address_alone","normalRouteKnown":"complete_section13_2_document_received_and_supply_known","knownOrderWithoutDocumentDate":"document_no_later_than_supply -> use_supply_anchor","receiptKnownDateUnknown":"only_when_ordinary_route_confirmed_allow_separately_labelled_supply_based_lower_bound","lowerBoundAfterDispatch":"dispatch_after_lower_bound_is_not_expiry; final_deadline_null","lowerBoundWithinDispatch":"can_confirm_timeliness_only_if_other_eligibility_and_actual_dispatch_confirmed","nonreceiptOrMissingAddress":"art17_1_2_address_known_or_could_know","documentReceiptUnknown":"review_both_routes_no_general_supply_lower_bound","specialCases":"resolve_qualified_obstruction_longer_agreement_and_mismatch_independently","omittedDocumentStatus":"unknown","supplyAsOf":"compare_supply_to_effective_notice_or_assessment_day; later_actual_delivery_is_still_unsupplied_at_notice","beforeDelivery":"no_expired_from_address_age; exercise_available_subject_to_other_conditions; deadline_null","conflictingAddressWindow":"if_address_window_would_end_before_supply_or_shortcut_plausible_protection_after_later_delivery_review; no_universal_max_formula","addressCouldKnow":"check_actual_and_reasonably_possible; actual_alone_is_at_most_an_upper_bound_unless_no_earlier_opportunity_confirmed","interpretationI2":"art17_3_only_analogical_for_address"}},"E2":{"title":"소비자 책임 훼손·가치 감소·복제·용역 개시 등","summary":"소비자 책임 훼손, 사용에 따른 현저한 가치 감소, 시간 경과, 복제 가능 상품의 포장 훼손, 용역·디지털 제공 개시는 철회를 제한하지만, 제2~5호는 판매자의 명확한 표시·시험 사용 등 조치가 있어야 한다.","locator":"법 17②1~5 및 ⑥","asOf":"2026-11-28","sources":["E"],"citations":[{"id":"E","title":"전자상거래법 제17조","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027063337","effectiveDate":"2026-07-21","verifiedOn":"2026-11-27"}],"parameters":{"grounds":["consumer_damage_except_inspection","substantial_use_loss","time_and_resale_loss","copyable_package_broken","service_or_digital_started"],"safeguardRequiredFor":[2,3,4,5],"divisibleUnstarted":"still_withdrawable"}},"E3":{"title":"주문제작의 누적 요건, 디지털 특별조치","summary":"주문제작은 개별 생산·회복 불가한 중대한 피해·사전 별도 고지·서면 동의를 모두 갖춰야 철회를 막는다. 제작 전인데 중대한 손실을 주장하면 구체적 증빙을 확인하며 자동으로 배제하거나 허용하지 않는다. 디지털콘텐츠는 제한 표시와 시험 사용 등 두 조치가 모두 필요하다.","locator":"법 17②6·⑥, 영 21·21의2","asOf":"2026-11-28","sources":["E","ED","E15","K5"],"citations":[{"id":"E","title":"전자상거래법 제17조","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027063337","effectiveDate":"2026-07-21","verifiedOn":"2026-11-27"},{"id":"ED","title":"전자상거래법 시행령 제21~24조(가지조문 포함)","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260721&lsiSeq=288143","effectiveDate":"2026-07-21","verifiedOn":"2026-11-28"},{"id":"E15","title":"전자상거래법 제15조 제1항, 재화 등의 공급 조치","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031806207","effectiveDate":"2026-07-21","verifiedOn":"2026-11-27"},{"id":"K5","title":"한국소비자원 조정, 제작 전 취소한 주문 상품","url":"https://www.kca.go.kr/odr/bj/br/osBjDecisionExamDetW.do?brdId=00000007&dataStts=Y&seq=1003938970","effectiveDate":null,"publicationDate":"2025-10-27","verifiedOn":"2026-11-27"}],"parameters":{"customAll":["individual_or_similar","irreparable_serious_loss","advance_separate_notice","written_consent"],"digitalAll":["clear_notice","trial_or_permitted_information_if_impracticable"],"customBeforeProduction":"if_no_production_but_serious_loss_asserted_require_specific_evidence; do_not_auto_exclude_or_auto_allow","supplyDuty":"art15_1_supply_measures_in_7_days_or_3_business_days_from_prepayment_unless_separate_supply_time_agreed; not_a_withdrawal_deadline"}},"E4":{"title":"표시·광고·계약 불일치 이중 기한","summary":"표시·광고·계약과 다르면 공급일부터 3개월, 불일치를 알았거나 알 수 있었던 날부터 30일 중 먼저 끝나는 날까지 철회할 수 있다.","locator":"법 17③, 법제처 19-0300·20-0108","asOf":"2026-11-28","sources":["E","I1","I2","T1","T2"],"citations":[{"id":"E","title":"전자상거래법 제17조","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027063337","effectiveDate":"2026-07-21","verifiedOn":"2026-11-27"},{"id":"I1","title":"법제처 19-0300, 불일치를 알거나 알 수 있던 날의 의미","url":"https://law.go.kr/LSW/expcInfoP.do?expcSeq=329951","effectiveDate":null,"publicationDate":"2019-08-30","verifiedOn":"2026-11-27"},{"id":"I2","title":"법제처 20-0108, 두 인지 기산점","url":"https://law.go.kr/LSW/expcInfoP.do?expcSeq=326503","effectiveDate":null,"publicationDate":"2020-05-28","verifiedOn":"2026-11-27"},{"id":"T1","title":"민법 제157조, 초일","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1019421805","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"},{"id":"T2","title":"민법 제159~161조, 말일·역산·휴일","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031678511","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"}],"parameters":{"supplyLimitCalendarMonths":3,"knowledgeLimitCalendarDays":30,"knowledge":"earlier_actual_or_reasonably_possible","apply":"earliest_adjusted_deadline_inclusive","overrides":"art17_1_and_2"}},"E5":{"title":"서면 발송 및 판매자 입증 사항","summary":"서면 철회는 발송한 날 효력이 생긴다. 훼손 책임·계약 성립·공급 사실과 시기에 다툼이 있으면 판매자가 증명한다.","locator":"법 17④⑤","asOf":"2026-11-28","sources":["E"],"citations":[{"id":"E","title":"전자상거래법 제17조","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027063337","effectiveDate":"2026-07-21","verifiedOn":"2026-11-27"}],"parameters":{"writtenEffect":"dispatch_date","sellerProvesWhenDisputed":["consumer_fault_for_damage","contract_formation_and_time","supply_and_time"],"draftIsNotDispatch":true}},"E6":{"title":"반환·3영업일·지연배상","summary":"실물은 판매자가 반품을 받은 날, 용역·디지털·미공급은 철회한 날부터 3영업일 안에 환급한다. 카드 등 결제업자 경로에서는 이 날을 소비자 계좌 입금일로 약속하지 않는다. 지연배상(연 15%)은 실제 받거나 청구된 원금과 지연이 있을 때만 계산한다.","locator":"법 18①②, 영 21의3","asOf":"2026-11-28","sources":["ER","ED","T1","T2"],"citations":[{"id":"ER","title":"전자상거래법 제18조","url":"https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1021872753","effectiveDate":"2026-07-21","verifiedOn":"2026-11-28"},{"id":"ED","title":"전자상거래법 시행령 제21~24조(가지조문 포함)","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260721&lsiSeq=288143","effectiveDate":"2026-07-21","verifiedOn":"2026-11-28"},{"id":"T1","title":"민법 제157조, 초일","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1019421805","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"},{"id":"T2","title":"민법 제159~161조, 말일·역산·휴일","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031678511","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"}],"parameters":{"deadlineBusinessDays":3,"anchors":{"physical_supplied":"seller_received_return","service_or_digital":"effective_withdrawal","unsupplied":"effective_withdrawal"},"annualInterest":[15,100],"lateDays":"calendar_days_after_due_through_payment","refundDueOn":"seller_already_received_price_art18_2_statutory_benchmark; on_processor_route_never_promise_personal_cash_posting_on_date","interest":"actual_received_or_charged_principal_and_delay_required; never_create_cash_interest_on_unbilled_authorization","paymentMethodUnknown":"show_general_rule; withhold_payment_channel_actions_and_interest_if_material","settledBaseField":"receivedPriceRefundKrw: part of this withdrawal price already received by the seller, independently from gross requestedRefundKrw; no article18_2 cash deadline or interest on unreceived authorization"}},"E7":{"title":"반송비·위약금·일부 소비 비용","summary":"단순 철회의 반환 비용은 소비자, 불일치 철회는 판매자가 부담한다. 판매자는 위약금·손해배상을 청구할 수 없다. 일부 소비 비용은 두 철회 모두에서 시행령 제24조 범주의 입증된 청구로만 따로 표시하고, 상계가 확인되기 전에는 환급 원금에서 빼지 않는다. 최초 배송료는 근거가 없다고 확인될 때만 0원이다.","locator":"법 18⑧~⑩, 영 24","asOf":"2026-11-28","sources":["ER","ED"],"citations":[{"id":"ER","title":"전자상거래법 제18조","url":"https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1021872753","effectiveDate":"2026-07-21","verifiedOn":"2026-11-28"},{"id":"ED","title":"전자상거래법 시행령 제21~24조(가지조문 포함)","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260721&lsiSeq=288143","effectiveDate":"2026-07-21","verifiedOn":"2026-11-28"}],"parameters":{"returnShipping":{"ordinary":"consumer","mismatch":"seller"},"withdrawalPenalty":0,"partialCost":"proved_consumable_part_cost_or_consumed_divisible_units_only","forwardShipping":"unknown_terms_or_amount -> audit_allowed_null; evidence of no basis -> 0; distinguish return freight","partialCostRoutes":["ordinary","mismatch"],"partialCostTreatment":"separate proved vendor claim; gross refund stays until settlement/setoff supported; no double counting","partialCostKinds":["devalued_consumable_component_cost","consumed_identical_divisible_units_supply_cost"]}},"E8":{"title":"결제취소·상계·연대책임","summary":"카드 등 결제수단이면 판매자는 정산 전이면 즉시 청구 정지·취소를 요청하고, 정산 후면 결제업자에게 환급하고 소비자에게 알린다. 판매자 지연으로 소비자가 실제 결제했으면 그 금액·기간에 제5항 지연배상을 계산하되 같은 원금·기간의 이자를 두 번 세지 않는다.","locator":"법 18③~⑦·⑪, 영 22·23","asOf":"2026-11-28","sources":["ER","ED"],"citations":[{"id":"ER","title":"전자상거래법 제18조","url":"https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1021872753","effectiveDate":"2026-07-21","verifiedOn":"2026-11-28"},{"id":"ED","title":"전자상거래법 시행령 제21~24조(가지조문 포함)","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260721&lsiSeq=288143","effectiveDate":"2026-07-21","verifiedOn":"2026-11-28"}],"parameters":{"seller":"immediate_suspend_or_cancel_request_or_return_to_processor","processor":"refund_or_take_refund_measures","conditionalSetoff":true,"jointObligationsParagraphs":[1,7],"processorWhen":"credit_card or noncash_method_meeting_decree22_equivalence","sellerNotSettled":"immediate_request_stop_or_cancel","sellerSettled":"immediate_refund_to_processor_and_notify_consumer","processorAfterRefund":"immediate_refund_or_take_refund_measures","specialDelay":"art18_5_when_seller_received_processor_funds_and_delayed_return_caused_actual_consumer_payment; require_amount_and_delay_period","noDoubleRecovery":"no_duplicate_principal_or_interest_for_same_amount_and_period","processorInterestFormula":"proved actual principal charged because of seller delay × 0.15 × proved delay days / supported year basis; no single amount when dates or causation disputed","gross":"requestedRefundKrw is original transaction amount covered by valid withdrawal, including unbilled cancellation; refundKrw aliases this gross only","cancellationRequestedKrw":"art18_3 main clause request to processor only: covered authorized unsettled part; settled part goes back to processor instead; no second consumer cash repayment","evidence":"art18_3 notification, processor measures under art18_4, a merchant offer or card objection acceptance do not themselves prove the consumer recovered paid funds","split":"For the same covered transaction, confirmed partial settlement -> §18(3) main clause on unsettled authorized portion and proviso on seller-received portion. Both add to gross only if disjoint & fully reconciled; unknown allocation can leave verified gross intact but split, actions, due or interest null/review as material."}},"K0":{"title":"소비자원 사건 접수 경로","summary":"먼저 1372 상담(국번 없이 1372, 통화료 발신자 부담)을 거치고 미해결이면 피해구제를 신청한다. 온라인 신청은 상담 후 피해구제 절차를 안내받은 사건이 대상이고, 2026-03-01부터 일시적으로 등록 후 순차 접수하는 대기제를 운영한다(등록은 기관 접수 확인이 아님). 웹 안내의 제외 사유와 법정 처리중지(기본법 제55조 제4항 부적합 중지, 제59조 소송 중지)를 구분하며, 기관의 중지는 통지가 확인될 때만 표시한다.","locator":"기본법 35②·55①~④·59, 영 28·43, 기관 접수 안내","asOf":"2026-11-28","sources":["K","KP","ccn1372","KCONTACT","KWAIT","KONLINE","B55","BR43"],"citations":[{"id":"K","title":"한국소비자원 피해구제 요건 및 양식","url":"https://www.kca.go.kr/odr/pg/ma/pgProcssInfo1.do","effectiveDate":null,"verifiedOn":"2026-11-27"},{"id":"KP","title":"한국소비자원 피해구제 절차 안내","url":"https://www.kca.go.kr/odr/pg/ma/pgProcssInfo.do","effectiveDate":null,"verifiedOn":"2026-11-27"},{"id":"ccn1372","title":"1372소비자상담센터 공식 홈페이지","url":"https://www.ccn.go.kr/index.ccn","effectiveDate":null,"verifiedOn":"2026-11-27"},{"id":"KCONTACT","title":"한국소비자원 상담신청 방법, 1372 번호·주소·상담 시간","url":"https://www.kca.go.kr/odr/pg/ma/cnsutInfo1.do","effectiveDate":null,"verifiedOn":"2026-11-27"},{"id":"KWAIT","title":"한국소비자원 온라인 피해구제 신청, 대기제 운영 공지 및 상담 안내 요건","url":"https://www.kca.go.kr/odr/pg/pr/aiCnSutList.do","effectiveDate":null,"verifiedOn":"2026-11-27"},{"id":"KONLINE","title":"한국소비자원 피해구제 접수방법, 온라인 신청 안내","url":"https://www.kca.go.kr/odr/pg/ma/pgProcssInfo2.do","effectiveDate":null,"verifiedOn":"2026-11-27"},{"id":"B55","title":"소비자기본법 제35조 제2항·제55조·제59조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260911&lsiSeq=283837","effectiveDate":"2026-09-11","verifiedOn":"2026-11-28"},{"id":"BR43","title":"소비자기본법 시행령 제28·43조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261110&lsiSeq=291763","effectiveDate":"2026-11-10","verifiedOn":"2026-11-28"}],"parameters":{"exclusionAny":["unreachable_or_unlocatable_due_to_insolvency_closure_etc","claim_cannot_be_substantiated","not_consumer_vs_business","state_or_local_government_supply","equivalent_adr_pending_or_completed","lawsuit_pending"],"priorConsultation":true,"preserveIndependentCardCheck":true,"routing":{"incompleteProof":"request_available_evidence","provedExclusion":"no_kca_application_pack","noneAndNotConsulted":"consult_first","noneAfterUnresolvedConsultation":"may_apply","ambiguous":"review"},"contactSource":"ccn1372","phone":"1372","callCost":"caller_pays","onlineFiling":{"requiresConsultationAndGuidance":true,"publishedWindowMonths":6,"unverifiedCaseWindow":"verify_window_no_personal_expiry_prediction","sources":["KWAIT","KONLINE"]},"temporaryQueue":{"since":"2026-03-01","lastVerifiedOn":"2026-11-27","source":"KWAIT","notice":"temporary_registration_then_sequential_intake","estimatedWait":null,"registrationIsAgencyReceipt":false,"applicability":"dated_informational_notice_for_online_route; recheck_if_current_status_needed"},"applicationBasis":"art55_1_consumer_application; art55_2_and_3_referrals; decree43_written_unless_urgent_or_unavoidable","agencyDiscretion":"art55_4_agency_may_suspend_if_unsuitable_after_receipt_and_must_notify_reason; no_inferred_decision","courtDuringProceeding":"art59_party_notifies_suit_and_KCA_must_suspend_without_delay_on_knowledge_and_notify_parties","parallelADR":"art35_2_and_decree28_same_claim_equivalent_statutory_body_pending_or_completed; either_filing_order","courtKnowledgeIsNotNoticeOfDecision":true,"governmentException":"art35_2_1 proviso; a disputed public/private supplier or claimed decree exception -> review until the applicable instrument is verified","citations":"KCA eligibility/procedure uses K0 (B55, BR43 for decree art28/43, and the relevant agency source); never append P0 or BR art9 merely because same URL, file metadata or mixed case. T0 only for a date calculation actually performed"}},"T0":{"title":"기간 계산","summary":"기간은 초일을 빼고 말일 종료까지 센다. 월은 역월로 최후 월 대응일의 전날(없으면 그 달 말일)에 끝나고, 말일이 토요일·공휴일이면 다음 비휴일까지 늘린다. 영업일은 기준일 다음 영업일부터 주말·공휴일 합집합을 건너뛴다. 확인된 사건 달력이 없으면 전국 공휴일 달력(2026-12-01~2027-12-31)을 쓰고, 범위 밖 날짜가 필요한 기한만 보류한다.","locator":"민법 157·159~161","asOf":"2026-11-28","sources":["T1","T2","HOLREG","CAL26","CAL27","CAL27B","ASTRO27"],"citations":[{"id":"T1","title":"민법 제157조, 초일","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1019421805","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"},{"id":"T2","title":"민법 제159~161조, 말일·역산·휴일","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031678511","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"},{"id":"HOLREG","title":"관공서의 공휴일에 관한 규정 제2·3조","url":"https://www.law.go.kr/LSW/lsInfoR.do?ancYnChk=0&chrClsCd=010202&efYd=20260511&lsiSeq=285779&urlMode=lsInfoR","effectiveDate":"2026-05-11","verifiedOn":"2026-11-27"},{"id":"CAL26","title":"우주항공청 2026년 월력요항 발표, 12월 기독탄신일","url":"https://www.kasa.go.kr/prog/plcyBrf/brief/kor/sub01_01_04/view.do?plcyBrfNo=202","effectiveDate":null,"publicationDate":"2025-06-30","verifiedOn":"2026-11-27"},{"id":"CAL27","title":"우주항공청 공고 제2026-0078호, 2027년 월력요항","url":"https://www.kasa.go.kr/bbs/BBSMSTR_000000000018/B000000003234Li6nD2.do?mno=sub01_03_03","effectiveDate":null,"publicationDate":"2026-06-29","verifiedOn":"2026-11-27"},{"id":"CAL27B","title":"우주항공청 2027년 월력요항 발표, 공휴일 및 연휴 검산","url":"https://www.kasa.go.kr/prog/plcyBrf/brief/kor/sub01_01_04/view.do?plcyBrfNo=431","effectiveDate":null,"publicationDate":"2026-06-29","verifiedOn":"2026-11-27"},{"id":"ASTRO27","title":"한국천문연구원 2027년 국경일과 관공서의 공휴일 날짜표","url":"https://astro.kasi.re.kr/kor/life/post/calendarData?search_year=2027","effectiveDate":null,"verifiedOn":"2026-11-27"}],"parameters":{"timezone":"Asia/Seoul","excludeStartingDayUnlessMidnight":true,"calendarMonths":true,"extendEndIfSaturdayOrHoliday":true,"businessDayCalendarRequired":true,"defaultCalendar":"KR-GOV-202612-202712","namedDateCounting":"union_with_weekend_no_double_count","calendarDayDeadline":"count_calendar_units_then_roll_endpoint_only","businessDayDeadline":"count_individual_open_days_after_anchor","priority":"verified_applicable_calendar_else_covered_national_baseline","refreshOn":"new_official_temporary_holiday_substitute_or_law_change","outOfRange":"null_until_verified_calendar_covers_required_days"}},"L0":{"title":"학습자·대리권과 교육기관 분류","summary":"계약 상대가 등록 학원·신고 교습소·등록 독서실이면 학원법 경로이고, 신고·등록 평생교육시설은 LE0에서 따로 확인한다. 학습자 본인·계약 당사자·친권을 행사하는 법정대리인·위임받은 대리인이 권한 범위 안에서 행사하며, 대금을 낸 사실(확인 표시가 붙어도)만으로 권한을 정하지 않는다. 미성년자 동의·공동친권·대리권이 다투어지면 일반 기준과 필요한 증빙을 안내하고 개인 요청 금액·문안을 보류한다. 개인과외·해외 프로그램·특별 과정은 자동 계산에서 빼서 교육지원청·1372로 안내한다.","locator":"학원법 2·6·14·18, 민법 5·114·909·911·920","asOf":"2026-11-28","sources":["ACACT","ACCIV"],"citations":[{"id":"ACACT","title":"학원법 제2·5조의2·6·14·15·17·18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=285147","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACCIV","title":"민법 제5·111·114·155~161·387·397·909·911·920조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-28"}],"parameters":{"academy":["registered_academy","reported_teaching_center","registered_reading_room"],"lifelong":"registered_lifelong_facility_with_covered_course","claimant":"adult learner/contracting party or verified legal/authorized representative; minor's termination authority/consent required where material; payer alone does not establish authority","excludedFromAutomation":["individual_tutor","overseas_program","unknown_provider","other_special_regime","quality_only"],"notLegalExclusion":"Act18 also covers qualifying individual tutors; refer for individual assessment","proof":["enrollment/receipt","provider registration/report and course","claimant capacity/authority","territory","basis and effective reason date"],"requesterUnknown":"Give general information, withhold individualized demand and authority to nominate a payout account until verified.","authorityMismatch":"payer_only is never sufficient, including with a verified flag. A proved mandate uses authorized_agent within its scope. Give a real general rule and evidence to obtain for a minor; hold individualized notice and amount."}},"L1":{"title":"대면 교습의 시작·경과시간과 구간","summary":"학습자 자진포기 대면 교습은 개강 전 P 전액, 개강 후 경과 예정 교습시간 h와 총 교습시간 H를 정수 교차곱으로 비교해 3h<H면 2P/3, 3h>H이고 2h<H면 P/2, 2h>H면 그 달 0원이다. 정확히 1/3은 두 금액을 조건부로 보이고 단일 금액을 내지 않으며, 정확히 1/2을 마치고 다음 교습 전에 포기했으면 교육부 회신에 따라 P/2다. 개인 결석은 빼지 않고 회당 길이가 다르면 예정 교습분을 합한다.","locator":"영 18②3·③, 별표 4 제3호 가목1 및 비고1","asOf":"2026-11-28","sources":["ACACT","ACDEC","ACTABLE","ACHALF"],"citations":[{"id":"ACACT","title":"학원법 제2·5조의2·6·14·15·17·18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=285147","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACDEC","title":"학원법 시행령 제3조의2·제18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=290261","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACTABLE","title":"학원법 시행령 별표 4 제1~3호 및 비고 1·2","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169688127&bylClsCd=110201","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACHALF","title":"교육과학기술부 질의회신 사례집, 20시간 중 10시간 종료 후 다음 교습 시작 전","url":"https://www.moe.go.kr/upload/filedown/2010mestqnaexample1.pdf","effectiveDate":null,"locator":"인쇄 333쪽(PDF 342쪽), 일러두기 PDF 2쪽","responseDate":"2009-10-15","publicationMonth":"2010-12","verifiedOn":"2026-11-28","use":"exact_half_of_scheduled_academy_hours_only; historical administrative interpretation, not a court decision"}],"parameters":{"principal":"verified actually paid covered fees for this tuition period","before":"P","afterStart":"compare by integer cross multiplication of elapsed scheduled instruction minutes h and total H (H>0, 0<=h<=H); no-show alone never freezes h","underThird":"3*h < H -> 2*P/3","exactThird":"3*h=H -> show P/2 and 2*P/3 as conditional alternatives; no single statutory integer claim without a controlling case-specific basis; exact-third official decision not verified; nonintegral alternatives retain independent rationals in boundaryOptionsExact, no rounding","middle":"3*h>H and 2*h<H -> P/2","exactHalf":"2*h=H with confirmed cutoff before further instruction -> P/2, supported by education ministry 10-of-20 answer; ambiguous records -> review","overHalf":"2*h>H -> 0 for that month only","sessionPass":"weight each scheduled session by actual contracted instruction minutes; counts may substitute only for verified equal durations and elapsed scheduled sessions, not personal attendance","rounding":"exact rational; no automatic truncation; bracket is not two claims"}},"L2":{"title":"1개월 초과 과정과 월별 이용료 배분","summary":"교습기간이 한 역월을 넘는지는 표기·계약 양 끝 날짜·월별 장부를 대조해 정하고, 서로 맞지 않으면 어느 하나로 덮어쓰지 않고 보류한다. 한 달 초과면 개강 전에는 선납 전액, 개강 후에는 포기한 계약 월의 구간 반환액에 아직 시작하지 않은 이후 선납 월 금액을 더한다. 완료된 이전 달은 0원이고, 월별 납부액 배분이 증빙되지 않으면 균등 월할하지 않는다.","locator":"영 별표 4 제3호 나목·비고1, 민법 160","asOf":"2026-11-28","sources":["ACDEC","ACTABLE","ACCIV","ACMAN"],"citations":[{"id":"ACDEC","title":"학원법 시행령 제3조의2·제18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=290261","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACTABLE","title":"학원법 시행령 별표 4 제1~3호 및 비고 1·2","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169688127&bylClsCd=110201","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACCIV","title":"민법 제5·111·114·155~161·387·397·909·911·920조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-28"},{"id":"ACMAN","title":"경기도교육청 2024 학원업무편람, 교재비·5일 기한·유리한 반환약정","url":"https://www.goe.go.kr/resource/old/BBSMSTR_000000030142/BBS_202409120542384900.pdf","effectiveDate":null,"verifiedOn":"2026-11-28","use":"교육부 질의회신 2012-04-09, 2014-06-13, 2020-01-23"}],"parameters":{"month":"contractual teaching period (calendar month, not fixed 30 days); identify contractual month start/end and monthly scheduled minutes","before":"all prepaid covered months","after":"refund_on_current_month_base + sum(future prepaid months); no amount for completed prior months under this branch","allocation":"ledger of evidenced month prices net of agreed discounts; reconcile past+current+future to total P; equal split only with proved equal allocation; multiple periods spanning calendar labels do not necessarily exceed one contractual month","uncertain":"preserve verified component only, total null; never divide sale price by nominal list price or invent fees","monthGap":"without evidence allocating a break or a reason exactly between periods, ask for schedule; no charge of a future period not begun","periodConflict":"Compare stated period with inclusive contract dates under Civil Act 160 and verified month/role ledger. Disagreement -> review; unknown label alone is not a contradiction."}},"L3":{"title":"격리·정지·폐원·이전으로 수업불능 및 독서실","summary":"학원(등록 독서실 포함)의 법정 격리·등록말소·교습정지·폐원·이전 등으로 교습이나 학습장소를 제공할 수 없게 되면 P − P×(계약 시작일부터 사유 발생일 전날까지 일수)/유상 계약기간 총일수, 개시 전이면 P다. 신고 교습소의 격리 통지만으로는 이 사유를 쓰지 않고 별도 포기·불능 사유를 확인한다. 독서실 자진포기는 사용 전 전액, 사용 후 해당 월 선납액 − 게시 1일 요금×(현재 계약 월 시작일부터 포기 전날까지 일수)다.","locator":"법 5의2·17·18, 영 18②1·1의2·2, 별표 4 제1·2호·제3호 가목2","asOf":"2026-11-28","sources":["ACACT","ACDEC","ACTABLE","AEDU","ACREG"],"citations":[{"id":"ACACT","title":"학원법 제2·5조의2·6·14·15·17·18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=285147","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACDEC","title":"학원법 시행령 제3조의2·제18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=290261","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACTABLE","title":"학원법 시행령 별표 4 제1~3호 및 비고 1·2","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169688127&bylClsCd=110201","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"AEDU","title":"공정위 고시 제2025-14호 별표 Ⅱ, ②학원운영업·③평생교육시설운영업","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 100쪽","verifiedOn":"2026-11-28"},{"id":"ACREG","title":"학원법 시행규칙 제2조의3·제15조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260716&lsiSeq=288263","effectiveDate":"2026-07-16","locator":"제2조의3 격리 사유·기간 고지, 제15조 제2항 영수증","verifiedOn":"2026-11-28"}],"parameters":{"isolation":"학원설립·운영자의 법정 학원 격리만 적용(등록 독서실 포함). 신고 교습소는 별도 중단/포기 사유를 확인한다.","operator":"cancellation/closure/suspension or inability to teach/provide premises; relocation requires proved actual impossibility, not address change alone","daily":"P - P*elapsedCoveredCalendarDays/totalCoveredCalendarDays; from contracted start through day BEFORE inability/isolation; positive denominator and consistent paid coverage; before start -> P. Unequal daily pricing/overlapping periods -> supported allocations only","readingRoom":"under-one-contract-month voluntary departure: before use P; otherwise P - posted daily rate * calendar days from contractual use start through day BEFORE waiver; multi-month apply current-month formula plus fully prepaid later months; negative formula -> review, never charge consumer debt","monthDays":"다월 독서실은 현재 계약 월 시작일부터 포기일 전날까지의 당월 일수와 장부를 대조한다. 지난 월의 사용일·가격을 당월에 재공제하지 않는다. 기간이나 배분이 불명확하면 확인을 요청한다."}},"L4":{"title":"원격교습 및 다운로드","summary":"원격교습 자진포기는 P에서 실제 수강하거나 저장한 부분의 금전 가치를 뺀다. 같은 가치 강좌는 고유 수강 단위 수로 안분하고 같은 강좌의 재생·저장은 한 번만 센다. 로그인·접속 가능 기간만으로 수강으로 보지 않는다. 실시간 수업의 시간 구간 산식과 실수강 가치, 사업자 중단의 일할과 실수강 공제가 서로 다르고 우선 근거가 없으면 두 금액을 보이고 단일액을 보류한다.","locator":"학원 영 별표 4 비고 2, 법제처 15-0260, 고시 별표 Ⅱ 인쇄 100쪽","asOf":"2026-11-28","sources":["ACDEC","ACTABLE","ACREMOTE","ACKCA","AEDU"],"citations":[{"id":"ACDEC","title":"학원법 시행령 제3조의2·제18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=290261","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACTABLE","title":"학원법 시행령 별표 4 제1~3호 및 비고 1·2","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169688127&bylClsCd=110201","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACREMOTE","title":"법제처 15-0260 원격교습 자진포기 반환 산정","url":"https://www.law.go.kr/LSW/expcInfoP.do?expcSeq=315124","effectiveDate":null,"publicationDate":"2015-06-23","verifiedOn":"2026-11-28"},{"id":"ACKCA","title":"한국소비자원 조정 사례, 인터넷교육 해지 시 수강 기록과 추가 공제","url":"https://www.kca.go.kr/odr/bj/br/osBjDecisionExamDetW.do?brdId=00000007&dataStts=Y&seq=1001711179","effectiveDate":null,"verifiedOn":"2026-11-28","use":"evidence_guidance_only"},{"id":"AEDU","title":"공정위 고시 제2025-14호 별표 Ⅱ, ②학원운영업·③평생교육시설운영업","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 100쪽","verifiedOn":"2026-11-28"}],"parameters":{"recorded":"P minus price of distinct content actually studied online or downloaded; proof of original package allocation and consumption required. Equal-value content can use P*(N-u)/N; do not charge partial streams as an entire module without support","dedup":"same original content viewed/downloaded counted once; login or access availability alone insufficient","academyLive":"ACTABLE note2 has no express synchronous exclusion. FTC annex p100 excludes synchronous education from its remote note; do not import that into binding academy law. If actual consumed value independently evidenced, apply note2; if incompatible facts/methods materially change amount, preserve alternatives and review; no automatic scheduled-hour or recorded-unit charge","providerShutdownRemote":"if note2 actual-value and operator/date calculation could differ and official guidance resolving priority is absent, review conflicting bases; do not sum","conflicts":"실시간 자진포기의 약정시간 산식과 입증된 실제 수강가치, 제공 중단 일할식과 비고 2의 금액을 각각 비교한다. 고유 재생·저장 ID로 가치를 입증한 경우도 포함. 결과가 다르고 우선 근거가 없으면 단일 청구액을 보류한다."}},"L5":{"title":"교재비·재료비·등록비와 공제 검토","summary":"해당 교습기간에 실제 낸 교습비와 확인된 기타경비만 P에 한 번 넣는다. 서점 별도 매매 교재는 학원 원금에서 빼서 판매자와 따로 확인하고, 수업 자료는 따로 공제하지 않는다. 등록비 명목은 실질을 확인하며 위약금·사후 정가·행정비 공제를 인정하지 않는다. 분류가 확인되지 않은 교재·사은품 공제는 허용·초과를 정하지 않는다.","locator":"법 2.6·15, 영 3의2/별표1, 공정위 별표 Ⅱ 100쪽","asOf":"2026-11-28","sources":["ACACT","ACDEC","ACFEES","ACMAN","AEDU","ACKCA","ACREG"],"citations":[{"id":"ACACT","title":"학원법 제2·5조의2·6·14·15·17·18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=285147","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACDEC","title":"학원법 시행령 제3조의2·제18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=290261","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACFEES","title":"학원법 시행령 별표 1 기타경비 여섯 항목","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169688107&bylClsCd=110201","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACMAN","title":"경기도교육청 2024 학원업무편람, 교재비·5일 기한·유리한 반환약정","url":"https://www.goe.go.kr/resource/old/BBSMSTR_000000030142/BBS_202409120542384900.pdf","effectiveDate":null,"verifiedOn":"2026-11-28","use":"교육부 질의회신 2012-04-09, 2014-06-13, 2020-01-23"},{"id":"AEDU","title":"공정위 고시 제2025-14호 별표 Ⅱ, ②학원운영업·③평생교육시설운영업","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 100쪽","verifiedOn":"2026-11-28"},{"id":"ACKCA","title":"한국소비자원 조정 사례, 인터넷교육 해지 시 수강 기록과 추가 공제","url":"https://www.kca.go.kr/odr/bj/br/osBjDecisionExamDetW.do?brdId=00000007&dataStts=Y&seq=1001711179","effectiveDate":null,"verifiedOn":"2026-11-28","use":"evidence_guidance_only"},{"id":"ACREG","title":"학원법 시행규칙 제2조의3·제15조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260716&lsiSeq=288263","effectiveDate":"2026-07-16","locator":"제2조의3 격리 사유·기간 고지, 제15조 제2항 영수증","verifiedOn":"2026-11-28"}],"parameters":{"base":"sum actual tuition and proved statutory other charges allocated to the covered tuition period, once. Receipts, published/reported fees, actual materials and duplicates checked","otherCharges":["external_mock_exam","consumable_practice_materials","preschool_uniform","preschool_meals","residential_board","transport"],"books":"separate documented sale -> separate claim; tuition handouts included in instruction have no second automatic price; uncertain bundle keep known tuition component only","registration":"not a listed separate expense. Actual tuition under another name included once if proved; disputed fee -> review separately, never flat non-refundable administration fee","extraDeductions":"no default 10% penalty, retroactive list price, registration charge or unsourced charge for consumed materials; if materials were separately delivered/used and their status/value disputed, keep their component unsettled","accessoryEvidence":"미확인 교재·사은품은 위약금 0원과 별개다. 해당 품목이 수강료에 포함되었거나 별도 근거 없음이 입증된 경우에만 별도공제 0원. 확인 전 허용·초과 각각 null."}},"L6":{"title":"학원 교습비등 반환기한과 지연 확인","summary":"학원 교습비등의 반환 기한은 반환사유 발생일부터 달력일 5일이며 초일을 빼고 말일이 토요일·공휴일이면 다음 비휴일까지 늘린다. 자진포기는 포기 의사가 실제로 전달된 날, 불능·격리는 실제 발생일이 기산일이고 작성만 한 문안은 기산일이 아니다. 고정 지연이율은 미확인이라 지연이자를 계산하지 않고, 미지급이 원장으로 확인될 때만 경과일을 보인다.","locator":"학원 영 18③, 민법 155·157·159~161·387·397","asOf":"2026-11-28","sources":["ACDEC","ACCIV","ACMAN","T1","T2"],"citations":[{"id":"ACDEC","title":"학원법 시행령 제3조의2·제18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=290261","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACCIV","title":"민법 제5·111·114·155~161·387·397·909·911·920조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-28"},{"id":"ACMAN","title":"경기도교육청 2024 학원업무편람, 교재비·5일 기한·유리한 반환약정","url":"https://www.goe.go.kr/resource/old/BBSMSTR_000000030142/BBS_202409120542384900.pdf","effectiveDate":null,"verifiedOn":"2026-11-28","use":"교육부 질의회신 2012-04-09, 2014-06-13, 2020-01-23"},{"id":"T1","title":"민법 제157조, 초일","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1019421805","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"},{"id":"T2","title":"민법 제159~161조, 말일·역산·휴일","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031678511","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"}],"parameters":{"period":5,"unit":"calendar_days","anchor":"verified occurrence: learner actually gave up/communicated, institution could no longer provide service, or statutory isolation began; drafting is not communication; preserve independently proved event","count":"T0 exclude ordinary event day, count calendar days, roll only endpoint if Saturday/holiday; when midnight exception applies include starting day; no reliable coverage -> null","deadline":"statutoryWindowEndsOn for verified covered event, refundDueOn for positive refund obligation; zero principal -> no monetary due; confirmed positive lower bound may have due even if exact amount is pending","delay":"lateDays only for proven outstanding period or substantiated actual performance; due date alone does not prove nonpayment. No fixed late interest rate in these provisions. No automatic E6/F9 15%, no generic rate or interest amount without separately verified basis/amount/period","recovery":".4 consumer-side proof only; deadline or institution refund message is not actual receipt","delayEvidence":"If electronic waiver receipt contested, no certain deadline; if positive legal debt established, outstanding through asOf is confirmed only by reconciled evidence (include all execution channels)."}},"L7":{"title":"평생교육시설 회차제·원격·기간제","summary":"평생교육시설 과정은 평생교육법 시행령 별표 3을 쓴다. 개강 전 전액, 시간제는 현재 월의 시간 구간에 이후 선납분을 더하고 정확한 경계는 두 금액을 보인다. 기관의 제공 불능은 일 단위 계산이며 달력일과 총수업일 산식이 같을 때만 확정하고 다르면 두 금액을 보인다. 비실시간 원격은 실제 학습분 가치를 빼고, 회차 구성이 확인된 콘텐츠만 열거나 저장한 회차를 학습으로 본다.","locator":"평생교육법 28④, 영 23·별표 3 제1·2호 및 비고 1~5","asOf":"2026-11-28","sources":["LEACT","LEACT1203","LEDEC","LETABLE"],"citations":[{"id":"LEACT","title":"평생교육법 제2조·제28조 제4항","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260512&lsiSeq=279615","effectiveDate":"2026-05-12","effectiveUntil":"2026-12-02","verifiedOn":"2026-11-29"},{"id":"LEACT1203","title":"평생교육법 제2조·제28조 제4항, 법률 제21721호 판본","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286439","effectiveDate":"2026-12-03","verifiedOn":"2026-11-29"},{"id":"LEDEC","title":"평생교육법 시행령 제23조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260324&lsiSeq=284897","effectiveDate":"2026-03-24","verifiedOn":"2026-11-28"},{"id":"LETABLE","title":"평생교육법 시행령 별표 3 제1·2호 및 비고 1~5","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=162749675&bylClsCd=110201","effectiveDate":"2026-03-24","verifiedOn":"2026-11-28"}],"parameters":{"institution":"verified covered lifelong facility, not private academy, special credit-recognition/other regulated courses -> separate assessment","before":"P","operator":"별표 3 제1호는 일 단위 계산, 비고 1은 유상 총수업일을 규정한다. 같은 납부범위의 달력·수업일 장부로 산정한 값이 같을 때 자동 확정한다. 분모가 불명확하거나 결과가 다르면 계약·시간표 등 개별 배분 근거를 요청하고 단일액은 보류한다.","recorded":"비실시간에는 입증된 실제 학습분 가치 공제. 회차 구성(session_units)이 확인되면 열거나 저장한 회차를 한 번 학습으로 간주한다. 기간 결제만으로 구성을 결정하지 않는다. 비회차의 단순 열람은 공제 근거가 되지 않고 실제 가치가 불명확하면 보류한다.","time":"non-session ordinary tuition periods use LETABLE fraction bands, current month plus future if more than one. If precise equality unresolved by directly applicable guidance on that time-based case, show alternatives/review rather than using academy's historical answer"}},"L8":{"title":"권고안·온라인 철회·할부 항변과 청구 선택","summary":"허위·과장광고·정원 초과·무자격 강사가 확인되면 공정위 분쟁해결기준(학원·평생교육시설 인쇄 100쪽)의 전액·잔여기간 일할을 합의 제안액으로만 쓴다. 온라인 구매는 청약철회(E1~E8)를 따로 판단하고 같은 교육비는 한 경로에만 담는다. 경로를 고르지 않았으면 요청액·기한·지연일수를 내지 않는다. 할부 항변 상한은 병렬로 표시하고 더하지 않으며, 학원 수강료에는 체육시설·계속거래 위약금을 적용하지 않는다.","locator":"공정위 별표 Ⅱ 인쇄 50·100쪽, 고시 2019-9 제3조, 전자상거래법 17·18, 할부거래법 16","asOf":"2026-11-28","sources":["AEDU","AB","B","N","D","ER","H","E","ANET"],"citations":[{"id":"AEDU","title":"공정위 고시 제2025-14호 별표 Ⅱ, ②학원운영업·③평생교육시설운영업","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 100쪽","verifiedOn":"2026-11-28"},{"id":"AB","title":"공정위 고시 제2025-14호 본문·부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000270136","effectiveDate":"2025-12-18","verifiedOn":"2026-11-28"},{"id":"B","title":"소비자기본법 제16조 제3항","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031519529","effectiveDate":"2026-09-11","verifiedOn":"2026-11-28"},{"id":"N","title":"공정위 고시 제2019-9호 제1~8조 및 부칙","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000183832","effectiveDate":"2019-11-19","verifiedOn":"2026-11-28"},{"id":"D","title":"방문판매법 제2조 제10호·제4조·제31~32조·제52조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261002&lsiSeq=290239","effectiveDate":"2026-10-02","verifiedOn":"2026-11-28"},{"id":"ER","title":"전자상거래법 제18조","url":"https://law.go.kr/LSW/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1021872753","effectiveDate":"2026-07-21","verifiedOn":"2026-11-28"},{"id":"H","title":"할부거래법 제2·3·5·6·16·43조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260908&lsiSeq=289407","effectiveDate":"2026-09-08","verifiedOn":"2026-11-28"},{"id":"E","title":"전자상거래법 제17조","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1027063337","effectiveDate":"2026-07-21","verifiedOn":"2026-11-27"},{"id":"ANET","title":"공정위 고시 제2025-14호 별표 Ⅱ, ④인터넷콘텐츠업 원격교습 적용 제외","url":"https://www.law.go.kr/LSW/flDownload.do?bylClsCd=200201&flSeq=159470209","effectiveDate":"2025-12-18","locator":"인쇄 50쪽","verifiedOn":"2026-11-28"}],"parameters":{"reference":"confirmed false advertisement, over-capacity or unqualified instructor + prompt demand: full tuition benchmark; continued attendance then termination: residual pro-rata benchmark; p100 includes relocation/closure making study impossible. Apply B16(3) gate only. Quality dispute alone -> no computed damages/refund on that ground","online":"identify supplier and distance purchase, E1–E8 independently. Compare fully evidenced routes, select one; no stacking of two principals/deadlines. The E8 stop/cancel request concerns a statutory online withdrawal only","installments":"independent H1–H5. Same claim may support refund and unpaid-installment defense ceiling; never add or auto-stop. Notify issuer as required, do not recognize ceiling as actual recovery","fitness":"registered academy arts or sports classes -> L0, not gym refund; gym contract remains F0/F9; unknown provider -> review","continuous":"N art3(1) excludes services governed by academy decree art18 from this penalty notice; do not add a gym penalty/ceiling. Check any distinct rights under D4,31,32 on their own facts","referenceContinued":"Use evidenced remaining-period pro rata on the tuition, not a penalty. Other remedy agreement true -> no automatic comparison; unknown -> label conditional. No individualized due date or interest from a mere benchmark.","election":"경로 미선택은 경계 검토 등 다른 보류 사유와 누적한다. 같은 원금의 요청액·실행 기한·지연일수는 null. 교육 경로 기간 말일과 후보액은 경로 조건을 명시한 별도 안내에서만 표시한다."}},"LE7S":{"title":"평생교육시설 대면·실시간 회차제의 잔여회차와 절사","summary":"평생교육시설 대면·실시간 회차제는 교육부 지침(2024-04-19부터의 반환 요청)에 따라 남은 회차가 그 달 총회차의 2/3 이상이면 2/3, 1/2 이상이면 1/2, 그 미만이면 0원에 이후 선납 월 금액을 더하고 최종 합계의 10원 미만을 절사한다. 실제 반환 요청일이 없거나 그 전이면 이 구간·절사를 보류하고, 포기일은 따로 LE6 기산에 쓴다.","locator":"별표 3 비고 5, 교육부 평생학습지원과-2685 23~24쪽","asOf":"2026-11-28","sources":["LETABLE","LESESSION"],"citations":[{"id":"LETABLE","title":"평생교육법 시행령 별표 3 제1·2호 및 비고 1~5","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=162749675&bylClsCd=110201","effectiveDate":"2026-03-24","verifiedOn":"2026-11-28"},{"id":"LESESSION","title":"교육부 평생학습지원과-2685 회차 단위 해석 지침, 인천교육청 수록 23~24쪽","url":"https://www.ice.go.kr/upload/ice/na/bbs_2078/2025/12/48d3dc1d5a1dcc0454a70e1d660b822f.pdf","effectiveDate":null,"publicationDate":"2024-04-19","verifiedOn":"2026-11-28"}],"parameters":{"session":"live/in-person per-session billing with proof: R remaining/N scheduled in billing month. Before start full; after, 3R>=2N -> 2/3, else 2R>=N -> 1/2, else zero; do not silently use R/N as payable refund. Subtract cancelled sessions, add real makeups once","multiSession":"current month bracket applied to that month's allocated cost plus future months' full fee. Under directions for one course-wide price per equal session allocate month shares by sessions/total N; deduct past months; final truncation below 10 KRW only for the verified MOE session-guidance path, after recombining","appliesToRequestsFrom":"2024-04-19","application":"회차 기준 납부와 실제 반환 요청일을 확인한다. 시행 전·요청일 미상 시 해당 지침의 구간액·절사를 보류한다. 사유일은 별도로 LE6 기산에 쓴다."}},"LE0":{"title":"평생교육시설의 과정·신청권한과 학습비 원금","summary":"평생교육시설은 해당 과정의 학습비 영수증과 신청권한을 확인한다. 입증된 그 과정의 학습비만 원금으로 삼고 별도 매매·분쟁 비용은 분리하며, 학원 기타경비 목록을 적용하지 않는다. 대금만 낸 사람은 권한이 아니고, 미성년자의 동의·대리권이 다투어지면 일반 기준을 안내하고 개인 문안을 보류한다.","locator":"평생교육법 2·28④, 별표 3, 민법 5·114·909·911·920","asOf":"2026-11-28","sources":["LEACT","LEACT1203","LETABLE","ACCIV"],"citations":[{"id":"LEACT","title":"평생교육법 제2조·제28조 제4항","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260512&lsiSeq=279615","effectiveDate":"2026-05-12","effectiveUntil":"2026-12-02","verifiedOn":"2026-11-29"},{"id":"LEACT1203","title":"평생교육법 제2조·제28조 제4항, 법률 제21721호 판본","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261203&lsiSeq=286439","effectiveDate":"2026-12-03","verifiedOn":"2026-11-29"},{"id":"LETABLE","title":"평생교육법 시행령 별표 3 제1·2호 및 비고 1~5","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=162749675&bylClsCd=110201","effectiveDate":"2026-03-24","verifiedOn":"2026-11-28"},{"id":"ACCIV","title":"민법 제5·111·114·155~161·387·397·909·911·920조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-28"}],"parameters":{"principal":"입증된 해당 과정 학습비만 산정한다. 별도 매매·분쟁 비용을 분리하고 미확인 공제의 허용액과 초과액은 null이다. 학원 기타경비 목록을 적용하지 않는다.","authority":"지급자 단독은 권한 미확인. 미성년자의 동의·대리권 분쟁은 일반 요건을 안내하고 개인 문안을 보류한다.","noticeTitle":"학습비 반환 요청서"}},"LE6":{"title":"평생교육시설 학습비의 5일 반환기한","summary":"평생교육시설 학습비는 평생교육법 시행령 제23조에 따라 반환사유 발생일부터 달력일 5일 안에 반환한다. 초일·말일은 T0를 적용하고, 개인 이행기는 확인된 양의 반환채무에만 붙인다. 지연이율은 따로 입증한다.","locator":"평생교육법 시행령 23, 민법 155·157·159~161·387·397","asOf":"2026-11-28","sources":["LEDEC","ACCIV","T1","T2"],"citations":[{"id":"LEDEC","title":"평생교육법 시행령 제23조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260324&lsiSeq=284897","effectiveDate":"2026-03-24","verifiedOn":"2026-11-28"},{"id":"ACCIV","title":"민법 제5·111·114·155~161·387·397·909·911·920조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20260317&lsiSeq=284415","effectiveDate":"2026-03-17","verifiedOn":"2026-11-28"},{"id":"T1","title":"민법 제157조, 초일","url":"https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1019421805","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"},{"id":"T2","title":"민법 제159~161조, 말일·역산·휴일","url":"https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031678511","effectiveDate":"2026-03-17","verifiedOn":"2026-11-27"}],"parameters":{"period":5,"unit":"calendar_days","anchor":"확인된 반환사유 발생일. T0로 기간 말일을 구하고 확인된 양의 반환채무에만 개인 이행기를 표시한다. 지연이율은 별도 입증."}},"L9":{"title":"학습자에게 유리한 학원 반환 약정","summary":"같은 학원 계약·범위·사유에 대해 효력이 확인된 사전 약정 전체액이 법정액보다 학습자에게 유리하면 그 금액을 한 번 요청하고 법정액·법정 기한을 따로 보존한다. 불리하거나 다투는 약정은 법정액을 줄이지 않는다. 약정 차액의 지급일은 약정 증거로만 정하고, 평생교육시설·사후 화해에는 적용하지 않는다.","locator":"영 18③·별표 4, 경기도교육청 편람 인쇄 204쪽 교육부 2020-01-23 회신","asOf":"2026-11-28","sources":["ACDEC","ACTABLE","ACMAN"],"citations":[{"id":"ACDEC","title":"학원법 시행령 제3조의2·제18조","url":"https://www.law.go.kr/LSW/lsInfoR.do?efYd=20261001&lsiSeq=290261","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACTABLE","title":"학원법 시행령 별표 4 제1~3호 및 비고 1·2","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169688127&bylClsCd=110201","effectiveDate":"2026-10-01","verifiedOn":"2026-11-28"},{"id":"ACMAN","title":"경기도교육청 2024 학원업무편람, 교재비·5일 기한·유리한 반환약정","url":"https://www.goe.go.kr/resource/old/BBSMSTR_000000030142/BBS_202409120542384900.pdf","effectiveDate":null,"verifiedOn":"2026-11-28","use":"교육부 질의회신 2012-04-09, 2014-06-13, 2020-01-23"}],"parameters":{"comparison":"동일 계약·범위·사유의 효력이 확인된 사전 약정 전체액을 법정액과 비교한다. 유리한 때만 약정액 전체를 case_contract로 한 번 표시하고 법정액과 별도 표시한다. 불리하거나 다투는 약정으로 법정액을 줄이지 않는다.","due":"법정 부분은 L6. 약정 차액의 지급일은 약정 증거로만 정한다. 전체 단일 지급일이 확인되지 않으면 전체 기한은 null로 두고 법정 부분 기한을 표시한다.","delay":"미지급이 원장으로 확인되면 먼저 오는 법정 부분 기한부터 지연일수를 센다. 법정 부분 기한을 정하지 못했으면(사유일 미입력·달력 범위 밖) 확인된 약정 지급일부터 센다. 업체 회신 대조의 기한 경과 판정과 같은 날짜를 쓴다. 지연이자 금액은 내지 않는다.","scope":"학원 사전 약정의 동일 교육비 반환 범위. 총 납부액을 넘는 약정, 별도 손해배상·합의금 또는 법정액 비교가 불가능한 사건은 별도 근거를 검토한다. 평생교육시설이나 사후 화해에 이 회신을 적용하지 않는다."}}},"links":{"ccn1372":{"title":"1372소비자상담센터(국번 없이 1372, 통화료 발신자 부담)","url":"https://www.ccn.go.kr/index.ccn","source":"ccn1372","verifiedOn":"2026-11-27"},"kcaContact":{"title":"한국소비자원 상담신청 방법","url":"https://www.kca.go.kr/odr/pg/ma/cnsutInfo1.do","source":"KCONTACT","verifiedOn":"2026-11-27"},"kcaReliefForms":{"title":"한국소비자원 피해구제 요건 및 양식","url":"https://www.kca.go.kr/odr/pg/ma/pgProcssInfo1.do","source":"K","verifiedOn":"2026-11-27"},"kcaReliefProcess":{"title":"한국소비자원 피해구제 절차 안내","url":"https://www.kca.go.kr/odr/pg/ma/pgProcssInfo.do","source":"KP","verifiedOn":"2026-11-27"},"kcaOnlineFiling":{"title":"한국소비자원 피해구제 접수방법(온라인 신청)","url":"https://www.kca.go.kr/odr/pg/ma/pgProcssInfo2.do","source":"KONLINE","verifiedOn":"2026-11-27"},"kcaQueueNotice":{"title":"한국소비자원 온라인 피해구제 신청 대기제 공지","url":"https://www.kca.go.kr/odr/pg/pr/aiCnSutList.do","source":"KWAIT","verifiedOn":"2026-11-27"},"itemStandards":{"title":"소비자분쟁해결기준(공정위 고시 제2025-14호)","url":"https://www.law.go.kr/LSW/admRulLsInfoR.do?admRulSeq=2100000270136","source":"AB","verifiedOn":"2026-11-28"},"academyRefundTable":{"title":"학원법 시행령 별표 4(교습비등 반환기준)","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=169688127&bylClsCd=110201","source":"ACTABLE","verifiedOn":"2026-11-28"},"lifelongRefundTable":{"title":"평생교육법 시행령 별표 3(학습비 반환기준)","url":"https://www.law.go.kr/LSW/flDownload.do?gubun=&flSeq=162749675&bylClsCd=110201","source":"LETABLE","verifiedOn":"2026-11-28"}},"fixtureDefaults":{"gym":{"provider":"fitness_facility","eligibleGeneralUser":true,"facilityRegistered":true,"otherRemedyAgreement":false,"priceBasis":"paidKrw_excludes_deposit","usageEvidence":"agreed","eligibleAlternativeRemedies":"compare_if_evidenced","fixtureRequestedBasis":"annex_reference","accessoryKrw":0,"depositKrw":0,"separateRefundTerms":null},"sports":{"provider":"fitness_facility","eligibleGeneralUser":true,"facilityRegistered":true,"separateRefundTerms":false,"otherRemedyAgreement":false,"usageEvidence":"agreed","fixtureRequestedBasis":"sports_statutory","depositKrw":0},"notice":{"contractOn":"2026-11-24","withinContractTerm":true,"contractCalendarMonths":3,"penaltyOrRefundRestriction":true,"continuousSupply":true,"statutoryWithdrawalApproved":false,"academyScheduleApplies":false,"individualOrder":false,"depositReturnAgreement":false,"usageEvidence":"agreed","accessoryKrw":0,"returnedAccessoryCreditKrw":0,"depositKrw":0,"separateRefundTerms":true,"refundTermsValidity":"valid"},"historic_annex":{"historicReconstruction":true,"applyOnlyReportedFindings":true},"historic_notice":{"historicReconstruction":true,"applyOnlyReportedFindings":true},"historic_goods":{"historicReconstruction":true,"applyOnlyReportedFindings":true},"online_goods":{"distanceB2C":true,"sourceRuleInScope":true,"goodsType":"physical","exception":"none","documentStatus":"complete","supplyStatus":"supplied","priceFullyPaid":true,"noticeMode":"written","agreedWindowDays":7,"contractOrSupplyDisputed":false,"obstructionQualified":false,"supportedConsumedCostKrw":0,"paymentMethod":"cash"},"online_digital":{"distanceB2C":true,"sourceRuleInScope":true,"goodsType":"digital","documentStatus":"complete","supplyStatus":"supplied","priceFullyPaid":true,"noticeMode":"written","agreedWindowDays":7,"contractOrSupplyDisputed":false,"obstructionQualified":false,"supportedConsumedCostKrw":0,"divisible":false,"paymentMethod":"cash"},"card":{"channel":"credit_card","consumerTransaction":true,"scopeExclusion":false,"supplyBeforeFull":true,"originalInstallmentContract":true,"buyerSellerCreditorAgreement":true,"upfrontPaidKrw":0,"recipient":"credit_provider"},"other_credit":{"channel":"other_indirect","consumerTransaction":true,"scopeExclusion":false,"supplyBeforeFull":true,"originalInstallmentContract":true,"buyerSellerCreditorAgreement":true,"upfrontPaidKrw":0,"recipient":"credit_provider"},"direct":{"channel":"direct","consumerTransaction":true,"scopeExclusion":false,"supplyBeforeFull":true,"originalInstallmentContract":true,"upfrontPaidKrw":0,"recipient":"merchant"},"kca":{"businessState":"open","contactable":true,"locatable":true,"evidence":"substantiated","relation":"consumer_business","governmentSupplied":false,"otherADR":"none","lawsuitPending":false,"consulted":true,"unresolvedAfterConsult":true,"lossOfContactDueToBusinessState":false},"card_unverified":{"channel":"credit_card","consumerTransaction":true,"scopeExclusion":false,"supplyBeforeFull":true,"upfrontPaidKrw":0,"recipient":"credit_provider"},"online_unverified":{"distanceB2C":true,"sourceRuleInScope":true,"goodsType":"physical","exception":"none","supplyStatus":"supplied","priceFullyPaid":true,"noticeMode":"written","agreedWindowDays":7,"contractOrSupplyDisputed":false,"obstructionQualified":false,"supportedConsumedCostKrw":0,"paymentMethod":"cash"},"fitness_unrouted":{"facilityRegistered":true,"eligibleGeneralUser":true,"otherRemedyAgreement":false,"usageEvidence":"agreed","depositKrw":0,"accessoryKrw":0,"returnedAccessoryCreditKrw":0,"contractOn":"2026-11-24","withinContractTerm":true,"contractCalendarMonths":3,"penaltyOrRefundRestriction":true,"continuousSupply":true,"statutoryWithdrawalApproved":false,"academyScheduleApplies":false,"individualOrder":false,"depositReturnAgreement":false},"academy":{"institution":"registered_academy","providerEvidence":"verified","domestic":true,"requester":"adult_learner","authorityEvidence":"verified","reason":"learner_withdrawal","reasonEvidence":"verified","reasonOn":"2026-12-04","noticeEvidence":"effective","stage":"started","period":"up_to_one_month","mode":"onsite","billing":"period","feeEvidence":"tuition_only","scheduleEvidence":"verified","occursAtMidnight":false,"otherRemedyAgreement":false,"paymentState":"payment_unknown"},"academy_facts":{}},"fixtureCalendar":{"timezone":"Asia/Seoul","range":["2026-11-01","2026-11-30"],"weekend":["Saturday","Sunday"],"additionalClosedDates":[],"use":"검증 사례의 11월 말일·영업일. 실서비스는 사건 기간의 공식 토요일·공휴일·대체/임시공휴일·해당 영업일 달력 확인."},"runtime":{"missingOrContestedFacts":"review_or_show_separate_fault_branches","rounding":"exact_rational_unless_supported","neverCombine":["cash_refund_and_defense_ceiling","duplicate_accessory_credits","same_payment_event_twice"],"statesDoNotProve":["judgment","notice_sent_from_draft","refund_paid","kca_application_accepted"],"noExecution":true,"requiredChecks":{"fitness":["legal_route","ordinary_or_legal_membership","consider_online_withdrawal_if_distance","actual_payment","contract_unit","usage_evidence","hold_or_bonus_if_relevant","proof_of_termination_or_intended_notice","applicable_issue_specific_route_and_which_total_is_proved"],"installment":["contract_parties","2_months","3_payments","supply_before_full_payment","covered_goods","proved_ground","unpaid_ledger","notice_recipient_and_proof","merchant_and_creditor_receipts_and_response_evidence_separately"],"online":["covered_distance_contract","ground","document_supply_or_alternative_anchor","applicable_restrictions_and_safeguards","written_notice_or_evidence_of_other_notice","return_received_if_physical","supply_at_notice_time","payment_and_settlement_channel_if_material","separate_vendor_cost_claim_and_any_settlement"],"kca":["relationship","unresolved_consultation","merchant_contact_or_location","claim_evidence","government_supply","other_ADR","court"],"academy":["institution_course_and_jurisdiction","claimant_role_authority","applicable_independent_ground_and_effective_notice","tuition_vs_separate_goods","paid_period_and_current_month","eligible_schedule_or_actual_study_and_download_values","calendar_5_days","payment_execution_evidence","compare_online_and_separate_installment_defense"]},"ledger":{"principal":"requestedRefundKrw","separateDeposit":"depositRefundKrw","optionalInterest":"delayInterestKrw","cardCeiling":"defenseCeilingKrw","collectibleCashFromDefense":0,"paymentState":"verified_consumer_bookings_only; distinguish billed-price credit from an unbilled authorization void","refundAmountIsNotCashReceived":true,"onlineDelayInterest":"delayInterestKrw total includes overlapping processorDelayInterestKrw once","refundKrw":"deprecated hidden alias identical to requestedRefundKrw including null on fitness/online/academy; never add or display as an independent amount","cardCancellation":"cancellationRequestedKrw subset of original principal","actualReceipt":"actualReceivedKrw","confirmedVoid":"confirmedUnbilledCancellationKrw","actualMinus":"No new money from defense, offers, recommendations, cancellation requests, seller-to-processor settlement or a published case."},"inputTerms":{"paidKrw":"이미 낸 본체·가입비 등 이용료 합계. 별도 보증금 제외. 양자 귀책 시나리오에서 같은 기준액 사용.","agreedKrw":"계속거래에서 지급하기로 한 총계약대금. 보증금 제외.","usedUnits":"기간은 증빙된 경과일수, 횟수는 증빙된 시행 횟수. 도달까지 제공한 계속거래 단위는 해당 고시의 공급 정의를 따른다.","priceKrw":"온라인은 선택한 상품·미개시 부분의 거래 가격을 산정하는 자료. 이미 지급됐거나 유효하게 승인된 환급·취소 대상 범위를 확인한다. 미입금·미승인 주문의 미지급 가격은 돌려받을 돈이 아니다. 할부는 계약금과 전체 할부금 합계.","interestYearDays":"사례 계산의 연 환산 분모. 적용 근거가 없는 윤년·연도 걸침은 자동 확정하지 않는다.","termMonths":"첫 회차에서 마지막 회차까지 확인한 역월 기간. 결제 화면의 표기만으로 대체하지 않는다.","ground":"법 제16조 제1항상 사유가 자료로 확인되었을 때만 해당 열거값. 주장이 다투어지면 disputed.","knownVsCouldKnow":"인지 시점 중 먼저 도래한 사실상 가능한 날짜. 둘 중 하나를 모르면 결론이 달라질 수 있는지 확인.","absent":"필드 누락은 미확인. synthetic 프로필은 테스트 전제가 명시된 경우에만 합성한다.","sellerReceivedSettlement":"true/false for the entire covered processor-funded amount only; an unknown split cannot silently become full settlement or zero. When partial positive amounts are proven use sellerReceivedAmountKrw and unsettledAuthorizedAmountKrw; contradictions or exceeding the covered price require review.","priceFullyPaid":"Describes proved full payment only; false alone cannot be used to infer no consumer payment, no authorization or zero recovery."},"conditionalChecks":{"F9_due_date_only":["covered_operator_and_ordinary_user","no_separate_terms","personal_inability_or_operator_cannot_continue","reason_occurrence_on"],"H1_indirect_only":["purchase_linked_credit_relationship"],"E1_ordinary_only":["receipt_status_and_order_before_any_supply_only_bound"]},"acceptedInputVersions":["2026-11-27.1","2026-11-27.2","2026-11-27.3","2026-11-28.4","2026-11-29.5","2026-11-30.6","2026-12-01.7","2026-12-02.8","2026-12-03.9"],"outputRulesVersion":"2026-12-03.9","fixtureCalendarSelection":{"omitted":"november_fixture","published":"KR-GOV-202612-202712","futureAsOf":"hypothetical_test_date_only_keep_verified_rules_version"},"auditEvidence":{"forwardShipping":"missing evidence, or documented=false without a proved absence of basis -> allowed/excess null; no_basis_confirmed -> allowed 0; confirm separately any valid allocation, notice, cost and absence of duplication","penalty":"ceiling alone gives no budget; unknown -> allowed/excess null; a standalone F4/F5 annex benchmark cannot authorize any charge or excess.","accessory":"documented valuation minus proved returned credit once; uncertainty -> null; do not also add the same credit to the audit line","fitnessAdminFee":"within shared penalty budget when substantively a penalty; F5 or C2 by route; E7 applies only to online","aggregate":"known excess subtotal only; unresolved lines remain unresolved","academy":"미입증 교재·사은품은 허용·초과 null. 적용 제외·다른 경로 선택이면 학원 산식으로 배송비·위약금을 판정하지 않는다. 온라인 사실이 입증된 별도 경로에서만 E7 등으로 독립 대조. 평생교육시설은 LE0/L7 근거. 확정 초과 소계는 확정 행만 합산."},"caseExtensions":{"reviewItems":"cross-reference to rules-changes adjudication","auditCheck":"call audit_vendor_reply with the same resolved track input and vendorReply; match expectedDeductions by code or position for duplicate codes, including required and forbidden clauses","liveFitness":"fitness_unrouted has facts only, no legal-route instruction. Run these cases through the same routing as the public tool.","citationCheck":"Compare per-track appliedClauses and distinct source IDs/locators, not URL alone; also inspect that track in a combined action pack. Forbidden identifiers must be absent.","recoveryCheck":"Pass fixture events and optional recoveryHistoryComplete at the live request root to audit_vendor_reply and build_action_pack; compare expected fields at the recovery ledger, also for legacy events. Do not infer actual payment from calc-only outputs.","presentationCheck":"At the named track, check the public amounts plus action pack, audit and rendered summary/draft: each required numeric row has the same label, nature and amount; includedIn denotes the visually marked subset. No numeric entry in a forbidden nature (a null/미확인 label or omission is fine). Historical reproductions are case-explanation only. Never print the hidden alias or sum overlapping rows.","textChecks":"Check literal fragments on the specified real output or published tool input description. Compare each listed fragment independently, on that surface only."},"amountFields":{"requestedRefundKrw":{"label":"환급·결제취소 요청액(전체)","nature":"requested_refund","meaning":"Independently supported original substantive settlement principal for this claim, irrespective of tender, before execution; includes cancellation portion and, if applicable, the F9 statutory addition. Separate deposit, separate interest and defense excluded. A request draft is not dispatch. For online sales, count only the supported paid/authorized portion actually being unwound, once. A merely unpaid, never-authorized purchase price is not money to refund or cancel. Includes eligible tuition under academy or lifelong statutes once; no duplicated price, books, optional interest, or installment ceiling."},"cancellationRequestedKrw":{"label":"카드 청구 정지·취소 요청액","equivalentProcessorLabel":"결제 청구 정지·취소 요청액","nature":"cancellation_request","relation":"included_in_requestedRefundKrw","meaning":"Covered unsettled amount to ask the processor to stop/cancel under E8. Zero if verified cash or fully seller-settled, null if unknown. Neither acceptance nor a cash credit."},"defenseCeilingKrw":{"label":"남은 할부금 중 지급거절 상한","nature":"defense_ceiling","meaning":"Maximum eligible unpaid installments at refusal; no cash payout or automatic debit stop."},"actualReceivedKrw":{"label":"실제 돌려받은 금액(확인분)","nature":"actual_received","meaning":"Sum of distinct final net consumer receipts proven in the case (bank deposit or posted issuer credit returning money the consumer had already paid). Exclude authorization void before payment, offers, requests, defense acceptance and money returned only to processor. Never use event date alone."},"confirmedUnbilledCancellationKrw":{"label":"청구 전에 취소된 금액(확인분)","nature":"unbilled_cancellation_confirmed","meaning":"Confirmed final void with no prior consumer payment; same movement cannot also be actualReceivedKrw."},"receivedPriceRefundKrw":{"label":"판매자가 이미 받은 대금 중 환급 대상액","nature":"component","meaning":"Art18(2) received portion in covered withdrawal. May overlap with original principal; does not imply seller already refunded consumer."},"annexReferenceKrw":{"label":"분쟁해결기준에 따른 합의 제안액","nature":"annex_reference","meaning":"Annex-only benchmark, selectable in a negotiation draft; excluded from entitlement, deadlines, receivables and allowed-deduction totals."},"reportedCaseAmountKrw":{"label":"공개 조정 사례의 환급액","consultationLabel":"공개 상담에서 제시한 금액","nature":"reported_case","meaning":"Historical case only, no inference about user entitlement, payment or acceptance."}},"amountPresentation":{"applyTo":["result","amounts[]","summary","triage_case","audit_vendor_reply","build_action_pack","caseTableText","generated_letter"],"aliasDisplay":false,"requestDisplay":"render original gross once; if cancellation portion positive, prefix that line with 이 중; draft uses outstanding action/state if confirmed, never re-demands performed principal","zeroAndNull":"No route -> omit its cards; unresolved applicable amount -> null/미확인. Zero only for a proven zero or a rule that gives none. Never imply actualReceivedKrw=0 from missing events.","historical":"positive reportedCaseAmountKrw on public evidence only, posted receipts still require individual evidence","fractional":"nature follows underlying legal basis even if amount is exact or both integer neighbors are shown","conflictingClaims":"when statutory routes overlap never add same price twice; separate verified deposit, interest and independent unpaid installment ceiling","negotiation":"when only Annex applies, negotiate its labelled figure but no definitive demand, automatic overdue or verified excess","resolvedChoice":"annexReferenceKrw and proposed F2 cash alternative remain a proposal until an independently supported monetary basis; replacement alone or an election to request money is not performance.","sourceRouting":"Source registry is a candidate pool, not an instruction to attach all sources to every output. Project actual source IDs and locators for each branch before merging. K0-only contains no P0/BR; a mixed case may have P0 only in the relevant money branch.","conditionalContract":"For a verified contract with cash/replacement options and unexercised choice, a conditional refundIfChosenKrw may be shown only as 금전 반환 선택 시 계약상 금액, outside requested_refund. Annex-only F2 never populates that field."},"recoveryEvidence":{"input":"live.events and live.recoveryHistoryComplete scoped to the same case as of asOf; audit/pack share the same evaluator","eventGate":"money kind + posted final consumer-side event + positive or proved zero amount + verified original transaction link; reject ambiguous channel/effect, pending, reversals or post-asOf as proof of recovery A stable trace on the actual original claim must be confirmed; evidence=posted already requires a verified link. Undated/default fields on legacy economic events never establish payment; request the missing proof.","identity":"movementId means one underlying economic movement (not an order or payment authorization); same movement on bank and issuer counts once even with different row references; distinct partial receipts remain distinct; resolve contradictory or ambiguous duplicate evidence before summing","noHistory":"null when no confirmed movement of that type and history incomplete; complete verified history with none -> 0; a known subtotal of positive unambiguous verified movements is a lower bound while history incomplete; conflicts -> review/null for affected totals","state":"unverified when no sufficient records; partial for a reliable nonzero lower bound and incomplete history; complete for reconciled full history; review for conflicting identity, unclear legacy card effect or unresolved reversal","balance":"Only on fully reconciled ledger: deduct each paid-principal receipt and final unbilled void once from original principal net of proved offsets; never subtract defense. Allocation unresolved, incomplete history or incompatible totals -> outstanding unknown/review. Actual receipts can include separately identified principal, deposit or interest; deduct only the matching portion from its own balance.","unbilled":"Proven pre-charge void closes only that outstanding cancellation component; never classify it as paid cash. A prior charge or an already paid installment needs its own consumer credit evidence.","scope":"If a settlement/recovery history changes between steps, use the same as-of source and report net final positions for that case. Record partial refunds distinctly; no invented interest, deposits or cash equivalent of defensive relief."},"historicalInput":"Public-case reporting is restricted to verified origin K1..K5 and reference fixtures. A matching live input is assessed on its own evidence; never promote a case amount to the user's requested or received field.","academy":{"entry":"calc_academy_refund; dispatch from triage_case and reuse in audit_vendor_reply/build_action_pack. Case key and public live key: academy.","clauseIds":["L0","L1","L2","L3","L4","L5","L6","L7","L8","LE0","LE6","LE7S","L9"],"fixture":"academy supplies the documented simulation facts. academy_facts supplies none; use it for genuinely absent fields. Both base tags are fixture-only.","sourcesVerifiedOn":"2026-11-28","versionLabel":"2026-12-03.9","branchOrder":["classify institution and authority","verify independent withdrawal/termination bases and consumer election","statutory school or lifelong route and reason","reconcile covered paid period, teaching mode and evidence","add future prepaid months if applicable","derive deadline and confirmed execution separately"],"quality":"Subjective dissatisfaction alone supplies no numeric damages; separately established voluntary withdrawal may still qualify.","basis":["statutory_academy","statutory_lifelong","annex_reference","unresolved","case_contract"],"money":"requestedRefundKrw/refundKrw is the original gross education claim. Use case_contract only for an evidenced favorable L9 amount. Preserve the statutory comparison and its deadline; do not add the two. E8 requires separate withdrawal; H defense and actual recovery stay separate.","dateDefaults":"5 calendar days including intervening holidays; roll endpoint with T0; base asOf is hypothetical case date; source record verification is dated independently.","status":"calculated, zero, fractional, review, out_of_scope, reference, alternate_route. A known component is never promoted to a total if remaining covered lines are unresolved.","fractional":"issued cents not stipulated: refundKrw/requestedRefundKrw null + refundExact/neighboring won; case-specific Korean Ministry lifelong-session final 10-won truncation limited to that verified guidance.","feeLedger":"paidKrw is total actually paid. Sum included_paid_component once; already_included_no_second_payment has no separate paid movement; reconcile included + distinct sale + unresolved cash to paidKrw. Differing labels, refunds outside the tuition ledger or double-applied refunds -> review. Keep unrelated separate sale outside academy.","independentChecks":"An academy-only safe stop does not suppress independently substantiated E/H eligibility or K0 guidance. Missing learner authority withholds individualized demands while preserving general information. Verified unpaid tuition supports delay days only; actual receipts, including other components, require the same complete recovery evidence as .4.","stageConsistency":"개시 전 전액·개시 후 구간 적용 전에 해당 경로의 개시일, 경과일·시간·회차, 실제 수강을 대조한다. 서로 다른 사실이면 단일액을 보류한다. 결석 및 단순 로그인은 경과 수업의 증거를 대체하지 않는다. started와 잔여 전 회차만으로 2/3를 확정하지 말고 첫 회차 시각·휴보강을 확인한다.","citations":"학원 L0~L6, 평생교육시설 LE0/L7/LE6(해당 회차제만 LE7S). 평생시설 원금·공제는 LE0/L7, 요청서 제목·본문은 학습비. 업체 회신·1372·계산과 문서에 같은 근거. 교육 권고는 AEDU, 업종 제외 비교만 ANET. 교육 경로의 P0도 해당 근거만 투영하고 체육시설 표 A를 제외한다.","basisReview":"For materially conflicting supported methods present ascending conditional alternatives. If the statutory education route, event date and a positive obligation under both are independently established, its five-day deadline survives amount review. No enforceable deadline when even liability or route selection is open."}},"publicHolidayCalendar":{"id":"KR-GOV-202612-202712","timezone":"Asia/Seoul","from":"2026-12-01","through":"2027-12-31","verified":true,"verifiedOn":"2026-11-27","sources":["HOLREG","CAL26","CAL27","CAL27B","ASTRO27"],"publicHolidayWeekdays":["Sunday"],"weekendDays":["Saturday","Sunday"],"additionalClosedDates":["2026-12-25","2027-01-01","2027-02-06","2027-02-07","2027-02-08","2027-02-09","2027-03-01","2027-05-01","2027-05-03","2027-05-05","2027-05-13","2027-06-06","2027-07-17","2027-07-19","2027-08-15","2027-08-16","2027-09-14","2027-09-15","2027-09-16","2027-10-03","2027-10-04","2027-10-09","2027-10-11","2027-12-25","2027-12-27"],"namedDates":[{"date":"2026-12-25","name":"기독탄신일"},{"date":"2027-01-01","name":"1월 1일"},{"date":"2027-02-06","name":"설날 전날"},{"date":"2027-02-07","name":"설날"},{"date":"2027-02-08","name":"설날 다음 날"},{"date":"2027-02-09","name":"대체공휴일(설날)","substituteFor":"2027-02-07"},{"date":"2027-03-01","name":"3·1절"},{"date":"2027-05-01","name":"노동절"},{"date":"2027-05-03","name":"대체공휴일(노동절)","substituteFor":"2027-05-01"},{"date":"2027-05-05","name":"어린이날"},{"date":"2027-05-13","name":"부처님오신날"},{"date":"2027-06-06","name":"현충일"},{"date":"2027-07-17","name":"제헌절"},{"date":"2027-07-19","name":"대체공휴일(제헌절)","substituteFor":"2027-07-17"},{"date":"2027-08-15","name":"광복절"},{"date":"2027-08-16","name":"대체공휴일(광복절)","substituteFor":"2027-08-15"},{"date":"2027-09-14","name":"추석 전날"},{"date":"2027-09-15","name":"추석"},{"date":"2027-09-16","name":"추석 다음 날"},{"date":"2027-10-03","name":"개천절"},{"date":"2027-10-04","name":"대체공휴일(개천절)","substituteFor":"2027-10-03"},{"date":"2027-10-09","name":"한글날"},{"date":"2027-10-11","name":"대체공휴일(한글날)","substituteFor":"2027-10-09"},{"date":"2027-12-25","name":"기독탄신일"},{"date":"2027-12-27","name":"대체공휴일(기독탄신일)","substituteFor":"2027-12-25"}],"liveCalendarProjection":["from","through","weekendDays","additionalClosedDates","verified"],"basis":"nationwide_published_calendar_as_of_verifiedOn","coverageEndPolicy":"If counting or rolling requires an uncovered day, return null unless a separately verified calendar covers the boundary."},"inputDefs":{"nonnegative":{"type":"integer","minimum":0},"date":{"type":"string","format":"date","pattern":"^[0-9]{4}-[0-9]{2}-[0-9]{2}$"},"rational":{"type":"object","additionalProperties":false,"required":["numerator","denominator"],"properties":{"numerator":{"type":"integer"},"denominator":{"type":"integer","minimum":1}}},"fitnessInput":{"type":"object","additionalProperties":false,"properties":{"base":{"enum":["gym","notice","sports","historic_annex","historic_notice","fitness_unrouted"]},"provider":{"enum":["fitness_facility","facility_pt","yoga","pilates","independent_trainer","academy","statutory_membership","unknown"]},"issue":{"enum":["termination","operator_cannot_continue","normal_use_impaired","advertised_mismatch","injury","requested_transfer"]},"cause":{"enum":["closure","breakdown","relocation","suspension","capacity","other"]},"fault":{"enum":["consumer","provider","disputed","unknown"]},"unit":{"enum":["day","session","month","hour","mixed"]},"stage":{"enum":["before","after","unknown"],"description":"기간권 약정 시작일 또는 횟수권 첫 이용일을 바탕으로 확인한 개시 전·후."},"usageEvidence":{"enum":["agreed","resolved","disputed","unknown"]},"evidence":{"enum":["confirmed","disputed","unknown"]},"bonus":{"enum":["included_in_total","not_contracted","ambiguous"]},"gift":{"enum":["unused","inspection_opening_only","used_documented","not_documented","none"]},"claimedUsed":{"type":"array","items":{"$ref":"#/$defs/nonnegative"}},"roundingEvidence":{"enum":["K1_used_floor"]},"paidKrw":{"$ref":"#/$defs/nonnegative"},"agreedKrw":{"$ref":"#/$defs/nonnegative"},"agreedPenaltyKrw":{"$ref":"#/$defs/nonnegative"},"caseAppliedPenaltyKrw":{"$ref":"#/$defs/nonnegative"},"totalUnits":{"$ref":"#/$defs/nonnegative"},"usedUnits":{"$ref":"#/$defs/nonnegative"},"visits":{"$ref":"#/$defs/nonnegative"},"depositKrw":{"$ref":"#/$defs/nonnegative"},"unitPriceKrw":{"$ref":"#/$defs/nonnegative"},"vendorUnitPriceKrw":{"$ref":"#/$defs/nonnegative"},"accessoryKrw":{"$ref":"#/$defs/nonnegative"},"returnedAccessoryCreditKrw":{"$ref":"#/$defs/nonnegative"},"penaltyClaimKrw":{"$ref":"#/$defs/nonnegative"},"alsoInjury":{"type":"boolean"},"transferOnly":{"type":"boolean"},"equivalentReplacementOffered":{"type":"boolean"},"terminationReceived":{"type":"boolean"},"accessoryTermsDocumented":{"type":"boolean"},"vendorUnitPricePreviouslyAgreed":{"type":"boolean"},"eligibleGeneralUser":{"type":"boolean"},"facilityRegistered":{"type":"boolean"},"otherRemedyAgreement":{"type":["boolean","null"],"description":"이 분쟁의 해결방법을 달리 정한 의사표시. true는 유효한 별도 의사표시 확인, false는 없음 확인, null·누락은 미확인. 반환사유·금액 약정(separateRefundTerms)과 개별 사실을 분리한다."},"separateRefundTerms":{"type":["boolean","null"],"description":"false는 반환사유·금액을 따로 약정하지 않았다고 확인한 상태다. 일부만 확인했거나 약정 여부를 모르면 null 또는 생략."},"withinContractTerm":{"type":"boolean"},"penaltyOrRefundRestriction":{"type":"boolean"},"continuousSupply":{"type":"boolean"},"statutoryWithdrawalApproved":{"type":"boolean"},"academyScheduleApplies":{"type":"boolean"},"depositReturnAgreement":{"type":"boolean"},"individualOrder":{"type":"boolean"},"irreparableLoss":{"type":"boolean"},"advanceSeparateNotice":{"type":"boolean"},"writtenConsent":{"type":"boolean"},"presentedAsAvailable":{"type":"boolean"},"supplyProved":{"type":"boolean"},"noUnitDispute":{"type":"boolean"},"contractOn":{"$ref":"#/$defs/date"},"firstUseOn":{"$ref":"#/$defs/date"},"periodStartOn":{"$ref":"#/$defs/date"},"periodEndOn":{"$ref":"#/$defs/date"},"freezeStartOn":{"$ref":"#/$defs/date"},"freezeEndOn":{"$ref":"#/$defs/date"},"reasonOn":{"$ref":"#/$defs/date"},"terminatedSentOn":{"$ref":"#/$defs/date"},"terminatedReceivedOn":{"$ref":"#/$defs/date"},"contractCalendarMonths":{"$ref":"#/$defs/nonnegative"},"observedStageNote":{"type":"string"},"personalReasonPreventsUse":{"type":["boolean","null"],"description":"일반이용자의 개인 사정으로 시설을 계속 이용할 수 없게 되었는지. 귀책자 표기와 별도로 확인한다."},"operatorCannotContinue":{"type":["boolean","null"],"description":"고장·휴업으로 정상 이용이 곤란한 것과 별도로, 사업자의 영업 지속 불능이 확인된 상태."},"refundTermsValidity":{"enum":["valid","void_confirmed","disputed","unknown"]},"terminationDayIncluded":{"type":["boolean","null"]},"returnedGoodsReceivedOn":{"$ref":"#/$defs/date"},"generalRefundObligationDueOn":{"$ref":"#/$defs/date","description":"일반 차액채무의 별도 확인된 이행기. 해지일 또는 반환물 수령일에서 추정하지 않는다."},"generalRefundPaidOn":{"$ref":"#/$defs/date"},"supportedPenaltyKrw":{"$ref":"#/$defs/nonnegative","description":"계약 당시 위약금액을 모를 때 당사자의 유효한 사후 합의로 특정되고 적용 법령에도 부합하는 위약금액. 업체 요구액과 구분한다."},"penaltyBasisEvidence":{"enum":["documented_settlement","seller_claim_only","unknown"]},"caseResolution":{"type":"object","additionalProperties":false,"required":["kind","evidence","samePartiesAndClaim"],"properties":{"kind":{"enum":["contract","bilateral_settlement","effective_mediation","proposal"]},"evidence":{"enum":["verified","disputed","unknown"]},"samePartiesAndClaim":{"type":"boolean"},"amountKrw":{"$ref":"#/$defs/nonnegative"},"adoptsAnnexFormula":{"type":"boolean","description":"유효한 개별 계약이 바로 이 청구의 별표 Ⅱ 산식을 반환 약정으로 명시적으로 편입했는지 확인. 단순 법령 안내·상담 언급은 false 또는 미확인."},"remedySelected":{"enum":["money","equivalent_facility","unknown"],"description":"F2 대안이 계약에 함께 편입된 경우 입증된 선택이다."}},"description":"원사건의 금액·적용 범위·유효성과 당사자 확인 결과. 계약은 유효한 개별 정산 약정, 화해는 상호 양보·합의, 조정은 양 당사자의 수락 또는 제67조 법정 수락 요건까지 확인해야 verified다. 단순 제안은 확인돼도 요청 원금이 되지 않는다. 유효한 계약이 해당 별표 산식을 명시적으로 편입했다면 액수 대신 adoptsAnnexFormula=true를 받을 수 있다. 산식의 단위·귀책·해지·F2 선택이 확인될 때만 해당 계약을 근거로 계산한다. 명시액과 산식이 충돌하면 review.","anyOf":[{"required":["amountKrw"]},{"required":["adoptsAnnexFormula"],"properties":{"kind":{"const":"contract"},"adoptsAnnexFormula":{"const":true}}}]}}},"onlineInput":{"type":"object","additionalProperties":false,"properties":{"base":{"enum":["online_goods","online_digital","historic_goods","online_unverified"]},"reason":{"enum":["ordinary","mismatch","both"]},"goodsType":{"enum":["physical","service","digital"]},"documentStatus":{"enum":["complete","not_received","address_missing","address_changed","unknown"]},"supplyStatus":{"enum":["supplied","unsupplied","unknown"]},"exception":{"enum":["none","consumer_damage","inspection_opening_only","substantial_use_loss","time_and_resale_loss","copyable_opened","started","custom","disputed"]},"safeguards":{"enum":["adequate","absent","disputed"]},"digitalTrial":{"enum":["none","partial_preview","limited_time","limited_access","information_if_trials_impracticable","unknown"]},"noticeMode":{"enum":["written","oral","draft","unknown"],"description":"일반적 서면 발송과 실제 도달한 다른 통지, 작성한 초안을 구분."},"priceKrw":{"$ref":"#/$defs/nonnegative"},"agreedWindowDays":{"$ref":"#/$defs/nonnegative"},"startedPriceKrw":{"$ref":"#/$defs/nonnegative"},"unstartedPriceKrw":{"$ref":"#/$defs/nonnegative"},"supportedConsumedCostKrw":{"$ref":"#/$defs/nonnegative"},"interestYearDays":{"$ref":"#/$defs/nonnegative"},"distanceB2C":{"type":"boolean"},"priceFullyPaid":{"type":"boolean"},"contractOrSupplyDisputed":{"type":"boolean"},"addressPreventedNormalWithdrawal":{"type":"boolean"},"obstructionQualified":{"type":"boolean"},"customIndividual":{"type":"boolean"},"irreparableLoss":{"type":"boolean"},"advanceSeparateNotice":{"type":"boolean"},"writtenConsent":{"type":"boolean"},"digitalNotice":{"type":"boolean"},"divisible":{"type":"boolean"},"mismatchProved":{"type":"boolean"},"consumerAgreedToRestriction":{"type":"boolean"},"productionStarted":{"type":"boolean"},"sourceRuleInScope":{"type":"boolean","description":"통신판매 계약 및 해당 품목의 철회 근거 적용 여부. 온라인 학원 수강권은 E1~E8의 요건을 독립 심사한다. 학원이라는 이유만으로 false를 입력하지 않는다."},"contractOn":{"$ref":"#/$defs/date"},"documentOn":{"$ref":"#/$defs/date"},"suppliedOn":{"$ref":"#/$defs/date"},"addressKnownOn":{"$ref":"#/$defs/date"},"addressCouldKnowOn":{"$ref":"#/$defs/date"},"obstructionEndedOn":{"$ref":"#/$defs/date"},"mismatchKnownOn":{"$ref":"#/$defs/date"},"mismatchCouldKnowOn":{"$ref":"#/$defs/date"},"sentOn":{"$ref":"#/$defs/date"},"noticeReceivedOn":{"$ref":"#/$defs/date"},"returnShippedOn":{"$ref":"#/$defs/date"},"returnReceivedOn":{"$ref":"#/$defs/date"},"refundedOn":{"$ref":"#/$defs/date"},"withdrawalRequestedOn":{"$ref":"#/$defs/date"},"documentSupplyOrder":{"enum":["document_no_later_than_supply","document_later_than_supply","unknown"]},"paymentMethod":{"enum":["cash","bank_transfer","credit_card","equivalent_processor","unknown"]},"sellerReceivedSettlement":{"type":["boolean","null"]},"consumerChargedDueToDelay":{"type":["boolean","null"]},"consumerChargedKrw":{"$ref":"#/$defs/nonnegative"},"consumerChargedOn":{"$ref":"#/$defs/date"},"sellerRefundedProcessorOn":{"$ref":"#/$defs/date"},"processorRefundedConsumerOn":{"$ref":"#/$defs/date"},"partialCostClaimed":{"type":["boolean","null"]},"partialConsumptionBasis":{"enum":["devalued_consumable_component_cost","consumed_identical_divisible_units_supply_cost","other","unknown"]},"partialCostSettlementConfirmed":{"type":["boolean","null"]},"customLossEvidence":{"enum":["substantiated_independent_loss","unsupported","unknown"]},"noEarlierAddressOpportunityConfirmed":{"type":"boolean"},"processorDelayPeriodVerified":{"type":"boolean"},"processorFirstLateOn":{"$ref":"#/$defs/date"},"processorLastLateOn":{"$ref":"#/$defs/date"},"sellerReceivedAmountKrw":{"$ref":"#/$defs/nonnegative","description":"철회 대상 가격 중 판매자가 실제 수령한 정산·현금액. 부분정산은 원장으로 확인한다."},"unsettledAuthorizedAmountKrw":{"$ref":"#/$defs/nonnegative","description":"동일 철회분에서 결제업자에게 승인됐으나 판매자 정산 전인 금액. 이미 받은 가격 부분과 겹치지 않는다."},"authorizedPriceKrw":{"$ref":"#/$defs/nonnegative","description":"이번 철회 대상 중 결제업자가 승인한 원거래 총액. 정산 여부가 불명이어도 원승인·유효한 철회 범위가 확인되면 전체 요청액을 특정할 수 있다."},"consumerPaidAmountKrw":{"$ref":"#/$defs/nonnegative","description":"보호 대상 철회분에서 현금·계좌이체로 실제 지급한 금액. 미입금이 확인되면 0, 지급 내역 불명이면 생략한다."}}},"installmentInput":{"type":"object","additionalProperties":false,"properties":{"base":{"enum":["card","other_credit","direct","card_unverified"]},"channel":{"enum":["credit_card","other_indirect","direct"]},"consumerTransaction":{"type":"boolean"},"scopeExclusion":{"type":"boolean"},"appliesAsConsumer":{"type":"boolean"},"supplyBeforeFull":{"type":"boolean"},"originalInstallmentContract":{"type":"boolean"},"buyerSellerCreditorAgreement":{"type":["boolean","null"],"description":"제2조 제6호 전체 사실. 해당 재화 대금을 위한 신용에 관해 신용제공자와 소비자·할부거래업자 사이에 약정이 확인됐는지. 내부 가맹점 계약서 제출은 필수 아님."},"responseRecordComplete":{"type":"boolean","description":"해당 수신인의 적기 불수용 통지 유무를 확인할 자료가 완비된 경우. 우편함 미도착만으로 true가 되지 않는다."},"verifiedNoRefusal":{"type":"boolean","description":"필요 기간 내 사업자의 불수용 통지가 실제로 없었다는 자료가 확인된 경우."},"termMonths":{"$ref":"#/$defs/nonnegative"},"payments":{"$ref":"#/$defs/nonnegative"},"priceKrw":{"$ref":"#/$defs/nonnegative"},"upfrontPaidKrw":{"$ref":"#/$defs/nonnegative"},"paidInstallmentsKrw":{"type":"array","items":{"$ref":"#/$defs/nonnegative"}},"unpaidInstallmentsKrw":{"type":"array","items":{"$ref":"#/$defs/nonnegative"}},"ground":{"enum":["not_formed_or_void","cancelled_rescinded_or_terminated","supply_missing_by_due_date","warranty_not_performed","default_defeats_purpose","valid_statutory_withdrawal","none","disputed"]},"notice":{"enum":["draft","written_sent","written_received","other_confirmed","unknown"]},"recipient":{"enum":["merchant","credit_provider","both"]},"sentOn":{"$ref":"#/$defs/date"},"receivedOn":{"$ref":"#/$defs/date","description":"이전 입력의 단일 수신인 수령일. both이면 개별 수령일을 물어본다. 명시한 개별 수령일과 모순되면 확인한다."},"refusalOn":{"$ref":"#/$defs/date"},"responseCheckedThrough":{"$ref":"#/$defs/date"},"scopeExclusionReason":{"type":"string"},"creditArrangementEvidence":{"enum":["matched_original_installment_records","issuer_confirms_purchase_credit","issuer_only_conversion_confirmed","unknown","conflicting"]},"merchantReceivedOn":{"$ref":"#/$defs/date"},"creditorReceivedOn":{"$ref":"#/$defs/date"},"merchantResponseEvidence":{"enum":["no_timely_notice_verified","timely_refusal_verified","in_transit_or_disputed","mailbox_only","unknown"]},"creditorResponseEvidence":{"enum":["no_timely_notice_verified","timely_refusal_verified","in_transit_or_disputed","mailbox_only","unknown"]},"defenseWaiver":{"enum":["unfavorable_art16_violation_confirmed","disputed","none"]},"contractDocumentUnclear":{"type":"boolean"},"interpretationSpecialAgreement":{"type":"boolean"},"consumerReadRefusalOn":{"$ref":"#/$defs/date","description":"소비자가 실제로 읽은 날. 불수용 통지의 객관적 도달일과 구별한다."}}},"kcaInput":{"type":"object","additionalProperties":false,"properties":{"base":{"enum":["kca"]},"businessState":{"enum":["open","closed","insolvent","suspended","unknown"]},"evidence":{"enum":["substantiated","can_supplement","cannot_substantiate","unknown"],"description":"보완할 수 있는 자료 부족과 증명 자체가 불가능한 경우를 구별."},"relation":{"enum":["consumer_business","business_use","employment","private_sale","unknown"]},"otherADR":{"enum":["none","pending","completed","unknown"]},"contactable":{"type":"boolean"},"locatable":{"type":"boolean"},"consulted":{"type":"boolean"},"governmentSupplied":{"type":"boolean"},"lawsuitPending":{"type":"boolean"},"unresolvedAfterConsult":{"type":"boolean"},"lossOfContactDueToBusinessState":{"type":"boolean"},"onlineGuidanceReceived":{"type":["boolean","null"]},"withinOnlineApplicationWindow":{"type":["boolean","null"]},"submissionStage":{"enum":["none","registered","agency_receipt_confirmed","unknown"]},"agencyStopNotice":{"enum":["unsuitable_with_reason","litigation_stop","none","unknown"]},"agencyKnowsSuit":{"type":["boolean","null"]},"governmentSupplyExceptionClaimed":{"type":"boolean"}}},"academyInput":{"type":"object","additionalProperties":false,"properties":{"base":{"enum":["academy","academy_facts"]},"institution":{"enum":["registered_academy","reported_teaching_center","registered_reading_room","registered_lifelong_facility","individual_tutor","overseas_program","other_special_regime","unknown"]},"providerEvidence":{"enum":["verified","unknown","disputed"]},"domestic":{"type":"boolean"},"requester":{"enum":["adult_learner","minor_learner","legal_representative","authorized_agent","contracting_parent","payer_only","unknown"]},"authorityEvidence":{"enum":["verified","unknown","disputed"]},"reason":{"enum":["learner_withdrawal","operator_unable","registration_revoked","teaching_suspended","closure","relocation","statutory_isolation","quality_only","misrepresentation","overcapacity","unqualified_teacher","unknown"]},"reasonEvidence":{"enum":["verified","unknown","disputed"]},"reasonOn":{"$ref":"#/$defs/date"},"occursAtMidnight":{"type":"boolean"},"serviceUnavailable":{"type":["boolean","null"]},"formalIsolation":{"type":["boolean","null"]},"stage":{"enum":["before","started","unknown"]},"period":{"enum":["up_to_one_month","over_one_month","unknown"]},"mode":{"enum":["onsite","remote_recorded","remote_live","reading_room","unknown"]},"billing":{"enum":["period","sessions","unknown"]},"paidKrw":{"$ref":"#/$defs/nonnegative","description":"이 거래에서 공급자/별도 판매자에게 실제 낸 영수증 합계. feeLines에서 별도 매매와 중복 표시를 제외해 반환대상 P를 확정한다. 권면가격이나 카드 항변 잔여금으로 대체하지 않는다."},"feeEvidence":{"enum":["tuition_only","itemized","unknown"]},"feeLines":{"type":"array","items":{"type":"object","additionalProperties":false,"required":["kind","amountKrw","scope","evidence"],"properties":{"kind":{"enum":["tuition","practice_materials","other_statutory_expense","separate_book_sale","teaching_handout_in_tuition","registration_as_tuition","disputed"]},"amountKrw":{"$ref":"#/$defs/nonnegative"},"scope":{"enum":["included_paid_component","already_included_no_second_payment","separate_sale","unresolved"]},"evidence":{"enum":["verified","unknown","disputed"]}}}},"totalMinutes":{"$ref":"#/$defs/nonnegative"},"elapsedMinutes":{"$ref":"#/$defs/nonnegative"},"scheduleEvidence":{"enum":["verified","unknown","disputed"]},"totalSessions":{"$ref":"#/$defs/nonnegative"},"elapsedScheduledSessions":{"$ref":"#/$defs/nonnegative"},"attendedSessions":{"$ref":"#/$defs/nonnegative"},"equalSessionMinutes":{"type":["boolean","null"]},"sessionMinutes":{"type":"array","items":{"$ref":"#/$defs/nonnegative"},"description":"현재 유상기간 모든 예정 회차의 순수 교습분, 휴강·보강 조정 후"},"elapsedSessionMinutes":{"type":"array","items":{"$ref":"#/$defs/nonnegative"},"description":"포기 시점까지 실제로 경과한 예정 교습분(부분 진행 회차 포함), 동일 회차 중복 제외"},"billingMonths":{"type":"array","items":{"type":"object","additionalProperties":false,"required":["role","paidKrw"],"properties":{"role":{"enum":["past","current","future"]},"paidKrw":{"$ref":"#/$defs/nonnegative"}}}},"monthAllocationEvidence":{"enum":["verified","unknown","disputed"]},"contractStartOn":{"$ref":"#/$defs/date"},"contractEndOn":{"$ref":"#/$defs/date"},"currentMonthStartOn":{"$ref":"#/$defs/date"},"currentMonthEndOn":{"$ref":"#/$defs/date"},"totalCoveredDays":{"$ref":"#/$defs/nonnegative"},"elapsedCoveredDays":{"$ref":"#/$defs/nonnegative"},"postedDailyKrw":{"$ref":"#/$defs/nonnegative"},"actualStudyValueKrw":{"$ref":"#/$defs/nonnegative"},"contentEvidence":{"enum":["verified","unknown","disputed"]},"equalContentUnitValues":{"type":"boolean"},"totalContentUnits":{"$ref":"#/$defs/nonnegative"},"streamedUnits":{"type":"array","items":{"type":"string","minLength":1},"description":"이 필드에는 완강·전체 학습가치가 확인된 고유 단위만 넣는다. 부분 재생은 actualStudyValueKrw 또는 review."},"downloadedUnits":{"type":"array","items":{"type":"string","minLength":1}},"openedUnits":{"type":"array","items":{"type":"string","minLength":1}},"completeUsageLog":{"type":"boolean"},"remainingSessions":{"$ref":"#/$defs/nonnegative"},"billingMonthSessionCounts":{"type":"array","items":{"type":"object","additionalProperties":false,"required":["role","sessions"],"properties":{"role":{"enum":["past","current","future"]},"sessions":{"$ref":"#/$defs/nonnegative"}}}},"originalDisposition":{"enum":["prompt_termination","continued_then_terminated","unknown"]},"otherRemedyAgreement":{"type":["boolean","null"]},"noticeEvidence":{"enum":["effective","draft","disputed"]},"paymentState":{"enum":["verified_unpaid_through_asof","payment_unknown","verified_performance"]},"performedOn":{"$ref":"#/$defs/date"},"onlineGroundAssessed":{"enum":["separately_valid","not_applicable","requires_review"]},"chosenRoute":{"enum":["academy","online","undecided"]},"equalSessionPrices":{"type":"boolean"},"certifiedPaidScope":{"enum":["merchant_tuition_receipt_full","unknown"]},"refundRequestedOn":{"$ref":"#/$defs/date","description":"해당 반환 요청이 실제 발생한 날. 포기일과 같으면 둘 다 입증한 날짜를 입력. 요청서 작성일은 제외."},"contentStructure":{"enum":["session_units","continuous","unknown"],"description":"별표 3 비고 4의 녹화 콘텐츠 구성. 기간 결제 여부와 별도로 확인한다."},"totalClassDays":{"$ref":"#/$defs/nonnegative","description":"평생교육시설 학습비 징수기간에 편성된 총수업일 수"},"elapsedClassDays":{"$ref":"#/$defs/nonnegative","description":"평생교육시설이 수업을 제공할 수 없게 된 날 전까지의 수업일 수"},"favorableAgreement":{"type":"object","additionalProperties":false,"required":["evidence","refundKrw"],"properties":{"evidence":{"enum":["verified","disputed","unknown"]},"refundKrw":{"$ref":"#/$defs/nonnegative"},"dueOn":{"$ref":"#/$defs/date"}},"description":"동일 학원 계약·포기 사유에 관한 사전 약정의 전체 반환액과 입증된 약정 지급일. 검증된 유리한 약정만 채택."}}},"recoveryEvent":{"type":"object","additionalProperties":false,"required":["kind","on"],"properties":{"id":{"type":"string","minLength":1},"kind":{"enum":["cash_refund","card_cancellation","card_defense_notice_sent","card_issuer_accepted","card_issuer_refused","vendor_refused","kca_consulted","kca_applied"]},"on":{"$ref":"#/$defs/date"},"amountKrw":{"$ref":"#/$defs/nonnegative"},"counterparty":{"type":"string","minLength":1},"reference":{"type":"string","minLength":1},"movementId":{"type":"string","minLength":1},"evidence":{"enum":["posted","pending","disputed","reversed"]},"cardEffect":{"enum":["paid_price_credit","unbilled_void","unknown"]}}},"live":{"type":"object","additionalProperties":false,"required":["version","asOf","input"],"properties":{"version":{"enum":["2026-11-27.1","2026-11-27.2","2026-11-27.3","2026-11-28.4","2026-11-29.5","2026-11-30.6","2026-12-01.7","2026-12-02.8","2026-12-03.9"]},"asOf":{"$ref":"#/$defs/date"},"calendar":{"type":"object","additionalProperties":false,"required":["from","through","weekendDays","additionalClosedDates","verified"],"properties":{"from":{"$ref":"#/$defs/date"},"through":{"$ref":"#/$defs/date"},"weekendDays":{"type":"array","uniqueItems":true,"items":{"enum":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]}},"additionalClosedDates":{"type":"array","uniqueItems":true,"items":{"$ref":"#/$defs/date"}},"verified":{"type":"boolean"}}},"input":{"type":"object","additionalProperties":false,"properties":{"fitness":{"allOf":[{"$ref":"#/$defs/fitnessInput"},{"not":{"anyOf":[{"required":["base"]},{"required":["caseAppliedPenaltyKrw"]},{"required":["roundingEvidence"]}]}}]},"online":{"allOf":[{"$ref":"#/$defs/onlineInput"},{"not":{"anyOf":[{"required":["base"]},{"required":["consumerAgreedToRestriction"]}]}}]},"installment":{"allOf":[{"$ref":"#/$defs/installmentInput"},{"not":{"anyOf":[{"required":["base"]}]}}]},"kca":{"allOf":[{"$ref":"#/$defs/kcaInput"},{"not":{"anyOf":[{"required":["base"]}]}}]},"academy":{"allOf":[{"$ref":"#/$defs/academyInput"},{"not":{"required":["base"]}}]}},"minProperties":1},"events":{"type":"array","items":{"$ref":"#/$defs/recoveryEvent"},"maxItems":200},"recoveryHistoryComplete":{"type":"boolean","description":"기준일까지 원사건 관련 계좌·카드의 원장·정정 거래 전부를 확인했을 때만 true. 미입력은 미확인."}}}}};
return { RULES_DATA };
})();
// ---- src/rules.ts
const __m_src_rules = (() => {
// 규칙값·출처(rules.json)와 적용 조항의 출처 URL·시행일·기준일, 전국 공휴일 달력.
                                           
const { RULES_DATA } = __m_src_rules_data;

const RULES      = RULES_DATA;
const RULE_IDS           = Object.keys(RULES.rules);
const OUTPUT_RULES_VERSION         = RULES.runtime.outputRulesVersion;

// 사건 달력이 없을 때 쓰는 전국 공휴일 달력(토·일·지정 공휴일 합집합).
const H = RULES.publicHolidayCalendar;
const NATIONAL_CALENDAR           = {
  id: H.id,
  from: H.from,
  through: H.through,
  weekendDays: [...new Set        ([...H.weekendDays, ...H.publicHolidayWeekdays])],
  additionalClosedDates: H.additionalClosedDates,
  verified: H.verified === true,
};

function param(id        , key        )      {
  const rule = RULES.rules[id];
  if (!rule || !(key in rule.parameters)) throw new Error(`규칙 값 없음: ${id}.${key}`);
  return rule.parameters[key];
}

function assertRule(id        )       {
  if (!RULES.rules[id]) throw new Error(`알 수 없는 조항: ${id}`);
}

// 같은 조문의 판본이 여럿 등록된 출처는 기준일에 시행 중인 판본만 인용한다(시행일~effectiveUntil).
// 판본이 하나뿐인 출처와 가장 이른 등록 판본보다 이른 기준일은 종전대로 그 판본을 인용한다.
function inForceOn(sourceId        , asOf        )          {
  const s = RULES.sources[sourceId];
  if (s.supersededBy && s.effectiveUntil < asOf) return false;
  if (s.supersedes && asOf < s.effectiveDate) return false;
  return true;
}

// omit: 조항별로 이 판단에 투영하지 않는 출처(예: 교육비 경로의 P0에서 체육시설 표 A).
function citeClauses(ids                  , asOf        , omit                           ) {
  const set = new Set(ids);
  return RULE_IDS.filter((id) => set.has(id)).map((id) => {
    const r = RULES.rules[id];
    const drop = omit?.get(id);
    return { id, title: r.title, locator: r.locator, asOf: r.asOf, citations: r.citations.filter((c                ) => !drop?.has(c.id) && inForceOn(c.id, asOf)) };
  });
}
return { RULES, RULE_IDS, OUTPUT_RULES_VERSION, NATIONAL_CALENDAR, param, assertRule, inForceOn, citeClauses };
})();
// ---- src/text.ts
const __m_src_text = (() => {
// 고정 문구. 같은 코드에는 언제나 같은 문장이 나온다.
const { RULES } = __m_src_rules;

// 사용자 화면의 금액 이름(규칙 스키마 runtime.amountFields). 같은 이름·같은 성격·같은 금액이 결과·서류·사건표에 똑같이 나온다.
const F = RULES.runtime.amountFields;
const AMOUNT_LABEL                         = {
  requestedRefundKrw: F.requestedRefundKrw.label,
  cancellationRequestedKrw: F.cancellationRequestedKrw.label,
  cancellationRequestedProcessor: F.cancellationRequestedKrw.equivalentProcessorLabel,
  defenseCeilingKrw: F.defenseCeilingKrw.label,
  actualReceivedKrw: F.actualReceivedKrw.label,
  confirmedUnbilledCancellationKrw: F.confirmedUnbilledCancellationKrw.label,
  receivedPriceRefundKrw: F.receivedPriceRefundKrw.label,
  annexReferenceKrw: F.annexReferenceKrw.label,
  reportedCaseAmountKrw: F.reportedCaseAmountKrw.label,
  reportedConsultation: F.reportedCaseAmountKrw.consultationLabel,
};

function won(n        )         {
  const s = String(Math.abs(n));
  let out = '';
  for (let i = 0; i < s.length; i++) {
    if (i > 0 && (s.length - i) % 3 === 0) out += ',';
    out += s[i];
  }
  return `${n < 0 ? '-' : ''}${out}원`;
}

// 경계·산식 후보 금액: 원 단위면 그대로, 원 미만이 남으면 분수(예: 200,000/3원)로 쓴다.
const optionText = (x                                                     )         =>
  typeof x === 'number' ? won(x) : x.denominator === 1 ? won(x.numerator) : `${won(x.numerator).slice(0, -1)}/${x.denominator}원`;

const wonOrDash = (n                           )         => (typeof n === 'number' ? won(n) : '미확정');

// 금액을 정하지 않았을 때의 고정 문구. 결과 요약·서류·사실표·사건표가 같은 말과 같은 이유를 쓰고, 0원과 구분한다.
const UNDETERMINED = '금액을 확정하지 않음';
const undetermined = (why        )         => `${UNDETERMINED}(${why})`;
const wonOr = (n                           , why        )         => (typeof n === 'number' ? won(n) : undetermined(why));
// 돌려받은 돈은 '정하지 않음'이 아니라 증빙이 없어서 '미확인'이다.
const wonOrUnverified = (n                           )         => (typeof n === 'number' ? won(n) : '미확인(최종 반영이 확인된 기록 없음)');

// 요청액이 null인 이유(체육시설·온라인 결과 공통). 같은 상태면 같은 이유를 쓴다.
function requestedWhy(status        , r                     )         {
  if (typeof r.annexReferenceKrw === 'number' || typeof r.annexIfConsumerKrw === 'number' || r.annexReferenceExact || r.annexIfConsumerExact) return '분쟁해결기준만 근거라 합의 제안액으로만 표시';
  if (typeof r.reportedCaseAmountKrw === 'number') return '공개 사례 재현이라 본인 요청액이 아님';
  // 교육비(학원·평생교육시설) 결과에만 있는 필드: 경로 선택, 경계 해석, 신청 권한.
  if (status === 'alternate_route') return '같은 교육비를 다른 경로(온라인 청약철회)로 청구하기로 함';
  if (r.ifAcademyRouteKrw !== undefined || (Array.isArray(r.need) && r.need.includes('route_election'))) return `${r.route === 'lifelong_education_act' ? '평생교육법 학습비 반환' : '학원법 반환'}과 온라인 청약철회 중 청구 경로를 고르면 정해짐`;
  if (r.boundaryOptionsKrw || r.boundaryOptionsExact) return '경계 시점의 해석이 확인되지 않아 두 금액을 함께 표시';
  if (r.basisOptionsKrw || r.basisOptionsExact) return '두 산식의 결과가 달라 우선 근거를 확인할 때까지 두 금액을 함께 표시';
  if (r.nextTrack === 'authority_check') return '신청 권한이 확인되지 않음';
  if (Array.isArray(r.need) && r.need.includes('negative_result_review')) return '산식 결과가 0원 미만';
  if (status === 'conditional') return '귀책 입장이나 조건을 고르면 정해짐';
  if (status === 'fractional' || r.refundExact) return '원 미만이 남아 하나로 정하지 않음';
  if (status === 'out_of_scope' || status === 'stop') return '계산 범위 밖';
  return '확인할 사실이 남음';
}

// 회수 원장 상태(사용자 화면용).
const LEDGER_LABELS                         = {
  unverified: '확인된 입금 없음',
  partial: '일부만 확인(전체 미확인)',
  complete: '전체 확인',
  review: '기록이 서로 맞지 않아 보류',
};

// 사용자에게 보이는 서류 머리말에만 쓰는 이름. 도구 이름·서버 이름은 중립으로 둔다.
const BRAND = '환불 정산소';
const DOC_HEADER = `${BRAND} · 자동 작성 초안(보내기 전 확인용)`;

// 금액의 성격. 요청 환급액·지급거절 상한·실제 입금액은 서로 더하지 않는다.
const NATURE_LABELS                         = {
  requested_refund: '요청액(독립된 근거가 있는 원금, 아직 받은 돈 아님)',
  cancellation_request: '요청액 중 카드·결제 청구 정지·취소 요청분(현금 입금 아님)',
  defense_ceiling: '지급거절 상한(남은 할부금을 거절할 수 있는 최대액, 현금 환급 아님)',
  actual_received: '실제 돌려받은 돈(확인된 최종 입금·카드 대금 환급)',
  unbilled_cancellation_confirmed: '청구 전에 최종 취소된 금액(현금 입금 아님)',
  component: '계산 요소(요청액을 만드는 중간값)',
  annex_reference: '합의 제안액(분쟁해결기준만 근거, 청구·공제·회수에 쓰지 않음)',
  reported_case: '공개 사례 금액(다른 사건의 결과, 본인 요청액·입금 아님)',
  deposit_refund: '별도 반환 대상 보증금',
  delay_interest: '지연배상(원금과 별도인 추정액)',
};

const NEED_LABELS                         = {
  // 체육시설
  issue_type: '분쟁 유형(일반 해지, 영업 중단, 이용 곤란, 광고 불일치, 상해, 양도 요청)',
  provider_type: '계약 상대(등록 헬스장, 그 시설의 PT, 요가, 필라테스, 독립 강사 등)',
  provider_and_contract_structure: '실제 계약 상대·결제처와 체육시설 등록 여부',
  paid_amount: '실제 결제한 이용료(가입비 포함, 보증금 제외)',
  contract_units: '계약 총일수 또는 총횟수',
  used_units: '경과일수 또는 실제 이용횟수',
  used_units_exceed_total: '이용량이 계약 총량보다 큼: 계약 단위와 이용 기록 다시 확인',
  contract_days_or_sessions: '월·시간 단위 계약을 실제 일수·횟수로 확인할 계약서(월을 30일로 바꾸지 않음)',
  stage_usage_conflict: '개시 전이라는데 이용 기록이 있음: 첫 이용일·약정 시작일 확인',
  attendance_or_booking_records: '출석·예약·서명 기록(업체 장부와 소비자 기록 대조)',
  contract_period_and_freeze_records: '계약 시작·종료일과 휴회·연장 기록',
  fault_choice: '해지 사유를 소비자 사정·사업자 사정 중 어느 쪽으로 주장할지 선택(엔진은 귀책을 정하지 않음)',
  advertisement_and_actual_service_evidence: '광고·계약서 사본과 실제 제공 내용 자료',
  proof_of_use_impairment: '고장·이전·휴업 등으로 실제 이용이 곤란했다는 자료',
  injury_loss_and_causation: '진료비 등 손해 증빙과 인과관계 자료(상해 배상은 별도 산정)',
  contract_transfer_terms: '양도 조건이 적힌 계약서·회원 약정',
  bonus_period_terms: '증정·연장 기간이 계약 범위에 들어가는지 보여 주는 계약서·광고',
  freeze_agreement_terms: '휴회 약정 내용과 기간',
  termination_day_usage: '해지 통지가 도달한 날을 이용 가능일로 세는지 계약서 확인',
  negative_result_review: '산식 결과가 0원 미만: 만료·공급·위약금 청구 가능성 확인(소비자 추가 채무로 보지 않음)',
  refund_reason_date: '반환 사유가 생긴 날(본인 사정으로 이용할 수 없게 된 날·영업 중단일, 3영업일 기한 계산용)',
  facility_registration_and_user_type: '등록 체육시설인지와 일반이용자인지(체육시설법 반환기준·3영업일 기한 판단용)',
  separate_refund_terms: '반환 사유·금액을 따로 정한 약정이 없는지(체육시설법 반환기준·3영업일 기한 판단용)',
  personal_inability_or_operator_discontinuation: '본인 사정(이사 등)으로 실제 이용할 수 없게 되었는지, 또는 사업자가 영업을 계속할 수 없는지(체육시설법 반환기준·3영업일 기한 판단용)',
  continuous_contract_terms: '계약기간(1개월 이상), 위약금·환급 제한 조항, 계약기간 중 해지인지',
  contract_date_version: '계약일(2019-11-19 이전 계약은 계속거래 고시 적용 판본 확인)',
  agreed_total: '지급하기로 한 총계약대금(보증금 제외)',
  agreed_penalty_terms: '계약서의 위약금 조항(없거나 낮으면 그 금액이 기준)',
  unit_price_or_allocation_basis: '계약서의 1회·1일·1개월 단가 또는 배분 근거',
  termination_receipt_date: '해지 의사가 업체에 도달한 날과 그 증빙',
  deposit_terms: '보증금 반환 약정',
  other_dispute_resolution_terms: '이 분쟁의 해결방법을 달리 정한 의사표시(약관·약정)가 있는지',
  contract_amount_formula_conflict: '계약서의 명시 금액과 편입한 산식 중 어느 것을 따르는지',
  remedy_election: '금전 반환과 동급 시설 이용 중 무엇을 골랐는지',
  case_resolution_amount: '합의·조정·약정에서 정한 금액',
  consumer_paid_amount: '철회 대상 중 실제로 지급한(입금·결제된) 금액',
  settlement_split: '판매자 정산분과 미정산 승인분이 철회 금액과 맞는 원장 내역',
  recovery_proof: '돌려받은 돈의 원장 증빙(최종 반영·원거래 연결·카드 처리 효과)',
  recovery_history_complete: '기준일까지 계좌·카드 원장 전체를 확인했는지(그래야 남은 금액을 정함)',
  refund_route_facts: '별도 반환 약정 유무·효력, 본인 사정상 이용 불가 여부와 그 날짜, 계속거래 요건(1개월 이상·위약금 약정)',
  surviving_terms_after_void_clause: '무효인 환불 조항을 뺀 나머지 약정(위약금·반환 시기)과 채무 이행기',
  refund_terms_validity: '반환 약정이 유효한지(다툼 여부)',
  penalty_basis_conflict: '계약서 위약금과 사후 합의 위약금 중 어느 것이 유효한지',
  accessory_terms_and_value: '부가상품 가격 고지·서면 동의 자료와 반환가치',
  special_order_terms: '개별 주문 생산 예외 자료(중대한 손해·사전 별도 고지·서면 동의)',
  // 온라인
  covered_distance_contract: '국내 사업자와 맺은 통신판매(온라인) 계약인지',
  withdrawal_reason: '철회 사유(단순 변심, 표시·광고·계약과 다름, 둘 다)',
  goods_type: '상품 유형(실물, 용역, 디지털콘텐츠)',
  price: '실제 결제 금액',
  supply_date: '공급받은 날(아직 공급 전이면 미공급)',
  contract_document_date: '계약내용 서면(주문 확인 등)을 받은 날, 또는 공급보다 먼저 받았는지',
  contract_document_status: '계약내용 서면을 받았는지, 사업자 주소가 적혀 있었는지',
  address_known_date: '사업자 주소를 알았거나 알 수 있었던 날',
  address_prevented_withdrawal: '주소 변경 등으로 정상 기간에 철회할 수 없었는지',
  obstruction_end_date: '판매자의 철회 방해가 끝난 날',
  exception_facts: '철회 제한 사유(훼손·사용·복제·개시·주문제작)의 실제 사실',
  seller_restriction_notice_or_trial: '판매자가 철회 제한을 잘 보이게 표시했거나 시험 사용 등을 제공했는지',
  digital_notice_and_trial: '디지털콘텐츠 철회 제한 표시와 시험 사용(미리보기·기간 제한·기능 제한) 제공 여부',
  custom_order_requirements: '주문제작 4요건(개별 생산, 중대한 피해, 사전 별도 고지, 서면 동의)',
  unstarted_part_price: '아직 제공되지 않은 부분의 가격',
  mismatch_evidence: '표시·광고·계약 내용과 다르다는 자료',
  mismatch_could_know_date: '불일치를 알 수 있었던 날(실제로 안 날보다 이르면 그날)',
  notice_mode: '철회 통지 방식(서면·전자문서 발송인지, 구두인지)',
  notice_dispatch_date: '철회 서면을 발송한 날',
  send_written_notice_by_deadline: '기한 안에 서면(전자문서 포함) 철회 통지 발송',
  seller_return_receipt_date: '판매자가 반품을 받은 날(택배 접수일이 아님)',
  address_could_know_date: '사업자 주소를 더 일찍 알 수 있었는지(알 수 있었던 날)',
  address_window_conflict: '주소를 안 날이 배송보다 앞설 때 주소 기준 기간과 배송 후 보호의 관계 검토',
  production_stage_and_loss_conflict: '제작 전인데 주장하는 회복 불가 손실의 구체적 증빙',
  partial_cost_claim_status: '업체가 일부 소비 비용을 실제로 청구하는지',
  partial_cost_basis: '청구한 소비 비용이 시행령 제24조 범주에 드는지와 공급비 증빙',
  payment_method: '결제수단(현금·계좌이체, 카드 등)',
  seller_settlement_status: '판매자가 카드 등 결제 대금을 정산받았는지',
  consumer_charged_amount: '소비자에게 실제로 청구·인출된 금액',
  processor_delay_facts: '판매자 지연으로 소비자가 실제 결제한 금액과 지연 기간',
  holiday_calendar: '해당 기간의 확인된 공휴일 달력(calendar 입력)',
  interest_day_count_basis: '연도 걸침·윤년 구간의 지연이자 연 환산 일수',
  // 카드 할부
  installment_channel: '할부 유형(신용카드, 그 밖의 간접할부, 직접할부)',
  installment_schedule: '할부 기간(첫 회~마지막 회 개월 수)과 납부 횟수',
  supply_timing: '대금 완납 전에 공급받기로 했는지',
  original_sales_slip: '처음부터 할부로 결제했는지 보여 주는 매출전표',
  creditor_agreement: '가맹점과 카드사(신용제공자) 사이 약정 여부',
  purchase_credit_arrangement: '그 구매대금에 신용을 제공한 약정 자료(원할부 전표와 같은 구매의 카드사 명세 대조, 또는 카드사 확인)',
  applies_as_consumer_check: '상행위 목적이어도 사실상 소비자로 볼 사정이 있는지',
  creditor_receipt_date: '카드사가 서면을 받은 날(카드사 7영업일 회신 기한 계산용)',
  receipt_date_conflict: '입력한 수령일들이 서로 맞지 않음: 수신인별 실제 수령일 확인',
  defense_waiver_terms: '항변을 배제·제한하는 특약의 내용과 효력',
  interpretation_special_agreement: '불명확한 계약 기재의 해석에 관한 별도 약정 내용',
  merchant_receipt_date: '가맹점이 서면을 받은 날(가맹점 5영업일 회신 기한 계산용)',
  consumer_purpose: '상행위 목적 구매인지',
  reconciled_installment_ledger: '계약금·낸 할부금·남은 할부금 합계가 할부가격과 맞는 명세',
  installment_price: '할부가격(계약금 + 전체 할부금)',
  defense_ground: '항변 사유(미공급·해지·하자 등)를 보여 주는 자료',
  unpaid_installment_ledger: '거절 시점의 남은 할부금 명세',
  dispatch_date: '서면 통지를 발송한 날',
  recipient_receipt_date: '카드사(또는 사업자)가 서면을 받은 날',
  notice_to_credit_provider: '카드사(신용제공자)에게 보내는 서면 통지',
  // 소비자원
  relation: '소비자와 사업자 사이의 소비 거래인지',
  consultation_status: '1372 상담을 거쳤는지와 미해결인지',
  merchant_contact: '업체 연락·소재 확인 여부',
  contact_loss_cause: '연락 두절이 폐업·부도 등 때문인지',
  claim_evidence: '계약서·영수증 등 입증자료',
  government_supply_exception: '국가·지자체 공급 제외의 법령상 단서가 실제로 적용되는지',
  government_supply: '국가·지자체가 공급한 것인지',
  other_adr: '다른 분쟁조정기구 신청 여부',
  lawsuit: '소송 진행 여부',
  // 학원·교습소·독서실·평생교육시설
  provider_and_course_classification: '계약 상대의 등록·신고 유형(학원·교습소·독서실·평생교육시설 등)과 해당 과정의 적용법 증빙',
  authority_for_learner: '신청인의 권한(학습자 본인·법정대리인·위임받은 대리인)과 미성년자 해지의 동의 여부(대금을 낸 사실만으로는 권한이 아님)',
  route_election: '같은 교육비를 학원법 반환과 온라인 청약철회 중 어느 경로로 청구할지 선택',
  documented_ground_or_voluntary_waiver: '수강 포기 의사 표시 또는 폐원·교습 불능·허위광고 등 반환 사유를 보여 주는 자료(강의 질 불만만으로는 금액을 정하지 않음)',
  effective_waiver_or_reason_date: '수강 포기 의사를 학원에 실제로 전달한 날과 전달 자료(작성만 한 문안은 기산일이 아님)',
  inability_to_provide: '학원이 계약한 수업이나 학습장소를 실제로 제공할 수 없게 된 사실과 그 날짜(이전 안내만으로는 부족)',
  academy_isolation_order_or_learner_waiver: '학원법 제5조의2에 따른 학원의 격리 조치 자료(개인 병결·자발 결석은 해당하지 않음) 또는 수강 포기 의사 표시',
  academy_paid_scope: '학원이 실제로 받은 교습비 범위(카드사에서 전액 정산받았는지)',
  fee_line_classification: '추가로 낸 금액이 교습비·기타경비·별도 매매 교재 중 무엇인지 보여 주는 영수증·안내문',
  fee_ledger_reconciliation: '영수증 합계와 교습비·별도 매매 항목 합계가 맞는 납부 명세',
  tuition_paid_amount: '해당 교습기간에 실제로 낸 교습비등(영수증 합계)',
  course_start_status: '교습이 시작됐는지(첫 수업 전인지)와 그 기록',
  teaching_mode: '수업 방식(대면, 원격 녹화, 원격 실시간)',
  contract_period_month: '교습기간이 한 달 이내인지(계약 시작·종료일), 여러 달이면 월별 납부액',
  monthly_paid_allocation: '여러 달 과정의 월별 납부액 배분(할인 반영)과 지금 달·이후 달 구분 자료',
  instruction_schedule_records: '교습 시간표와 경과 기록(학원 장부와 소비자 기록 대조)',
  session_duration_schedule: '회차별 예정 교습시간(분)이 적힌 시간표(회당 길이가 다를 때)',
  scheduled_instruction_minutes: '해당 교습기간(현재 달)의 총 예정 교습시간(분)',
  elapsed_instruction_minutes: '포기 시점까지 시간표상 지나간 교습시간(분, 개인 결석과 무관)',
  schedule_exceeds_total: '경과 교습시간이 총 교습시간보다 큼: 시간표와 경과 기록 다시 확인',
  exact_third_boundary_basis: '정확히 1/3 경과 시점에 적용할 해석 근거(직접 행정해석 미확인이라 두 금액 중 하나로 정하지 않음)',
  exact_half_cutoff: '정확히 1/2을 마치고 다음 교습 시작 전에 포기했는지 보여 주는 교습 종료·포기 시각 기록',
  lifelong_boundary_basis: '평생교육시설 시간제에서 정확한 경계 시점에 적용할 해석 근거(직접 해석 미확인)',
  posted_daily_fee: '독서실이 게시한 1일 이용료(교습비등)',
  covered_days: '유상 계약기간의 총일수와 시작일부터 사유 발생 전날까지의 일수(또는 계약 시작·종료일과 사유 발생일)',
  covered_days_conflict: '계약 시작·종료일·사유 발생일과 입력한 일수가 서로 맞지 않음',
  actual_study_and_download_records: '실제 수강(재생)·저장 기록 전체와 그 부분의 약정 가치(로그인·접속 기록만으로는 부족)',
  content_unit_values: '강좌별 약정 가격 또는 같은 가치 강좌라는 자료와 총 강좌 수',
  remote_shutdown_basis: '원격 강의 중단에서 실제 수강가치 공제와 남은 기간 일할 중 우선 근거',
  remaining_sessions: '포기 시점의 해당 달 남은 회차와 그 달의 총회차(휴강·보강 반영)',
  monthly_session_counts: '여러 달 회차제의 월별 회차 수와 회차당 가격이 같은지(또는 월별 납부액)',
  refund_request_date: '평생교육시설 회차제 지침 적용을 정할 실제 반환 요청일(요청서 작성일이 아님, 포기일과 같으면 그 날)',
  prior_session_guidance: '2024-04-19 전에 한 반환 요청이라 현 교육부 회차 지침(구간·10원 미만 절사)을 적용하지 않음: 당시 기준 확인',
  stage_evidence_conflict: '개시 전·후 표시와 수강·사용·경과 기록 또는 시작일·사유일이 서로 맞지 않음: 실제 시작 시점과 원장 확인',
  first_session_cutoff: '개시 후인데 모든 회차가 남았다는 기록: 첫 회차 시작 시각·포기 시각과 휴강·보강 확인',
  recorded_content_structure_or_value: '녹화 콘텐츠가 회차 단위로 구성됐는지(별표 3 비고 4) 또는 실제 학습분의 금전 가치(단순 열람만으로는 공제하지 않음)',
  remote_live_basis: '실시간 원격 수업에서 시간표 경과 산식과 실제 수강가치 공제 중 우선 근거(두 금액이 다름)',
  billing_period_conflict: '한 달 이내·초과 표기와 계약 시작·종료일 또는 월별 납부 장부가 서로 맞지 않음',
  current_month_dates: '여러 달 이용권의 현재 계약 월 시작일·종료일(사용일수는 그 달 시작일부터 셈)',
  independent_center_refund_ground: '신고 교습소의 별도 반환 사유(포기 의사 전달 또는 교습 제공 불능) 자료(학원법 제5조의2 격리는 학원의 조치)',
  lifelong_daily_allocation: '평생교육시설 학습비의 일 단위 배분 근거(달력일과 총수업일 중 어느 분모인지 보여 주는 계약·시간표)',
  lifelong_remote_shutdown_basis: '평생교육시설 비실시간 원격 과정을 제공할 수 없게 된 때 일 단위 계산(별표 3 제1호)과 실제 학습분 공제(비고 4) 중 우선 근거(두 금액이 다름)',
  recorded_content_value_conflict: '회차로 구성된 녹화 콘텐츠에서 열거나 저장한 회차로 산출한 학습분과 따로 입력한 실제 학습가치가 서로 맞지 않음: 학습 기록과 가치 근거 확인',
  study_value_conflict: '같은 가치 강좌·회차의 고유 수강·저장 수로 산출한 수강·학습분과 따로 입력한 실제 가치가 서로 맞지 않음: 수강 기록과 가치 근거 확인',
  termination_timing_after_discovery: '허위·과장 등 사실을 안 직후 해제했는지, 계속 수강한 뒤 해지했는지',
  academy_reason_date: '수강 포기 의사를 전달한 날 또는 폐원·교습 불능·격리가 시작된 날(5일 반환기한 계산용)',
  // 공통
  item_category: '품목(헬스장, PT, 요가, 필라테스, 온라인 실물·디지털 등)',
  facts_for_track: '해당 트랙의 사실 입력',
};

// 평생교육시설 결과에서 학원법 용어 대신 쓰는 확인 항목 이름(나머지는 NEED_LABELS 그대로).
const LIFELONG_NEED_LABELS                         = {
  route_election: '같은 교육비를 평생교육법 학습비 반환과 온라인 청약철회 중 어느 경로로 청구할지 선택',
};

// 평생교육시설 경로가 든 결과는 요약·출력 봉투·분류 도구 모두 같은 이름을 쓴다.
const needLabels = (lifelong         )                         => (lifelong ? { ...NEED_LABELS, ...LIFELONG_NEED_LABELS } : NEED_LABELS);

const STATUS_LABELS                         = {
  precedent: '공개 조정 결과 재현',
  reference: '품목별 기준 참고 산정',
  statutory_reference: '법령 기준 참고 산정',
  conditional: '선택(귀책 등)이나 조건에 따라 금액이 달라짐',
  agreed: '이 사건 당사자의 합의·조정·약정 금액',
  alternatives: '환급과 대체 이용 중 선택',
  fractional: '원 미만이 남아 분수와 원 단위 범위로 표시',
  review: '보완 필요: 확인할 사실이 남음',
  out_of_scope: '계산 범위 밖',
  calculated: '법령 반환기준으로 산정',
  zero: '법령 반환기준상 반환액 0원',
  alternate_route: '같은 대금을 다른 경로로 청구',
  withdrawable: '철회 가능',
  part_only: '일부만 철회 가능',
  expired: '기한 경과',
  excluded: '철회 제한 사유 해당',
  ineligible: '할부 항변 요건 미충족',
  no_unpaid: '남은 할부금 없음',
  notice_needed: '카드사 서면 통지 필요',
  notified: '통지함, 회신 확인 단계',
  deemed_accepted: '기한 내 불수용 통지가 없어 수용 간주',
  supplement: '자료 보완 후 진행',
  consult_first: '1372 상담 먼저',
  assessable: '피해구제 신청 가능',
  routed: '트랙 배정 완료',
  stop: '계산하지 않음(안전 멈춤)',
  paid: '지급 완료',
  partially_paid: '일부 지급',
  disputed: '다툼',
  awaiting: '회신·입금 대기',
  ready: '서류 준비됨',
  invalid_input: '입력 오류',
};

const GROUND_LABELS                         = {
  not_formed_or_void: '할부계약이 성립하지 않았거나 무효',
  cancelled_rescinded_or_terminated: '할부계약이 취소·해제 또는 해지됨',
  supply_missing_by_due_date: '약정한 공급 시기까지 재화·용역의 전부 또는 일부가 공급되지 않음',
  warranty_not_performed: '하자담보책임이 이행되지 않음',
  default_defeats_purpose: '그 밖의 채무불이행으로 계약 목적을 달성할 수 없음',
  valid_statutory_withdrawal: '다른 법률에 따라 정당하게 청약을 철회함',
};

const GROUND_ITEM                         = {
  not_formed_or_void: 1,
  cancelled_rescinded_or_terminated: 2,
  supply_missing_by_due_date: 3,
  warranty_not_performed: 4,
  default_defeats_purpose: 5,
  valid_statutory_withdrawal: 6,
};
return { AMOUNT_LABEL, won, optionText, wonOrDash, UNDETERMINED, undetermined, wonOr, wonOrUnverified, requestedWhy, LEDGER_LABELS, BRAND, DOC_HEADER, NATURE_LABELS, NEED_LABELS, LIFELONG_NEED_LABELS, needLabels, STATUS_LABELS, GROUND_LABELS, GROUND_ITEM };
})();
// ---- src/output.ts
const __m_src_output = (() => {
// 모든 도구가 같은 순서·같은 필드로 내는 출력 봉투. 시간·난수를 쓰지 않아 같은 입력이면 같은 바이트가 나온다.
                                           
                                         
const { bracket, exact, toInt } = __m_src_rational;
const { OUTPUT_RULES_VERSION, RULES, assertRule, citeClauses } = __m_src_rules;
const { NATURE_LABELS, NEED_LABELS, STATUS_LABELS, needLabels } = __m_src_text;

const DISCLAIMER         = RULES.disclaimer;
const ENGINE_VERSION = '0.1.0';

                                                                                                                   
                                                     
                      
         
                        
                            
                       
                       
                                       
                 
                       
                     
                      
                       
                      
               
                
                     
                                                     
                                
                                    
                    
  
                   
                       
                                                          
                                 
                 
                
                  
                    
  
                                                                                                  

const newAcc = ()      => ({ clauses: new Set(), omit: new Map(), need: [], stops: [], notes: [], amounts: [] });

function omitSource(acc     , id        , source        )       {
  if (!acc.omit.has(id)) acc.omit.set(id, new Set());
  acc.omit.get(id) .add(source);
}

// 다른 판단의 조항을 옮긴다. 같은 조항을 두 판단이 쓰면 양쪽 모두 뺀 출처만 계속 뺀다.
function adoptClauses(acc     , other     )       {
  for (const id of other.clauses) {
    const had = acc.clauses.has(id);
    clause(acc, id);
    const theirs = other.omit.get(id);
    const ours = acc.omit.get(id);
    if (!had) {
      if (theirs) acc.omit.set(id, new Set(theirs));
    } else if (ours) {
      if (!theirs) acc.omit.delete(id);
      else for (const s of [...ours]) if (!theirs.has(s)) ours.delete(s);
    }
  }
}

function clause(acc     , ...ids          )       {
  for (const id of ids) {
    assertRule(id);
    acc.clauses.add(id);
  }
}

function need(acc     , code        )       {
  if (!NEED_LABELS[code]) throw new Error(`라벨 없는 확인 항목: ${code}`);
  if (!acc.need.includes(code)) acc.need.push(code);
}

function note(acc     , text        )       {
  if (!acc.notes.includes(text)) acc.notes.push(text);
}

function stop(acc     , code        , message        )       {
  if (!acc.stops.some((s) => s.code === code)) acc.stops.push({ code, message });
}

function amount(acc     , nature                  , item        , label        , value                     , clauses          )       {
  const a         = { nature, natureLabel: NATURE_LABELS[nature], item, label, krw: null, clauses };
  if (typeof value === 'number') a.krw = value;
  else if (value !== null) {
    a.krw = toInt(value);
    if (a.krw === null) {
      a.exact = exact(value);
      a.bracketKrw = bracket(value);
    }
  }
  acc.amounts.push(a);
}

// 원 단위로 떨어지면 정수, 아니면 null과 정확한 분수·이웃한 두 원 단위를 함께 둔다.
function setKrw(r                         , key        , value     , exactKey = `${key.replace(/Krw$/, '')}Exact`, bracketKey = `${key.replace(/Krw$/, '')}BracketKrw`)          {
  const n = toInt(value);
  r[key] = n;
  if (n === null) {
    r[exactKey] = exact(value);
    r[bracketKey] = bracket(value);
    return false;
  }
  return true;
}

function envelope(tool        , ctx     , body      ) {
  return {
    tool,
    engineVersion: ENGINE_VERSION,
    rulesVersion: OUTPUT_RULES_VERSION,
    ...(ctx.inputVersion ? { inputVersion: ctx.inputVersion } : {}),
    rulesVerifiedOn: RULES.asOf          ,
    rulesNextCheckOn: RULES.nextCheckOn          ,
    asOf: ctx.asOf,
    calendars: ctx.calendars.map((c) => ({ id: c.id ?? 'input_calendar', from: c.from, through: c.through, verified: c.verified })),
    status: body.status,
    statusLabel: STATUS_LABELS[body.status] ?? body.status,
    summary: `${body.summary} ${DISCLAIMER}.`,
    result: body.result,
    amounts: body.acc.amounts,
    // LE0은 확인된 평생교육시설 경로에서만 인용하므로 그때는 평생교육법 용어의 이름을 쓴다.
    need: body.acc.need.map((code) => ({ code, label: needLabels(body.acc.clauses.has('LE0'))[code] })),
    stops: body.acc.stops,
    notes: body.acc.notes,
    appliedClauses: citeClauses(body.acc.clauses, ctx.asOf, body.acc.omit),
    disclaimer: DISCLAIMER,
  };
}

function invalidOutput(tool        , errors                                     ) {
  return {
    tool,
    engineVersion: ENGINE_VERSION,
    rulesVersion: OUTPUT_RULES_VERSION,
    rulesVerifiedOn: RULES.asOf          ,
    rulesNextCheckOn: RULES.nextCheckOn          ,
    status: 'invalid_input',
    statusLabel: STATUS_LABELS.invalid_input,
    summary: `입력 형식이 맞지 않아 계산하지 않았습니다(${errors.length}건). ${DISCLAIMER}.`,
    errors,
    disclaimer: DISCLAIMER,
  };
}
return { DISCLAIMER, ENGINE_VERSION, newAcc, omitSource, adoptClauses, clause, need, note, stop, amount, setKrw, envelope, invalidOutput };
})();
// ---- src/dates.ts
const __m_src_dates = (() => {
// T0 기간 계산. 날짜는 'YYYY-MM-DD' 문자열, 내부는 UTC 일수라 시간대·실행 환경에 따라 달라지지 않는다.
const DAY_MS = 86_400_000;
const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

                        
              
               
                  
                        
                                  
                    
  

const isLeap = (y        )          => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

function daysInMonth(y        , m        )         {
  return [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
}

function parts(s        )                                  {
  const m = DATE_RE.exec(s);
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (y < 1900 || mo < 1 || mo > 12 || d < 1 || d > daysInMonth(y, mo)) return null;
  return [y, mo, d];
}

const isValidDate = (s         )          => typeof s === 'string' && parts(s) !== null;

function toDay(s        )         {
  const p = parts(s);
  if (!p) throw new RangeError(`날짜 형식 오류: ${s}`);
  return Date.UTC(p[0], p[1] - 1, p[2]) / DAY_MS;
}

const pad = (n        )         => String(n).padStart(2, '0');

function fromDay(n        )         {
  const dt = new Date(n * DAY_MS);
  return `${dt.getUTCFullYear()}-${pad(dt.getUTCMonth() + 1)}-${pad(dt.getUTCDate())}`;
}

const addDays = (s        , k        )         => fromDay(toDay(s) + k);
const diffDays = (a        , b        )         => toDay(b) - toDay(a);
const weekdayName = (s        )         => WEEKDAYS[new Date(toDay(s) * DAY_MS).getUTCDay()];
const yearOf = (s        )         => Number(s.slice(0, 4));
const maxDate = (a        , b        )         => (a >= b ? a : b);
const minDate = (a        , b        )         => (a <= b ? a : b);

// 초일 불산입 후 역월 계산: 기산일(anchor 다음 날)의 최후 월 대응일 전날, 대응일이 없으면 그 달 말일.
function addMonthsT0(anchor        , months        )         {
  const start = addDays(anchor, 1);
  const [y, m, d] = parts(start) ;
  let ty = y;
  let tm = m + months;
  while (tm > 12) {
    tm -= 12;
    ty += 1;
  }
  if (d <= daysInMonth(ty, tm)) return addDays(`${ty}-${pad(tm)}-${pad(d)}`, -1);
  return `${ty}-${pad(tm)}-${pad(daysInMonth(ty, tm))}`;
}

                                                     

// 앞선 달력부터 그 날짜를 덮는 확인된 달력이 답한다(사건 달력 → 전국 달력). 아무도 덮지 못하면 null.
function isClosed(cals           , s        )                 {
  const list = cals === null ? [] : Array.isArray(cals) ? cals : [cals];
  for (const cal of list) {
    if (cal.verified !== true || s < cal.from || s > cal.through) continue;
    return cal.weekendDays.includes(weekdayName(s)) || cal.additionalClosedDates.includes(s);
  }
  return null;
}

// 말일이 토요일·공휴일이면 다음 비휴일까지 연장. 달력으로 확인할 수 없으면 null(확정 만료일 보류).
function periodEnd(cal           , rawEnd        )                {
  let d = rawEnd;
  for (let i = 0; i < 40; i++) {
    const closed = isClosed(cal, d);
    if (closed === null) return null;
    if (!closed) return d;
    d = addDays(d, 1);
  }
  return null;
}

// 기준일 다음 영업일부터 k번째 영업일. 달력이 덮지 못하면 null.
function addBusinessDays(cal           , anchor        , k        )                {
  let d = anchor;
  let count = 0;
  for (let i = 0; i < 120 && count < k; i++) {
    d = addDays(d, 1);
    const closed = isClosed(cal, d);
    if (closed === null) return null;
    if (!closed) count += 1;
  }
  return count === k ? d : null;
}

// (from, to] 사이 영업일 수. 달력이 덮지 못하는 날이 있으면 null.
function businessDaysBetween(cal           , from        , to        )                {
  let count = 0;
  for (let d = addDays(from, 1); d <= to; d = addDays(d, 1)) {
    const closed = isClosed(cal, d);
    if (closed === null) return null;
    if (!closed) count += 1;
  }
  return count;
}
return { WEEKDAYS, isLeap, daysInMonth, isValidDate, addDays, diffDays, weekdayName, yearOf, maxDate, minDate, addMonthsT0, isClosed, periodEnd, addBusinessDays, businessDaysBetween };
})();
// ---- src/academy.ts
const __m_src_academy = (() => {
// calc_academy_refund: 학원·교습소·독서실(학원법 시행령 별표 4)의 교습비등과 평생교육시설(평생교육법 시행령 별표 3)의 학습비 반환액.
// 구간은 정수 교차곱으로 가르고 금액은 마지막까지 분수로 보존한다. 결과를 바꾸는 사실이 빠지거나 기록끼리 맞지 않으면 금액을 보류하고 need로 되묻는다.
                                         
const Q = __m_src_rational;
const { addDays, addMonthsT0, diffDays, periodEnd } = __m_src_dates;
                                                  
const { amount, clause, need, newAcc, note, omitSource, setKrw, stop } = __m_src_output;
const { param } = __m_src_rules;
const { AMOUNT_LABEL, NATURE_LABELS, STATUS_LABELS, needLabels, requestedWhy, undetermined, won } = __m_src_text;

                                 
                                  
                                                    
                                                                    
                                                                                                        
// 계산 결과: 하나의 금액, 경계 해석이 갈리는 두 금액, 입증된 두 산식이 갈리는 두 금액(낮은 것부터), 또는 보류(null, need는 이미 기록).
                                                                                                                                                          

const ACADEMY = new Set(['registered_academy', 'reported_teaching_center']);
const OPERATOR = new Set(['operator_unable', 'registration_revoked', 'teaching_suspended', 'closure', 'relocation']);
const ANNEX_GROUNDS = new Set(['misrepresentation', 'overcapacity', 'unqualified_teacher']);
// 대금만 낸 사람(payer_only)은 확인 표시가 있어도 권한자가 아니다. 위임을 받았으면 authorized_agent로 입력한다.
const REPRESENTATIVES = new Set(['legal_representative', 'authorized_agent', 'contracting_parent', 'minor_learner']);
const ROUTE                       = { academy: 'academy_act', reading_room: 'reading_room', lifelong: 'lifelong_education_act' };
const BASIS                       = { academy: 'statutory_academy', reading_room: 'statutory_academy', lifelong: 'statutory_lifelong' };
// 평생교육시설은 학원법 조항 대신 평생교육법 조항만 인용한다(분류·권한·원금 LE0, 산식 L7, 기한 LE6, 해당 회차제 LE7S).
const BASE = (kind             )         => (kind === 'lifelong' ? 'LE0' : 'L0');
const FEE = (kind      )         => (kind === 'lifelong' ? 'LE0' : 'L5');
const DUE = (kind      )         => (kind === 'lifelong' ? 'LE6' : 'L6');
const FEE_NAME = (kind      )         => (kind === 'lifelong' ? '학습비' : '교습비등');
const TWO_THIRDS = Q.rat(2, 3);
const HALF = Q.rat(1, 2);
const sum = (xs          )         => xs.reduce((s, x) => s + x, 0);
// 요청서 '계산' 줄에 그대로 쓰는 산식 설명(사실로 다시 만든 문장, 같은 입력이면 같은 문장).
const BEFORE_START = (kind      )         => (kind === 'lifelong' ? '개강 전이라 낸 학습비 전액' : '교습 시작 전이라 낸 교습비등 전액');
const num = (x        )         => won(x).slice(0, -1);
const LATER_MONTHS = ' + 아직 시작하지 않은 이후 선납 월 금액';
// 권한이 확인되지 않은 미성년 학습자에게 실제로 보여 주는 일반 기준(개인 금액·문안은 보류).
const GENERAL_RULE                       = {
  academy: '일반 기준: 교습 시작 전에 그만두면 낸 교습비등 전액, 시작 후에는 총 교습시간 중 지난 시간이 1/3 미만이면 2/3, 1/2 미만이면 1/2, 그 뒤에는 그 달 0원이고 여러 달 선납분은 아직 시작하지 않은 달 금액을 더합니다(학원법 시행령 별표 4).',
  reading_room: '일반 기준: 사용 시작 전에 그만두면 낸 이용료 전액, 사용 후에는 그 달 선납액에서 게시 1일 요금 × 사용일수를 뺀 금액에 아직 시작하지 않은 달 금액을 더합니다(학원법 시행령 별표 4).',
  lifelong: '일반 기준: 개강 전에 그만두면 낸 학습비 전액, 개강 후에는 시간제는 지난 시간 구간, 회차제는 남은 회차 구간(2/3 이상이면 2/3, 1/2 이상이면 1/2)에 따르고 여러 달 선납분은 아직 시작하지 않은 달 금액을 더합니다(평생교육법 시행령 별표 3).',
};

function computeAcademy(a       , ctx     )       {
  const acc = newAcc();
  // 교육 경로의 P0에는 교육업 권고표(AEDU, L8)만 투영하고 체육시설 표 A는 싣지 않는다.
  omitSource(acc, 'P0', 'A');
  const r         = { principalBasis: 'unresolved' };
  const kind = classify(a, acc, r);
  if (kind === 'out_of_scope' || kind === 'review') return done(kind, r, acc);
  r.route = ROUTE[kind];
  if (!authorityVerified(a, kind, acc, r)) return done('review', r, acc);
  if (a.chosenRoute === 'online') {
    clause(acc, 'L8');
    if (a.onlineGroundAssessed === 'separately_valid') {
      r.nextTrack = 'online';
      note(acc, `같은 교육비를 온라인 청약철회로 청구하기로 해 ${kind === 'lifelong' ? '평생교육법상 학습비' : '학원법상'} 반환액을 따로 내지 않습니다. 금액·기한은 check_online_withdrawal 결과를 따르고 두 원금을 더하지 않습니다(L8).`);
      return done('alternate_route', r, acc);
    }
    need(acc, 'route_election');
    return done('review', r, acc);
  }
  const ground = groundOf(a, kind, acc, r);
  if (ground === null) return held(a, kind, acc, r);
  if (ground === 'reference') return annexReference(a, kind, acc, r);
  const method = methodOf(kind, ground, a);
  citeMethod(method, kind, a, acc);
  const P = coveredPaid(a, kind, acc, r);
  if (P === null) return held(a, kind, acc, r);
  r.coveredPaidKrw = Q.toInt(P);
  amount(acc, 'component', 'covered_paid', `반환 대상 ${FEE_NAME(kind)}(P)`, P, [FEE(kind)]);
  if (r.excludedSeparateSaleKrw > 0) amount(acc, 'component', 'separate_sale', '반환 대상에서 뺀 별도 매매 금액', r.excludedSeparateSaleKrw, [FEE(kind)]);
  const out = compute(method, kind, ground, a, P, acc, r);
  if (out === null) return held(a, kind, acc, r);
  const fc = methodClause(method, kind);
  r.principalBasis = BASIS[kind];
  r.formulaClause = fc;
  r.permittedExtraPenaltyKrw = 0;
  let status        ;
  if ('options' in out) {
    // 경계 해석이 미확인이거나 입증된 두 산식이 갈리면 두 금액을 조건부로 보이고 단일 요청액은 내지 않는다.
    const [lo, hi] = out.options;
    const tie = 'tie' in out;
    const key = tie ? 'boundaryOptions' : 'basisOptions';
    if (Q.isInt(lo) && Q.isInt(hi)) r[`${key}Krw`] = [Q.toInt(lo), Q.toInt(hi)];
    else r[`${key}Exact`] = [Q.exact(lo), Q.exact(hi)];
    r.refundKrw = null;
    const [loText, hiText] = !tie
      ? out.basis
      : out.tie === 'third'
        ? ['정확히 1/3 경과를 1/2 반환으로 볼 때의 금액', '정확히 1/3 경과를 2/3 반환으로 볼 때의 금액']
        : ['정확히 1/2 경과를 반환 없음으로 볼 때의 금액', '정확히 1/2 경과를 1/2 반환으로 볼 때의 금액'];
    amount(acc, 'component', tie ? 'boundary_low' : 'basis_low', loText, lo, [fc]);
    amount(acc, 'component', tie ? 'boundary_high' : 'basis_high', hiText, hi, [fc]);
    // 법정 경로·사유일이 확정되고 두 후보가 모두 양수면 반환의무의 기한은 남긴다(금액만 보류).
    deadline(a, kind, ctx, acc, r, Q.cmp(lo, Q.ZERO) > 0);
    status = 'review';
  } else {
    const v = out.value;
    const whole = setKrw(r, 'refundKrw', v, 'refundExact', 'integerBracketKrw');
    amount(acc, 'requested_refund', 'requested_refund', AMOUNT_LABEL.requestedRefundKrw, v, [fc]);
    if (out.truncated) {
      r.exactBeforeTruncation = Q.exact(out.truncated);
      note(acc, `교육부 회차 단위 지침에 따라 최종 합계 정확히 ${out.truncated.n}/${out.truncated.d}원에서 10원 미만을 절사했습니다(LE7S).`);
    }
    deadline(a, kind, ctx, acc, r, Q.cmp(v, Q.ZERO) > 0);
    status = !whole ? 'fractional' : Q.cmp(v, Q.ZERO) === 0 ? 'zero' : 'calculated';
  }
  if (a.favorableAgreement) status = favorable(a, kind, P, acc, r, status);
  if (holdForElection(a, kind, acc, r)) status = 'review';
  lateness(a, kind, ctx, acc, r);
  routeNotes(a, kind, acc, r);
  return done(status, r, acc);
}

// 금액을 정하지 못한 경로도 경로 선택이 남았으면 함께 묻는다(L8: 다른 보류 사유와 누적).
function held(a       , kind      , acc     , r        )       {
  holdForElection(a, kind, acc, r);
  return done('review', r, acc);
}

// L0·LE0: 계약 상대·과정 분류. 자동 계산 대상이 아닌 공급자는 해당 경로로 안내한다.
function classify(a       , acc     , r        )                                   {
  const inst                     = a.institution;
  if (inst === 'individual_tutor') {
    clause(acc, 'L0');
    r.nextTrack = 'education_office_review';
    stop(acc, 'individual_tutor', '개인과외교습자도 학원법 제18조의 반환 대상이 될 수 있지만 이 도구는 자동 계산하지 않습니다. 관할 교육지원청이나 1372 상담으로 확인하세요(L0).');
    return 'out_of_scope';
  }
  if (inst === 'overseas_program' || a.domestic === false) {
    clause(acc, 'L0');
    r.nextTrack = 'other_regime';
    stop(acc, 'overseas_program', '해외 프로그램·해외 공급자는 적용법이 달라 국내 학원 반환기준으로 계산하지 않습니다. 계약서의 준거법·환불 조항과 1372 상담을 확인하세요(L0).');
    return 'out_of_scope';
  }
  if (inst === 'other_special_regime') {
    clause(acc, 'L0');
    r.nextTrack = 'other_regime';
    stop(acc, 'other_special_regime', '학점은행 등 별도 평가인정·특별 규정 과정은 이 반환표로 계산하지 않습니다. 해당 과정의 규정과 1372 상담을 확인하세요(L0).');
    return 'out_of_scope';
  }
  if (inst === 'registered_lifelong_facility' && a.providerEvidence === 'verified') {
    clause(acc, 'LE0', 'L7');
    return 'lifelong';
  }
  clause(acc, 'L0');
  if (!inst || inst === 'unknown' || a.providerEvidence !== 'verified') {
    need(acc, 'provider_and_course_classification');
    return 'review';
  }
  if (inst === 'registered_reading_room') return 'reading_room';
  if (ACADEMY.has(inst)) return 'academy';
  need(acc, 'provider_and_course_classification');
  return 'review';
}

// L0·LE0: 학습자 본인이 아니면 권한 증빙이 확인되어야 개인 요청액을 낸다. 대금 납부(대납 영수증 포함)만으로는 권한이 아니다.
function authorityVerified(a       , kind      , acc     , r        )          {
  const req                     = a.requester;
  if (a.authorityEvidence !== 'disputed' && (req === 'adult_learner' || (REPRESENTATIVES.has(req ?? '') && a.authorityEvidence === 'verified'))) return true;
  const base = BASE(kind);
  need(acc, 'authority_for_learner');
  r.nextTrack = 'authority_check';
  if (req === 'payer_only') {
    note(acc, `${kind === 'lifelong' ? '학습비' : '학원비'}를 낸 사실만으로 해지권이나 환급금을 받을 권한이 생기지 않습니다. 학습자 본인의 위임이 확인되면 다시 계산합니다(${base}).`);
    if (a.authorityEvidence === 'verified') note(acc, `대납 영수증의 확인 표시는 위임·친권·계약자 지위의 증거가 아닙니다. 위임을 받았다면 신청인을 위임받은 대리인(authorized_agent)으로 바꾸고 위임 범위를 확인하세요(${base}).`);
  } else if (req === 'minor_learner') {
    note(acc, `미성년 학습자 단독 해지는 법정대리인(친권자)의 동의나 대리가 필요한지 확인해야 해 개인 요청액·요청서를 보류했습니다(민법 제5·911·920조, ${base}).`);
    note(acc, `${GENERAL_RULE[kind]} 필요한 증빙: 법정대리인 동의서 또는 법정대리인 명의 요청서와 가족관계 확인 자료. 부모가 함께 친권을 행사하더라도(민법 제909조) 모든 사건에 양쪽 서명을 일괄 요구하지 않습니다(${base}).`);
  }
  return false;
}

// 반환 사유. 자진포기는 의사 전달, 운영자 사유는 실제 제공 불능, 격리는 학원의 법정 격리 조치가 확인되어야 한다.
function groundOf(a       , kind      , acc     , r        )                {
  const reason                     = a.reason;
  const opClause = kind === 'lifelong' ? 'L7' : 'L3';
  if (reason === 'learner_withdrawal') {
    const effective = a.noticeEvidence === 'effective' || (a.noticeEvidence === undefined && a.reasonEvidence === 'verified');
    if (effective && a.reasonEvidence !== 'disputed') return 'withdrawal';
    clause(acc, DUE(kind));
    need(acc, 'effective_waiver_or_reason_date');
    r.statutoryWindowEndsOn = null;
    r.refundDueOn = null;
    if (a.noticeEvidence === 'draft') note(acc, `포기 문안을 작성만 했다면 아직 기산일이 아닙니다. ${kind === 'lifelong' ? '시설' : '학원'}에 전달한 날부터 5일을 셉니다(${DUE(kind)}).`);
    return null;
  }
  if (reason && OPERATOR.has(reason)) {
    if (a.serviceUnavailable === true && a.reasonEvidence !== 'disputed') return 'operator';
    clause(acc, opClause);
    need(acc, 'inability_to_provide');
    if (reason === 'relocation') note(acc, `이전 안내만으로는 계약한 수업을 제공할 수 없게 된 것이 아닙니다. 같은 수업을 받을 수 없게 된 사실과 날짜를 확인하세요(${opClause}).`);
    return null;
  }
  if (reason === 'statutory_isolation') {
    // 학원법 제5조의2 격리는 학원설립·운영자(등록 독서실 포함)의 조치다. 신고 교습소·평생교육시설에는 이 사유를 옮기지 않는다.
    if (a.institution === 'reported_teaching_center') {
      clause(acc, 'L3');
      need(acc, 'independent_center_refund_ground');
      note(acc, '학원법 제5조의2·시행령 제18조 제2항 제1호의 격리는 학원설립·운영자의 조치입니다. 신고 교습소는 교습을 제공할 수 없게 된 사실이나 수강 포기 의사 전달 같은 별도 반환 사유를 확인한 뒤 계산합니다(L3).');
      return null;
    }
    if (kind !== 'lifelong' && a.formalIsolation === true && a.reasonEvidence !== 'disputed') return 'isolation';
    clause(acc, opClause);
    need(acc, 'academy_isolation_order_or_learner_waiver');
    note(acc, `개인 병결이나 자발적 결석은 학원법 제5조의2에 따른 격리가 아닙니다. 수강을 그만두려면 포기 의사를 전달한 날부터 자진포기 기준으로 계산합니다(${opClause}).`);
    return null;
  }
  if (reason && ANNEX_GROUNDS.has(reason)) {
    if (a.reasonEvidence === 'verified') return 'reference';
    clause(acc, 'L8');
    need(acc, 'documented_ground_or_voluntary_waiver');
    return null;
  }
  if (reason === 'quality_only') {
    clause(acc, 'L8');
    need(acc, 'documented_ground_or_voluntary_waiver');
    note(acc, '강의 질에 대한 불만만으로는 금액을 계산하지 않습니다. 수강 포기 의사를 전달했다면 자진포기 기준으로 따로 계산할 수 있습니다(L8).');
    return null;
  }
  need(acc, 'documented_ground_or_voluntary_waiver');
  return null;
}

function methodOf(kind      , ground        , a       )         {
  if (ground !== 'withdrawal') return 'operator';
  if (kind === 'reading_room') return 'reading_room';
  if (a.mode === 'remote_recorded' || (kind === 'academy' && a.mode === 'remote_live')) return 'remote';
  if (kind === 'lifelong') return sessionBilled(a) ? 'lifelong_sessions' : 'lifelong_time';
  return 'onsite';
}

const sessionBilled = (a       )          => a.billing === 'sessions' || (a.billing === undefined && a.totalMinutes === undefined && (a.remainingSessions !== undefined || a.totalSessions !== undefined));

function methodClause(method        , kind      )         {
  if (kind === 'lifelong') return 'L7';
  if (method === 'onsite') return 'L1';
  if (method === 'remote') return 'L4';
  return 'L3';
}

// 금액이 보류되더라도 판단한 규칙은 인용한다(사례의 조항 목록과 행동 묶음 인용이 같게).
function citeMethod(method        , kind      , a       , acc     )       {
  clause(acc, methodClause(method, kind));
  if (method === 'lifelong_sessions') clause(acc, 'LE7S');
  const m = multiMonth(a);
  if (kind !== 'lifelong' && method !== 'operator' && method !== 'remote' && (m === true || m === 'conflict')) clause(acc, 'L2');
}

// 교습기간이 한 달을 넘는지: 표기, 월별 장부(지난·이후 달), 계약 양 끝 날짜(민법 제160조 역월)를 대조한다.
// 서로 다르면 'conflict'(어느 하나로 덮어쓰지 않음), 근거가 하나도 없으면 null.
function multiMonth(a       )                              {
  const roles = [...(a.billingMonths ?? []), ...(a.billingMonthSessionCounts ?? [])].map((m       ) => m.role);
  const stated = a.period === 'over_one_month' ? true : a.period === 'up_to_one_month' ? false : null;
  const ledger = roles.includes('future') || roles.includes('past') ? true : null;
  const dates = a.contractStartOn && a.contractEndOn ? a.contractEndOn > addMonthsT0(addDays(a.contractStartOn, -1), 1) : null;
  const known = [stated, ledger, dates].filter((x)               => x !== null);
  if (!known.length) return null;
  return known.every((x) => x === known[0]) ? known[0] : 'conflict';
}

// L5·LE0: 해당 기간에 실제 낸 교습비등·학습비만 P에 한 번 넣는다. 별도 매매는 빼고, 분류가 다투어지면 확인된 금액만 기록한다.
function coveredPaid(a       , kind      , acc     , r        )             {
  const fee = FEE(kind);
  const name = FEE_NAME(kind);
  clause(acc, fee);
  const lines          = a.feeLines ?? [];
  if (a.certifiedPaidScope === 'unknown') {
    need(acc, 'academy_paid_scope');
    return null;
  }
  if (!lines.length) {
    if (a.feeEvidence === 'unknown' || a.feeEvidence === 'itemized') {
      need(acc, 'fee_line_classification');
      r.permittedExtraPenaltyKrw = null;
      return null;
    }
    if (a.paidKrw === undefined) {
      need(acc, 'tuition_paid_amount');
      return null;
    }
    if (a.feeEvidence === undefined) note(acc, `영수증에 서점 교재 등 별도 매매가 섞였으면 feeLines로 나눠 넣으세요. 나누지 않은 금액은 모두 ${kind === 'lifelong' ? '학습비로' : '교습비등으로'} 계산했습니다(${fee}).`);
    return Q.rat(a.paidKrw);
  }
  let included = 0;
  let sale = 0;
  let unresolved = false;
  for (const l of lines) {
    const saleLine = l.scope === 'separate_sale';
    if (l.kind === 'disputed' || l.scope === 'unresolved' || l.evidence !== 'verified' || saleLine !== (l.kind === 'separate_book_sale')) {
      unresolved = true;
      continue;
    }
    if (saleLine) sale += l.amountKrw;
    else if (l.scope === 'included_paid_component') included += l.amountKrw;
  }
  if (unresolved) {
    need(acc, 'fee_line_classification');
    r.knownTuitionComponentKrw = included;
    r.permittedExtraPenaltyKrw = null;
    note(acc, `분류가 확인된 ${name} ${won(included)}만 기록하고, 다투는 항목이 남아 합계를 정하지 않았습니다(${fee}).`);
    return null;
  }
  if (a.paidKrw !== undefined && included + sale !== a.paidKrw) {
    need(acc, 'fee_ledger_reconciliation');
    return null;
  }
  if (sale > 0) {
    r.excludedSeparateSaleKrw = sale;
    note(acc, `서점 등에서 따로 산 교재 ${won(sale)}은 ${kind === 'lifelong' ? '학습비' : '학원 교습비'} 반환에서 뺐습니다. 반품·환불은 판매자와 따로 확인하세요(${fee}).`);
  }
  if (lines.some((l) => l.kind === 'registration_as_tuition' && l.scope === 'included_paid_component')) note(acc, `등록비 명목 금액은 실질이 ${kind === 'lifelong' ? '학습비' : '교습비'}로 확인되어 반환 대상에 한 번 넣었습니다(${fee}).`);
  if (lines.some((l) => l.kind === 'teaching_handout_in_tuition')) note(acc, `교습에 쓰는 자체 교재·프린트는 ${kind === 'lifelong' ? '학습비' : '교습비'}에 포함되어 따로 공제하지 않습니다(${fee}).`);
  return Q.rat(included);
}

function compute(method        , kind      , ground        , a       , P     , acc     , r        )          {
  switch (method) {
    case 'onsite':
      return onsite(a, P, kind, acc, r);
    case 'lifelong_time':
      return onsite(a, P, kind, acc, r);
    case 'lifelong_sessions':
      return lifelongSessions(a, P, acc, r);
    case 'reading_room':
      return readingRoom(a, P, acc, r);
    case 'remote':
      return remote(a, P, kind, acc, r);
    case 'operator':
      return operator(a, P, kind, ground, acc, r);
  }
}

// 시작 여부: 명시값이 우선이고, 없으면 경과 기록이 있을 때만 시작으로 본다. 개시 전 표시인데 경과 기록이 있으면 충돌.
function started(a       , elapsed                    , acc     )                 {
  if (a.stage === 'before') {
    if (elapsed !== undefined && elapsed > 0) {
      need(acc, 'stage_evidence_conflict');
      return null;
    }
    return false;
  }
  if (a.stage === 'started') return true;
  if (a.stage === undefined && elapsed !== undefined && elapsed > 0) return true;
  need(acc, 'course_start_status');
  return null;
}

// 날짜로 셀 수 있는 사용·경과 기록이 있는지(개시 전 표시와 대조용): 입력 일수 또는 계약 시작일 뒤의 사유일.
const daysRecorded = (a       )          => (a.elapsedCoveredDays ?? 0) > 0 || (!!a.contractStartOn && !!a.reasonOn && a.reasonOn > a.contractStartOn);

function stageConflict(acc     , what        )       {
  need(acc, 'stage_evidence_conflict');
  note(acc, `개시 전 표시와 ${what} 기록이 서로 맞지 않아 전액으로 정하지 않았습니다. 실제 시작 시점과 원장을 확인하세요.`);
  return null;
}

// 개시 후(표시 또는 경과 기록)인데 사유일이 계약 시작일보다 빠르면 경과·사용 일수를 0일로 덮어쓰지 않고 보류한다.
function startedBeforeStart(a       , acc     , cl        )          {
  if (!a.contractStartOn || !a.reasonOn || a.reasonOn >= a.contractStartOn) return false;
  need(acc, 'stage_evidence_conflict');
  note(acc, `${a.stage === 'started' ? '개시 후 표시인데 ' : ''}사유일(${a.reasonOn})이 계약 시작일(${a.contractStartOn})보다 빨라 경과·사용 기록으로 계산하지 않았습니다. 실제 시작일과 사유일을 확인하세요(${cl}).`);
  return true;
}

// 사유일이 계약 종료일 뒤면 이미 끝난 계약이라 남은 기간·시간으로 계산하지 않고 보류한다.
// 한 달 이내 계약(oneMonth)은 종료일이 없어도 시작일부터 한 역월의 끝을 종료일로 본다.
function reasonAfterEnd(a       , acc     , cl        , oneMonth = false)          {
  if (!a.reasonOn) return false;
  const end                     = a.contractEndOn ?? (oneMonth && a.contractStartOn ? addMonthsT0(addDays(a.contractStartOn, -1), 1) : undefined);
  if (!end || a.reasonOn <= end) return false;
  need(acc, 'covered_days_conflict');
  note(acc, `사유일(${a.reasonOn})이 계약 종료일(${end}${a.contractEndOn ? '' : ', 시작일부터 한 달'})보다 늦어 이미 끝난 계약의 남은 기간으로 계산하지 않았습니다. 계약 기간과 사유일을 확인하세요(${cl}).`);
  return true;
}

// 경과 기록(분·회차·회차별 분)은 하나라도 양수면 경과로 본다. 앞 필드에 0을 적었다고 뒤의 기록을 버리지 않는다.
function elapsedRecord(a       )                     {
  const xs = [a.elapsedMinutes, a.elapsedScheduledSessions, Array.isArray(a.elapsedSessionMinutes) ? sum(a.elapsedSessionMinutes) : undefined].filter((x)              => x !== undefined);
  return xs.length ? Math.max(...xs) : undefined;
}

// 경과 예정 교습시간 h와 총 교습시간 H(분, 같은 길이 회차면 회차 수). 개인 출석은 h에 쓰지 않는다.
// 평생교육시설은 평생교육법 용어(수업시간)와 L7로 안내한다.
function schedule(a       , acc     , lifelong = false)                                                {
  if (a.scheduleEvidence === 'disputed') {
    need(acc, 'instruction_schedule_records');
    return null;
  }
  let h                    ;
  let H                    ;
  let unit = '분';
  if (Array.isArray(a.sessionMinutes) && a.sessionMinutes.length) {
    H = sum(a.sessionMinutes);
    if (Array.isArray(a.elapsedSessionMinutes)) h = sum(a.elapsedSessionMinutes);
    if (a.totalMinutes !== undefined && a.totalMinutes !== H) {
      need(acc, 'session_duration_schedule');
      return null;
    }
  } else if (a.billing === 'sessions' || (a.totalMinutes === undefined && a.totalSessions !== undefined)) {
    if (a.equalSessionMinutes !== true) {
      need(acc, 'session_duration_schedule');
      return null;
    }
    H = a.totalSessions;
    h = a.elapsedScheduledSessions;
    unit = '회';
  } else {
    H = a.totalMinutes;
    h = a.elapsedMinutes;
  }
  const [hours, cl] = lifelong ? ['수업시간', 'L7'] : ['교습시간', 'L1'];
  if (H === undefined || H === 0) need(acc, 'scheduled_instruction_minutes');
  if (h === undefined) {
    need(acc, 'elapsed_instruction_minutes');
    if (a.attendedSessions !== undefined) note(acc, `개인 출석 횟수는 경과 ${hours}으로 쓰지 않습니다. 시간표상 지나간 ${hours}을 넣으세요(${cl}).`);
  }
  if (H === undefined || H === 0 || h === undefined) return null;
  if (h > H) {
    need(acc, 'schedule_exceeds_total');
    return null;
  }
  if (a.attendedSessions !== undefined) note(acc, `결석은 빼지 않고 시간표상 지나간 ${hours}으로 계산했습니다(${cl}).`);
  return { h, H, unit };
}

// 교차곱 비교: 3h<H → 2/3, 3h>H·2h<H → 1/2, 2h>H → 0. 정확한 경계는 따로 돌려준다.
function band(P     , h        , H        )                                         {
  if (3 * h < H) return { v: Q.mul(P, TWO_THIRDS) };
  if (3 * h === H) return { tie: 'third' };
  if (2 * h < H) return { v: Q.mul(P, HALF) };
  if (2 * h === H) return { tie: 'half' };
  return { v: Q.ZERO };
}

// L1(학원 대면)·L7 시간제(평생교육시설): 현재 달 구간 반환액 + 이후 선납 월 금액(L2).
function onsite(a       , P     , kind      , acc     , r        )          {
  const lifelong = kind === 'lifelong';
  const s = started(a, elapsedRecord(a), acc);
  if (s === null) return null;
  if (!s) {
    r.calculationBasis = BEFORE_START(kind);
    return { value: P };
  }
  if (startedBeforeStart(a, acc, lifelong ? 'L7' : 'L1') || reasonAfterEnd(a, acc, lifelong ? 'L7' : 'L1')) return null;
  if (!lifelong && (a.mode === undefined || a.mode === 'unknown')) {
    need(acc, 'teaching_mode');
    return null;
  }
  const months = currentAndFuture(a, P, kind, acc);
  if (months === null) return null;
  const sch = schedule(a, acc, lifelong);
  if (sch === null) return null;
  const b = band(months.current, sch.h, sch.H);
  const span = `${months.multi ? '포기한 달 ' : ''}총 ${num(sch.H)}${sch.unit} 중 ${num(sch.h)}${sch.unit} 경과`;
  const tail = months.multi ? LATER_MONTHS : '';
  if ('v' in b) {
    const why = 3 * sch.h < sch.H ? '1/3 미만이라 2/3 반환' : 2 * sch.h < sch.H ? '1/3 초과 1/2 미만이라 1/2 반환' : '1/2 초과라 그 달 반환 없음';
    r.calculationBasis = `${span}, ${why}${tail}`;
    return withFuture(b.v, months, kind, acc, r);
  }
  const c = months.current;
  if (b.tie === 'third') {
    r.calculationBasis = `${span}, 정확히 1/3이라 1/2 반환과 2/3 반환 중 해석 미확인${tail}`;
    need(acc, lifelong ? 'lifelong_boundary_basis' : 'exact_third_boundary_basis');
    return { options: [Q.add(Q.mul(c, HALF), months.future), Q.add(Q.mul(c, TWO_THIRDS), months.future)], tie: 'third' };
  }
  // 정확히 1/2: 학원은 교육부 회신(다음 교습 전 포기)으로 P/2, 시간표 확인이 없거나 평생교육시설이면 두 금액.
  if (!lifelong && a.scheduleEvidence === 'verified') {
    r.calculationBasis = `${span}, 정확히 1/2을 마치고 다음 교습 전에 포기해 1/2 반환${tail}`;
    note(acc, '총 교습시간의 정확히 1/2을 마치고 다음 교습 전에 포기해 교육부 질의회신에 따라 절반을 반환 대상으로 계산했습니다(L1).');
    return withFuture(Q.mul(c, HALF), months, kind, acc, r);
  }
  need(acc, lifelong ? 'lifelong_boundary_basis' : 'exact_half_cutoff');
  r.calculationBasis = `${span}, 정확히 1/2이라 반환 없음과 1/2 반환 중 해석 미확인${tail}`;
  return { options: [months.future, Q.add(Q.mul(c, HALF), months.future)], tie: 'half' };
}

function withFuture(current     , months                                               , kind      , acc     , r        )          {
  if (!months.multi) return { value: current };
  const cl = kind === 'lifelong' ? 'L7' : 'L2';
  setKrw(r, 'currentMonthRefundKrw', current, 'currentMonthRefundExact', 'currentMonthRefundBracketKrw');
  setKrw(r, 'futureMonthsRefundKrw', months.future, 'futureMonthsRefundExact', 'futureMonthsRefundBracketKrw');
  amount(acc, 'component', 'current_month', '포기한 달의 반환액', current, [cl]);
  amount(acc, 'component', 'future_months', '아직 시작하지 않은 이후 선납 월 금액', months.future, [cl]);
  return { value: Q.add(current, months.future) };
}

// L2: 여러 달 과정은 증빙된 월별 납부액으로 나눈다. 기간 표기·날짜·장부가 맞지 않거나 배분 근거가 없으면 균등 월할하지 않고 보류한다.
function currentAndFuture(a       , P     , kind      , acc     )                                                       {
  const multi = multiMonth(a);
  if (multi === 'conflict') {
    need(acc, 'billing_period_conflict');
    note(acc, `한 달 이내·초과 표기, 계약 시작·종료일, 월별 납부 장부가 서로 달라 어느 하나로 덮어쓰지 않고 금액을 보류했습니다. 장부가 맞다고 확인되면 포기한 달 금액에 이후 선납 월 금액을 더합니다(${kind === 'lifelong' ? 'L7' : 'L2'}).`);
    return null;
  }
  if (multi === null) {
    need(acc, 'contract_period_month');
    return null;
  }
  if (!multi) return { current: P, future: Q.ZERO, multi };
  const months          = a.billingMonths ?? [];
  const current = months.filter((m) => m.role === 'current');
  if (!months.length || a.monthAllocationEvidence !== 'verified' || current.length !== 1 || Q.cmp(Q.rat(sum(months.map((m) => m.paidKrw))), P) !== 0) {
    need(acc, 'monthly_paid_allocation');
    return null;
  }
  return { current: Q.rat(current[0].paidKrw), future: Q.rat(sum(months.filter((m) => m.role === 'future').map((m) => m.paidKrw))), multi };
}

// L7·LE7S 회차제(대면·실시간): 남은 회차 R과 그 달 총회차 N. 3R≥2N → 2/3, 2R≥N → 1/2, 그 밖 0. 최종 합계 10원 미만 절사.
// 교육부 지침은 실제 반환 요청일(2024-04-19부터)로 적용 여부를 정한다. 포기일은 따로 LE6 기한 기산에 쓴다.
function lifelongSessions(a       , P     , acc     , r        )          {
  const N                     = a.totalSessions;
  const R                     = a.remainingSessions;
  const s = a.stage === 'before' ? false : a.stage === 'started' ? true : R !== undefined && N !== undefined && R < N ? true : null;
  if (s === null) {
    need(acc, 'course_start_status');
    return null;
  }
  if (!s) {
    if ((R !== undefined && N !== undefined && R < N) || (a.elapsedScheduledSessions ?? 0) > 0) return stageConflict(acc, '이미 지난 회차');
    r.calculationBasis = BEFORE_START('lifelong');
    return { value: P };
  }
  if (startedBeforeStart(a, acc, 'L7') || reasonAfterEnd(a, acc, 'L7')) return null;
  if (N === undefined || R === undefined || N === 0 || R > N) {
    need(acc, 'remaining_sessions');
    return null;
  }
  if (a.stage === 'started' && R === N) {
    need(acc, 'first_session_cutoff');
    note(acc, '개시 후인데 모든 회차가 남았다는 기록은 첫 회차 시작 전 포기이거나 휴강·보강일 수 있어 2/3로 정하지 않았습니다. 첫 회차 시작 시각과 포기 시각을 확인하세요(LE7S).');
    return null;
  }
  const from         = param('LE7S', 'appliesToRequestsFrom');
  if (!a.refundRequestedOn) {
    need(acc, 'refund_request_date');
    note(acc, `교육부 회차 단위 지침은 ${from}부터 한 반환 요청에 적용되므로 실제 반환 요청일을 확인한 뒤 구간·절사를 적용합니다. 포기일은 따로 5일 기한 기산에 씁니다(LE7S).`);
    return null;
  }
  if (a.refundRequestedOn < from) {
    need(acc, 'prior_session_guidance');
    return null;
  }
  let current = P;
  let future = Q.ZERO;
  const multi = multiMonth(a);
  if (multi === 'conflict') {
    need(acc, 'billing_period_conflict');
    return null;
  }
  if (multi === null) {
    need(acc, 'contract_period_month');
    return null;
  }
  if (multi) {
    const counts          = a.billingMonthSessionCounts ?? [];
    const cur = counts.filter((m) => m.role === 'current');
    if (a.equalSessionPrices === true && a.monthAllocationEvidence === 'verified' && cur.length === 1 && cur[0].sessions === N && sum(counts.map((m) => m.sessions)) > 0) {
      const all = sum(counts.map((m) => m.sessions));
      current = Q.div(Q.mul(P, Q.rat(N)), Q.rat(all));
      future = Q.div(Q.mul(P, Q.rat(sum(counts.filter((m) => m.role === 'future').map((m) => m.sessions)))), Q.rat(all));
      note(acc, `회차당 가격이 같은 과정이라 선납액을 전체 ${all}회차 중 회차 수 비중으로 달마다 나눴습니다(LE7S).`);
    } else {
      const m = currentAndFuture(a, P, 'lifelong', acc);
      if (m === null) {
        need(acc, 'monthly_session_counts');
        return null;
      }
      current = m.current;
      future = m.future;
    }
  }
  const v = 3 * R >= 2 * N ? Q.mul(current, TWO_THIRDS) : 2 * R >= N ? Q.mul(current, HALF) : Q.ZERO;
  const total = multi ? (withFuture(v, { current, future, multi }, 'lifelong', acc, r)                  ).value : v;
  const cut = Q.rat(Q.floor(Q.div(total, Q.rat(10))) * 10n);
  const why = 3 * R >= 2 * N ? '2/3 이상이라 2/3 반환' : 2 * R >= N ? '1/2 이상 2/3 미만이라 1/2 반환' : '1/2 미만이라 그 달 반환 없음';
  r.calculationBasis = `${multi ? '포기한 달 ' : ''}총 ${N}회 중 남은 회차 ${R}회, ${why}${multi ? LATER_MONTHS : ''}${Q.cmp(cut, total) === 0 ? '' : ', 최종 합계에서 10원 미만 절사'}`;
  return Q.cmp(cut, total) === 0 ? { value: total } : { value: cut, truncated: total };
}

// L3 독서실 자진포기: 해당 월 선납액 − 게시 1일 요금 × 사용 시작일부터 포기 전날까지 일수(+ 이후 선납 월).
// 여러 달 이용권은 현재 계약 월 시작일부터 센다(지난 달 사용분을 이번 달에 다시 빼지 않음).
function readingRoom(a       , P     , acc     , r        )          {
  if (a.stage === 'before') {
    if (daysRecorded(a)) return stageConflict(acc, '사용일수');
    r.calculationBasis = '사용 시작 전이라 낸 이용료 전액';
    return { value: P };
  }
  const months = currentAndFuture(a, P, 'reading_room', acc);
  if (months === null) return null;
  if (!months.multi && reasonAfterEnd(a, acc, 'L3', true)) return null;
  const days = months.multi ? currentMonthDays(a, acc) : coveredDays(a, acc, false, 'L3');
  if (days === null) return null;
  if (a.postedDailyKrw === undefined) {
    need(acc, 'posted_daily_fee');
    return null;
  }
  const v = Q.sub(months.current, Q.rat(a.postedDailyKrw * days.elapsed));
  if (Q.isNeg(v)) {
    need(acc, 'negative_result_review');
    return null;
  }
  amount(acc, 'component', 'used_days', `게시 1일 요금 ${won(a.postedDailyKrw)} × 사용 ${days.elapsed}일`, a.postedDailyKrw * days.elapsed, ['L3']);
  if (months.multi) note(acc, `여러 달 이용권이라 현재 계약 월 시작일(${a.currentMonthStartOn})부터 포기 전날까지 ${days.elapsed}일만 게시 1일 요금으로 뺐습니다. 지난 달 사용분은 다시 빼지 않습니다(L3).`);
  r.calculationBasis = `${months.multi ? '이번 달 ' : ''}선납액에서 게시 1일 요금 ${won(a.postedDailyKrw)} × 사용 ${days.elapsed}일을 뺀 금액${months.multi ? LATER_MONTHS : ''}`;
  return withFuture(v, months, 'reading_room', acc, r);
}

// 여러 달 독서실의 이번 달 사용일수: 현재 계약 월 시작일부터 포기 전날까지. 날짜·입력 일수·계약 범위가 맞지 않으면 보류.
// 사유일이 계약 종료일이나 현재 계약 월의 끝(종료일이 없으면 시작일부터 한 역월)을 지나면 끝난 달을 미래 선납분으로 더하지 않는다.
function currentMonthDays(a       , acc     )                                            {
  if (!a.currentMonthStartOn) {
    need(acc, 'current_month_dates');
    return null;
  }
  if (!a.reasonOn) {
    need(acc, 'academy_reason_date');
    return null;
  }
  const elapsed = diffDays(a.currentMonthStartOn, a.reasonOn);
  const outside =
    elapsed < 0 ||
    (!!a.currentMonthEndOn && a.reasonOn > a.currentMonthEndOn) ||
    (!a.currentMonthEndOn && a.reasonOn > addMonthsT0(addDays(a.currentMonthStartOn, -1), 1)) ||
    (!!a.contractEndOn && a.reasonOn > a.contractEndOn) ||
    (!!a.contractStartOn && a.currentMonthStartOn < a.contractStartOn) ||
    (!!a.contractEndOn && !!a.currentMonthEndOn && a.currentMonthEndOn > a.contractEndOn);
  if (outside || (a.elapsedCoveredDays !== undefined && a.elapsedCoveredDays !== elapsed)) {
    need(acc, 'covered_days_conflict');
    return null;
  }
  return { total: a.currentMonthEndOn ? diffDays(a.currentMonthStartOn, a.currentMonthEndOn) + 1 : 0, elapsed };
}

// 유상 계약기간 총일수와 시작일부터 사유 발생 전날까지 일수. 날짜와 입력 일수가 서로 다르거나 사유일이 시작일보다 빠르면 보류.
function coveredDays(a       , acc     , needTotal         , cl        )                                            {
  if (startedBeforeStart(a, acc, cl) || reasonAfterEnd(a, acc, cl)) return null;
  const dTotal = a.contractStartOn && a.contractEndOn ? diffDays(a.contractStartOn, a.contractEndOn) + 1 : undefined;
  const dElapsed = a.contractStartOn && a.reasonOn ? diffDays(a.contractStartOn, a.reasonOn) : undefined;
  if ((a.totalCoveredDays !== undefined && dTotal !== undefined && a.totalCoveredDays !== dTotal) || (a.elapsedCoveredDays !== undefined && dElapsed !== undefined && a.elapsedCoveredDays !== dElapsed)) {
    need(acc, 'covered_days_conflict');
    return null;
  }
  const total                     = a.totalCoveredDays ?? dTotal;
  const elapsed                     = a.elapsedCoveredDays ?? dElapsed;
  if (elapsed === undefined || (needTotal && (total === undefined || total <= 0)) || (total !== undefined && elapsed > total)) {
    need(acc, 'covered_days');
    return null;
  }
  return { total: total ?? 0, elapsed };
}

// 입증된 두 산식의 결과를 낮은 금액부터 정렬한다(이름표도 같이).
function alternatives(x               , y               )          {
  const [lo, hi] = Q.cmp(x[0], y[0]) <= 0 ? [x, y] : [y, x];
  return { options: [lo[0], hi[0]], basis: [lo[1], hi[1]] };
}

// L3·L7 제공 불능·격리: P − P × 경과일수/유상 총일수. 개시 전이면 P.
// 평생교육시설은 달력일과 총수업일 일할이 같을 때만, 원격 강의 중단은 일할과 실수강·학습분 공제가 같을 때만 하나로 정한다
// (학원 비고 2는 실시간 포함, 평생교육시설 비고 4는 비실시간만).
function operator(a       , P     , kind      , ground        , acc     , r        )          {
  if (ground === 'isolation') note(acc, '학원법 제5조의2에 따른 격리 첫날부터 수업을 받을 수 없으므로 그 전날까지만 공제했습니다(L3).');
  const cl = kind === 'lifelong' ? 'L7' : 'L3';
  if (a.stage === 'before') {
    if (daysRecorded(a)) return stageConflict(acc, '제공일수');
    r.calculationBasis = kind === 'lifelong' ? '개강 전에 제공할 수 없게 되어 낸 학습비 전액' : '교습 시작 전에 제공할 수 없게 되어 낸 교습비등 전액';
    return { value: P };
  }
  if (a.contractStartOn && a.reasonOn && a.reasonOn < a.contractStartOn) {
    need(acc, 'stage_evidence_conflict');
    note(acc, `${a.stage === 'started' ? '개시 후 표시인데 ' : ''}사유일(${a.reasonOn})이 계약 시작일(${a.contractStartOn})보다 빨라 제공일수를 0일로 덮어쓰지 않았습니다. 실제 시작일과 사유일을 확인하세요(${cl}).`);
    return null;
  }
  const days = coveredDays(a, acc, true, cl);
  if (days === null) return null;
  const provided = Q.div(Q.mul(P, Q.rat(days.elapsed)), Q.rat(days.total));
  const daily = Q.sub(P, provided);
  const lifelong = kind === 'lifelong';
  let byClass             = null;
  let tc                    ;
  let ec                    ;
  if (lifelong) {
    // 별표 3 제1호는 일 단위 계산, 비고 1은 총수업일이다. 두 분모의 결과가 다르면 개별 배분 근거를 확인할 때까지 두 금액.
    tc = a.totalClassDays;
    ec = a.elapsedClassDays;
    if (tc === undefined || ec === undefined || tc <= 0 || ec > tc) {
      need(acc, 'lifelong_daily_allocation');
      note(acc, '평생교육시설 학습비는 일 단위로 계산하되 징수기간을 총수업일로 정하므로, 같은 납부 범위의 총수업일과 제공한 수업일을 확인한 뒤 달력일 일할과 대조합니다(L7).');
      return null;
    }
    const v = Q.sub(P, Q.div(Q.mul(P, Q.rat(ec)), Q.rat(tc)));
    if (Q.cmp(v, daily) !== 0) byClass = v;
  }
  // 원격 강의 중단: 일할과 실수강(학원 비고 2)·실제 학습분(평생교육시설 비고 4, "위 표에도 불구하고") 공제가 다르면
  // 우선 근거가 확인될 때까지 하나로 정하지 않는다(학원 L4, 평생교육시설 L7).
  let byUse             = null;
  // 학습분 공제 결과가 총수업일 일할과만 같고 달력일 일할과 다르면, 배분 근거를 고른 뒤에도 원격 중단 근거가 남는다.
  let useDiffersFromDaily = false;
  if (a.mode === 'remote_recorded' || (!lifelong && a.mode === 'remote_live')) {
    const used = remoteUsedValue(a, P, lifelong);
    if (used === 'conflict') return contentValueConflict(a, lifelong, acc);
    if (a.actualStudyValueKrw !== undefined && !studyLogVerified(a)) note(acc, `입력한 실제 ${lifelong ? '학습' : '수강'}가치는 학습 기록 전체가 확인되지 않아 일할 금액과 비교하지 않았습니다. 기록이 확인되면 두 산식을 다시 대조합니다(${lifelong ? 'L7' : 'L4'}).`);
    if (used !== null && Q.cmp(used, P) > 0) {
      need(acc, 'negative_result_review');
      return null;
    }
    const v = used === null ? null : Q.sub(P, used);
    useDiffersFromDaily = v !== null && Q.cmp(v, daily) !== 0;
    if (v !== null && Q.cmp(v, daily) !== 0 && (byClass === null || Q.cmp(v, byClass) !== 0)) byUse = v;
  }
  if (byClass !== null && byUse !== null) {
    need(acc, 'lifelong_daily_allocation');
    need(acc, 'lifelong_remote_shutdown_basis');
    r.calculationBasis = `달력일 일할, 총수업일 일할, 실제 학습분 공제의 세 결과가 모두 달라 근거를 확인할 때까지 금액을 정하지 않음`;
    return null;
  }
  if (byClass !== null) {
    need(acc, 'lifelong_daily_allocation');
    if (useDiffersFromDaily) need(acc, 'lifelong_remote_shutdown_basis');
    r.calculationBasis = `달력일 ${days.total}일 중 ${days.elapsed}일 경과 일할과 총수업일 ${tc}일 중 ${ec}일 경과 일할이 달라 배분 근거를 확인할 때까지 두 금액을 함께 표시`;
    return alternatives([daily, '달력일 기준 일할 금액'], [byClass, '총수업일 기준 일할 금액']);
  }
  if (byUse !== null) {
    if (lifelong) {
      need(acc, 'lifelong_remote_shutdown_basis');
      r.calculationBasis = `유상 ${days.total}일 중 ${days.elapsed}일 경과 일 단위 계산과 별표 3 비고 4의 실제 학습분 공제 결과가 달라 우선 근거를 확인할 때까지 두 금액을 함께 표시`;
      return alternatives([daily, '일 단위 계산 금액(별표 3 제1호)'], [byUse, '실제 학습분을 뺀 금액(별표 3 비고 4)']);
    }
    clause(acc, 'L4');
    need(acc, 'remote_shutdown_basis');
    r.calculationBasis = `유상 ${days.total}일 중 ${days.elapsed}일 경과 일할과 실제 수강분 공제의 결과가 달라 우선 근거를 확인할 때까지 두 금액을 함께 표시`;
    return alternatives([daily, '남은 기간 일할 금액'], [byUse, '실제 수강분을 뺀 금액']);
  }
  amount(acc, 'component', 'provided_days', `제공한 기간 ${days.elapsed}일 / 유상 ${days.total}일`, provided, [cl]);
  r.calculationBasis = `유상 ${days.total}일 중 사유 발생 전날까지 ${days.elapsed}일을 빼고 남은 ${days.total - days.elapsed}일분 일할`;
  return { value: daily };
}

// 원격 강의의 실수강·학습분 공제액: 직접 확인된 금액, 또는 같은 가치 강좌의 고유 수강·저장 수(기록 전체 확인 시). 없으면 null.
// 두 방식의 값이 다르면 'conflict'(어느 하나로 정하지 않음). 학원 강의·비회차 콘텐츠도 고유 수강·저장 수와 대조한다.
function remoteUsedValue(a       , P     , lifelong         )                          {
  const byUnits = unitStudyValue(a, P, lifelong);
  if (a.actualStudyValueKrw === undefined) return byUnits;
  // 직접 입력한 학습가치도 학습 기록 전체가 확인된 때만 비교 산식으로 쓴다(다투거나 일부인 기록은 쓰지 않음).
  if (!studyLogVerified(a)) return null;
  const v = Q.rat(a.actualStudyValueKrw);
  // 학원 강의를 열기만 한 기록(부분 재생)이 있으면 고유 수강 수가 가치를 다 담지 못해 대조하지 않는다.
  const seen = new Set        ([...(a.streamedUnits ?? []), ...(a.downloadedUnits ?? [])]);
  const partialViews = !lifelong && (a.openedUnits ?? []).some((u        ) => !seen.has(u));
  return byUnits !== null && !partialViews && Q.cmp(byUnits, v) !== 0 ? 'conflict' : v;
}

// 같은 가치 강좌·회차의 고유 재생·저장 수로 산출한 공제액. 평생교육시설은 회차 구성이 확인된 콘텐츠의 열람 회차도 학습으로 본다(비고 4).
// 학원 강의의 열람만 있는 기록은 종전처럼 세지 않는다. 기록 전체·같은 가치·총 단위가 확인되지 않으면 null.
const studyLogVerified = (a       )          => a.contentEvidence === 'verified' && a.completeUsageLog === true;

function unitStudyValue(a       , P     , lifelong         )             {
  if (!studyLogVerified(a) || a.equalContentUnitValues !== true || !(a.totalContentUnits > 0)) return null;
  const units = new Set        ([...(a.streamedUnits ?? []), ...(a.downloadedUnits ?? [])]);
  const openedOnly = lifelong ? (a.openedUnits ?? []).filter((u        ) => !units.has(u)) : [];
  if (openedOnly.length) {
    if (a.contentStructure !== 'session_units') return null;
    for (const u of openedOnly) units.add(u);
  }
  if (units.size > a.totalContentUnits) return null;
  return Q.div(Q.mul(P, Q.rat(units.size)), Q.rat(a.totalContentUnits));
}

function contentValueConflict(a       , lifelong         , acc     )       {
  if (lifelong && a.contentStructure === 'session_units') {
    need(acc, 'recorded_content_value_conflict');
    note(acc, '회차로 구성된 녹화 콘텐츠는 열거나 저장한 회차를 학습한 것으로 보는데, 그 회차 수로 산출한 학습분과 입력한 실제 학습가치가 달라 어느 하나로 정하지 않았습니다. 학습 기록과 가치 근거를 확인하세요(L7).');
    return null;
  }
  need(acc, 'study_value_conflict');
  note(acc, `같은 가치 ${lifelong ? '회차' : '강좌'}의 고유 수강·저장 수로 산출한 ${lifelong ? '학습분' : '수강분'}과 입력한 실제 ${lifelong ? '학습' : '수강'}가치가 달라 어느 하나로 정하지 않았습니다. ${lifelong ? '학습' : '수강'} 기록과 가치 근거를 확인하세요(${lifelong ? 'L7' : 'L4'}).`);
  return null;
}

const hasSchedule = (a       )          => a.totalMinutes !== undefined || a.totalSessions !== undefined || (Array.isArray(a.sessionMinutes) && a.sessionMinutes.length > 0);

// L4 원격(학원): P − 실제 수강·저장분 가치. 같은 강좌의 재생·저장은 한 번.
// L7 비실시간(평생교육시설): 실제 학습분 가치, 회차 구성(session_units)이 확인된 콘텐츠만 열거나 저장한 회차를 학습으로 본다.
function remote(a       , P     , kind      , acc     , r        )          {
  const lifelong = kind === 'lifelong';
  const fc = lifelong ? 'L7' : 'L4';
  if (a.stage === 'before') {
    // 개시 전 표시는 재생·저장·열람(콘텐츠 구성과 무관)·실제 가치·실시간 경과 기록과 대조한다.
    const live = a.mode === 'remote_live' ? (elapsedRecord(a) ?? 0) : 0;
    const studied = (a.streamedUnits ?? []).length > 0 || (a.downloadedUnits ?? []).length > 0 || (a.openedUnits ?? []).length > 0 || (a.actualStudyValueKrw ?? 0) > 0 || live > 0;
    if (studied) return stageConflict(acc, '실제 수강');
    r.calculationBasis = BEFORE_START(kind);
    return { value: P };
  }
  if (startedBeforeStart(a, acc, fc) || reasonAfterEnd(a, acc, fc)) return null;
  if (a.contentEvidence !== 'verified' || a.completeUsageLog !== true) {
    need(acc, 'actual_study_and_download_records');
    return null;
  }
  const units = new Set        ([...(a.streamedUnits ?? []), ...(a.downloadedUnits ?? [])]);
  let used     ;
  if (a.actualStudyValueKrw !== undefined) {
    if (remoteUsedValue(a, P, lifelong) === 'conflict') return contentValueConflict(a, lifelong, acc);
    used = Q.rat(a.actualStudyValueKrw);
    r.calculationBasis = `실제 수강·저장한 부분의 ${lifelong ? '학습' : '약정'} 가치 ${won(a.actualStudyValueKrw)}을 뺀 금액`;
  } else if (a.mode === 'remote_live') {
    need(acc, 'actual_study_and_download_records');
    return null;
  } else {
    const openedOnly = (a.openedUnits ?? []).filter((u        ) => !units.has(u));
    if (openedOnly.length) {
      // 학원 녹화 강의의 부분 재생을 한 강 전체로 올리지 않는다. 평생교육시설도 회차 구성이 확인된 콘텐츠만 열람을 학습으로 본다.
      if (!lifelong) {
        need(acc, 'actual_study_and_download_records');
        return null;
      }
      if (a.contentStructure !== 'session_units') {
        need(acc, 'recorded_content_structure_or_value');
        note(acc, '별표 3 비고 4의 열람 간주는 회차로 구성된 녹화 콘텐츠에만 적용됩니다. 기간 결제 여부만으로 구성을 정하지 않으므로 회차 구성이나 실제 학습분 가치를 확인하세요(L7).');
        return null;
      }
      for (const u of openedOnly) units.add(u);
    }
    if (a.equalContentUnitValues === true && a.totalContentUnits > 0 && units.size <= a.totalContentUnits) {
      used = Q.div(Q.mul(P, Q.rat(units.size)), Q.rat(a.totalContentUnits));
      r.calculationBasis = `같은 가치 ${lifelong ? '회차' : '강좌'} ${a.totalContentUnits}개 중 ${lifelong ? '열거나 저장한' : '수강·저장한'} ${units.size}개분을 뺀 금액`;
      note(acc, lifelong
        ? `같은 가치 회차 ${a.totalContentUnits}개 중 열거나 저장한 고유 회차 ${units.size}개만 공제했습니다. 같은 회차의 열람과 저장은 한 번만 셉니다(L7).`
        : `같은 가치 강좌 ${a.totalContentUnits}개 중 실제 수강·저장한 고유 강좌 ${units.size}개만 공제했습니다. 같은 강좌의 재생과 저장은 한 번만 셉니다(L4).`);
    } else {
      need(acc, 'content_unit_values');
      return null;
    }
  }
  if (Q.cmp(used, P) > 0) {
    need(acc, 'negative_result_review');
    return null;
  }
  // 학원 실시간 자진포기: 시간표 경과 산식과 실수강 가치 공제가 다르면 우선 근거 확인 전까지 두 금액(L4·L1).
  if (!lifelong && a.mode === 'remote_live' && hasSchedule(a)) {
    clause(acc, 'L1');
    const months = currentAndFuture(a, P, kind, acc);
    if (months === null) return null;
    const sch = schedule(a, acc, lifelong);
    if (sch === null) return null;
    const b = band(months.current, sch.h, sch.H);
    if (!('v' in b)) {
      need(acc, 'remote_live_basis');
      need(acc, b.tie === 'third' ? 'exact_third_boundary_basis' : 'exact_half_cutoff');
      return null;
    }
    const timed = Q.add(b.v, months.future);
    const valued = Q.sub(P, used);
    if (Q.cmp(timed, valued) !== 0) {
      need(acc, 'remote_live_basis');
      r.calculationBasis = `실시간 원격 수업의 시간표 경과(총 ${num(sch.H)}${sch.unit} 중 ${num(sch.h)}${sch.unit}) 산식과 실제 수강가치 공제의 결과가 달라 우선 근거를 확인할 때까지 두 금액을 함께 표시`;
      return alternatives([timed, '시간표 경과 시간 구간 산식 금액'], [valued, '실제 수강가치를 뺀 금액']);
    }
  }
  setKrw(r, 'usedContentValueKrw', used, 'usedContentValueExact', 'usedContentValueBracketKrw');
  amount(acc, 'component', 'used_content', lifelong ? '실제 학습분 금액' : '실제 수강·저장분 금액', used, [fc]);
  return { value: Q.sub(P, used) };
}

// L8: 공정위 분쟁해결기준(교육업 AEDU)만 근거인 비교액. 요청액·기한·미지급 판단에 쓰지 않는다.
function annexReference(a       , kind      , acc     , r        )       {
  clause(acc, 'P0', 'L8');
  const other = a.otherRemedyAgreement;
  r.annexApplicability = other === false ? 'default_confirmed' : other === true ? 'other_method_controls' : 'conditional_no_other_method';
  r.refundDueOn = null;
  if (other === true) {
    need(acc, 'other_dispute_resolution_terms');
    note(acc, '이 분쟁의 해결방법을 달리 정한 의사표시가 있어 분쟁해결기준의 자동 제안액을 내지 않았습니다(P0).');
    return done('review', r, acc);
  }
  const P = coveredPaid(a, kind, acc, r);
  if (P === null) return done('review', r, acc);
  let v     ;
  if (a.originalDisposition === 'prompt_termination') v = P;
  else if (a.originalDisposition === 'continued_then_terminated') {
    const days = coveredDays(a, acc, true, 'L8');
    if (days === null) return done('review', r, acc);
    v = Q.div(Q.mul(P, Q.rat(days.total - days.elapsed)), Q.rat(days.total));
  } else {
    need(acc, 'termination_timing_after_discovery');
    return done('review', r, acc);
  }
  r.principalBasis = 'annex_reference';
  setKrw(r, 'annexReferenceKrw', v, 'annexReferenceExact', 'annexReferenceBracketKrw');
  amount(acc, 'annex_reference', 'annex_reference', AMOUNT_LABEL.annexReferenceKrw, v, ['L8']);
  note(acc, `허위·과장광고·정원 초과·무자격 강사가 확인된 경우의 공정위 분쟁해결기준 금액이며 합의 제안액입니다. ${kind === 'lifelong' ? '평생교육법' : '학원법'}상 별도 반환 사유가 확인되면 그 금액을 요청합니다(L8).`);
  return done('reference', r, acc);
}

// L6·LE6: 반환사유 발생일부터 달력일 5일(초일 불산입, 말일이 토요일·공휴일이면 다음 비휴일). 금액 0원에는 이행기를 붙이지 않는다.
function deadline(a       , kind      , ctx     , acc     , r        , positive         )       {
  const due = DUE(kind);
  clause(acc, due, 'T0');
  r.deadlineUnit = param(due, 'unit');
  if (!a.reasonOn) {
    need(acc, 'academy_reason_date');
    r.statutoryWindowEndsOn = null;
    r.refundDueOn = null;
    return;
  }
  const days         = param(due, 'period');
  const end = periodEnd(ctx.calendars, addDays(a.reasonOn, a.occursAtMidnight === true ? days - 1 : days));
  if (end === null) need(acc, 'holiday_calendar');
  r.statutoryWindowEndsOn = end;
  r.refundDueOn = positive ? end : null;
}

// L9: 같은 학원 계약·사유의 사전 약정 전체액이 효력이 확인되고 법정액보다 유리할 때만 그 금액을 한 번 요청한다.
// 법정액과 법정 기한은 따로 남기고 둘을 더하지 않는다. 약정 차액의 지급일은 약정 증거로만 정한다.
function favorable(a       , kind      , P     , acc     , r        , status        )         {
  const fa        = a.favorableAgreement;
  if (kind === 'lifelong') {
    note(acc, '학습자에게 유리한 반환 약정에 관한 교육부 회신은 학원 사안이라 평생교육시설 학습비에는 적용하지 않았습니다. 법정 학습비 반환액을 요청합니다(L7).');
    return status;
  }
  clause(acc, 'L9');
  if (typeof r.refundKrw !== 'number') {
    note(acc, '법정 반환액이 하나로 정해지지 않아 사전 약정액과 비교하지 않았습니다. 법정액이 정해지면 다시 비교합니다(L9).');
    return status;
  }
  const statutory         = r.refundKrw;
  r.statutoryRefundKrw = statutory;
  if (fa.evidence !== 'verified') {
    note(acc, '사전 약정의 효력이 확인되지 않아 법정 반환액을 요청합니다. 다투는 약정으로 법정액을 줄이지 않습니다(L9).');
    return status;
  }
  if (Q.cmp(Q.rat(fa.refundKrw), P) > 0) {
    note(acc, '약정액이 낸 금액을 넘어 같은 교육비 반환 범위인지 따로 확인해야 하므로 법정 반환액을 요청합니다(L9).');
    return status;
  }
  if (fa.refundKrw <= statutory) {
    note(acc, '사전 약정액이 법정 반환액보다 많지 않아 법정 반환액을 요청합니다. 불리한 약정으로 법정액을 줄이지 않습니다(L9).');
    return status;
  }
  r.statutoryRefundDueOn = r.refundDueOn ?? null;
  r.principalBasis = 'case_contract';
  r.refundKrw = fa.refundKrw;
  r.agreementDueOn = fa.dueOn ?? null;
  // 법정액이 0원이면 맞춰 볼 법정 이행기가 없어 확인된 약정 지급일이 전체 기한이다.
  r.refundDueOn = fa.dueOn && (statutory === 0 || (r.statutoryRefundDueOn && fa.dueOn <= r.statutoryRefundDueOn)) ? fa.dueOn : null;
  for (const x of acc.amounts) if (x.item === 'requested_refund') Object.assign(x, { nature: 'component', natureLabel: NATURE_LABELS.component, item: 'statutory_refund', label: '법정 반환액(약정액과 비교, 더하지 않음)' });
  amount(acc, 'requested_refund', 'requested_refund', AMOUNT_LABEL.requestedRefundKrw, fa.refundKrw, ['L9']);
  note(acc, `학원과 미리 정한 반환 약정 ${won(fa.refundKrw)}이 법정 반환액 ${won(statutory)}보다 학습자에게 유리해 약정액 전체를 한 번 요청합니다. 두 금액을 더하지 않습니다(L9).`);
  // 온라인 철회와 경로를 고르지 않았으면 약정의 기한도 안내하지 않는다(holdForElection이 날짜를 비움).
  if (electionPending(a)) return 'calculated';
  const extra = won(fa.refundKrw - statutory);
  note(
    acc,
    r.refundDueOn
      ? statutory === 0
        ? `법정 반환액이 0원이라 약정서에 적힌 지급일 ${fa.dueOn}까지 약정액 전체의 반환을 요청합니다(L9).`
        : `약정 지급일 ${fa.dueOn}이 법정 기한보다 늦지 않아 ${r.refundDueOn}까지 전액 반환을 요청합니다(L9).`
      : statutory === 0
        ? '법정 반환액이 0원이고 약정 지급일이 확인되지 않아 기한을 비워 두었습니다. 약정서의 지급일을 확인하세요(L9).'
        : fa.dueOn
          ? `법정 반환액 부분의 반환기한은 ${r.statutoryRefundDueOn ? `${r.statutoryRefundDueOn}이고` : '확인되지 않았고'}, 약정서에 적힌 지급일은 ${fa.dueOn}입니다. 약정으로 더 받는 ${extra}은 약정 지급일을 따르므로 전체 기한을 하나로 정하지 않았습니다(L9).`
          : `법정 반환액 부분의 반환기한은 ${r.statutoryRefundDueOn ?? '확인되지 않았고'}${r.statutoryRefundDueOn ? '이고' : ''}, 약정으로 더 받는 ${extra}의 지급일은 약정 증거로만 정하므로 전체 기한은 비워 두었습니다(L9).`,
  );
  return 'calculated';
}

const electionPending = (a       )          => a.onlineGroundAssessed === 'separately_valid' && a.chosenRoute !== 'academy';

// L8: 온라인 철회가 따로 성립하는데 경로를 고르지 않았으면 같은 교육비의 요청액·실행 기한·지연일수를 내지 않는다.
// 교육 경로의 기간 말일과 후보액은 그 경로를 고를 때의 조건부 안내로만 남긴다.
function holdForElection(a       , kind      , acc     , r        )          {
  if (!electionPending(a)) return false;
  clause(acc, 'L8');
  const label = kind === 'lifelong' ? '평생교육법 학습비 반환' : '학원법 반환';
  if (typeof r.refundKrw === 'number' || r.refundExact) {
    r.ifAcademyRouteKrw = r.refundKrw;
    if (r.refundExact) r.ifAcademyRouteExact = r.refundExact;
    r.refundKrw = null;
    for (const x of acc.amounts) if (x.item === 'requested_refund') Object.assign(x, { nature: 'component', natureLabel: NATURE_LABELS.component, item: 'if_academy_route', label: `${label} 경로를 고를 때의 금액` });
  }
  if (r.statutoryWindowEndsOn && !(r.principalBasis === 'case_contract' && r.statutoryRefundKrw === 0)) note(acc, `${label} 경로를 고르면 그 경로의 법정 반환기간 끝은 ${r.statutoryWindowEndsOn}입니다. 온라인 청약철회 기한과 섞지 않고, 경로를 고르기 전에는 이행기·지연일수로 쓰지 않습니다(L8).`);
  if (r.principalBasis === 'case_contract' && r.agreementDueOn) note(acc, `약정서에 적힌 지급일 ${r.agreementDueOn}도 ${label} 경로를 고를 때만 씁니다(L8).`);
  r.refundDueOn = null;
  r.statutoryWindowEndsOn = null;
  // 유리한 약정을 비교했어도 법정 기한·약정 지급일은 경로를 고를 때만 쓰고, 추가 공제 인정액도 경로가 정해져야 판정한다.
  if ('statutoryRefundDueOn' in r) r.statutoryRefundDueOn = null;
  if ('agreementDueOn' in r) r.agreementDueOn = null;
  if ('permittedExtraPenaltyKrw' in r) r.permittedExtraPenaltyKrw = null;
  need(acc, 'route_election');
  return true;
}

// 미지급 기간은 원장으로 확인된 때만 센다. 고정 지연이율은 미확인이라 이자 금액은 내지 않는다.
// 유리한 약정으로 기한이 나뉘면(전체 기한 없음) 먼저 오는 법정 반환액 부분의 기한부터 센다. 그 기한을 못 정했으면(사유일 미입력·달력 범위 밖)
// 확인된 약정 지급일부터 센다(업체 회신 대조의 기한 경과 판정과 같은 날짜, L9). 약정 지급일이 기한이면 L9로 적는다.
function lateness(a       , kind      , ctx     , acc     , r        )       {
  r.lateDays = null;
  r.delayInterestKrw = null;
  const contract = r.principalBasis === 'case_contract';
  const split = contract ? (typeof r.statutoryRefundDueOn === 'string' ? r.statutoryRefundDueOn : typeof r.agreementDueOn === 'string' ? r.agreementDueOn : null) : null;
  const from                = typeof r.refundDueOn === 'string' ? r.refundDueOn : split;
  if (from === null) return;
  if (a.paymentState === 'verified_unpaid_through_asof') r.lateDays = Math.max(0, diffDays(from, ctx.asOf));
  else if (a.paymentState === 'verified_performance' && a.performedOn) r.lateDays = Math.max(0, diffDays(from, a.performedOn));
  if (!r.lateDays) return;
  if (contract && from === r.agreementDueOn) note(acc, `약정서에 적힌 지급일 ${from} 다음 날부터 ${r.lateDays}일이 지났습니다. 지연이자는 약정 내용을 확인해야 해 계산하지 않았습니다(L9).`);
  else if (contract && from !== r.refundDueOn) note(acc, `법정 반환액 부분의 반환기한 ${from} 다음 날부터 ${r.lateDays}일이 지났습니다. 약정으로 더 받는 금액은 약정 지급일${r.agreementDueOn ? ` ${r.agreementDueOn}` : ''}을 따로 봅니다. 고정 지연이율은 확인되지 않아 지연이자는 계산하지 않았습니다(${DUE(kind)}·L9).`);
  else note(acc, `반환기한 ${from} 다음 날부터 ${r.lateDays}일이 지났습니다. ${kind === 'lifelong' ? '평생교육법' : '학원법·평생교육법'} 반환 조항의 고정 지연이율은 확인되지 않아 지연이자는 계산하지 않았습니다(${DUE(kind)}).`);
}

function routeNotes(a       , kind      , acc     , r        )       {
  if (a.certifiedPaidScope === 'merchant_tuition_receipt_full') {
    clause(acc, 'L8');
    note(acc, `${kind === 'lifelong' ? '시설이 학습비' : '학원이 교습비'} 전액을 받은 계약이라 요청액은 낸 ${kind === 'lifelong' ? '학습비' : '교습비'} 전체 기준입니다. 카드 할부의 남은 할부금 지급거절 상한은 카드사에 따로 주장하며 이 금액과 더하지 않습니다(L8).`);
  }
  if (a.onlineGroundAssessed === 'separately_valid' && a.chosenRoute === 'academy') {
    clause(acc, 'L8');
    note(acc, `온라인 청약철회도 가능하지만 ${kind === 'lifelong' ? '평생교육법' : '학원법'} 반환 경로를 골라 같은 교육비를 한 번만 청구합니다(L8).`);
  } else if (a.onlineGroundAssessed === 'requires_review') {
    clause(acc, 'L8');
    note(acc, '온라인 구매라면 청약철회 요건은 check_online_withdrawal로 따로 확인하고, 같은 교육비를 두 경로에 함께 담지 않습니다(L8).');
  }
  if (typeof r.refundKrw === 'number' && r.refundKrw > 0) note(acc, `카드로 결제했어도 ${kind === 'lifelong' ? '평생교육법' : '학원법'} 반환만으로 결제업자 청구 정지·취소를 요청하지 않습니다. 실제 돌려받은 금액은 입금·카드 환급 기록으로 따로 확인합니다(L8).`);
}

function done(status        , r        , acc     )       {
  // requestedRefundKrw가 표준 이름이고 refundKrw는 같은 값의 숨은 별칭이다. 계산 도구는 입금을 확인하지 않는다.
  const result         = {
    status,
    ...r,
    requestedRefundKrw: typeof r.refundKrw === 'number' ? r.refundKrw : null,
    refundKrw: typeof r.refundKrw === 'number' ? r.refundKrw : null,
    refundDueOn: r.refundDueOn ?? null,
    statutoryWindowEndsOn: r.statutoryWindowEndsOn ?? null,
    actualReceivedKrw: null,
  };
  if (acc.need.length) result.need = [...acc.need];
  return { status, result, acc, summary: summarize(status, result, acc) };
}

function summarize(status        , r        , acc     )         {
  const parts           = [`${STATUS_LABELS[status] ?? status}.`];
  const MAIN = new Set(['requested_refund', 'annex_reference', 'boundary_low', 'boundary_high', 'basis_low', 'basis_high', 'if_academy_route']);
  for (const x of acc.amounts) {
    if (!MAIN.has(x.item)) continue;
    if (x.krw !== null) parts.push(`${x.label} ${won(x.krw)}.`);
    else if (x.exact && x.bracketKrw) parts.push(`${x.label} 정확히 ${x.exact.numerator}/${x.exact.denominator}원(${won(x.bracketKrw[0])}~${won(x.bracketKrw[1])}, 원 미만 처리 근거가 없어 하나로 정하지 않음).`);
  }
  if (r.principalBasis === 'case_contract') parts.push(`법정 반환액 ${won(r.statutoryRefundKrw)}(약정액과 비교, 더하지 않음${r.statutoryRefundDueOn ? `, 그 기한 ${r.statutoryRefundDueOn}` : ''}).`);
  if (r.principalBasis === 'case_contract' && r.agreementDueOn && r.agreementDueOn !== r.refundDueOn) parts.push(`약정서에 적힌 지급일 ${r.agreementDueOn}.`);
  if (r.calculationBasis) parts.push(`산식: ${r.calculationBasis}.`);
  if (r.requestedRefundKrw === null && status !== 'out_of_scope') parts.push(`${AMOUNT_LABEL.requestedRefundKrw}: ${undetermined(requestedWhy(status, { ...r, need: acc.need }))}.`);
  if (r.annexApplicability === 'conditional_no_other_method') parts.push('합의 제안액은 이 분쟁의 해결방법을 달리 정한 의사표시가 없을 때만 씁니다.');
  // 유리한 약정의 지급일이 전체 기한이면 그 근거는 약정(L9)이다. 법정 반환액이 0원이면 법정 반환기간 끝은 쓸 데가 없어 싣지 않는다.
  const contract = r.principalBasis === 'case_contract';
  if (r.refundDueOn) parts.push(`반환기한 ${r.refundDueOn}(${contract && r.refundDueOn === r.agreementDueOn ? '약정서에 적힌 지급일' : '반환사유 발생일부터 달력일 5일'}).`);
  else if (r.statutoryWindowEndsOn && !(contract && r.statutoryRefundKrw === 0)) parts.push(`법정 반환기간 끝 ${r.statutoryWindowEndsOn}.`);
  if (status === 'out_of_scope') parts.push(acc.stops.map((x) => x.message).join(' '));
  const labels = needLabels(r.route === 'lifelong_education_act');
  if (acc.need.length) parts.push(`${status === 'review' ? '확인할 것' : '추가 확인'}: ${acc.need.map((c) => labels[c]).join('; ')}.`);
  return parts.join(' ');
}
return { computeAcademy };
})();
// ---- src/card.ts
const __m_src_card = (() => {
// check_card_defense: 할부거래법 제16조 항변. 지급거절 상한(남은 할부금)은 현금 환급액이 아니다.
const { addBusinessDays } = __m_src_dates;
                                                  
const { amount, clause, need, newAcc, note } = __m_src_output;
const { param } = __m_src_rules;
const { AMOUNT_LABEL, GROUND_ITEM, GROUND_LABELS, NEED_LABELS, STATUS_LABELS, won, wonOr, wonOrDash } = __m_src_text;

                                 
                                  

const sum = (xs                      )         => (xs ?? []).reduce((a, b) => a + b, 0);

function computeCard(h       , ctx     )       {
  const acc = newAcc();
  const r         = { defenseCeilingKrw: null, cashRefundFromDefenseKrw: 0 };
  clause(acc, 'H1', 'H4');
  const channel                     = h.channel;
  const indirect = channel === 'credit_card' || channel === 'other_indirect';
  if (!channel) need(acc, 'installment_channel');

  // H1 정의: 2개월 이상·3회 이상·완납 전 공급
  if (h.termMonths === undefined || h.payments === undefined) need(acc, 'installment_schedule');
  else if (h.termMonths < param('H1', 'minCalendarMonths') || h.payments < param('H1', 'minPayments')) {
    note(acc, `할부계약은 2개월 이상의 기간에 걸쳐 3회 이상 나누어 내야 합니다. 입력: ${h.termMonths}개월·${h.payments}회(H1).`);
    return ineligible('not_installment_definition', r, acc);
  }
  if (h.supplyBeforeFull === false) {
    note(acc, '완납 전에 공급받기로 한 계약이 아니면 할부계약이 아닙니다(H1).');
    return ineligible('not_installment_definition', r, acc);
  }
  if (h.supplyBeforeFull === undefined) need(acc, 'supply_timing');
  const evidence                     = h.creditArrangementEvidence;
  if (h.originalInstallmentContract === false || evidence === 'issuer_only_conversion_confirmed') {
    note(acc, '원거래가 일시불이고 카드사에서 나중에 분할로 바꾼 것만 확인되면 그 구매에는 카드사 법정 항변을 쓰지 않습니다(H1).');
    return ineligible('converted_after_lump_sum', r, acc);
  }
  const matched = evidence === 'matched_original_installment_records';
  if (h.originalInstallmentContract == null && !matched) need(acc, 'original_sales_slip');
  // 간접할부(신용카드 포함): 그 구매대금에 신용을 제공한 약정이 거래 자료로 확인돼야 한다. 결제수단만으로 추정하지 않는다.
  if (indirect) {
    const qualifying = h.buyerSellerCreditorAgreement === true || matched || evidence === 'issuer_confirms_purchase_credit';
    if (evidence === 'conflicting' || (h.buyerSellerCreditorAgreement === false && qualifying)) {
      need(acc, 'purchase_credit_arrangement');
      note(acc, '구매대금 신용제공 약정에 관한 자료가 서로 맞지 않아 상한을 확정하지 않았습니다(H1).');
    } else if (h.buyerSellerCreditorAgreement === false) {
      note(acc, '그 구매대금에 대한 신용제공 약정이 없다고 확인되어 간접할부 항변을 쓰지 않습니다(H1).');
      return ineligible('no_creditor_agreement', r, acc);
    } else if (!qualifying) {
      need(acc, 'purchase_credit_arrangement');
      note(acc, '신용카드라는 결제수단만으로 그 구매대금에 대한 신용제공 약정을 추정하지 않습니다. 원할부 전표와 같은 구매의 카드사 명세 대조, 또는 카드사 확인이 필요합니다(H1).');
    }
  }
  // 사업 목적 제외는 금액 문턱·항변 사유를 함께 본 뒤에 확정한다.
  const businessExcluded = h.consumerTransaction === false && h.appliesAsConsumer === false;
  if (h.consumerTransaction === false && h.appliesAsConsumer == null) need(acc, 'applies_as_consumer_check');
  if (h.consumerTransaction === undefined) need(acc, 'consumer_purpose');
  if (h.scopeExclusion === true) {
    note(acc, `적용 제외 대상(${h.scopeExclusionReason ?? '시행령 제4조 열거 품목'})이라 이 항변 경로를 쓰지 않습니다(H1).`);
    return ineligible('excluded_goods', r, acc);
  }

  // 할부가격과 장부 대조
  const ledgerKnown = Array.isArray(h.paidInstallmentsKrw) && Array.isArray(h.unpaidInstallmentsKrw);
  const ledgerTotal = (h.upfrontPaidKrw ?? 0) + sum(h.paidInstallmentsKrw) + sum(h.unpaidInstallmentsKrw);
  const price                     = h.priceKrw ?? (ledgerKnown ? ledgerTotal : undefined);
  if (price === undefined) need(acc, 'installment_price');
  else r.installmentPriceKrw = price;
  if (ledgerKnown && h.priceKrw !== undefined && ledgerTotal !== h.priceKrw) {
    need(acc, 'reconciled_installment_ledger');
    note(acc, `계약금·낸 할부금·남은 할부금 합계 ${won(ledgerTotal)}이 할부가격 ${won(h.priceKrw)}과 다릅니다. 승인취소·선납·부분환급을 대조한 명세가 필요합니다(H4).`);
  }

  // H2 문턱: 간접할부만
  if (channel && price !== undefined) {
    clause(acc, 'H2');
    const thresholds = param('H2', 'thresholdKrw');
    const threshold                = thresholds[channel] ?? null;
    if (threshold === null) {
      r.thresholdMet = null;
      note(acc, '직접할부 사업자에게 행사하는 항변에는 금액 문턱이 없습니다(H2).');
    } else {
      r.thresholdMet = price >= threshold;
      r.thresholdKrw = threshold;
      if (!r.thresholdMet) {
        note(acc, `할부가격 ${won(price)}이 ${channel === 'credit_card' ? '신용카드' : '그 밖의 간접할부'} 문턱 ${won(threshold)} 미만입니다(H2).`);
        return ineligible('below_indirect_threshold', r, acc);
      }
    }
  }

  // H3 항변 사유
  const ground                     = h.ground;
  if (ground === 'none') {
    clause(acc, 'H3');
    note(acc, '할부거래법 제16조 제1항의 항변 사유가 없다고 입력되었습니다(H3).');
    return ineligible('no_statutory_ground', r, acc);
  }
  if (ground === undefined || ground === 'disputed') {
    clause(acc, 'H3');
    need(acc, 'defense_ground');
    note(acc, '폐업·연락 두절이라는 사정만으로 사유를 고르지 않습니다. 약정 공급일·미제공 서비스·해지 효력 등 구체적 사유 자료가 필요합니다(H3).');
  } else {
    clause(acc, 'H3');
    r.ground = ground;
    r.groundItem = GROUND_ITEM[ground];
  }

  if (businessExcluded) {
    note(acc, '상행위 목적 구매이고 일반 소비자와 같은 지위·거래조건이 아니라고 확인되어 제외됩니다(H1).');
    return ineligible('business_purpose', r, acc);
  }
  contractTerms(h, acc, r);

  // H4 상한: 거절 당시 남은 할부금 합계
  let ceiling                = null;
  if (!Array.isArray(h.unpaidInstallmentsKrw)) need(acc, 'unpaid_installment_ledger');
  else ceiling = sum(h.unpaidInstallmentsKrw);
  if (acc.need.length) {
    // 요건이 확인되기 전에는 상한을 확정하지 않는다. 남은 할부금 합계는 장부 사실로만 따로 둔다.
    r.defenseCeilingKrw = null;
    if (ceiling !== null) {
      r.unpaidInstallmentsTotalKrw = ceiling;
      amount(acc, 'component', 'unpaid_installments_total', '남은 할부금 합계(요건 확인 전, 지급거절 상한 아님)', ceiling, ['H4']);
    }
    return done('review', r, acc);
  }
  r.defenseCeilingKrw = ceiling;
  amount(acc, 'defense_ceiling', 'defense_ceiling', AMOUNT_LABEL.defenseCeilingKrw, ceiling, ['H4']);
  note(acc, '지급거절은 아직 내지 않은 할부금을 거절하는 것이며, 이미 낸 할부금의 현금 환급이나 카드사 처리 완료가 아닙니다. 업체에 대한 환급 청구와 더하지 않습니다(H4).');
  if (ceiling === 0) {
    note(acc, '거절 시점에 남은 할부금이 없어 실제 지급거절 상한은 0원입니다(H2·H4).');
    return done('no_unpaid', r, acc);
  }
  return done(noticeStatus(h, ctx, acc, r, channel ), r, acc);
}

// 제16조 제4항과 불명확 서면(제6조 제4항): 불리한 특약은 무효로 보고, 불명확한 기재를 소비자에게 불리하게 해석하지 않는다.
function contractTerms(h       , acc     , r        )       {
  if (h.defenseWaiver === 'unfavorable_art16_violation_confirmed') {
    r.defenseWaiverEffective = false;
    note(acc, '제16조에 반해 소비자에게 불리한 항변 배제 특약은 효력이 없습니다(할부거래법 제43조). 항변 요건은 따로 확인합니다(H1).');
  } else if (h.defenseWaiver === 'disputed') {
    r.defenseWaiverEffective = null;
    need(acc, 'defense_waiver_terms');
  }
  if (h.contractDocumentUnclear === true) {
    r.documentInterpretation = h.interpretationSpecialAgreement === true ? 'review_special_agreement' : 'cannot_construe_against_consumer';
    note(
      acc,
      h.interpretationSpecialAgreement === true
        ? '계약서 기재가 불명확하지만 해석에 관한 별도 약정이 있어 그 내용을 확인해야 합니다(할부거래법 제6조 제4항, H1).'
        : '계약서 필수 기재가 없거나 불명확하고 별도 약정이 없어 소비자에게 불리하게 해석하지 않습니다(할부거래법 제6조 제4항, H1).',
    );
    if (h.interpretationSpecialAgreement === true) need(acc, 'interpretation_special_agreement');
  }
}

                                            
                                                                       

// 수신인 한 곳의 회신 상태. 기한 안에 유효한 불수용 통지가 없었다는 사실이 확인되고 기한이 지나야 수용 간주. 우편함만 비었으면 보류.
function replyState(due               , evidence                    , h       , legacy         )             {
  if (evidence === 'timely_refusal_verified') return 'refused';
  if (legacy && h.refusalOn) return due && h.refusalOn <= due ? 'refused' : 'review';
  if (evidence === 'in_transit_or_disputed') return 'review';
  const verified = evidence === 'no_timely_notice_verified' || (legacy && h.verifiedNoRefusal === true && h.responseRecordComplete === true);
  if (verified && due && h.responseCheckedThrough && h.responseCheckedThrough > due) return 'deemed_accepted';
  return 'pending';
}

function noticeStatus(h       , ctx     , acc     , r        , channel        )         {
  const direct = channel === 'direct';
  const notice         = h.notice ?? 'unknown';
  const recipient         = direct ? 'merchant' : h.recipient ?? 'credit_provider';
  const toMerchant = direct || recipient === 'merchant' || recipient === 'both';
  const toCreditor = !direct && (recipient === 'credit_provider' || recipient === 'both');
  if (notice === 'draft' || notice === 'unknown') {
    need(acc, direct ? 'dispatch_date' : 'notice_to_credit_provider');
    note(acc, direct ? '사업자에게 지급거절 의사를 서면으로 보내야 합니다(H4).' : '카드사(신용제공자)에게 지급거절 의사를 통지해야 거절할 수 있습니다. 상한은 거절 당시 남은 할부금 기준이므로 다음 결제일 전에 통지해야 줄지 않습니다(H4).');
    return 'notice_needed';
  }
  clause(acc, 'H5');
  if (notice === 'other_confirmed') {
    r.dispatchOn = null;
    note(acc, '서면이 아닌 통지는 발송일 효력 특례를 쓰지 않습니다. 회신 기한도 서면 수령일 기준이라 계산하지 않았습니다(H4·H5).');
    return 'notified';
  }
  // 수신인별 수령일. 종전 단일 receivedOn은 수신인이 한 곳일 때만 그 수신인의 수령일로 읽는다.
  const single = recipient !== 'both';
  const legacyFor = (party       )                     => (single && (party === 'merchant') === toMerchant ? h.receivedOn : undefined);
  const merchantRx                     = toMerchant ? h.merchantReceivedOn ?? legacyFor('merchant') : undefined;
  const creditorRx                     = toCreditor ? h.creditorReceivedOn ?? legacyFor('credit_provider') : undefined;
  if (h.receivedOn && !single) {
    note(acc, '수신인이 둘인데 수령일이 하나만 입력되어 어느 쪽 수령일인지 알 수 없습니다. 가맹점·카드사 수령일을 따로 확인하세요(H5).');
  }
  if (single && h.receivedOn && ((toMerchant && h.merchantReceivedOn && h.merchantReceivedOn !== h.receivedOn) || (toCreditor && h.creditorReceivedOn && h.creditorReceivedOn !== h.receivedOn))) {
    need(acc, 'receipt_date_conflict');
  }
  r.dispatchOn = h.sentOn ?? null;
  if (!h.sentOn) need(acc, 'dispatch_date');
  const days = param('H5', 'refusalBusinessDays');
  const dueFrom = (rx                    , n        )                => {
    if (!rx) return null;
    clause(acc, 'T0');
    const due = addBusinessDays(ctx.calendars, rx, n);
    if (!due) need(acc, 'holiday_calendar');
    return due;
  };
  let merchantState                    = null;
  let creditorState                    = null;
  if (toMerchant) {
    r.merchantEffectiveOn = h.sentOn ?? null;
    if (h.sentOn) note(acc, `할부거래업자(${direct ? '사업자' : '가맹점'})에 대한 서면 항변은 발송한 날(${h.sentOn}) 효력이 생깁니다(H4).`);
    const due = dueFrom(merchantRx, days.merchant);
    r.merchantRefusalNoticeDueOn = due;
    if (!merchantRx) need(acc, direct || single ? 'recipient_receipt_date' : 'merchant_receipt_date');
    else {
      merchantState = replyState(due, h.merchantResponseEvidence, h, single && toMerchant);
      r.merchantReplyState = merchantState;
    }
  }
  if (toCreditor) {
    r.creditorNoticeConfirmedOn = creditorRx ?? null;
    const due = dueFrom(creditorRx, days.credit_provider);
    r.creditorRefusalNoticeDueOn = due;
    note(acc, '카드사(신용제공자)에는 지급거절 의사를 통지한 뒤 거절합니다. 발송일을 카드사에 대한 효력일이나 출금 차단일로 보지 않으므로 수령 증빙을 확보하세요(H4).');
    if (!creditorRx) need(acc, single ? 'recipient_receipt_date' : 'creditor_receipt_date');
    else {
      creditorState = replyState(due, h.creditorResponseEvidence, h, single && toCreditor);
      r.creditorReplyState = creditorState;
    }
  }
  r.refusalNoticeDueOn = single ? (toCreditor ? r.creditorRefusalNoticeDueOn : r.merchantRefusalNoticeDueOn) ?? null : null;
  if (h.refusalOn) r.refusalOn = h.refusalOn;
  if (h.consumerReadRefusalOn) note(acc, '불수용 통지가 도달한 날은 객관적으로 알 수 있게 된 날이며, 소비자가 나중에 읽은 날로 늦춰지지 않습니다(H5).');

  if (!direct && !creditorRx) {
    note(acc, recipient === 'merchant' ? '가맹점에만 보낸 해지서는 카드사 통지가 아닙니다. 카드사에 따로 통지해야 합니다(H4).' : '카드사가 통지를 받았다는 증빙이 없어 아직 카드사에 대한 지급거절을 확정하지 않았습니다(H4).');
    if (recipient === 'merchant') need(acc, 'notice_to_credit_provider');
    return 'notice_needed';
  }
  const state = direct ? merchantState : creditorState;
  const dueText = (direct ? r.merchantRefusalNoticeDueOn : r.creditorRefusalNoticeDueOn) ?? '(수령일·달력 확인 필요)';
  if (state === 'refused') {
    note(acc, '수신인이 기한 안에 불수용을 통지했습니다. 적법한 거절로 분쟁 중이면 이를 이유로 연체자 취급 등 불이익을 줄 수 없습니다(H5).');
    return 'review';
  }
  if (state === 'review') {
    note(acc, '불수용 통지의 도달 여부가 다투어지거나 확인 중이어서 수용 여부를 정하지 않았습니다(H5).');
    return 'review';
  }
  if (state === 'deemed_accepted') {
    note(acc, `수령일부터 ${direct ? 5 : 7}영업일(${dueText})까지 유효한 불수용 통지가 없었다는 사실이 확인되어 지급거절을 받아들인 것으로 봅니다(H5).`);
    return 'deemed_accepted';
  }
  if (merchantState === 'deemed_accepted' && !direct) note(acc, '가맹점의 수용 간주는 카드사에 옮겨지지 않습니다. 카드사 회신은 따로 확인합니다(H5).');
  note(acc, `수신인은 ${dueText}까지 불수용 사유를 서면으로 알려야 합니다. 기한 안에 통지가 없었다는 사실이 확인되기 전에는 처리 확인 단계에 머뭅니다. 우편함이 비었다는 것만으로는 판단하지 않습니다(H5).`);
  return 'notified';
}

function ineligible(reason        , r        , acc     )       {
  r.reason = reason;
  r.defenseCeilingKrw = 0;
  amount(acc, 'defense_ceiling', 'defense_ceiling', AMOUNT_LABEL.defenseCeilingKrw, 0, ['H4']);
  return done('ineligible', r, acc);
}

function done(status        , r        , acc     )       {
  // 할부 항변은 환급 요청이 아니며 입금도 확인하지 않는다(상한은 현금이 아님).
  const result         = { status, ...r, requestedRefundKrw: null, actualReceivedKrw: null };
  if (acc.need.length) result.need = [...acc.need];
  const parts           = [];
  if (status === 'ineligible') parts.push(`${STATUS_LABELS[status]}(${r.reason}). ${AMOUNT_LABEL.defenseCeilingKrw} 0원.`);
  else if (status === 'review') parts.push(`${AMOUNT_LABEL.defenseCeilingKrw}: ${wonOr(r.defenseCeilingKrw, '할부 항변 요건 확인 필요')}. 보완 필요: ${acc.need.map((c) => NEED_LABELS[c]).join('; ')}.`);
  else {
    parts.push(`${STATUS_LABELS[status]}. ${AMOUNT_LABEL.defenseCeilingKrw} ${wonOrDash(r.defenseCeilingKrw)}(현금 환급 아님).`);
    if (r.refusalNoticeDueOn) parts.push(`카드사 불수용 통지 기한 ${r.refusalNoticeDueOn}.`);
  }
  if (r.groundItem && status !== 'ineligible') parts.push(`항변 사유: 제16조 제1항 제${r.groundItem}호(${GROUND_LABELS[r.ground]}).`);
  return { status, result, acc, summary: parts.join(' ') };
}
return { computeCard };
})();
// ---- src/fitness.ts
const __m_src_fitness = (() => {
// calc_fitness_refund: 체육시설 이용권·PT(별표 Ⅱ, 체육시설법)와 요가·필라테스 등 계속거래(방문판매법·고시 2019-9) 환급액.
// 귀책은 정하지 않는다. 사용자가 고르지 않으면 소비자 사정·사업자 사정 금액을 나란히 낸다.
                                         
const Q = __m_src_rational;
const { addBusinessDays, addDays, businessDaysBetween, diffDays, isLeap, yearOf } = __m_src_dates;
                                                  
const { amount, clause, need, newAcc, note, setKrw, stop } = __m_src_output;
const { param } = __m_src_rules;
const { AMOUNT_LABEL, NATURE_LABELS, NEED_LABELS, STATUS_LABELS, requestedWhy, undetermined, won, wonOrDash } = __m_src_text;

                                 
                                     
                                  

const ANNEX_PROFILES = new Set(['gym', 'sports', 'historic_annex']);
const NOTICE_PROFILES = new Set(['notice', 'historic_notice']);
const FAULT_LABEL                        = { consumer: '소비자 사정', provider: '사업자 사정' };

const distinctClaims = (f       )           =>
  Array.isArray(f.claimedUsed) ? [...new Set        (f.claimedUsed)].sort((a, b) => a - b) : [];

const chosenFault = (f       )               => (f.fault === 'consumer' || f.fault === 'provider' ? f.fault : null);

function computeFitness(f       , ctx     )       {
  const acc = newAcc();
  const r         = {};
  const historic = ctx.profile.startsWith('historic');
  let route                        ;
  if (ANNEX_PROFILES.has(ctx.profile)) route = 'annex';
  else if (NOTICE_PROFILES.has(ctx.profile)) route = 'continuous';
  else {
    const live = liveRoute(f, acc);
    if (typeof live !== 'string') {
      r.refundKrw = null;
      return done(live.status, r, acc, ctx);
    }
    route = live;
  }
  if (ctx.profile !== 'live') providerNotes(f, acc);
  if (!historic && f.caseResolution) {
    const agreed = caseResolutionRoute(f, ctx, acc, r);
    if (agreed) return done(agreed, r, acc, ctx);
  }
  if (route === 'annex' && !historic) clause(acc, 'P0');
  // P0: 체육시설법 반환기준(F9)이 성립하지 않고 유효한 별도 약정과 계속거래 요건이 확인되면 계속거래 경로로 계산한다.
  if (route === 'annex' && !historic && f.issue === 'termination') {
    if (f9Check(f, 'termination', chosenFault(f))?.state !== 'applies' && continuousEstablished(f)) {
      route = 'continuous';
      note(acc, '유효한 별도 반환 약정과 계속거래 요건이 확인되어 방문판매법 제31·32조와 고시의 위약금 상한(총계약대금 기준)으로 계산했습니다(P0·C1·C2).');
    }
  }
  r.route = route === 'annex' ? 'sports_facility_annex' : 'continuous_transaction';

  if (usageDisputed(f, acc, r)) return done('review', r, acc, ctx);
  const status = route === 'annex' ? annexRoute(f, ctx, acc, r, historic) : continuousRoute(f, ctx, acc, r, historic);
  if (route === 'annex' && ctx.profile === 'live' && status !== 'review' && typeof r.refundKrw === 'number') continuousAlternative(f, ctx, acc, r);
  if (historic) reportedCase(acc, r, ctx);
  return done(status, r, acc, ctx);
}

// 공개 조정·상담 재현: 그 사건의 결과일 뿐 이용자의 요청액·입금이 아니다.
function reportedCase(acc     , r        , ctx     )       {
  const consultation = ctx.origin === 'K4';
  const label = consultation ? AMOUNT_LABEL.reportedConsultation : AMOUNT_LABEL.reportedCaseAmountKrw;
  r.principalBasis = consultation ? 'historical_consultation' : 'historical_decision';
  r.reportedCaseAmountKrw = typeof r.refundKrw === 'number' ? r.refundKrw : null;
  r.refundKrw = null;
  for (const a of acc.amounts) {
    if (a.nature === 'requested_refund') {
      a.nature = 'reported_case';
      a.item = 'reported_case';
      a.label = label;
    } else if (a.nature === 'component') {
      a.nature = 'reported_case';
      a.label = `공개 사례의 ${a.label}`;
    }
    a.natureLabel = NATURE_LABELS[a.nature];
  }
  note(acc, '공개된 사건의 결과를 재현한 것이며 이용자 본인의 요청액이나 실제 입금이 아닙니다.');
}

// 계속거래 경로가 확인된 상태: 별도 반환 약정이 유효하고 1개월 이상 계속 공급·위약금 약정·계약기간 중 해지가 모두 확인됨.
function continuousEstablished(f       )          {
  return (
    f.separateRefundTerms === true &&
    f.refundTermsValidity === 'valid' &&
    f.continuousSupply === true &&
    typeof f.contractCalendarMonths === 'number' &&
    f.contractCalendarMonths >= param('C1', 'minCalendarMonths') &&
    f.penaltyOrRefundRestriction === true &&
    f.withinContractTerm === true &&
    f.academyScheduleApplies !== true &&
    f.statutoryWithdrawalApproved !== true
  );
}

function providerNotes(f       , acc     )       {
  if (f.provider === 'facility_pt') {
    clause(acc, 'F0');
    note(acc, '체육시설이 직접 판매한 PT는 횟수 기준을 적용했습니다(F0·K2).');
  } else if (f.provider === 'yoga' || f.provider === 'pilates') {
    clause(acc, 'F0');
    note(acc, '요가·필라테스업은 체육시설업에 포함되지 않아 계속거래(방문판매법 제31·32조) 경로로 계산했습니다(F0).');
  }
}

function liveRoute(f       , acc     )                                              {
  if (f.statutoryWithdrawalApproved === true) {
    clause(acc, 'P0', 'C1');
    stop(acc, 'statutory_withdrawal_first', '법정 청약철회가 성립했다고 입력되어 계속거래 위약금을 얹지 않습니다. 환급은 check_online_withdrawal 결과를 따릅니다.');
    return { status: 'review' };
  }
  switch (f.provider) {
    case 'fitness_facility':
    case 'facility_pt':
      clause(acc, 'F0');
      if (f.eligibleGeneralUser === false) {
        stop(acc, 'statutory_membership', '회원제 시설의 회원(일반이용자가 아님)은 이 계산 범위 밖입니다. 회원 약정과 체육시설법상 회원 규정을 확인하세요.');
        return { status: 'out_of_scope' };
      }
      providerNotes(f, acc);
      return 'annex';
    case 'yoga':
    case 'pilates':
      providerNotes(f, acc);
      return 'continuous';
    case 'academy':
      clause(acc, 'F0', 'C1');
      stop(acc, 'academy_rule', '학원·교습소·독서실·평생교육시설 강습은 체육시설 기준이 아니라 학원법·평생교육법 반환기준을 따릅니다. calc_academy_refund로 계산하세요(F0).');
      return { status: 'out_of_scope' };
    case 'statutory_membership':
      clause(acc, 'F0');
      stop(acc, 'statutory_membership', '회원제 골프장·스키장 등 법정 회원권은 이 계산 범위 밖입니다.');
      return { status: 'out_of_scope' };
    case 'independent_trainer':
      clause(acc, 'F0');
      need(acc, 'provider_and_contract_structure');
      stop(acc, 'independent_trainer', '독립 강사 계약은 계약 상대와 결제처를 확인하기 전에는 체육시설 기준(사업자 10% 가산 등)을 적용하지 않습니다.');
      return { status: 'review' };
    default:
      need(acc, 'provider_type');
      return { status: 'review' };
  }
}

function usageDisputed(f       , acc     , r        )          {
  const claims = distinctClaims(f);
  if (f.usageEvidence !== 'disputed' && claims.length < 2) return false;
  clause(acc, 'F6', 'C3');
  need(acc, f.unit === 'day' || f.unit === 'month' ? 'contract_period_and_freeze_records' : 'attendance_or_booking_records');
  note(acc, '이용 기록이 서로 달라 이용분과 환급액을 확정하지 않습니다. 공급(이행) 사실에 다툼이 있으면 사업자가 입증해야 합니다(C3).');
  if (claims.length > 1) r.claimedUsed = claims;
  r.refundKrw = null;
  return true;
}

                                                                       

function resolveUnits(f       , acc     , r        )        {
  let blocked = false;
  if (f.bonus === 'ambiguous') {
    clause(acc, 'F8');
    need(acc, 'bonus_period_terms');
    blocked = true;
  } else if (f.bonus === 'included_in_total') {
    clause(acc, 'F8');
    note(acc, '계약서에 포함된 증정기간을 총일수에 한 번만 넣었습니다(F8).');
  } else if (f.bonus === 'not_contracted') {
    clause(acc, 'F8');
    note(acc, '계약 범위 밖의 증정기간은 총일수에 넣지 않았습니다(F8).');
  }
  let n                     = f.totalUnits;
  const claims = distinctClaims(f);
  let us           = f.usedUnits !== undefined ? [f.usedUnits] : claims.length === 1 ? [claims[0]] : f.stage === 'before' ? [0] : [];
  const dayUnit = f.unit === undefined || f.unit === 'day';
  if ((n === undefined || us.length === 0) && f.periodStartOn && dayUnit) {
    if (f.freezeStartOn || f.freezeEndOn) {
      need(acc, 'freeze_agreement_terms');
      blocked = true;
    } else {
      if (n === undefined && f.periodEndOn) {
        n = diffDays(f.periodStartOn, f.periodEndOn) + 1;
        r.totalUnitsFromDates = n;
        note(acc, '계약 시작일과 종료일을 모두 넣어 총일수를 셌습니다(F6, 월을 30일로 바꾸지 않음).');
      }
      if (us.length === 0 && f.terminatedReceivedOn) {
        const e = diffDays(f.periodStartOn, f.terminatedReceivedOn);
        const raw = e < 0 ? [0] : f.terminationDayIncluded === true ? [e + 1] : f.terminationDayIncluded === false ? [e] : [e, e + 1];
        us = [...new Set(raw.map((u) => (n !== undefined ? Math.min(u, n) : u)))];
        r.usedUnitsOptions = us;
        if (us.length > 1) {
          need(acc, 'termination_day_usage');
          note(acc, '해지 통지가 도달한 날(개시 당일 포함)을 이용 가능일로 세는지에 따라 경과일수가 달라져 두 경우를 모두 보이고 금액을 확정하지 않았습니다(F6).');
        }
      }
    }
  }
  if (us.length === 0) {
    need(acc, 'used_units');
    blocked = true;
  }
  const anyUsed = us.some((u) => u > 0);
  if (anyUsed && (n === undefined || n <= 0)) {
    need(acc, 'contract_units');
    blocked = true;
  }
  if (f.stage === 'before' && anyUsed) {
    need(acc, 'stage_usage_conflict');
    blocked = true;
  }
  if (n !== undefined && us.some((u) => u > n )) {
    need(acc, 'used_units_exceed_total');
    blocked = true;
  }
  if (anyUsed && (f.unit === 'month' || f.unit === 'hour' || f.unit === 'mixed')) {
    need(acc, 'contract_days_or_sessions');
    blocked = true;
  }
  return { n, us, blocked };
}

                                                                                                

function annexCalc(P        , n                    , u        , fault       , floorUsed         , agreedPenaltyKrw                    )           {
  const p = Q.rat(P);
  let used = u === 0 ? Q.ZERO : Q.div(Q.mul(p, Q.rat(u)), Q.rat(n ));
  if (floorUsed) used = Q.rat(Q.floor(used));
  const tenth = Q.div(p, Q.rat(10));
  if (fault === 'provider') return { fault, u, used, adj: tenth, refund: Q.add(Q.sub(p, used), tenth), lowered: false };
  let ded = tenth;
  let lowered = false;
  if (agreedPenaltyKrw !== undefined && Q.cmp(Q.rat(agreedPenaltyKrw), tenth) < 0) {
    ded = Q.rat(agreedPenaltyKrw);
    lowered = true;
  }
  return { fault, u, used, adj: ded, refund: Q.sub(Q.sub(p, used), ded), lowered };
}

                                                                                                 

// F9(체육시설법 3영업일 반환기한)는 기한만 좌우한다. 조건이 빠지면 기한만 보류하고 환급액은 그대로 둔다.
function f9Check(f       , issue        , chosen              )            {
  if (issue !== 'termination' && issue !== 'operator_cannot_continue' && issue !== 'normal_use_impaired') return null;
  if (f.separateRefundTerms === true) return { state: 'separate_terms', missing: [] };
  const missing           = [];
  if (!(f.facilityRegistered === true && f.eligibleGeneralUser === true)) missing.push('facility_registration_and_user_type');
  if (f.separateRefundTerms !== false) missing.push('separate_refund_terms');
  const operator = f.operatorCannotContinue === true || (issue === 'operator_cannot_continue' && f.operatorCannotContinue !== false);
  const groundFlag = issue === 'termination' && chosen === 'consumer' ? f.personalReasonPreventsUse : f.operatorCannotContinue;
  const ground = issue === 'termination' ? (chosen === 'consumer' ? f.personalReasonPreventsUse === true : chosen === 'provider' ? operator : false) : operator;
  if (!ground) {
    if (groundFlag === false) return { state: 'not_ground', missing: [] };
    if (!(issue === 'termination' && chosen === null)) missing.push('personal_inability_or_operator_discontinuation');
    else missing.push('fault_choice');
  }
  return missing.length ? { state: 'withheld', missing } : { state: 'applies', missing };
}

function annexRoute(f       , ctx     , acc     , r        , historic         )         {
  const P                     = f.paidKrw;
  if (P === undefined) need(acc, 'paid_amount');
  if (!f.issue) need(acc, 'issue_type');
  if (P === undefined || !f.issue) {
    r.refundKrw = null;
    return 'review';
  }
  const issue         = f.issue;
  const base = historic ? 'precedent' : 'reference';

  if (issue === 'advertised_mismatch') {
    clause(acc, 'F1');
    let status = base;
    if (f.evidence === 'confirmed' && historic) {
      r.refundKrw = P;
      amount(acc, 'requested_refund', 'refund_principal', '환급 요청액(결제 이용료 전액)', P, ['F1']);
    } else if (f.evidence === 'confirmed') {
      // 별표 Ⅱ만 근거인 권고 기준이라 개별 채권으로 확정하지 않고 비교액으로 둔다(F1).
      r.refundKrw = null;
      r.annexReferenceKrw = P;
      amount(acc, 'annex_reference', 'annex_reference', AMOUNT_LABEL.annexReferenceKrw, P, ['F1']);
      note(acc, '계약·광고와 실제 시설이 다르다고 확인되어 분쟁해결기준은 이용분·10%를 공제하지 않은 전액 환급을 제안합니다(F1).');
    } else {
      need(acc, 'advertisement_and_actual_service_evidence');
      r.refundKrw = null;
      status = 'review';
    }
    injuryLine(f, acc, r);
    depositLine(f, acc, r, typeof r.refundKrw === 'number' ? Q.rat(r.refundKrw) : null, 'F6');
    return historic ? status : finishAnnex(f, acc, r, status);
  }
  if (issue === 'injury') {
    r.refundKrw = null;
    injuryLine({ ...f, alsoInjury: true }, acc, r);
    note(acc, '계약 환급액은 해지 사유(issue)를 따로 넣어 계산합니다. 상해 배상과 합치지 않습니다.');
    return 'review';
  }
  if (issue === 'requested_transfer') {
    clause(acc, 'F8');
    need(acc, 'contract_transfer_terms');
    note(acc, '양도는 계약서와 회원 약정을 확인해야 합니다. 해지권이 있으면 issue=termination으로 환급액을 계산할 수 있습니다(F8).');
    r.refundKrw = null;
    return 'review';
  }

  const chosen               = issue === 'termination' ? chosenFault(f) : 'provider';
  if (issue === 'normal_use_impaired') {
    clause(acc, 'F2');
    if (f.evidence !== 'confirmed') {
      need(acc, 'proof_of_use_impairment');
      r.refundKrw = null;
      return 'review';
    }
  }
  if (issue === 'termination' && chosen === null) need(acc, 'fault_choice');
  clause(acc, 'F6');
  const units = resolveUnits(f, acc, r);
  if (units.blocked) {
    r.refundKrw = null;
    return 'review';
  }
  const floorUsed = historic && f.roundingEvidence === 'K1_used_floor';
  if (floorUsed) {
    clause(acc, 'F10');
    note(acc, '공개 조정 사례(K1) 재현에 한해 이용분의 원 미만을 버렸습니다(F10).');
  }
  const faults          = issue !== 'termination' ? ['provider'] : historic ? [chosen         ] : ['consumer', 'provider'];
  const rows             = [];
  for (const u of units.us) for (const fault of faults) rows.push(annexCalc(P, units.n, u, fault, floorUsed, f.agreedPenaltyKrw));
  if (faults.includes('consumer')) clause(acc, 'F5');
  if (faults.includes('provider')) clause(acc, 'F4');
  const single = units.us.length === 1;
  const pick = (fault       )           => rows.find((x) => x.fault === fault && x.u === units.us[0]) ;
  const formulaClause = (fault       )         => (fault === 'provider' ? 'F4' : 'F5');

  const f9 = historic ? null : f9Check(f, issue, chosen);
  const statutory = f9?.state === 'applies';
  // P0: 별표 Ⅱ만 근거이면 정수·분수·선택·귀책 분기와 이용분·가산·공제까지 모두 합의 제안란(annex*)에 둔다.
  const annexOnly = !historic && !statutory;
  const unresolvedConsumer = annexOnly && issue === 'termination' && chosen === 'consumer';
  let status = statutory ? 'statutory_reference' : base;
  if (chosen === 'consumer' && !historic) r.permittedDeductionBasis = statutory ? 'statutory_sports' : 'unresolved';
  const put = (field        , v     , label        , cl          )          => {
    if (!annexOnly) {
      amount(acc, 'component', field, label, v, cl);
      return setKrw(r, field, v);
    }
    const annexField = `annex${field[0].toUpperCase()}${field.slice(1)}`;
    r[field] = null;
    amount(acc, 'annex_reference', annexField, `분쟁해결기준 산식의 ${label}`, v, cl);
    return setKrw(r, annexField, v);
  };
  const putMain = (v     , cl          )          => {
    if (annexOnly) {
      r.refundKrw = null;
      r.refundExact = null;
      r.integerBracketKrw = null;
      amount(acc, 'annex_reference', 'annex_reference', AMOUNT_LABEL.annexReferenceKrw, v, cl);
      return setKrw(r, 'annexReferenceKrw', v, 'annexReferenceExact', 'annexReferenceBracketKrw');
    }
    amount(acc, 'requested_refund', 'requested_refund', AMOUNT_LABEL.requestedRefundKrw, v, cl);
    return setKrw(r, 'refundKrw', v, 'refundExact', 'integerBracketKrw');
  };
  if (single) put('usedCostKrw', rows[0].used, `이용분(P×${units.us[0]}/${units.n ?? '-'})`, ['F6']);

  if (issue === 'normal_use_impaired') {
    if (single) {
      const row = pick('provider');
      if (annexOnly) {
        r.refundIfChosenKrw = null;
        putMain(row.refund, ['F2', 'F4']);
      } else {
        setKrw(r, 'refundIfChosenKrw', row.refund);
        amount(acc, 'component', 'refund_if_chosen', '금전 반환을 고를 때의 금액', row.refund, ['F2', 'F4', 'F9']);
      }
      put('providerAdditionKrw', row.adj, '사업자 부담 가산(P/10)', ['F4']);
      status = 'alternatives';
    } else status = 'review';
    r.refundKrw = null;
    r.alternative = 'equivalent_facility';
    note(acc, '금전 반환과 동급 시설 대체 이용 중 하나를 고를 수 있습니다. 대체 제안만으로 해지나 지급 완료로 처리하지 않고, 금전을 골라도 독립된 근거가 없으면 합의 제안액입니다(F2).');
  } else if (unresolvedConsumer && single) {
    const row = pick('consumer');
    putMain(row.refund, ['F5', 'F6']);
    put('consumerDeductionKrw', row.adj, '소비자 부담 공제(P/10)', ['F5']);
    status = 'review';
    if (f.refundTermsValidity === 'void_confirmed' || f.refundTermsValidity === 'disputed') {
      clause(acc, 'C1', 'C2');
      need(acc, f.refundTermsValidity === 'disputed' ? 'refund_terms_validity' : 'surviving_terms_after_void_clause');
      note(acc, '무효이거나 다투어지는 환불 조항을 약정 부재로 바꾸지 않습니다. 무효 조항을 뺀 나머지 약정과 계속거래 규칙, 채무 이행기를 확인해야 금액과 기한을 정합니다(F9·C1·C2).');
    } else {
      need(acc, 'refund_route_facts');
      note(acc, '체육시설법 반환기준(F9)이나 유효한 계속거래 약정이 확인되지 않아 소비자 부담 공제의 근거가 정해지지 않았습니다(P0·F5).');
    }
  } else if (chosen && single) {
    const row = pick(chosen);
    const whole = putMain(row.refund, [formulaClause(chosen), 'F6']);
    if (chosen === 'provider') put('providerAdditionKrw', row.adj, '사업자 부담 가산(P/10)', ['F4']);
    else put('consumerDeductionKrw', row.adj, row.lowered ? '소비자 부담 공제(계약서의 낮은 위약금)' : '소비자 부담 공제(P/10)', ['F5']);
    if (!whole) status = 'fractional';
  } else if (single) {
    // 귀책을 고르지 않음: 소비자 사정·사업자 사정 금액을 나란히(별표만 근거이면 제안액으로).
    r.refundKrw = null;
    status = 'conditional';
    for (const fault of ['consumer', 'provider']           ) {
      const field = fault === 'consumer' ? 'ifConsumerKrw' : 'ifProviderKrw';
      const v = pick(fault).refund;
      if (annexOnly) {
        r[field] = null;
        setKrw(r, fault === 'consumer' ? 'annexIfConsumerKrw' : 'annexIfProviderKrw', v);
        amount(acc, 'annex_reference', `annex_if_${fault}`, `${AMOUNT_LABEL.annexReferenceKrw}(${FAULT_LABEL[fault]})`, v, [formulaClause(fault), 'F6']);
      } else {
        setKrw(r, field, v);
        amount(acc, 'component', `if_${fault}`, `${FAULT_LABEL[fault]}일 때의 금액`, v, [formulaClause(fault), 'F6']);
      }
    }
    if (annexOnly) r.consumerDeductionKrw = null;
  } else {
    r.refundKrw = null;
    status = 'review';
  }
  if (!single) {
    r.scenarios = rows.map((x) => {
      const sc         = { fault: x.fault, usedUnits: x.u };
      if (annexOnly) setKrw(sc, 'annexReferenceKrw', x.refund, 'annexReferenceExact', 'annexReferenceBracketKrw');
      else setKrw(sc, 'refundKrw', x.refund, 'refundExact', 'integerBracketKrw');
      return sc;
    });
  }
  if (rows.some((x) => !Q.isInt(x.refund) || !Q.isInt(x.used))) {
    clause(acc, 'F10');
    note(acc, '원 미만 처리 규정이 확인되지 않아 정확한 분수와 이웃한 두 원 단위를 함께 표시했습니다(F10).');
  }
  if (rows.some((x) => x.lowered)) {
    clause(acc, 'P0');
    note(acc, '계약서의 낮은 위약금을 10%로 올리지 않았습니다(P0).');
  }
  if (rows.some((x) => Q.isNeg(x.refund))) {
    clause(acc, 'F10');
    need(acc, 'negative_result_review');
    note(acc, '산식 결과가 0원 미만인 경우를 소비자의 추가 채무로 바꾸지 않습니다(F10).');
    dropNegatives(r, acc);
    status = 'review';
  }

  if (f9) clause(acc, 'F9');
  if (f9 && !statutory) r.refundDueOn = null;
  if (f9?.state === 'separate_terms') {
    clause(acc, 'P0');
    note(acc, '반환사유·금액을 따로 약정했다고 입력되어 체육시설법 3영업일 기한을 자동 적용하지 않았습니다. 그 약정의 내용·효력과 계속거래 해지 권리를 확인하세요(F9·P0).');
  } else if (f9?.state === 'not_ground') {
    note(acc, '본인 사정으로 이용할 수 없게 된 경우나 영업 지속 불능이 아니라고 입력되어 체육시설법 3영업일 반환기한은 계산하지 않았습니다(F9).');
  } else if (f9?.state === 'withheld') {
    for (const m of f9.missing) need(acc, m);
    note(acc, '3영업일 반환기한은 등록 시설·일반이용자, 별도 반환 약정 없음, 본인 사정상 이용 불가 또는 영업 지속 불능, 그 발생일이 모두 확인될 때만 계산합니다. 환급액은 그대로 유효합니다(F9).');
  }
  if (statutory) {
    note(acc, '등록 체육시설·일반이용자·별도 반환 약정 없음과 반환 사유가 확인되어 체육시설법 반환기준과 3영업일 반환기한을 적용했습니다(F9).');
    if (f.reasonOn) {
      clause(acc, 'T0');
      const due = addBusinessDays(ctx.calendars, f.reasonOn, param('F9', 'deadlineBusinessDays'));
      r.refundDueOn = due;
      if (!due) {
        need(acc, 'holiday_calendar');
        note(acc, `반환기한은 ${f.reasonOn} 다음 영업일부터 3영업일째입니다. 확인된 휴일 달력이 없어 날짜를 확정하지 않았습니다(T0).`);
      }
    } else {
      r.refundDueOn = null;
      need(acc, 'refund_reason_date');
    }
  }

  giftLine(f, chosen, acc, r, false);
  depositLine(f, acc, r, !annexOnly && single && chosen && issue !== 'normal_use_impaired' ? pick(chosen).refund : null, 'F6');
  if (f.transferOnly === true) transferOnlyNote(acc);
  if (statutory) r.principalBasis = 'statutory_sports';
  return annexOnly ? finishAnnex(f, acc, r, status) : status;
}

const ANNEX_FIELDS = ['annexReferenceKrw', 'annexIfConsumerKrw', 'annexIfProviderKrw', 'annexUsedCostKrw', 'annexProviderAdditionKrw', 'annexConsumerDeductionKrw'];

// 별표 Ⅱ만 근거인 결과의 마무리: 합의 제안액으로만 표시하고, 다른 분쟁해결방법의 의사표시 여부(기본법 제16조 제3항)에 따라 조건을 붙이거나 내리지 않는다.
function finishAnnex(f       , acc     , r        , status        )         {
  clause(acc, 'P0');
  r.refundKrw = null;
  r.refundDueOn = null;
  r.principalBasis = 'annex_reference';
  const applicability = f.otherRemedyAgreement === false ? 'default_confirmed' : f.otherRemedyAgreement === true ? 'other_method_controls' : 'conditional_no_other_method';
  r.annexApplicability = applicability;
  if (applicability === 'other_method_controls') {
    for (const k of ANNEX_FIELDS) if (k in r) r[k] = null;
    r.annexReferenceKrw = null;
    delete r.annexReferenceExact;
    delete r.annexReferenceBracketKrw;
    for (let i = acc.amounts.length - 1; i >= 0; i--) if (acc.amounts[i].nature === 'annex_reference') acc.amounts.splice(i, 1);
    r.principalBasis = 'unresolved';
    need(acc, 'other_dispute_resolution_terms');
    note(acc, '이 분쟁의 해결방법을 달리 정한 의사표시가 있어 분쟁해결기준 금액을 자동으로 제안하지 않습니다. 그 방법과 따로 입증된 권리를 확인하세요(P0).');
    return 'review';
  }
  note(acc, '분쟁해결기준(별표 Ⅱ)만으로 계산한 금액은 합의 제안액입니다. 청구 원금·공제 승인·회수 기한으로 쓰지 않습니다(P0).');
  if (applicability === 'conditional_no_other_method') {
    need(acc, 'other_dispute_resolution_terms');
    note(acc, '이 분쟁의 해결방법을 달리 정한 의사표시가 없는 경우에만 쓰는 조건부 비교액입니다(P0).');
    if (status === 'reference') return 'conditional';
  }
  return status;
}

// 같은 당사자·같은 청구에 대해 확인된 화해·성립한 조정·유효한 개별 약정은 그 금액을 요청 원금으로 쓴다(P0). 제안·다른 사건·미확인은 근거가 아니다.
function caseResolutionRoute(f       , ctx     , acc     , r        )                {
  const cr = f.caseResolution;
  if (!cr) return null;
  const kindLabel                         = { contract: '개별 약정', bilateral_settlement: '쌍방 화해', effective_mediation: '성립한 조정', proposal: '제안' };
  if (cr.kind === 'proposal') {
    note(acc, '한쪽의 제안은 확인돼도 요청 원금의 근거가 되지 않습니다(P0).');
    return null;
  }
  if (cr.evidence !== 'verified' || cr.samePartiesAndClaim !== true || (cr.kind === 'contract' && (f.refundTermsValidity === 'void_confirmed' || f.refundTermsValidity === 'disputed'))) {
    note(acc, `${kindLabel[cr.kind]}이 이 사건 당사자·청구에 대해 유효하게 확인되지 않아 금액 근거로 쓰지 않았습니다(P0).`);
    return null;
  }
  clause(acc, 'P0');
  const basis = cr.kind === 'contract' ? 'case_contract' : cr.kind === 'bilateral_settlement' ? 'case_settlement' : 'case_mediation';
  r.route = 'case_resolution';
  r.refundDueOn = null;
  let value                = cr.amountKrw ?? null;
  if (cr.kind === 'contract' && cr.adoptsAnnexFormula === true) {
    const formula = contractFormula(f, acc, r);
    if (formula === null || !Q.isInt(formula)) {
      r.principalBasis = 'unresolved';
      r.refundKrw = null;
      if (formula !== null) setKrw(r, 'contractFormulaKrw', formula);
      return 'review';
    }
    const fv = Q.safe(formula.n);
    if (value !== null && value !== fv) {
      need(acc, 'contract_amount_formula_conflict');
      note(acc, `계약서의 명시 금액 ${won(value)}과 편입한 산식 결과 ${won(fv)}이 달라 해석이 정해질 때까지 금액을 정하지 않았습니다(P0).`);
      r.principalBasis = 'unresolved';
      r.refundKrw = null;
      return 'review';
    }
    value = fv;
    if (f.issue === 'normal_use_impaired' && cr.remedySelected !== 'money') {
      r.principalBasis = basis;
      r.refundKrw = null;
      r.alternative = 'equivalent_facility';
      if (cr.remedySelected === 'equivalent_facility') {
        note(acc, '동급 시설 이용을 골라 금전 청구액이 없습니다(P0·F2).');
        r.refundIfChosenKrw = null;
      } else {
        setKrw(r, 'refundIfChosenKrw', Q.rat(fv));
        amount(acc, 'component', 'refund_if_chosen', '금전 반환 선택 시 계약상 금액', fv, ['P0', 'F2']);
        need(acc, 'remedy_election');
        note(acc, '계약에 금전 반환과 동급 시설 중 선택이 함께 있어, 금전 반환을 고른 것이 확인되기 전에는 요청액을 정하지 않습니다(P0·F2).');
      }
      return 'alternatives';
    }
  }
  if (value === null) {
    r.principalBasis = 'unresolved';
    r.refundKrw = null;
    need(acc, 'case_resolution_amount');
    return 'review';
  }
  r.principalBasis = basis;
  r.refundKrw = value;
  amount(acc, 'requested_refund', 'requested_refund', AMOUNT_LABEL.requestedRefundKrw, value, ['P0']);
  note(acc, `이 사건 당사자 사이의 ${kindLabel[cr.kind]}으로 정한 금액을 요청 원금으로 씁니다. 입금 여부는 따로 확인합니다(P0).`);
  return 'agreed';
}

// 유효한 개별 계약이 이 청구에 별표 Ⅱ 산식을 명시적으로 편입한 경우의 계산(F1·F2·F4·F5 산식을 계약 근거로 사용).
function contractFormula(f       , acc     , r        )             {
  const P                     = f.paidKrw;
  if (P === undefined) {
    need(acc, 'paid_amount');
    return null;
  }
  if (f.issue === 'advertised_mismatch') {
    clause(acc, 'F1');
    return Q.rat(P);
  }
  const fault               = f.issue === 'termination' ? chosenFault(f) : f.issue === 'normal_use_impaired' || f.issue === 'operator_cannot_continue' ? 'provider' : null;
  if (!fault) {
    need(acc, f.issue === 'termination' ? 'fault_choice' : 'issue_type');
    return null;
  }
  if (f.issue === 'normal_use_impaired') clause(acc, 'F2');
  clause(acc, 'F6', fault === 'provider' ? 'F4' : 'F5');
  const units = resolveUnits(f, acc, r);
  if (units.blocked || units.us.length !== 1) return null;
  return annexCalc(P, units.n, units.us[0], fault, false, f.agreedPenaltyKrw).refund;
}

function injuryLine(f       , acc     , r        )       {
  if (f.alsoInjury !== true) return;
  clause(acc, 'F3');
  r.injuryDamagesKrw = null;
  need(acc, 'injury_loss_and_causation');
  note(acc, '신체 피해 배상은 정액 기준이 없어 금액을 산정하지 않고 계약 환급액과 따로 다룹니다(F3).');
}

function transferOnlyNote(acc     )       {
  clause(acc, 'F8');
  note(acc, '업체가 양도만 제시해도 적용 가능한 해지권을 대체하지 못합니다(F8).');
}

function giftLine(f       , chosen              , acc     , r        , continuous         )       {
  if (!f.gift || f.gift === 'none') return;
  clause(acc, 'F7');
  if (continuous) clause(acc, 'C4');
  const consumerAction = f.gift === 'used_documented' ? 'value_review' : f.gift === 'not_documented' ? 'return_as_is' : 'return_unused';
  if (chosen === 'provider') r.giftAction = 'no_annex_return';
  else if (chosen === 'consumer') r.giftAction = consumerAction;
  else r.giftActionByFault = { consumer: consumerAction, provider: 'no_annex_return' };
  note(acc, '사은품 표시가격을 환급액에서 일률 공제하지 않았습니다(F7).');
}

function depositLine(f       , acc     , r        , refund            , clauseId        )       {
  const dep         = f.depositKrw ?? 0;
  if (dep <= 0) return;
  clause(acc, clauseId);
  if (f.depositReturnAgreement === true) {
    need(acc, 'deposit_terms');
    r.depositRefundKrw = null;
    return;
  }
  r.depositRefundKrw = dep;
  amount(acc, 'deposit_refund', 'deposit', '별도로 돌려받을 보증금', dep, [clauseId]);
  if (refund && Q.isInt(refund)) r.refundIncludingDepositKrw = Q.safe(refund.n) + dep;
}

function c1Gate(f       , acc     )                {
  if (f.academyScheduleApplies === true) {
    stop(acc, 'academy_rule', '학원법 시행령 제18조가 적용되는 강습은 계속거래 고시에서 제외되어 이 도구로 계산하지 않습니다. calc_academy_refund로 계산하세요(C1).');
    return 'out_of_scope';
  }
  if (f.statutoryWithdrawalApproved === true) {
    clause(acc, 'P0');
    stop(acc, 'statutory_withdrawal_first', '법정 청약철회가 성립했다고 입력되어 계속거래 위약금을 얹지 않습니다. 환급은 check_online_withdrawal 결과를 따릅니다.');
    return 'review';
  }
  if (f.contractOn !== undefined && f.contractOn < param('C1', 'noticeContractFrom')) {
    need(acc, 'contract_date_version');
    return 'review';
  }
  const notContinuous =
    f.continuousSupply === false ||
    (f.contractCalendarMonths !== undefined && f.contractCalendarMonths < param('C1', 'minCalendarMonths')) ||
    f.penaltyOrRefundRestriction === false;
  if (notContinuous) {
    stop(acc, 'not_continuous_transaction', '1개월 이상 계속 공급과 위약금·환급 제한 약정이 모두 있어야 방문판매법 제31조 해지 경로를 씁니다. 계약서의 해지 조항 등 다른 근거를 확인하세요.');
    return 'review';
  }
  if (f.withinContractTerm === false) {
    stop(acc, 'contract_term_ended', '계약기간이 끝난 뒤에는 중도해지 환급을 계산하지 않습니다.');
    return 'review';
  }
  if (f.continuousSupply === undefined || f.contractCalendarMonths === undefined || f.penaltyOrRefundRestriction === undefined || f.withinContractTerm === undefined) {
    need(acc, 'continuous_contract_terms');
    return 'review';
  }
  if (f.individualOrder === true && f.irreparableLoss === true && f.advanceSeparateNotice === true && f.writtenConsent === true) {
    need(acc, 'special_order_terms');
    stop(acc, 'special_order_exception', '개별 주문 생산 예외 요건이 모두 입력되어 해지 환급을 자동 계산하지 않습니다(C1).');
    return 'review';
  }
  return null;
}

function continuousRoute(f       , ctx     , acc     , r        , historic         )         {
  clause(acc, 'P0', 'C1', 'C2', 'C3');
  if (!historic) {
    const gate = c1Gate(f, acc);
    if (gate) {
      r.refundKrw = null;
      return gate;
    }
  }
  const P                     = f.paidKrw;
  if (P === undefined) need(acc, 'paid_amount');
  if (!f.issue) need(acc, 'issue_type');
  if (P === undefined || !f.issue) {
    r.refundKrw = null;
    return 'review';
  }
  const issue         = f.issue;
  if (issue !== 'termination' && issue !== 'operator_cannot_continue') {
    if (issue === 'injury') injuryLine({ ...f, alsoInjury: true }, acc, r);
    stop(acc, 'issue_outside_continuous_formula', '광고 불일치·이용 곤란·양도 요청은 체육시설업 별표 기준(F1·F2·F8)이라 요가·필라테스 등 계속거래 경로에 그대로 대입하지 않습니다. 해지 사유를 정리해 issue=termination으로 다시 계산하세요.');
    r.refundKrw = null;
    return 'review';
  }
  const chosen               = issue === 'operator_cannot_continue' ? 'provider' : chosenFault(f);
  const faults          = issue === 'operator_cannot_continue' ? ['provider'] : historic ? [chosen         ] : ['consumer', 'provider'];
  if (issue === 'termination' && chosen === null) need(acc, 'fault_choice');

  let blocked = false;
  const claims = distinctClaims(f);
  const u                     = f.usedUnits ?? (claims.length === 1 ? claims[0] : f.stage === 'before' ? 0 : undefined);
  if (u === undefined) {
    need(acc, 'used_units');
    blocked = true;
  }
  if (!historic && !(f.terminationReceived === true || f.terminatedReceivedOn) && !(u === 0 && f.unit === 'session')) {
    need(acc, 'termination_receipt_date');
    note(acc, '공급분은 해지 의사가 업체에 도달한 때까지로 셉니다. 발신일만으로는 사용분을 확정하지 않습니다(C3).');
    blocked = true;
  }
  const unitPrice                     = f.unitPriceKrw ?? (f.vendorUnitPricePreviouslyAgreed === true ? f.vendorUnitPriceKrw : undefined);
  let supplied             = null;
  if (u === 0) supplied = Q.ZERO;
  else if (u !== undefined) {
    if (unitPrice === undefined) {
      need(acc, 'unit_price_or_allocation_basis');
      blocked = true;
    } else supplied = Q.rat(u * unitPrice);
  }
  if (u && unitPrice !== undefined && f.vendorUnitPriceKrw !== undefined && f.vendorUnitPricePreviouslyAgreed !== true && f.vendorUnitPriceKrw !== unitPrice) {
    r.vendorRepricingRejected = {
      vendorUnitPriceKrw: f.vendorUnitPriceKrw,
      agreedUnitPriceKrw: unitPrice,
      differenceKrw: u * (f.vendorUnitPriceKrw - unitPrice),
    };
    note(acc, `업체가 사후에 제시한 단가 ${won(f.vendorUnitPriceKrw)} 대신 계약 단가 ${won(unitPrice)}을 적용했습니다(C3).`);
  }

  const A                     = f.agreedKrw;
  const cap = A !== undefined ? Q.div(Q.rat(A), Q.rat(10)) : null;
  if (cap) setKrw(r, 'penaltyCeilingKrw', cap);
  let penalty             = null;
  let penaltyAtCapAssumed = false;
  if (faults.includes('consumer')) {
    if (historic && f.caseAppliedPenaltyKrw !== undefined) penalty = Q.rat(f.caseAppliedPenaltyKrw);
    else if (cap === null) {
      need(acc, 'agreed_total');
      if (chosen === 'consumer') blocked = true;
    } else if (f.agreedPenaltyKrw !== undefined && f.supportedPenaltyKrw !== undefined && f.agreedPenaltyKrw !== f.supportedPenaltyKrw) {
      need(acc, 'penalty_basis_conflict');
      note(acc, '계약서 위약금과 사후 합의 위약금이 서로 달라 공제액을 정하지 않았습니다(C2).');
      blocked = true;
    } else if (f.agreedPenaltyKrw !== undefined || (f.supportedPenaltyKrw !== undefined && f.penaltyBasisEvidence === 'documented_settlement')) {
      // 상한은 공제액이 아니다: 약정액(0원 포함)이나 유효한 사후 합의로 확인된 금액만 공제한다.
      const agreed = Q.rat(f.agreedPenaltyKrw ?? f.supportedPenaltyKrw);
      penalty = Q.minRat(agreed, cap);
      if (f.agreedPenaltyKrw === undefined) note(acc, '당초 위약금은 알 수 없으나 당사자의 유효한 사후 합의로 확인된 위약금을 공제했습니다(C2).');
      if (Q.cmp(agreed, cap) < 0) note(acc, '확인된 위약금을 상한(10%)까지 올리지 않았습니다(P0·C2).');
      if (Q.cmp(agreed, cap) > 0) note(acc, '확인된 위약금이 상한(총계약대금의 1/10)을 넘어 상한까지만 반영했습니다(C2).');
    } else {
      penalty = cap;
      penaltyAtCapAssumed = true;
      need(acc, 'agreed_penalty_terms');
      note(acc, f.penaltyClaimKrw !== undefined ? '업체가 요구한 금액만으로는 위약금이 확인되지 않습니다. 상한(총계약대금의 1/10)은 공제액이 아니어서 환급액·인정 공제를 정하지 않았습니다(C2).' : '위약금 약정이 확인되지 않아 환급액·인정 공제를 정하지 않았습니다. 상한(총계약대금의 1/10)은 공제액이 아닙니다(C2).');
    }
  }
  if (f.penaltyClaimKrw !== undefined && cap) {
    const excess = Q.sub(Q.rat(f.penaltyClaimKrw), cap);
    if (!Q.isNeg(excess) && excess.n !== 0n) {
      setKrw(r, 'penaltyExcessKrw', excess);
      note(acc, `업체가 요구한 위약금 ${won(f.penaltyClaimKrw)}은 상한을 넘습니다(C2).`);
    }
  }
  let accessory = Q.ZERO;
  let credit = Q.ZERO;
  if ((f.accessoryKrw ?? 0) > 0) {
    clause(acc, 'C4');
    if (f.accessoryTermsDocumented === true) {
      accessory = Q.rat(f.accessoryKrw);
      credit = Q.rat(f.returnedAccessoryCreditKrw ?? 0);
      note(acc, '계약 시 고지·동의된 부가상품가를 빼고, 돌려준 물품의 가치는 한 번만 더했습니다(C4).');
    } else if (f.accessoryTermsDocumented === false) {
      clause(acc, 'F7');
      note(acc, '부가상품 가격 고지·서면 동의가 없다고 확인되어 부가상품가를 공제하지 않았습니다(C4·F7).');
    } else {
      need(acc, 'accessory_terms_and_value');
      note(acc, '부가상품의 가격 고지·서면 동의·반환가치를 알 수 없어 환급액을 확정하지 않았습니다. 사업자에게 자료를 요구하세요(C4).');
      blocked = true;
    }
  }
  if (blocked || supplied === null) {
    r.refundKrw = null;
    return 'review';
  }
  if (issue === 'operator_cannot_continue') note(acc, '사업자 사정이므로 위약금을 공제하지 않았습니다. 사업자 부담 10% 가산은 체육시설업 요건(F4·F9)이 있을 때만 붙습니다(C2).');
  const refundFor = (fault       )      =>
    Q.add(Q.sub(Q.sub(Q.sub(Q.rat(P), supplied ), accessory), fault === 'consumer' ? penalty ?? Q.ZERO : Q.ZERO), credit);
  setKrw(r, 'usedCostKrw', supplied);
  amount(acc, 'component', 'used_cost', '해지 도달 시까지 공급한 약정 단위 대금', supplied, ['C3']);
  let status = historic ? 'precedent' : 'statutory_reference';
  if (chosen) {
    const refund = refundFor(chosen);
    if (chosen === 'consumer' && penaltyAtCapAssumed) {
      r.refundKrw = null;
      setKrw(r, 'refundIfPenaltyAtCapKrw', refund);
      amount(acc, 'component', 'refund_if_penalty_at_cap', '위약금 상한을 적용할 때의 최소 금액(참고)', refund, ['C2', 'C3']);
      status = 'conditional';
    } else {
      if (!setKrw(r, 'refundKrw', refund, 'refundExact', 'integerBracketKrw')) status = 'fractional';
      amount(acc, 'requested_refund', 'requested_refund', AMOUNT_LABEL.requestedRefundKrw, refund, ['C3']);
    }
    if (chosen === 'consumer' && penalty && !penaltyAtCapAssumed) {
      setKrw(r, 'consumerDeductionKrw', penalty);
      amount(acc, 'component', 'consumer_deduction', '위약금(인정액)', penalty, ['C2']);
    } else if (chosen === 'consumer' && penaltyAtCapAssumed) r.consumerDeductionKrw = null;
  } else {
    r.refundKrw = null;
    status = 'conditional';
  }
  if (!historic && issue === 'termination') {
    if (penalty && !penaltyAtCapAssumed) setKrw(r, 'ifConsumerKrw', refundFor('consumer'));
    else {
      r.ifConsumerKrw = null;
      if (penalty && chosen === null) setKrw(r, 'refundIfPenaltyAtCapKrw', refundFor('consumer'));
    }
    setKrw(r, 'ifProviderKrw', refundFor('provider'));
    if (chosen === null) {
      if (penalty && !penaltyAtCapAssumed) amount(acc, 'component', 'if_consumer', '소비자 사정일 때의 금액', refundFor('consumer'), ['C2', 'C3']);
      amount(acc, 'component', 'if_provider', '사업자 사정일 때의 금액', refundFor('provider'), ['C3']);
    }
  }
  if (faults.some((x) => Q.isNeg(refundFor(x)))) {
    clause(acc, 'F10');
    need(acc, 'negative_result_review');
    dropNegatives(r, acc);
    status = 'review';
  }
  if (!historic && chosen === 'consumer') r.permittedDeductionBasis = penaltyAtCapAssumed ? 'unresolved' : 'continuous_evidenced';
  if (!historic) r.principalBasis = typeof r.refundKrw === 'number' ? 'statutory_continuous' : 'unresolved';
  if (!historic) returnAndDelayLines(f, ctx, acc, r);
  giftLine(f, chosen, acc, r, true);
  depositLine(f, acc, r, chosen && typeof r.refundKrw === 'number' ? Q.rat(r.refundKrw) : null, 'C4');
  if (f.transferOnly === true) transferOnlyNote(acc);
  return status;
}

// C4: 반환한 부가상품의 가감분만 반환물 수령일부터 3영업일. 일반 차액은 따로 확인된 이행기와 3영업일 이상 지연이 있을 때만 지연일수 전체에 연 15%.
function returnAndDelayLines(f       , ctx     , acc     , r        )       {
  r.returnedGoodsAdjustmentDueOn = null;
  if (f.returnedGoodsReceivedOn) {
    clause(acc, 'C4', 'T0');
    const due = addBusinessDays(ctx.calendars, f.returnedGoodsReceivedOn, param('C4', 'returnedGoodsCreditBusinessDays'));
    r.returnedGoodsAdjustmentDueOn = due;
    if (!due) need(acc, 'holiday_calendar');
    note(acc, '반환한 부가상품 가치의 가감분만 사업자가 받은 날부터 3영업일 안에 정산합니다. 일반 차액의 이행기는 따로 확인합니다(C4).');
  }
  r.generalRefundDueOn = f.generalRefundObligationDueOn ?? null;
  r.generalDelayInterestKrw = null;
  if (!f.generalRefundObligationDueOn) return;
  clause(acc, 'C4', 'T0');
  const due         = f.generalRefundObligationDueOn;
  const paid                     = f.generalRefundPaidOn;
  if (!paid || typeof r.refundKrw !== 'number') return;
  const lateBusiness = businessDaysBetween(ctx.calendars, due, paid);
  if (lateBusiness === null) {
    need(acc, 'holiday_calendar');
    return;
  }
  if (lateBusiness < param('C4', 'delayThresholdBusinessDays')) {
    r.generalDelayInterestKrw = 0;
    note(acc, '일반 차액 지급이 이행기보다 3영업일 이상 늦지 않아 지연배상금은 0원입니다(C4).');
    return;
  }
  const days = diffDays(due, paid);
  const year = yearOf(addDays(due, 1));
  if (year !== yearOf(paid) || isLeap(year)) {
    need(acc, 'interest_day_count_basis');
    return;
  }
  const [rn, rd] = param('C4', 'annualInterest');
  const interest = Q.div(Q.mul(Q.mul(Q.rat(r.refundKrw), Q.rat(rn, rd)), Q.rat(days)), Q.rat(365));
  setKrw(r, 'generalDelayInterestKrw', interest, 'generalDelayInterestExact', 'generalDelayInterestBracketKrw');
  amount(acc, 'delay_interest', 'general_delay_interest', `일반 차액 지연배상(연 15%, ${days}일, 별도)`, interest, ['C4']);
  note(acc, `이행기 ${due}보다 3영업일 이상 늦어 지연일수 ${days}일 전체에 연 15%를 적용했습니다(C4).`);
}

// 등록 헬스장 계약이 계속거래 요건까지 갖추면 그 경로 전체를 따로 보여 준다(서로 다른 제도의 항목은 섞지 않음).
function continuousAlternative(f       , ctx     , acc     , r        )       {
  if (f.issue !== 'termination') return;
  const sub = newAcc();
  const alt         = {};
  const status = continuousRoute(f, ctx, sub, alt, false);
  if (status === 'review' || status === 'out_of_scope') return;
  clause(acc, 'P0', ...sub.clauses);
  r.alternativeRoute = {
    route: 'continuous_transaction',
    status,
    refundKrw: alt.refundKrw ?? null,
    ifConsumerKrw: alt.ifConsumerKrw ?? null,
    ifProviderKrw: alt.ifProviderKrw ?? null,
    penaltyCeilingKrw: alt.penaltyCeilingKrw ?? null,
  };
  note(acc, '계속거래(방문판매법) 경로도 완결되어 alternativeRoute에 따로 표시했습니다. 두 제도의 유리한 항목만 섞지 말고 경로 전체로 비교하세요(P0).');
}

// 0원 미만인 산식 결과는 금액으로 내지 않는다(소비자의 추가 채무가 아님, F10). 결과 필드와 금액 행 모두 null로 둔다.
function dropNegatives(r        , acc     )       {
  for (const [k, v] of Object.entries(r)) {
    if (typeof v === 'number' && v < 0 && k.endsWith('Krw')) {
      r[k] = null;
      const base = k.replace(/Krw$/, '');
      if (base === 'refund') r.refundExact = r.integerBracketKrw = null;
      else if (base === 'annexReference') r.annexReferenceExact = r.annexReferenceBracketKrw = null;
    } else if (v && typeof v === 'object' && !Array.isArray(v) && typeof (v       ).numerator === 'number' && (v       ).numerator < 0) {
      r[k] = null;
      const bracketKey = k === 'refundExact' ? 'integerBracketKrw' : k.replace(/Exact$/, 'BracketKrw');
      if (bracketKey in r) r[bracketKey] = null;
    }
  }
  for (const a of acc.amounts) {
    if ((typeof a.krw === 'number' && a.krw < 0) || (a.exact && a.exact.numerator < 0)) {
      a.krw = null;
      delete a.exact;
      delete a.bracketKrw;
    }
  }
}

function done(status        , r        , acc     , ctx     )       {
  // requestedRefundKrw가 표준 이름이고 refundKrw는 같은 값의 숨은 별칭이다. 계산 도구는 입금을 확인하지 않는다.
  const result         = { status, ...r, requestedRefundKrw: typeof r.refundKrw === 'number' ? r.refundKrw : null, actualReceivedKrw: null };
  if (!('refundKrw' in result)) result.refundKrw = result.requestedRefundKrw;
  void ctx;
  if (acc.need.length) result.need = [...acc.need];
  return { status, result, acc, summary: summarize(status, result, acc) };
}

function summarize(status        , r        , acc     )         {
  const parts           = [`${STATUS_LABELS[status] ?? status}.`];
  // 화면의 금액 행과 같은 이름·같은 금액으로 쓴다. 숨은 별칭(refundKrw)이나 겹치는 행의 합계는 쓰지 않는다.
  const MAIN = new Set(['requested_refund', 'annex_reference', 'annex_if_consumer', 'annex_if_provider', 'reported_case', 'refund_if_chosen', 'if_consumer', 'if_provider', 'refund_if_penalty_at_cap', 'deposit', 'general_delay_interest']);
  for (const a of acc.amounts) {
    if (!MAIN.has(a.item)) continue;
    if (a.krw !== null) parts.push(`${a.label} ${won(a.krw)}.`);
    else if (a.exact && a.bracketKrw) parts.push(`${a.label} 정확히 ${a.exact.numerator}/${a.exact.denominator}원(${won(a.bracketKrw[0])}~${won(a.bracketKrw[1])}, 원 미만 처리 근거가 없어 하나로 정하지 않음).`);
  }
  if (r.requestedRefundKrw === null && status !== 'out_of_scope') parts.push(`${AMOUNT_LABEL.requestedRefundKrw}: ${undetermined(requestedWhy(status, { ...r, need: acc.need }))}.`);
  if (r.annexApplicability === 'conditional_no_other_method') parts.push('합의 제안액은 이 분쟁의 해결방법을 달리 정한 의사표시가 없을 때만 씁니다.');
  if (r.refundDueOn) parts.push(`법정 반환기한 ${r.refundDueOn}.`);
  if (r.returnedGoodsAdjustmentDueOn) parts.push(`반환 부가상품 가감 기한 ${r.returnedGoodsAdjustmentDueOn}.`);
  if (status === 'out_of_scope' || (status === 'review' && acc.stops.length)) parts.push(acc.stops.map((x) => x.message).join(' '));
  if (acc.need.length) parts.push(`${status === 'review' ? '확인할 것' : '추가 확인'}: ${acc.need.map((c) => NEED_LABELS[c]).join('; ')}.`);
  else if (status === 'review' && !acc.stops.length) parts.push('보완 필요: 경로를 정할 사실.');
  return parts.join(' ');
}
return { computeFitness };
})();
// ---- src/kca.ts
const __m_src_kca = (() => {
// K0: 1372 상담·한국소비자원 피해구제 경로. 제외 사유가 확인되면 신청 서류를 만들지 않고, 카드 항변 등 독립 경로는 따로 본다.
                                             
const { clause, need, newAcc, note, stop } = __m_src_output;
const { RULES, param } = __m_src_rules;
const { NEED_LABELS, STATUS_LABELS } = __m_src_text;

                                 

const REASON_LABELS                         = {
  unreachable_or_unlocatable_due_to_insolvency_closure_etc: '부도·폐업 등으로 사업자에게 연락할 수 없거나 소재를 알 수 없음',
  claim_cannot_be_substantiated: '소비자의 주장을 입증할 수 없음',
  not_consumer_vs_business: '소비자와 사업자 사이의 소비 분쟁이 아님',
  state_or_local_government_supply: '국가·지방자치단체가 제공한 물품 등에서 생긴 피해',
  equivalent_adr_pending_or_completed: '다른 분쟁조정기구에 같은 피해구제가 신청 중이거나 끝남',
  lawsuit_pending: '법원에서 소송 진행 중',
};

const KCA_REASON_LABELS = REASON_LABELS;

// 온라인 피해구제 신청 경로: 상담 후 절차 안내를 받은 사건만, 안내된 기간 안에서. 개인별 만료일은 예측하지 않는다.
function onlineApplication(k       , status        , acc                           )         {
  if (status === 'excluded') return 'excluded';
  if (k.consulted !== true) return 'consult_first';
  if (k.onlineGuidanceReceived !== true) {
    note(acc, '온라인 피해구제 신청은 1372 상담에서 피해구제 절차를 안내받은 사건이 대상입니다. 일반 상담만으로 온라인 신청 가능 여부를 확정하지 않습니다(K0).');
    return 'guidance_required';
  }
  if (k.withinOnlineApplicationWindow === true) return 'within_guided_window';
  if (k.withinOnlineApplicationWindow === false) return 'outside_online_window';
  note(acc, `접수방법 안내는 상담 후 ${param('K0', 'onlineFiling').publishedWindowMonths}개월 이내 온라인 신청을 안내합니다. 이 사건이 그 기간 안인지 확인하세요(K0).`);
  return 'verify_window';
}

function computeKca(k       , _ctx     )       {
  const acc = newAcc();
  // 접수·절차 판단은 K0(기본법 제35·55·59조, 시행령 제28·43조)만 인용한다. 금액 기준(P0·시행령 제9조)은 덧붙이지 않는다.
  clause(acc, 'K0');
  const reasons           = [];
  const unreachable = k.contactable === false || k.locatable === false;
  const businessCause = k.lossOfContactDueToBusinessState === true || k.businessState === 'closed' || k.businessState === 'insolvent';
  if (unreachable && businessCause) reasons.push('unreachable_or_unlocatable_due_to_insolvency_closure_etc');
  if (k.evidence === 'cannot_substantiate') reasons.push('claim_cannot_be_substantiated');
  if (k.relation === 'business_use' || k.relation === 'employment' || k.relation === 'private_sale') reasons.push('not_consumer_vs_business');
  // 국가·지자체 공급이어도 법령상 단서(제35조 제2항 제1호 단서 등)를 주장하면 적용 근거를 확인할 때까지 제외하지 않는다.
  const governmentDisputed = k.governmentSupplied === true && k.governmentSupplyExceptionClaimed === true;
  if (k.governmentSupplied === true && !governmentDisputed) reasons.push('state_or_local_government_supply');
  if (k.otherADR === 'pending' || k.otherADR === 'completed') reasons.push('equivalent_adr_pending_or_completed');
  if (k.lawsuitPending === true) reasons.push('lawsuit_pending');
  const order           = param('K0', 'exclusionAny');
  reasons.sort((a, b) => order.indexOf(a) - order.indexOf(b));

  let status        ;
  const agencyDecision =
    k.agencyStopNotice === 'unsuitable_with_reason' ? 'suspended_unsuitable_notified' : k.agencyStopNotice === 'litigation_stop' ? 'suspended_litigation_notified' : 'unverified';
  if (agencyDecision !== 'unverified') {
    status = 'review';
    stop(
      acc,
      'agency_suspended',
      agencyDecision === 'suspended_unsuitable_notified'
        ? '한국소비자원이 처리하기 부적합하다는 사유를 통지하고 피해구제 처리를 중지했습니다(소비자기본법 제55조 제4항). 다른 구제 경로를 검토하세요.'
        : '소송 제기로 한국소비자원이 피해구제 처리를 중지하고 통지했습니다(소비자기본법 제59조).',
    );
  } else if (governmentDisputed) {
    status = 'review';
    reasons.push('eligibility_missing');
    need(acc, 'government_supply_exception');
    note(acc, '국가·지자체 공급 제외의 법령상 단서가 주장되어 적용 근거를 확인하기 전에는 제외로 단정하지 않습니다(K0).');
  } else if (reasons.length) {
    status = 'excluded';
    stop(acc, 'kca_application_excluded', `피해구제 제외 사유가 확인되어 신청 서류를 만들지 않습니다: ${reasons.map((x) => REASON_LABELS[x]).join(', ')}.`);
    note(acc, '제외는 환급 청구권이나 카드 할부 항변이 사라졌다는 뜻이 아닙니다. 카드사 통지 등 독립 경로는 check_card_defense로 따로 확인합니다(K0).');
  } else if (k.evidence === 'can_supplement') {
    status = 'supplement';
    reasons.push('supporting_material');
    note(acc, '보완할 수 있는 영수증·계약서·기록을 먼저 갖추세요(K0).');
  } else {
    const missing           = [];
    if (k.relation === undefined || k.relation === 'unknown') missing.push('relation');
    if (k.evidence === undefined || k.evidence === 'unknown') missing.push('claim_evidence');
    if (k.contactable === undefined && k.locatable === undefined) missing.push('merchant_contact');
    if (unreachable && !businessCause) missing.push('contact_loss_cause');
    if (k.governmentSupplied === undefined) missing.push('government_supply');
    if (k.otherADR === undefined || k.otherADR === 'unknown') missing.push('other_adr');
    if (k.lawsuitPending === undefined) missing.push('lawsuit');
    if (k.consulted === undefined) missing.push('consultation_status');
    if (missing.length) {
      status = 'review';
      reasons.push('eligibility_missing');
      for (const m of missing) need(acc, m);
    } else if (k.consulted === false) {
      status = 'consult_first';
      note(acc, '먼저 1372 소비자상담을 거치고, 해결되지 않으면 피해구제를 신청합니다(K0).');
    } else if (k.unresolvedAfterConsult === true) {
      status = 'assessable';
      note(acc, '상담 후 미해결이면 피해구제 신청 경로를 쓸 수 있습니다. 접수 가능·접수 완료·합의·조정결정·실제 입금은 각각 다른 상태입니다(K0).');
    } else {
      status = 'review';
      reasons.push('eligibility_missing');
      need(acc, 'consultation_status');
    }
  }
  if (k.businessState === 'closed' && !unreachable) note(acc, '폐업했어도 연락·소재가 확인되면 그 사유만으로 제외하지 않습니다(K0).');
  const online = onlineApplication(k, status, acc);
  const q = param('K0', 'temporaryQueue');
  note(acc, `1372는 국번 없이 1372(통화료 발신자 부담)이며 인터넷 상담은 ${RULES.sources.ccn1372.url}에서 신청합니다(K0).`);
  note(acc, `한국소비자원은 ${q.since}부터 일시적으로 온라인 피해구제 신청을 대기제로 운영하며, 신청서를 등록한 뒤 순차적으로 접수해 연락한다고 공지했습니다(${q.lastVerifiedOn} 확인). 등록은 기관 접수 확인이 아니며 대기일수·순번은 계산하지 않습니다(K0).`);
  const stage                     = k.submissionStage;
  // 법정 절차: 신청 전·등록만 한 단계는 서면 신청(긴급 시 예외), 접수 뒤 소송은 기관의 중지 의무, 부적합 중지는 기관 재량과 사유 통지.
  const statutoryProcedure =
    agencyDecision === 'suspended_unsuitable_notified'
      ? 'unsuitability_at_agency_discretion'
      : stage === 'agency_receipt_confirmed' && k.lawsuitPending === true
        ? 'court_stop_required'
        : stage === 'none' || stage === 'registered'
          ? 'written_application_or_urgent_exception'
          : 'eligibility_screen';
  if (statutoryProcedure === 'court_stop_required') {
    note(
      acc,
      k.agencyKnowsSuit === true
        ? '접수 뒤 같은 분쟁으로 소송이 제기되어 기관이 이를 알았다면 지체 없이 처리를 중지하고 알려야 합니다. 중지 통지는 아직 확인되지 않았습니다(소비자기본법 제59조).'
        : '접수 뒤 소송을 제기하면 당사자는 기관에 알려야 하고, 기관은 알게 된 때 처리를 중지해야 합니다(소비자기본법 제59조).',
    );
  }
  const result                          = {
    status,
    reasons,
    consultationUrl: RULES.sources.ccn1372.url,
    onlineApplication: online,
    queueNotice: q.notice,
    queueNoticeVerifiedOn: q.lastVerifiedOn,
    receiptConfirmed: stage === 'agency_receipt_confirmed' ? true : stage === 'none' ? false : null,
    agencyDecision,
    statutoryProcedure,
  };
  if (acc.need.length) result.need = [...acc.need];
  const summary =
    status === 'excluded'
      ? `피해구제 신청 제외 사유 확인: ${reasons.map((x) => REASON_LABELS[x]).join(', ')}.`
      : status === 'review'
        ? `피해구제 경로 확인 필요: ${acc.need.map((c) => NEED_LABELS[c]).join('; ')}.`
        : `피해구제 경로: ${STATUS_LABELS[status]}.`;
  return { status, result, acc, summary };
}
return { KCA_REASON_LABELS, computeKca };
})();
// ---- src/online.ts
const __m_src_online = (() => {
// check_online_withdrawal: 전자상거래법 제17·18조 청약철회(7일, 불일치 3개월/30일), 반품비 부담, 3영업일 환급기한, 지연배상.
const Q = __m_src_rational;
const { addBusinessDays, addDays, addMonthsT0, diffDays, isLeap, maxDate, minDate, periodEnd, yearOf } = __m_src_dates;
                                                  
const { amount, clause, need, newAcc, note, setKrw, stop } = __m_src_output;
const { param } = __m_src_rules;
const { AMOUNT_LABEL, NATURE_LABELS, NEED_LABELS, STATUS_LABELS, requestedWhy, undetermined, won } = __m_src_text;

                                 
                                  
                                                                                                  
             
                                
                   
                          
                            
                
                  
                       
                           
                             
  
                                                                                       

const TRIAL_OK = new Set(['partial_preview', 'limited_time', 'limited_access', 'information_if_trials_impracticable']);

function computeOnline(o       , ctx     )       {
  const acc = newAcc();
  const r         = {};
  const historic = ctx.profile === 'historic_goods';
  if (!historic) {
    if (o.distanceB2C === false) {
      stop(acc, 'not_distance_b2c', '국내 통신판매업자와의 온라인 계약이 아니면(개인 간 거래·해외 적용법 등) 이 트랙으로 계산하지 않습니다.');
      return done('review', r, acc);
    }
    if (o.distanceB2C === undefined) need(acc, 'covered_distance_contract');
    if (o.sourceRuleInScope === false) {
      stop(acc, 'separate_item_rule', '항공·통신처럼 별도 기준이 있는 품목은 확정 계산을 멈춥니다. 온라인으로 산 학원 수강권은 학원이라는 이유만으로 멈추지 않으니 통신판매 철회 요건을 확인해 sourceRuleInScope를 다시 넣으세요. 그 밖에는 triage_case의 안내와 1372 상담을 이용하세요.');
      return done('review', r, acc);
    }
  }
  const reason                     = o.reason;
  const goods                     = o.goodsType ?? (historic ? 'physical' : undefined);
  if (!reason) need(acc, 'withdrawal_reason');
  if (!goods) need(acc, 'goods_type');
  if (o.priceKrw === undefined) need(acc, 'price');
  const supply                     = o.supplyStatus === 'unknown' ? (o.suppliedOn ? 'supplied' : undefined) : o.supplyStatus ?? (o.suppliedOn ? 'supplied' : undefined);
  if (supply === undefined) need(acc, 'supply_date');
  if (supply === 'supplied' && !o.suppliedOn && !historic) need(acc, 'supply_date');
  if (acc.need.length) {
    r.refundKrw = null;
    return done('review', r, acc);
  }
  if (o.contractOrSupplyDisputed === true) {
    clause(acc, 'E5');
    note(acc, '계약 성립·공급 사실과 시기에 다툼이 있으면 판매자가 증명해야 합니다(E5).');
  }

  const eff = effective(o, ctx, acc, historic);
  // E1: 공급 여부는 철회 통지(또는 판단 기준일) 당시로 본다. 나중에 배송됐어도 그때는 미공급이다.
  let supplyAt         = supply ;
  const noticeDay = eff.effectiveOn ?? eff.checkOn;
  if (!historic && supply === 'supplied' && o.suppliedOn && noticeDay && noticeDay < o.suppliedOn) {
    supplyAt = 'unsupplied';
    note(acc, `철회 통지(${noticeDay}) 당시에는 아직 배송 전이어서 공급 전 철회로 봅니다(E1).`);
  }
  const paths         = [];
  if (reason === 'ordinary' || reason === 'both') paths.push(ordinaryPath(o, ctx, acc, supplyAt, goods , historic, eff));
  if (reason === 'mismatch' || reason === 'both') paths.push(mismatchPath(o, ctx, acc, supplyAt, eff));
  const chosen = choosePath(paths);
  if (paths.length > 1) r.paths = paths.map((p) => ({ kind: p.kind, outcome: p.outcome, withdrawalDeadline: p.deadline }));

  let status         = chosen.outcome === 'not_available' ? 'review' : chosen.outcome;
  if (historic && (status === 'withdrawable' || status === 'part_only')) status = 'precedent';
  if (chosen.reason) r.reason = chosen.reason;
  if (!chosen.open) {
    r.withdrawalDeadline = chosen.deadline;
    r.deadlineBasis = chosen.basis ?? null;
    if (chosen.kind === 'ordinary') r.earliestOrdinaryDeadline = chosen.earliest ?? null;
    if (chosen.upperBound !== undefined) r.addressDeadlineUpperBound = chosen.upperBound;
  } else {
    r.withdrawalDeadline = null;
    r.deadlineBasis = 'before_supply';
    note(acc, '공급 전이라 철회 기간이 시작되지 않았고 지금 철회할 수 있습니다. 주소를 안 날만으로 기한 경과로 보지 않습니다(E1).');
  }
  if (chosen.safeSendBy && chosen.deadline === null && !chosen.open) {
    r.safeSendBy = chosen.safeSendBy;
    note(acc, `휴일 달력이 끝날을 덮지 못해 확정 만료일을 보류했습니다. ${chosen.safeSendBy}까지 발송하면 연장 여부와 관계없이 기한 안입니다(T0).`);
  }
  if (eff.effectiveOn && status !== 'review') r.effectiveOn = eff.effectiveOn;

  if (status === 'withdrawable' || status === 'part_only' || status === 'precedent') {
    refundLines(o, ctx, acc, r, chosen, goods , supplyAt, eff, status === 'part_only');
    if (historic) {
      r.principalBasis = 'historical_decision';
      r.reportedCaseAmountKrw = typeof r.refundKrw === 'number' ? r.refundKrw : null;
      r.refundKrw = null;
      for (const a of acc.amounts) {
        if (a.nature !== 'requested_refund') continue;
        a.nature = 'reported_case';
        a.item = 'reported_case';
        a.label = AMOUNT_LABEL.reportedCaseAmountKrw;
        a.natureLabel = NATURE_LABELS.reported_case;
      }
      note(acc, '공개된 조정 사건의 결과를 재현한 것이며 이용자 본인의 요청액이나 실제 입금이 아닙니다.');
    }
  } else {
    r.refundKrw = null;
    if (status === 'expired') note(acc, '철회 기한이 지나 이 경로의 환급은 계산하지 않습니다. 다른 권리(하자 보수·교환 등)는 별개입니다.');
  }
  return done(status, r, acc);
}

function effective(o       , ctx     , acc     , historic         )            {
  if (historic) {
    const d = o.withdrawalRequestedOn ?? o.sentOn ?? null;
    return { effectiveOn: d, checkOn: d, sent: d !== null };
  }
  const mode                     = o.noticeMode;
  if (mode === 'written') {
    if (!o.sentOn) {
      need(acc, 'notice_dispatch_date');
      return { effectiveOn: null, checkOn: null, sent: true };
    }
    clause(acc, 'E5');
    note(acc, '서면(전자문서 포함) 철회는 발송한 날 효력이 생깁니다(E5).');
    return { effectiveOn: o.sentOn, checkOn: o.sentOn, sent: true };
  }
  if (mode === 'oral') {
    clause(acc, 'E5');
    note(acc, '서면이 아닌 통지는 발송일 특례를 쓰지 않고 실제 도달일로 봅니다(E5).');
    if (!o.noticeReceivedOn) {
      need(acc, 'notice_mode');
      return { effectiveOn: null, checkOn: null, sent: true };
    }
    return { effectiveOn: o.noticeReceivedOn, checkOn: o.noticeReceivedOn, sent: true };
  }
  if (mode === 'draft' || (!o.sentOn && !o.noticeReceivedOn)) {
    clause(acc, 'E5');
    need(acc, 'send_written_notice_by_deadline');
    note(acc, '초안은 발송이 아닙니다. 기한 안에 서면으로 보내야 효력이 생깁니다(E5).');
    return { effectiveOn: null, checkOn: ctx.asOf, sent: false };
  }
  need(acc, 'notice_mode');
  const check = o.sentOn && o.noticeReceivedOn ? maxDate(o.sentOn, o.noticeReceivedOn) : o.sentOn ?? o.noticeReceivedOn;
  return { effectiveOn: null, checkOn: check, sent: true };
}

                                                                                                                                                                                                                 
                                                                   
                     
                
                   
                         
                          
                        
                          
                             
  

// 제17조 제1항의 기산 경로를 정한다. 확정 기산일, 공급일 기준 조건부 하한(서면 수령만 확인), 서면 수령 자체 미확인을 구분한다.
function ordinaryDeadline(o       , ctx     , acc     , supply        )               {
  clause(acc, 'E1', 'T0');
  const info               = { open: false, missing: false, confirmed: [], lower: null, unknownRoute: false, upper: null, conflict: null };
  if (supply === 'unsupplied') return { ...info, open: true };
  const days = Math.max(param('E1', 'calendarDays'), o.agreedWindowDays ?? 0);
  if ((o.agreedWindowDays ?? 0) > param('E1', 'calendarDays')) note(acc, `법정 7일보다 긴 약정 기간 ${o.agreedWindowDays}일을 적용했습니다(E1).`);
  const cand = (basis       , anchor        )            => {
    const raw = addDays(anchor, days);
    return { basis, raw, end: periodEnd(ctx.calendars, raw) };
  };
  const status         = o.documentStatus ?? (o.documentOn ? 'complete' : 'unknown');
  const addressRoute = ()       => {
    // 알 수 있었던 날이 있으면 그날(실제 안 날보다 이르면), 실제 안 날만 있으면 더 이른 기회가 없었다는 확인이 있을 때만 확정한다.
    let anchor        ;
    if (o.addressCouldKnowOn) anchor = o.addressKnownOn ? minDate(o.addressCouldKnowOn, o.addressKnownOn) : o.addressCouldKnowOn;
    else if (o.addressKnownOn && o.noEarlierAddressOpportunityConfirmed === true) anchor = o.addressKnownOn;
    else if (o.addressKnownOn) {
      info.upper = cand('address_upper_bound_only', o.addressKnownOn);
      need(acc, 'address_could_know_date');
      note(acc, '주소를 실제로 안 날만 확인되어 그 기준 말일은 가장 늦은 가능 기한(addressDeadlineUpperBound)일 뿐입니다. 더 일찍 알 수 있었는지 확인해야 기한을 정합니다(E1).');
      return;
    } else {
      need(acc, 'address_known_date');
      info.missing = true;
      return;
    }
    // 주소 기산 7일이 공급보다 먼저 시작되면 공급 후 보호 기간과 충돌하므로 공식 하나로 정하지 않고 검토로 남긴다.
    if (o.suppliedOn && anchor < o.suppliedOn) {
      info.conflict = cand('address_window_review', anchor);
      need(acc, 'address_window_conflict');
      note(acc, '주소를 안 날이 공급일보다 앞서 주소 기준 기간이 공급 직후 끝날 수 있습니다. 법정식 하나로 정하지 않고, 주소 기준 말일까지 보낸 경우만 기한 안으로 봅니다(E1).');
      return;
    }
    info.confirmed.push(cand('address_known', anchor));
  };
  const normalRoute = ()       => {
    if (!o.suppliedOn) {
      need(acc, 'supply_date');
      info.missing = true;
    } else if (o.documentOn) info.confirmed.push(cand('confirmed_ordinary', maxDate(o.documentOn, o.suppliedOn)));
    else if (o.documentSupplyOrder === 'document_no_later_than_supply') {
      info.confirmed.push(cand('confirmed_ordinary', o.suppliedOn));
      note(acc, '계약서면을 공급보다 먼저(또는 같은 날) 받았다고 확인되어 공급일부터 셉니다(E1).');
    } else {
      info.lower = cand('ordinary_lower_bound_only', o.suppliedOn);
      need(acc, 'contract_document_date');
      note(acc, '서면을 받은 사실은 확인됐지만 날짜·선후가 확인되지 않아 공급일 기준 날짜는 가장 이른 가능 기한(earliestOrdinaryDeadline)으로만 표시합니다. 그 뒤 발송을 기한 경과로 보지 않습니다(E1).');
    }
  };
  if (status === 'unknown') {
    info.unknownRoute = true;
    need(acc, 'contract_document_status');
    note(acc, '계약내용 서면을 받았는지(주소 기재 포함)가 확인되지 않아 철회 기한을 내지 않았습니다. 정상 서면이면 수령일·공급일 중 늦은 날, 미교부·주소 누락이면 주소를 알았거나 알 수 있었던 날부터 셉니다(E1).');
  } else if (status === 'not_received' || status === 'address_missing') {
    addressRoute();
    note(acc, '계약서면을 받지 못했거나 주소가 빠진 경우 사업자 주소를 알았거나 알 수 있었던 날부터 셉니다. 공급 전이면 공급일부터입니다(E1).');
  } else if (status === 'address_changed') {
    if (o.addressPreventedNormalWithdrawal === true) addressRoute();
    else if (o.addressPreventedNormalWithdrawal === false) normalRoute();
    else {
      need(acc, 'address_prevented_withdrawal');
      info.missing = true;
    }
  } else normalRoute();
  if (o.obstructionQualified === true) {
    if (o.obstructionEndedOn) {
      info.confirmed.push(cand('qualified_obstruction_ended', o.obstructionEndedOn));
      note(acc, '철회 방해가 있었다고 입력되어 방해 종료일부터 7일도 함께 계산했습니다(E1).');
    } else {
      need(acc, 'obstruction_end_date');
      info.missing = true;
    }
  }
  return info;
}

// 확정 기한은 모든 경로가 확정되고 달력이 끝날을 덮을 때만 낸다. 그 전에는 "이 날까지 보내면 확실히 기한 안"인 날짜(floor)로만 판정한다.
function finalDeadline(d              )                                                                                               {
  const all = [...d.confirmed, ...(d.lower ? [d.lower] : []), ...(d.conflict ? [d.conflict] : [])];
  const floor = all.length ? all.map((c) => c.end ?? c.raw).reduce(maxDate) : null;
  const calendarGap = all.some((c) => c.end === null) || (d.upper !== null && d.upper.end === null);
  const settled = !d.unknownRoute && !d.lower && !d.missing && !d.upper && !d.conflict && d.confirmed.length > 0 && !calendarGap;
  if (!settled) {
    const basis = d.unknownRoute
      ? 'unknown_document_route'
      : d.lower
        ? 'ordinary_lower_bound_only'
        : d.conflict
          ? 'address_window_review'
          : d.upper
            ? 'address_upper_bound_only'
            : (all[0]?.basis ?? null);
    return { deadline: null, basis, floor, calendarGap };
  }
  const best = d.confirmed.reduce((a, b) => (b.end  > a.end  ? b : a));
  return { deadline: best.end, basis: best.basis, floor, calendarGap };
}

                                                                                       

function restriction(o       , acc     , goods        , historic         )              {
  const ex         = o.exception ?? 'none';
  if (ex === 'none') return { state: 'none' };
  clause(acc, 'E2');
  switch (ex) {
    case 'inspection_opening_only':
      note(acc, '내용 확인을 위한 포장 개봉은 철회 제한 사유가 아닙니다(E2).');
      return { state: 'none' };
    case 'consumer_damage':
      clause(acc, 'E5');
      note(acc, '소비자 책임으로 멸실·훼손된 경우 철회가 제한됩니다. 소비자 책임에 다툼이 있으면 판매자가 증명합니다(E5).');
      return { state: 'excluded', reason: 'consumer_damage' };
    case 'substantial_use_loss':
    case 'time_and_resale_loss':
    case 'copyable_opened':
      return safeguarded(o.safeguards, acc, `${ex}_with_safeguards`);
    case 'started': {
      let r             ;
      if (goods === 'digital') {
        clause(acc, 'E3');
        if (o.digitalNotice === true && TRIAL_OK.has(o.digitalTrial)) r = { state: 'excluded', reason: 'digital_started_with_notice_and_trial' };
        else if (o.digitalNotice === false || o.digitalTrial === 'none') {
          note(acc, '디지털콘텐츠는 제한 표시와 시험 사용 등 두 조치가 모두 있어야 제공 개시를 이유로 철회를 막습니다(E3).');
          r = { state: 'none' };
        } else {
          need(acc, 'digital_notice_and_trial');
          return { state: 'review' };
        }
      } else if (goods === 'service') r = safeguarded(o.safeguards, acc, 'service_started_with_safeguards');
      else {
        need(acc, 'exception_facts');
        return { state: 'review' };
      }
      if (r.state === 'excluded' && o.divisible === true) {
        note(acc, '가분적 용역·콘텐츠 중 아직 제공되지 않은 부분은 철회할 수 있습니다(E2).');
        return { state: 'part', reason: 'started_part_only' };
      }
      return r;
    }
    case 'custom': {
      clause(acc, 'E3');
      const consent = historic ? o.writtenConsent ?? o.consumerAgreedToRestriction : o.writtenConsent;
      let loss = o.irreparableLoss;
      if (o.productionStarted === false && o.irreparableLoss === true) {
        if (o.customLossEvidence === 'unsupported') loss = false;
        else if (o.customLossEvidence !== 'substantiated_independent_loss') {
          need(acc, 'production_stage_and_loss_conflict');
          note(acc, '제작 전인데 회복할 수 없는 중대한 손실이 있다고만 표시되어 있습니다. 미제작만으로 손실을 부정하지도, 증빙 없이 철회를 막지도 않으며 구체적 손실 자료를 확인합니다(E3).');
          return { state: 'review' };
        }
      }
      const reqs = [o.customIndividual, loss, o.advanceSeparateNotice, consent];
      if (o.productionStarted === false) note(acc, '제작 전에 취소해 회복할 수 없는 중대한 피해를 인정하기 어려운 사정이 있습니다(K5 참고).');
      if (reqs.every((x) => x === true)) return { state: 'excluded', reason: 'custom_order_requirements_met' };
      if (reqs.some((x) => x === false)) {
        note(acc, '주문제작 철회 제한은 개별 생산·중대한 피해·사전 별도 고지·서면 동의를 모두 갖춰야 합니다. 빠진 요건이 있어 제한되지 않습니다(E3).');
        return { state: 'none' };
      }
      need(acc, 'custom_order_requirements');
      return { state: 'review' };
    }
    default:
      clause(acc, 'E5');
      need(acc, 'exception_facts');
      note(acc, '제한 사유가 다투어져 결론을 내지 않습니다. 훼손의 소비자 책임은 판매자가 증명합니다(E5).');
      return { state: 'review' };
  }
}

function safeguarded(s                    , acc     , reason        )              {
  if (s === 'adequate') return { state: 'excluded', reason };
  if (s === 'absent') {
    note(acc, '판매자가 철회 제한을 잘 보이게 표시하거나 시험 사용을 제공하지 않아 이 사유로 철회를 막지 못합니다(E2).');
    return { state: 'none' };
  }
  need(acc, 'seller_restriction_notice_or_trial');
  return { state: 'review' };
}

                                                                                                                                

function timely(checkOn               , d        )                                {
  if (d.open) return 'timely';
  if (!checkOn) return 'unknown';
  if (d.deadline) return checkOn <= d.deadline ? 'timely' : d.lowerBound ? 'unknown' : 'late';
  if (d.safeSendBy && checkOn <= d.safeSendBy) return 'timely';
  if (d.upper && checkOn > d.upper) return 'late';
  return 'unknown';
}

function ordinaryPath(o       , ctx     , acc     , supply        , goods        , historic         , eff           )       {
  const d = ordinaryDeadline(o, ctx, acc, supply);
  const fin = finalDeadline(d);
  const base       = {
    kind: 'ordinary',
    outcome: 'review',
    deadline: fin.deadline,
    safeSendBy: fin.calendarGap ? fin.floor : null,
    open: d.open,
    basis: d.open ? null : fin.basis,
    earliest: d.open ? null : d.lower ? d.lower.end : null,
    ...(d.upper ? { upperBound: d.upper.end } : {}),
  };
  const res = restriction(o, acc, goods, historic);
  if (res.state === 'review') return base;
  if (res.state === 'excluded') return { ...base, outcome: 'excluded', reason: res.reason };
  let t                               ;
  if (historic || d.open) t = 'timely';
  else if (!eff.checkOn) t = 'unknown';
  else if (fin.floor && eff.checkOn <= fin.floor) t = 'timely';
  else if (fin.deadline) t = 'late';
  else if (d.upper && !d.lower && !d.conflict && d.confirmed.length === 0 && d.upper.end && eff.checkOn > d.upper.end) t = 'late';
  else t = 'unknown';
  if (d.open && o.contractOrSupplyDisputed === true) {
    need(acc, 'supply_date');
    return base;
  }
  if (t === 'unknown') {
    if (fin.calendarGap && !d.lower && !d.unknownRoute && !d.missing) need(acc, 'holiday_calendar');
    return base;
  }
  if (t === 'late') return { ...base, outcome: 'expired', reason: 'deadline_passed' };
  return { ...base, outcome: res.state === 'part' ? 'part_only' : 'withdrawable', reason: res.reason };
}

function mismatchPath(o       , ctx     , acc     , supply        , eff           )       {
  clause(acc, 'E4', 'T0');
  const none       = { kind: 'mismatch', outcome: 'not_available', deadline: null, safeSendBy: null, open: false, basis: 'mismatch' };
  if (o.exception && o.exception !== 'none') {
    clause(acc, 'E2');
    note(acc, '표시·광고·계약과 다르게 이행된 경우에는 제17조 제2항의 제한 사유가 있어도 철회할 수 있습니다(E4).');
  }
  if (o.mismatchProved === false) return { ...none, reason: 'mismatch_not_proved' };
  if (o.mismatchProved === undefined) {
    need(acc, 'mismatch_evidence');
    return { ...none, outcome: 'review' };
  }
  if (supply === 'unsupplied') return { ...none, reason: 'not_supplied' };
  if (!o.suppliedOn) {
    need(acc, 'supply_date');
    return { ...none, outcome: 'review' };
  }
  const raw3m = addMonthsT0(o.suppliedOn, param('E4', 'supplyLimitCalendarMonths'));
  const end3m = periodEnd(ctx.calendars, raw3m);
  const start                = o.mismatchCouldKnowOn ? (o.mismatchKnownOn ? minDate(o.mismatchCouldKnowOn, o.mismatchKnownOn) : o.mismatchCouldKnowOn) : null;
  const days = param('E4', 'knowledgeLimitCalendarDays');
  if (!start) {
    need(acc, 'mismatch_could_know_date');
    const knownRaw = o.mismatchKnownOn ? addDays(o.mismatchKnownOn, days) : null;
    const knownEnd = knownRaw ? periodEnd(ctx.calendars, knownRaw) : null;
    const upper = end3m && knownEnd ? minDate(end3m, knownEnd) : end3m ?? knownEnd;
    const t = timely(eff.checkOn, { deadline: null, safeSendBy: null, lowerBound: false, open: false, upper });
    return { ...none, outcome: t === 'late' ? 'expired' : 'review', reason: t === 'late' ? 'deadline_passed' : undefined };
  }
  const raw30 = addDays(start, days);
  const end30 = periodEnd(ctx.calendars, raw30);
  const deadline = end3m && end30 ? minDate(end3m, end30) : null;
  const safe = minDate(raw3m, raw30);
  note(acc, `공급일부터 3개월(${end3m ?? `${raw3m} 이후 첫 비휴일`})과 불일치를 알 수 있었던 날부터 30일(${end30 ?? `${raw30} 이후 첫 비휴일`}) 중 먼저 끝나는 날까지입니다(E4).`);
  const t = timely(eff.checkOn, { deadline, safeSendBy: safe, lowerBound: false, open: false });
  if (t === 'unknown') {
    if (!deadline) need(acc, 'holiday_calendar');
    return { kind: 'mismatch', outcome: 'review', deadline, safeSendBy: safe, open: false, basis: 'mismatch' };
  }
  return { kind: 'mismatch', outcome: t === 'late' ? 'expired' : 'withdrawable', deadline, safeSendBy: safe, open: false, basis: 'mismatch', reason: t === 'late' ? 'deadline_passed' : undefined };
}

function choosePath(paths        )       {
  if (paths.length === 1) return paths[0];
  const [ordinary, mismatch] = paths;
  if (mismatch.outcome === 'withdrawable') return mismatch;
  if (ordinary.outcome === 'withdrawable' || ordinary.outcome === 'part_only') return ordinary;
  if (paths.some((p) => p.outcome === 'review')) return paths.find((p) => p.outcome === 'review') ;
  return ordinary;
}

const PROCESSOR = new Set(['credit_card', 'equivalent_processor']);
const PARTIAL_KINDS = new Set(['devalued_consumable_component_cost', 'consumed_identical_divisible_units_supply_cost']);

function refundLines(o       , ctx     , acc     , r        , path      , goods        , supply        , eff           , partOnly         )       {
  let covered        ;
  if (partOnly) {
    if (o.unstartedPriceKrw === undefined) {
      need(acc, 'unstarted_part_price');
      r.refundKrw = null;
      return;
    }
    covered = o.unstartedPriceKrw;
  } else covered = o.priceKrw;

  clause(acc, 'E7');
  if (path.kind === 'mismatch') {
    r.returnFreight = 'seller';
    note(acc, '표시·광고와 다른 경우 반환에 필요한 비용은 판매자가 부담합니다(E7).');
  } else if (goods === 'physical' && supply === 'supplied') {
    r.returnFreight = 'consumer';
    note(acc, '단순 철회의 반환 비용은 소비자 부담이지만 판매자는 위약금·손해배상이나 근거 없는 검수료를 청구할 수 없습니다(E7).');
  } else r.returnFreight = 'not_applicable';

  clause(acc, 'E6');
  const physicalReturn = goods === 'physical' && supply === 'supplied';
  const anchor                = physicalReturn ? o.returnReceivedOn ?? null : eff.effectiveOn;
  if (physicalReturn && !o.returnReceivedOn) {
    need(acc, 'seller_return_receipt_date');
    note(acc, '환급 기한은 판매자가 반품을 받은 날부터 3영업일입니다. 택배 접수일·발송일을 수령일로 쓰지 않습니다(E6).');
  }
  const due = anchor ? addBusinessDays(ctx.calendars, anchor, param('E6', 'deadlineBusinessDays')) : null;
  if (ctx.profile === 'historic_goods') {
    r.refundKrw = covered;
    amount(acc, 'requested_refund', 'requested_refund', AMOUNT_LABEL.requestedRefundKrw, covered, ['E6']);
    return;
  }
  if (anchor && !due) need(acc, 'holiday_calendar');
  r.principalBasis = 'statutory_withdrawal';
  const method         = o.paymentMethod ?? 'unknown';
  if (PROCESSOR.has(method)) processorLines(o, acc, r, partOnly ? covered : o.authorizedPriceKrw ?? covered, method, due);
  else directLines(o, acc, r, covered, method, due);
  partialCostLines(o, acc, r, typeof r.refundKrw === 'number' ? r.refundKrw : null);
}

// 현금·계좌이체(또는 결제수단 미확인): 실제로 지급한 부분만 돌려받을 돈이다. 미입금·미승인 가격은 환급 대상이 아니다.
function directLines(o       , acc     , r        , covered        , method        , due               )       {
  let requested               ;
  if (o.consumerPaidAmountKrw !== undefined) requested = Math.min(o.consumerPaidAmountKrw, covered);
  else if (o.priceFullyPaid === true) requested = covered;
  else {
    requested = null;
    need(acc, 'consumer_paid_amount');
    note(acc, '철회 대상 중 실제로 지급한 금액이 확인되지 않아 요청액을 정하지 않았습니다. 미입금 가격은 돌려받을 돈이 아닙니다(E6).');
  }
  r.refundKrw = requested;
  r.cancellationRequestedKrw = method === 'unknown' ? null : 0;
  r.receivedPriceRefundKrw = method === 'unknown' ? null : requested;
  if (requested !== null) amount(acc, 'requested_refund', 'requested_refund', AMOUNT_LABEL.requestedRefundKrw, requested, ['E6']);
  if (typeof r.receivedPriceRefundKrw === 'number') amount(acc, 'component', 'received_price_refund', AMOUNT_LABEL.receivedPriceRefundKrw, r.receivedPriceRefundKrw, ['E6']);
  if (method === 'unknown') {
    clause(acc, 'E8');
    r.paymentAction = 'verify_payment_method';
    note(acc, '결제수단을 모릅니다. 현금·계좌이체면 위 기한 안에 직접 환급, 카드 등이면 결제업자를 통한 청구 정지·취소 또는 환급 절차를 따릅니다(E6·E8).');
  } else r.paymentAction = 'direct_refund';
  r.refundDueOn = requested ? due : null;
  if (requested === 0) {
    r.delayInterestKrw = 0;
    note(acc, '철회 때까지 지급한 돈이 0원으로 확인되어 돌려받을 돈과 지연배상이 없습니다(E6).');
    return;
  }
  if (requested === null) {
    r.delayInterestKrw = null;
    return;
  }
  if (o.refundedOn && due) {
    const late = Math.max(0, diffDays(due, o.refundedOn));
    r.lateDays = late;
    if (late === 0) r.delayInterestKrw = 0;
    else if (method === 'unknown') {
      r.delayInterestKrw = null;
      need(acc, 'payment_method');
    } else {
      const yearDays                = o.interestYearDays ?? autoYearDays(addDays(due, 1), o.refundedOn);
      if (!yearDays) {
        need(acc, 'interest_day_count_basis');
        r.delayInterestKrw = null;
      } else {
        const [rn, rd] = param('E6', 'annualInterest');
        const interest = Q.div(Q.mul(Q.mul(Q.rat(requested), Q.rat(rn, rd)), Q.rat(late)), Q.rat(yearDays));
        setKrw(r, 'delayInterestKrw', interest, 'interestExact', 'interestBracketKrw');
        amount(acc, 'delay_interest', 'delay_interest_estimate', `지연배상 추정액(연 15%, ${late}일, 연 ${yearDays}일 환산, 별도)`, interest, ['E6']);
        note(acc, '지연배상은 원금과 따로 표시한 추정액입니다. 실제 입금액은 audit_vendor_reply로 대조합니다(E6).');
      }
    }
  }
}

// E7: 일부 소비 비용은 시행령 제24조 두 범주의 입증된 업체 청구로만 따로 표시하고, 상계가 확인되기 전에는 환급 원금에서 빼지 않는다.
function partialCostLines(o       , acc     , r        , refund               )       {
  if (o.partialCostClaimed === false) {
    r.partialCostClaimKrw = 0;
    r.netAfterSettlementKrw = null;
    return;
  }
  if (o.partialCostClaimed !== true) {
    if ((o.supportedConsumedCostKrw ?? 0) > 0) {
      r.partialCostClaimKrw = null;
      r.netAfterSettlementKrw = null;
      need(acc, 'partial_cost_claim_status');
    }
    return;
  }
  if (!PARTIAL_KINDS.has(o.partialConsumptionBasis) || !((o.supportedConsumedCostKrw ?? 0) > 0)) {
    r.partialCostClaimKrw = null;
    r.netAfterSettlementKrw = null;
    need(acc, 'partial_cost_basis');
    note(acc, '업체가 일부 소비 비용을 청구했지만 시행령 제24조 범주(가치가 떨어진 소모성 부품, 같은 가분물 중 소비한 분량)와 공급비 증빙이 확인되지 않았습니다(E7).');
    return;
  }
  r.partialCostClaimKrw = o.supportedConsumedCostKrw;
  amount(acc, 'component', 'partial_cost_claim', '업체의 일부 소비 비용 청구(별도, 원금에서 자동 차감 안 함)', o.supportedConsumedCostKrw, ['E7']);
  if (o.partialCostSettlementConfirmed === true) {
    r.netAfterSettlementKrw = refund === null ? null : Math.max(0, refund - o.supportedConsumedCostKrw);
    note(acc, `양 당사자의 상계 합의가 확인되어 환급 원금에서 입증된 소비 비용 ${won(o.supportedConsumedCostKrw)}을 뺀 정산액을 따로 표시했습니다(E7).`);
  } else {
    r.netAfterSettlementKrw = null;
    note(acc, `업체의 입증된 소비 비용 청구 ${won(o.supportedConsumedCostKrw)}은 별도 청구로 표시하고, 상계가 확인되기 전에는 환급 원금에서 빼지 않았습니다(E7).`);
  }
}

// E8: 카드 등 결제업자 경로. 요청액(전체)은 철회 대상 원거래 금액 한 번이고, 그중 판매자 미정산분은 청구 정지·취소 요청, 정산분은 결제업자 환급이다.
// 소비자 계좌 입금일은 약속하지 않고, 판매자 지연으로 실제 결제된 금액·기간에만 제5항 지연배상을 한 번 계산한다.
function processorLines(o       , acc     , r        , gross        , method        , due               )       {
  clause(acc, 'E8');
  r.personalCreditDueOn = null;
  r.refundKrw = gross;
  amount(acc, 'requested_refund', 'requested_refund', AMOUNT_LABEL.requestedRefundKrw, gross, ['E6', 'E8']);
  let received               ;
  let cancel               ;
  const sra                     = o.sellerReceivedAmountKrw;
  const una                     = o.unsettledAuthorizedAmountKrw;
  if (sra !== undefined || una !== undefined) {
    if (sra !== undefined && una !== undefined && sra + una === gross) {
      received = sra;
      cancel = una;
      r.paymentAction = sra === 0 ? 'request_stop_or_cancel' : una === 0 ? 'refund_processor_and_notify' : 'split_cancel_and_refund_processor';
      if (r.paymentAction === 'split_cancel_and_refund_processor') note(acc, `판매자가 정산받은 ${won(sra)}은 결제업자에게 환급하고, 승인만 된 ${won(una)}은 결제업자에게 청구 정지·취소를 요청해야 합니다(E8).`);
    } else {
      received = null;
      cancel = null;
      r.paymentAction = 'verify_settlement';
      need(acc, 'settlement_split');
      note(acc, '정산분과 미정산 승인분의 합이 철회 금액과 맞지 않아 나눌 수 없습니다. 원장을 대조하세요(E8).');
    }
  } else if (o.sellerReceivedSettlement === true) {
    received = gross;
    cancel = 0;
    r.paymentAction = 'refund_processor_and_notify';
    note(acc, '판매자가 결제 대금을 받았으면 결제업자에게 환급하고 그 사실을 소비자에게 알려야 합니다. 카드 대금 취소가 소비자 계좌에 반영되는 날은 약속하지 않습니다(E6·E8).');
  } else if (o.sellerReceivedSettlement === false) {
    received = 0;
    cancel = gross;
    r.paymentAction = 'request_stop_or_cancel';
    note(acc, '판매자가 결제 대금을 아직 받지 않았으면 결제업자에게 즉시 청구 정지·취소를 요청해야 합니다. 현금 환급 기한이나 입금일은 따로 내지 않습니다(E8).');
  } else {
    received = null;
    cancel = null;
    r.paymentAction = 'verify_settlement';
    need(acc, 'seller_settlement_status');
    note(acc, '판매자가 결제 대금을 정산받았는지에 따라 청구 정지·취소 요청인지 결제업자 환급인지가 달라집니다. 확인 전에는 나눈 금액과 기한을 내지 않습니다(E8).');
  }
  r.cancellationRequestedKrw = cancel;
  r.receivedPriceRefundKrw = received;
  if (typeof cancel === 'number' && cancel > 0) {
    amount(acc, 'cancellation_request', 'cancellation_request', method === 'equivalent_processor' ? AMOUNT_LABEL.cancellationRequestedProcessor : AMOUNT_LABEL.cancellationRequestedKrw, cancel, ['E8']);
    acc.amounts[acc.amounts.length - 1].includedIn = 'requestedRefundKrw';
  }
  if (typeof received === 'number') amount(acc, 'component', 'received_price_refund', AMOUNT_LABEL.receivedPriceRefundKrw, received, ['E6']);
  r.refundDueOn = typeof received === 'number' && received > 0 ? due : null;
  if (o.consumerChargedDueToDelay === false || o.consumerChargedKrw === 0) {
    r.processorDelayInterestKrw = 0;
    r.delayInterestKrw = 0;
    return;
  }
  if (!(o.consumerChargedDueToDelay === true && o.processorDelayPeriodVerified === true && o.consumerChargedKrw && o.processorFirstLateOn && o.processorLastLateOn)) {
    r.processorDelayInterestKrw = null;
    r.delayInterestKrw = null;
    if (o.consumerChargedDueToDelay !== false) need(acc, 'processor_delay_facts');
    return;
  }
  const days = diffDays(o.processorFirstLateOn, o.processorLastLateOn) + 1;
  const yearDays                = o.interestYearDays ?? autoYearDays(o.processorFirstLateOn, o.processorLastLateOn);
  if (!yearDays) {
    need(acc, 'interest_day_count_basis');
    r.processorDelayInterestKrw = null;
    r.delayInterestKrw = null;
    return;
  }
  const [rn, rd] = param('E6', 'annualInterest');
  const interest = Q.div(Q.mul(Q.mul(Q.rat(o.consumerChargedKrw), Q.rat(rn, rd)), Q.rat(days)), Q.rat(yearDays));
  setKrw(r, 'processorDelayInterestKrw', interest, 'processorDelayInterestExact', 'processorDelayInterestBracketKrw');
  setKrw(r, 'delayInterestKrw', interest, 'interestExact', 'interestBracketKrw');
  amount(acc, 'delay_interest', 'processor_delay_interest', `판매자 지연으로 실제 결제된 금액의 지연배상(연 15%, ${days}일, 별도)`, interest, ['E8']);
  note(acc, '같은 원금·같은 기간의 지연배상은 한 번만 계산했습니다(E6·E8).');
}

function autoYearDays(from        , to        )                {
  const y = yearOf(from);
  if (y !== yearOf(to) || isLeap(y)) return null;
  return 365;
}

function done(status        , r        , acc     )       {
  // requestedRefundKrw가 표준 이름이고 refundKrw는 같은 값의 숨은 별칭이다. 계산 도구는 입금을 확인하지 않는다.
  const requested = typeof r.refundKrw === 'number' ? r.refundKrw : null;
  const result         = { status, ...r, refundKrw: requested, requestedRefundKrw: requested, actualReceivedKrw: null };
  if (acc.need.length) result.need = [...acc.need];
  return { status, result, acc, summary: summarize(status, result, acc) };
}

function summarize(status        , r        , acc     )         {
  const parts           = [`${STATUS_LABELS[status] ?? status}.`];
  // 화면 금액 행과 같은 이름·금액으로 쓰고, 취소 요청분은 '이 중'으로 표시한다(합산하지 않음).
  for (const a of acc.amounts) {
    if (a.krw === null || a.nature === 'component') continue;
    parts.push(`${a.includedIn ? '이 중 ' : ''}${a.label} ${won(a.krw)}.`);
  }
  if (r.requestedRefundKrw === null && (status === 'withdrawable' || status === 'part_only' || status === 'review')) parts.push(`${AMOUNT_LABEL.requestedRefundKrw}: ${undetermined(requestedWhy(status, { ...r, need: acc.need }))}.`);
  if (status === 'withdrawable' || status === 'part_only' || status === 'precedent') {
    if (r.withdrawalDeadline) parts.push(`철회 기한 ${r.withdrawalDeadline}.`);
    else if (r.safeSendBy) parts.push(`공휴일 확인 전 안전 발송일 ${r.safeSendBy}.`);
    if (!r.effectiveOn && status !== 'precedent') parts.push('아직 철회 서면을 보내지 않았습니다.');
    if (r.refundDueOn) parts.push(`판매자 환급 기한 ${r.refundDueOn}.`);
  } else if (status === 'expired') {
    parts.push(`철회 기한 ${r.withdrawalDeadline ?? '(확인 필요)'}이 지났습니다.`);
  } else if (status === 'excluded') {
    parts.push(`제한 사유: ${r.reason}. 철회 기한은 ${r.withdrawalDeadline ?? '미확정'}이었습니다.`);
  }
  if (acc.need.length) parts.push(`${status === 'review' ? '확인할 것' : '추가 확인'}: ${acc.need.map((c) => NEED_LABELS[c]).join('; ')}.`);
  else if (status === 'review') parts.push(acc.stops.map((x) => x.message).join(' ') || '보완 필요.');
  return parts.join(' ');
}
return { computeOnline };
})();
// ---- src/recovery.ts
const __m_src_recovery = (() => {
// 회수 원장: 실제로 돌려받은 돈(actualReceivedKrw)과 청구 전 최종 취소(confirmedUnbilledCancellationKrw)를 증빙으로만 센다.
// 업체 회신 대조와 행동 묶음이 같은 평가기를 쓴다. 요청·제안·항변 수용·결제업자에게만 돌아간 돈은 입금이 아니다.

              
              
               
             
                     
                        
                     
                      
                    
                      
  

                        
                                   
                                                  
                                                                     
                           
                                                                                                                      
                                                           
                   
  

const MONEY = new Set(['cash_refund', 'card_cancellation']);

function evaluateRecovery(events         , historyComplete                     , asOf        )           {
  const complete = historyComplete === true;
  const excluded                       = [];
  const issues           = [];
  let receiptReview = false;
  let voidReview = false;
  // 같은 경제적 이동(movementId)은 은행·카드사 기록이 둘 다 있어도 한 번만 센다.
  const groups = new Map                                                                                                                  ();
  for (const e of events) {
    if (!MONEY.has(e.kind)) continue;
    if (e.on > asOf) {
      excluded.push({ kind: e.kind, on: e.on, reason: 'after_as_of' });
      continue;
    }
    if (e.evidence === undefined) {
      // 증빙 표시가 없는 예전 형식 기록은 입금 증명이 되지 않는다. 카드 기록은 효과(기지급 환급·청구 전 취소)도 알 수 없다.
      excluded.push({ kind: e.kind, on: e.on, reason: 'legacy_without_evidence' });
      if (e.kind === 'card_cancellation') {
        receiptReview = true;
        voidReview = true;
        issues.push('legacy_card_effect_unclear');
      }
      continue;
    }
    if (e.evidence === 'pending') {
      excluded.push({ kind: e.kind, on: e.on, reason: 'pending' });
      continue;
    }
    if (e.evidence === 'disputed') {
      excluded.push({ kind: e.kind, on: e.on, reason: 'disputed' });
      if (e.kind === 'cash_refund' || e.cardEffect === 'paid_price_credit') receiptReview = true;
      else if (e.cardEffect === 'unbilled_void') voidReview = true;
      else receiptReview = voidReview = true;
      issues.push('disputed_record');
      continue;
    }
    const type                                     =
      e.kind === 'cash_refund' ? 'receipt' : e.cardEffect === 'paid_price_credit' ? 'receipt' : e.cardEffect === 'unbilled_void' ? 'unbilled_void' : null;
    if (e.evidence === 'reversed') {
      excluded.push({ kind: e.kind, on: e.on, reason: 'reversed' });
      const key = e.movementId ?? `${e.kind}|${e.reference ?? e.id ?? `${e.on}|${e.amountKrw}`}`;
      const g = groups.get(key);
      if (g) g.reversed = true;
      else groups.set(key, { type: type ?? 'receipt', amounts: new Set(), on: e.on, rows: 0, reversed: true });
      continue;
    }
    if (type === null) {
      excluded.push({ kind: e.kind, on: e.on, reason: 'card_effect_unknown' });
      receiptReview = voidReview = true;
      issues.push('card_effect_unknown');
      continue;
    }
    if (e.amountKrw === undefined) {
      excluded.push({ kind: e.kind, on: e.on, reason: 'amount_missing' });
      if (type === 'receipt') receiptReview = true;
      else voidReview = true;
      continue;
    }
    const key = e.movementId ?? `${e.kind}|${e.reference ?? e.id ?? `${e.on}|${e.amountKrw}`}`;
    const g = groups.get(key);
    if (!g) groups.set(key, { type, amounts: new Set([e.amountKrw]), on: e.on, rows: 1, reversed: false });
    else {
      g.rows += 1;
      g.amounts.add(e.amountKrw);
      if (g.type !== type) {
        // 같은 이동이 기지급 환급이면서 청구 전 취소일 수 없다.
        receiptReview = voidReview = true;
        issues.push('conflicting_effect_same_movement');
      }
    }
  }
  const movements                        = [];
  let receipts = 0;
  let voids = 0;
  for (const [movementId, g] of [...groups.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))) {
    if (g.reversed) {
      if (g.amounts.size) {
        if (g.type === 'receipt') receiptReview = true;
        else voidReview = true;
        issues.push('unresolved_reversal');
      }
      continue;
    }
    if (g.amounts.size > 1) {
      if (g.type === 'receipt') receiptReview = true;
      else voidReview = true;
      issues.push('conflicting_amounts_same_movement');
      continue;
    }
    const amountKrw = [...g.amounts][0];
    movements.push({ movementId, type: g.type, amountKrw, on: g.on, rows: g.rows });
    if (g.type === 'receipt') receipts += amountKrw;
    else voids += amountKrw;
  }
  const hasReceipt = movements.some((m) => m.type === 'receipt');
  const hasVoid = movements.some((m) => m.type === 'unbilled_void');
  const actualReceivedKrw = receiptReview ? null : hasReceipt ? receipts : complete ? 0 : null;
  const confirmedUnbilledCancellationKrw = voidReview ? null : hasVoid ? voids : complete ? 0 : null;
  const recoveryEvidence                               =
    receiptReview || voidReview ? 'review' : complete ? 'complete' : (actualReceivedKrw ?? 0) > 0 || (confirmedUnbilledCancellationKrw ?? 0) > 0 ? 'partial' : 'unverified';
  return { actualReceivedKrw, confirmedUnbilledCancellationKrw, recoveryEvidence, historyComplete: complete, movements, excluded, issues: [...new Set(issues)] };
}
return { evaluateRecovery };
})();
// ---- src/audit.ts
const __m_src_audit = (() => {
// audit_vendor_reply: 업체 회신의 공제 항목을 엔진 계산과 대조하고, 입금·카드 취소를 한 번씩만 합산해 사건표 상태를 갱신한다.
// 받을 돈(요청 환급액)은 입력 사실로 다시 계산한다. 모델이 넘긴 숫자를 그대로 믿지 않는다.
// 업체와 연락이 안 되는 카드 할부 단독 사건(input.installment만)은 할부 항변 상한·카드사 회신·회수 원장으로 사건표를 만든다.
const { computeAcademy } = __m_src_academy;
const { computeCard } = __m_src_card;
const { computeFitness } = __m_src_fitness;
const { computeOnline } = __m_src_online;
                                             
const { adoptClauses, amount, clause, need, newAcc, note } = __m_src_output;
const { AMOUNT_LABEL, LEDGER_LABELS, STATUS_LABELS, requestedWhy, won, wonOr, wonOrUnverified } = __m_src_text;
                                              
const { evaluateRecovery } = __m_src_recovery;

                                 

const EVENT_LABELS                         = {
  cash_refund: '현금 입금',
  card_cancellation: '카드 승인취소',
  card_defense_notice_sent: '카드사 항변 서면 발송',
  card_issuer_accepted: '카드사 지급거절 수용',
  card_issuer_refused: '카드사 불수용 통지',
  vendor_refused: '업체 환급 거절',
  kca_consulted: '1372 상담',
  kca_applied: '피해구제 신청',
};
const DEDUCTION_LABELS                         = {
  used_cost: '이용분',
  penalty: '위약금',
  admin_fee: '수수료·위약금성 공제',
  accessory: '사은품·부가상품',
  return_shipping: '반품 배송비',
  forward_shipping: '최초 배송비',
  inspection_fee: '검수·재포장비',
  card_fee: '카드 수수료',
  other: '기타 공제',
};

function computeAudit(req       , ctx     )       {
  const input        = req.input ?? {};
  if (!input.fitness && !input.online && !input.academy && input.installment) return computeCardAudit(req, ctx);
  const acc = newAcc();
  const track = input.fitness ? 'fitness' : input.online ? 'online' : 'academy';
  const ent = track === 'fitness' ? computeFitness(input.fitness, ctx) : track === 'online' ? computeOnline(input.online, ctx) : computeAcademy(input.academy, ctx);
  const er = ent.result         ;
  adoptClauses(acc, ent.acc);
  const facts        = input[track] ?? {};

  const requested                = typeof er.requestedRefundKrw === 'number' ? er.requestedRefundKrw : null;
  const why = requestedWhy(ent.status, { ...er, need: ent.acc.need });
  const deposit         = typeof er.depositRefundKrw === 'number' ? er.depositRefundKrw : 0;
  const r        = {
    track,
    entitlementStatus: ent.status,
    principalBasis: er.principalBasis ?? null,
    requestedRefundKrw: requested,
    depositRefundKrw: deposit,
  };
  // 요청액·취소 요청분·합의 제안액은 계산 도구와 같은 이름·성격으로만 옮긴다(합산하지 않음).
  for (const a of ent.acc.amounts) {
    if (a.nature === 'requested_refund' || a.nature === 'cancellation_request' || (a.nature === 'annex_reference' && a.item === 'annex_reference') || a.nature === 'deposit_refund') acc.amounts.push(a);
  }
  if (typeof er.cancellationRequestedKrw === 'number') r.cancellationRequestedKrw = er.cancellationRequestedKrw;
  if (typeof er.annexReferenceKrw === 'number') r.annexReferenceKrw = er.annexReferenceKrw;
  if (requested === null) {
    for (const c of ent.acc.need) need(acc, c);
    note(acc, typeof er.annexReferenceKrw === 'number' ? '분쟁해결기준 금액은 합의 제안액이라 요청 원금·공제 승인·미지급 판단에 쓰지 않았습니다(P0).' : '요청 원금이 확정되지 않아(근거·귀책·자료 보완 등) 공제 항목과 입금 기록만 대조했습니다.');
  }

  // 1) 공제 항목 대조
  const reply                    = req.vendorReply;
  const lines          = [];
  let penaltyBudget                = penaltyAllowance(track, facts, er);
  for (const d of reply?.deductions ?? []) {
    const line        = { code: d.code, label: DEDUCTION_LABELS[d.code], claimedKrw: d.claimedKrw, allowedKrw: null, excessKrw: null, flags: []            , clauses: []             };
    const flag = (f        , ...cl          )       => {
      line.flags.push(f);
      for (const c of cl) if (!line.clauses.includes(c)) line.clauses.push(c);
    };
    const penaltyLike = track === 'fitness' && (d.code === 'penalty' || d.code === 'admin_fee' || d.code === 'inspection_fee');
    if (track === 'academy') academyLine(d, er, facts, line, flag);
    else if (d.code === 'used_cost') {
      line.allowedKrw = typeof er.usedCostKrw === 'number' ? er.usedCostKrw : null;
      if (line.allowedKrw === null) flag('used_cost_not_fixed', 'F6');
      if (d.unitPriceKrw !== undefined && facts.unitPriceKrw !== undefined && d.unitPriceKrw !== facts.unitPriceKrw && facts.vendorUnitPricePreviouslyAgreed !== true) {
        flag('unagreed_unit_price', 'C3');
      }
      flag('engine_used_cost', er.route === 'continuous_transaction' ? 'C3' : 'F6');
    } else if (penaltyLike) {
      // 공제를 허용할 근거는 독립된 법정 경로·본인 사건의 약정·화해·조정뿐이다. 별표 Ⅱ 비교액만으로는 공제도 초과도 판정하지 않는다.
      if (d.code !== 'penalty') flag('counts_as_penalty', 'C2');
      const routeClause = er.route === 'continuous_transaction' ? 'C2' : 'F5';
      const independent = INDEPENDENT_BASIS.has(er.principalBasis);
      if (!independent) {
        flag(er.principalBasis === 'annex_reference' ? 'annex_only_no_audit_basis' : 'penalty_basis_missing', routeClause);
      } else if (facts.fault === 'provider' || facts.issue === 'operator_cannot_continue' || facts.issue === 'advertised_mismatch' || facts.issue === 'normal_use_impaired') {
        line.allowedKrw = 0;
        flag('no_penalty_for_provider_side_reason', 'F4', 'C2');
      } else if (penaltyBudget === null) {
        flag('penalty_basis_missing', routeClause);
      } else {
        line.allowedKrw = Math.min(d.claimedKrw, penaltyBudget);
        penaltyBudget -= line.allowedKrw;
        flag('penalty_limit', er.route === 'continuous_transaction' ? 'C2' : 'F5');
      }
    } else if (d.code === 'accessory') {
      // 가격 고지·동의가 확인되면 인정가에서 돌려준 물품 가치를 한 번 빼고, 고지·동의 여부를 모르면 판정을 보류한다.
      if (facts.accessoryTermsDocumented === true) {
        const net = Math.max(0, (facts.accessoryKrw ?? d.claimedKrw) - (facts.returnedAccessoryCreditKrw ?? 0));
        line.allowedKrw = Math.min(d.claimedKrw, net);
        flag((facts.returnedAccessoryCreditKrw ?? 0) > 0 ? 'returned_value_credited' : 'accessory_terms_documented', 'C4', 'F7');
      } else if (facts.accessoryTermsDocumented === false) {
        line.allowedKrw = 0;
        flag('accessory_terms_not_documented', 'C4', 'F7');
      } else flag('accessory_terms_unconfirmed', 'C4', 'F7');
    } else if (d.code === 'return_shipping') {
      if (track === 'fitness') {
        line.allowedKrw = 0;
        flag('not_applicable');
      } else if (er.returnFreight === 'seller') {
        line.allowedKrw = 0;
        flag('seller_bears_return_cost', 'E7');
      } else if (er.returnFreight === 'consumer') {
        line.allowedKrw = d.documented === true ? d.claimedKrw : null;
        flag(d.documented === true ? 'actual_cost_documented' : 'actual_cost_receipt_needed', 'E7');
      } else {
        line.allowedKrw = 0;
        flag('no_return_needed', 'E7');
      }
    } else if (d.code === 'forward_shipping') {
      // 근거 자료가 없다고 확인될 때만 0원. 조건부 무료배송 약정·고지 여부를 모르면 판정을 보류한다.
      if (track !== 'online') {
        line.allowedKrw = 0;
        flag('not_applicable');
      } else {
        // 부과 근거가 없다고 확인될 때만 0원, 근거·금액이 확인되면 청구액, 자료 미제출만으로는 판정을 보류한다.
        if (d.basisStatus === 'no_basis_confirmed') {
          line.allowedKrw = 0;
          flag('initial_shipping_without_basis', 'E7');
        } else if (d.basisStatus === 'valid_terms_and_cost_confirmed') {
          line.allowedKrw = d.claimedKrw;
          flag('initial_shipping_terms_confirmed', 'E7');
        } else {
          line.allowedKrw = null;
          flag('initial_shipping_needs_basis', 'E7');
        }
      }
    } else if (d.code === 'admin_fee' || d.code === 'inspection_fee' || d.code === 'penalty') {
      line.allowedKrw = 0;
      flag('no_withdrawal_penalty', 'E7');
    } else {
      flag('not_in_rules_review');
    }
    if (line.allowedKrw !== null) line.excessKrw = Math.max(0, d.claimedKrw - line.allowedKrw);
    for (const c of line.clauses) clause(acc, c);
    lines.push(line);
  }
  r.deductions = lines;
  const excess = lines.reduce((s, l) => s + (l.excessKrw ?? 0), 0);
  r.unjustifiedDeductionKrw = excess;
  if (excess > 0) note(acc, `업체 공제 중 근거를 넘는 금액 ${won(excess)}을 표시했습니다.`);
  if (reply?.offeredRefundKrw !== undefined) {
    r.vendorOfferedKrw = reply.offeredRefundKrw;
    r.shortfallKrw = requested === null ? null : requested - reply.offeredRefundKrw;
  }
  if (reply?.stance === 'transfer_only') {
    clause(acc, 'F8');
    note(acc, '양도만 제시한 회신은 적용 가능한 해지권을 대체하지 못합니다(F8).');
  }

  // 2) 회수 원장: 증빙된 최종 이동만 센다(행동 묶음과 같은 평가기).
  const events          = req.events ?? [];
  const rec = evaluateRecovery(events       , req.recoveryHistoryComplete, ctx.asOf);
  r.actualReceivedKrw = rec.actualReceivedKrw;
  r.confirmedUnbilledCancellationKrw = rec.confirmedUnbilledCancellationKrw;
  r.recovery = rec;
  ledgerAmounts(acc, rec);
  if (events.some((e) => e.kind === 'cash_refund' || e.kind === 'card_cancellation') && (rec.recoveryEvidence === 'unverified' || rec.recoveryEvidence === 'review')) need(acc, 'recovery_proof');
  // 남은 금액은 원장이 완전히 맞춰졌을 때만: 원금에서 받은 돈과 청구 전 취소를 한 번씩 뺀다(항변·제안은 빼지 않음).
  const outstanding = rec.recoveryEvidence === 'complete' && requested !== null ? requested - (rec.actualReceivedKrw ?? 0) - (rec.confirmedUnbilledCancellationKrw ?? 0) : null;
  r.outstandingKrw = outstanding === null ? null : Math.max(0, outstanding);

  // 3) 상태
  const received = (rec.actualReceivedKrw ?? 0) + (rec.confirmedUnbilledCancellationKrw ?? 0);
  const payment =
    rec.recoveryEvidence === 'review' ? 'review' : outstanding === null ? (received > 0 ? 'partial_unverified_total' : 'unverified') : outstanding < 0 ? 'overpaid_review' : outstanding === 0 ? 'paid' : received > 0 ? 'partial' : 'unpaid';
  const kinds = new Set(events.map((e) => e.kind));
  const card_ = kinds.has('card_issuer_refused') ? 'refused' : kinds.has('card_issuer_accepted') ? 'payment_suspended' : kinds.has('card_defense_notice_sent') ? 'notified' : 'none';
  const stance         = reply?.stance ?? (kinds.has('vendor_refused') ? 'refuse' : 'no_reply');
  const disputed = stance === 'refuse' || stance === 'transfer_only' || stance === 'partial' || excess > 0 || card_ === 'refused';
  const vendor = stance === 'accept' && excess === 0 ? 'accepted' : disputed ? 'disputed' : 'awaiting';
  const dueOn                = er.refundDueOn ?? null;
  // 유리한 약정으로 기한이 나뉜 교육비(L9): 법정 반환액 부분은 법정 기한, 약정 차액은 약정 지급일이 지나면 기한 경과다.
  const split = dueOn === null && er.principalBasis === 'case_contract';
  const statutoryLate = split && typeof er.statutoryRefundDueOn === 'string' && ctx.asOf > er.statutoryRefundDueOn && received < (er.statutoryRefundKrw ?? 0);
  const agreementLate = split && typeof er.agreementDueOn === 'string' && ctx.asOf > er.agreementDueOn;
  const overdue = payment !== 'paid' && ((dueOn !== null && ctx.asOf > dueOn) || statutoryLate || agreementLate);
  if (card_ !== 'none') clause(acc, 'H4', 'H5');
  if (card_ === 'payment_suspended') note(acc, '카드사 지급거절 수용은 남은 할부금 청구가 멈춘 것이며 돌려받은 돈이 아닙니다(H4).');
  let next        ;
  if (payment === 'paid') next = 'close';
  else if (payment === 'overpaid_review' || payment === 'review') next = 'check_ledger';
  else if (disputed || overdue) next = kinds.has('kca_applied') ? 'await_kca' : 'handoff_1372';
  else next = 'await_vendor';
  if (next === 'handoff_1372') {
    clause(acc, 'K0');
    note(acc, '업체가 거절·부분 지급·부당 공제를 했거나 기한이 지나 1372 상담(피해구제 전 단계)으로 넘길 시점입니다(K0).');
  }
  r.state = { payment, vendor, card: card_, overdue, next };
  const status = payment === 'paid' ? 'paid' : payment === 'review' ? 'review' : disputed ? 'disputed' : payment === 'partial' ? 'partially_paid' : requested === null && !reply ? 'review' : 'awaiting';
  r.caseTableText = caseTable(ctx.asOf, r, rec, why);
  const result = { status, ...r };
  if (acc.need.length) (result         ).need = [...acc.need];
  const summary = [
    `${STATUS_LABELS[status]}.`,
    `${AMOUNT_LABEL.requestedRefundKrw} ${wonOr(requested, why)}.`,
    typeof er.annexReferenceKrw === 'number' ? `${AMOUNT_LABEL.annexReferenceKrw} ${won(er.annexReferenceKrw)}(합의 제안).` : '',
    typeof er.cancellationRequestedKrw === 'number' && er.cancellationRequestedKrw > 0 ? `이 중 ${AMOUNT_LABEL.cancellationRequestedKrw} ${won(er.cancellationRequestedKrw)}.` : '',
    `${AMOUNT_LABEL.actualReceivedKrw} ${wonOrUnverified(rec.actualReceivedKrw)}.`,
    typeof rec.confirmedUnbilledCancellationKrw === 'number' && rec.confirmedUnbilledCancellationKrw > 0 ? `${AMOUNT_LABEL.confirmedUnbilledCancellationKrw} ${won(rec.confirmedUnbilledCancellationKrw)}.` : '',
    `남은 금액 ${wonOr(r.outstandingKrw, outstandingWhy(requested, rec))}${excess > 0 ? `, 근거를 넘는 공제 ${won(excess)}` : ''}.`,
  ]
    .filter(Boolean)
    .join(' ');
  return { status, result, acc, summary };
}

// 교육비 공제: 법정 반환기준(L1~L7)이 정한 보유액 밖의 위약금·수수료 공제는 근거가 없다(학원 L5, 평생교육시설 LE0·L7).
// 적용 제외·다른 경로 선택·경로 미선택·경로 미확정이면 학원 산식으로 판정하지 않는다. 분류가 확인되지 않은 교재·사은품은 허용·초과를 정하지 않는다.
function academyLine(d       , er       , facts       , line       , flag                                      )       {
  const fee = er.route === 'lifelong_education_act' ? ['LE0', 'L7'] : ['L5'];
  if (er.principalBasis === 'annex_reference') {
    flag('annex_only_no_audit_basis', 'L8');
    return;
  }
  if (er.status === 'out_of_scope') {
    flag('education_route_not_applicable', 'L0');
    return;
  }
  if (er.status === 'alternate_route') {
    // 같은 교육비를 온라인 청약철회로 청구하기로 했으면 반품비·위약금은 그 경로(E7)에서 온라인 사실로 따로 대조한다.
    flag('other_route_selected', 'L8');
    return;
  }
  // 경로를 아직 고르지 않았거나(L8) 분류·권한·개시 기록이 확인되지 않아 교육비 경로가 서지 않으면 어떤 공제도 0원·초과로 정하지 않는다.
  // 경로와 사유가 확인되고 경계·산식 후보만 갈리는 결과는 그 경로의 공제 기준을 그대로 쓴다.
  if ((er.need ?? []).includes('route_election')) {
    flag('route_election_pending', 'L8');
    return;
  }
  const options = er.boundaryOptionsKrw || er.boundaryOptionsExact || er.basisOptionsKrw || er.basisOptionsExact;
  if (er.status === 'review' && !options) {
    flag('education_route_unresolved', er.route === 'lifelong_education_act' ? 'LE0' : 'L0');
    return;
  }
  if (d.code === 'used_cost') {
    const kept = typeof er.coveredPaidKrw === 'number' && typeof er.requestedRefundKrw === 'number' ? er.coveredPaidKrw - er.requestedRefundKrw : null;
    line.allowedKrw = kept;
    // 유리한 약정액이 요청액이면 보유액도 그 약정(L9)에 따른 것이다.
    flag(kept === null ? 'used_cost_not_fixed' : 'engine_retained_amount', er.formulaClause ?? fee[0], ...(er.principalBasis === 'case_contract' ? ['L9'] : []));
  } else if (d.code === 'return_shipping' || d.code === 'forward_shipping') {
    line.allowedKrw = 0;
    flag('not_applicable');
  } else if (d.code === 'other') {
    flag('not_in_rules_review');
  } else if (d.code === 'accessory') {
    // 교재·사은품이 교습비(학습비)에 포함된 자료로 확인된 때만 별도 공제 0원. 별도 매매 여부가 미확인이면 위약금 0원과 별개로 보류.
    const included = (facts.feeLines ?? []).some((l       ) => l.kind === 'teaching_handout_in_tuition' && l.evidence === 'verified');
    if (included && er.permittedExtraPenaltyKrw === 0) {
      line.allowedKrw = 0;
      flag('materials_not_separately_deductible', ...fee);
    } else flag('accessory_classification_unconfirmed', ...fee);
  } else if (er.permittedExtraPenaltyKrw === 0) {
    line.allowedKrw = 0;
    flag('no_academy_extra_deduction', ...fee);
  } else {
    flag('academy_fee_lines_unresolved', ...fee);
  }
}

const INDEPENDENT_BASIS = new Set(['statutory_sports', 'statutory_continuous', 'statutory_withdrawal', 'case_contract', 'case_settlement', 'case_mediation']);

// 원장 확인분만 화면 행으로 낸다(미확인은 행을 만들지 않음).
function ledgerAmounts(acc                           , rec          )       {
  if (typeof rec.actualReceivedKrw === 'number') amount(acc, 'actual_received', 'actual_received', AMOUNT_LABEL.actualReceivedKrw, rec.actualReceivedKrw, []);
  if (typeof rec.confirmedUnbilledCancellationKrw === 'number') amount(acc, 'unbilled_cancellation_confirmed', 'unbilled_cancellation_confirmed', AMOUNT_LABEL.confirmedUnbilledCancellationKrw, rec.confirmedUnbilledCancellationKrw, ['E8']);
}

// 위약금성 공제의 허용 한도: 엔진이 낸 소비자 부담 공제액. 귀책을 고르지 않았으면 null.
function penaltyAllowance(track        , facts       , er       )                {
  if (track !== 'fitness') return 0;
  if (facts.fault !== 'consumer') return null;
  return typeof er.consumerDeductionKrw === 'number' ? er.consumerDeductionKrw : null;
}

const outstandingWhy = (requested               , rec          )         =>
  requested === null ? '요청액이 정해지지 않음' : rec.recoveryEvidence === 'review' ? '입금 기록이 서로 맞지 않음' : '입금 기록 전체가 확인되지 않음';

function caseTable(asOf        , r       , rec          , why        )         {
  const st = r.state;
  const lines = [
    `[사건표] 기준일 ${asOf}`,
    `${AMOUNT_LABEL.requestedRefundKrw}: ${wonOr(r.requestedRefundKrw, why)}${typeof r.cancellationRequestedKrw === 'number' && r.cancellationRequestedKrw > 0 ? ` (이 중 ${AMOUNT_LABEL.cancellationRequestedKrw} ${won(r.cancellationRequestedKrw)})` : ''}${r.depositRefundKrw ? ` | 별도로 돌려받을 보증금 ${won(r.depositRefundKrw)}` : ''}`,
    ...(typeof r.annexReferenceKrw === 'number' ? [`${AMOUNT_LABEL.annexReferenceKrw}: ${won(r.annexReferenceKrw)} (합의 제안, 청구·미지급 판단에 쓰지 않음)`] : []),
    ...ledgerLines(rec),
    `남은 금액: ${wonOr(r.outstandingKrw, outstandingWhy(r.requestedRefundKrw, rec))} | 근거를 넘는 공제: ${won(r.unjustifiedDeductionKrw)}`,
    `상태: 지급=${st.payment} / 업체=${st.vendor} / 카드=${st.card} / 기한경과=${st.overdue ? '예' : '아니오'} / 다음=${st.next}`,
    ...movementLines(rec),
  ];
  return lines.join('\n');
}

const ledgerLines = (rec          )           => [
  `${AMOUNT_LABEL.actualReceivedKrw}: ${wonOrUnverified(rec.actualReceivedKrw)} | ${AMOUNT_LABEL.confirmedUnbilledCancellationKrw}: ${wonOrUnverified(rec.confirmedUnbilledCancellationKrw)} | 원장: ${LEDGER_LABELS[rec.recoveryEvidence]}`,
];

function movementLines(rec          )           {
  const lines = ['확인된 이동:', ...rec.movements.map((m) => `- ${m.on} ${m.type === 'receipt' ? '돌려받은 돈' : '청구 전 취소'} ${won(m.amountKrw)} / 이동 ${m.movementId}${m.rows > 1 ? ` (기록 ${m.rows}건을 한 번으로)` : ''}`)];
  if (!rec.movements.length) lines.push('- (없음)');
  if (rec.excluded.length) lines.push(`증빙으로 세지 않은 기록: ${rec.excluded.map((x) => `${x.on} ${EVENT_LABELS[x.kind] ?? x.kind}(${EXCLUDED_LABELS[x.reason] ?? x.reason})`).join(', ')}`);
  return lines;
}

const EXCLUDED_LABELS                         = {
  after_as_of: '기준일 뒤 기록',
  legacy_without_evidence: '최종 반영·돈 이동 번호 표시 없음',
};

// 카드 할부 단독 사건: 업체 환급 요청액은 없고(null), 항변 상한은 남은 금액·입금과 따로 둔다(H4, rules.md 회수 증빙).
function computeCardAudit(req       , ctx     )       {
  const acc = newAcc();
  const h        = req.input.installment;
  const crd = computeCard(h, ctx);
  const cr = crd.result         ;
  for (const id of crd.acc.clauses) clause(acc, id);
  for (const c of crd.acc.need) need(acc, c);
  for (const a of crd.acc.amounts) if (a.nature === 'defense_ceiling') acc.amounts.push(a);
  const r        = {
    track: 'installment',
    entitlementStatus: crd.status,
    principalBasis: null,
    requestedRefundKrw: null,
    defenseCeilingKrw: typeof cr.defenseCeilingKrw === 'number' ? cr.defenseCeilingKrw : null,
    cashRefundFromDefenseKrw: 0,
  };
  const reply                    = req.vendorReply;
  r.deductions = (reply?.deductions ?? []).map((d       ) => ({ code: d.code, label: DEDUCTION_LABELS[d.code], claimedKrw: d.claimedKrw, allowedKrw: null, excessKrw: null, flags: ['card_only_no_refund_basis'], clauses: [] }));
  r.unjustifiedDeductionKrw = 0;
  if (reply?.offeredRefundKrw !== undefined) {
    r.vendorOfferedKrw = reply.offeredRefundKrw;
    r.shortfallKrw = null;
  }
  if (r.deductions.length || reply?.offeredRefundKrw !== undefined) note(acc, '카드 할부 사실만으로는 업체가 돌려줄 금액을 계산하지 않아 업체 제시액·공제를 대조하지 않았습니다. 업체 환급까지 다투려면 fitness 또는 online 사실로 다시 대조하세요.');

  const events          = req.events ?? [];
  const rec = evaluateRecovery(events       , req.recoveryHistoryComplete, ctx.asOf);
  r.actualReceivedKrw = rec.actualReceivedKrw;
  r.confirmedUnbilledCancellationKrw = rec.confirmedUnbilledCancellationKrw;
  r.recovery = rec;
  ledgerAmounts(acc, rec);
  if (events.some((e) => e.kind === 'cash_refund' || e.kind === 'card_cancellation') && (rec.recoveryEvidence === 'unverified' || rec.recoveryEvidence === 'review')) need(acc, 'recovery_proof');
  r.outstandingKrw = null;

  // 카드 상태: 사용자가 넘긴 기록이 먼저, 없으면 check_card_defense의 수신인별 회신 결과(간접할부는 카드사, 직접할부는 사업자).
  const kinds = new Set(events.map((e) => e.kind));
  const decisive                     = h.channel === 'direct' ? cr.merchantReplyState : cr.creditorReplyState;
  const card =
    kinds.has('card_issuer_refused') || decisive === 'refused'
      ? 'refused'
      : kinds.has('card_issuer_accepted') || decisive === 'deemed_accepted'
        ? 'payment_suspended'
        : kinds.has('card_defense_notice_sent') || crd.status === 'notified'
          ? 'notified'
          : crd.status === 'notice_needed'
            ? 'notice_needed'
            : 'none';
  const payment = rec.recoveryEvidence === 'review' ? 'review' : 'not_requested';
  const next =
    payment === 'review'
      ? 'check_ledger'
      : card === 'refused'
        ? 'handoff_1372'
        : card === 'payment_suspended'
          ? 'check_billing_stopped'
          : card === 'notified'
            ? 'await_card_reply'
            : card === 'notice_needed'
              ? 'send_card_notice'
              : 'check_card_facts';
  if (card === 'payment_suspended') note(acc, '카드사 지급거절 수용(또는 수용 간주)은 남은 할부금 청구가 멈춘 것이며 돌려받은 돈이 아닙니다. 다음 명세서에서 청구가 실제로 멈췄는지 확인하세요(H4).');
  if (next === 'handoff_1372') {
    clause(acc, 'K0');
    note(acc, '카드사가 지급거절을 받아들이지 않아 1372 상담(피해구제 전 단계)으로 넘길 시점입니다(K0).');
  }
  r.state = { payment, vendor: 'not_contacted', card, overdue: false, next };
  const status = payment === 'review' || crd.status === 'review' ? 'review' : card === 'refused' ? 'disputed' : 'awaiting';
  const replyLine = (who        , state         , due         )         => `${who} 회신: ${state ?? '통지 전'}${typeof due === 'string' ? `(불수용 서면 기한 ${due})` : ''}`;
  r.caseTableText = [
    `[사건표] 기준일 ${ctx.asOf}`,
    '업체 환급 요청: 다루지 않음(업체 연락 없이 카드 할부 항변만 진행)',
    `${AMOUNT_LABEL.defenseCeilingKrw}: ${wonOr(r.defenseCeilingKrw, '할부 항변 요건 확인 필요')} (현금 환급 아님, 아래 금액과 더하지 않음) | 이 항변으로 돌려받는 현금: 0원`,
    `${replyLine(h.channel === 'direct' ? '사업자' : '가맹점', cr.merchantReplyState, cr.merchantRefusalNoticeDueOn)} / ${replyLine('카드사', cr.creditorReplyState, cr.creditorRefusalNoticeDueOn)}`,
    ...ledgerLines(rec),
    `상태: 지급=${payment} / 업체=not_contacted / 카드=${card} / 다음=${next}`,
    ...movementLines(rec),
  ].join('\n');
  const result = { status, ...r };
  if (acc.need.length) (result         ).need = [...acc.need];
  const summary = [
    `${STATUS_LABELS[status]}.`,
    `${AMOUNT_LABEL.defenseCeilingKrw} ${wonOr(r.defenseCeilingKrw, '할부 항변 요건 확인 필요')}(현금 환급 아님).`,
    `카드 상태 ${card}, 다음 ${next}.`,
    `${AMOUNT_LABEL.actualReceivedKrw} ${wonOrUnverified(rec.actualReceivedKrw)}.`,
  ].join(' ');
  return { status, result, acc, summary };
}
return { computeAudit, ledgerAmounts };
})();
// ---- src/action-pack.ts
const __m_src_action_pack = (() => {
// build_action_pack: 업체 통지문, 카드사 항변 통지문, 1372·피해구제용 사실표, 발신 기한표.
// 문장은 고정 틀에 엔진이 다시 계산한 값만 채운다. 같은 입력이면 같은 문서가 나온다.
const { computeAcademy } = __m_src_academy;
const { computeCard } = __m_src_card;
const { computeFitness } = __m_src_fitness;
const { computeKca, KCA_REASON_LABELS } = __m_src_kca;
const { computeOnline } = __m_src_online;
                                                  
const { DISCLAIMER, adoptClauses, need, newAcc, note, stop } = __m_src_output;
const { evaluateRecovery } = __m_src_recovery;
                                              
const { ledgerAmounts } = __m_src_audit;
const { RULES, citeClauses } = __m_src_rules;
const { AMOUNT_LABEL, DOC_HEADER, GROUND_LABELS, LEDGER_LABELS, NEED_LABELS, STATUS_LABELS, optionText, requestedWhy, undetermined, won, wonOr, wonOrUnverified } = __m_src_text;

                                 
// requestKrw: 이 서류가 실제로 요구하는 금액(이미 받은 돈을 뺀 남은 금액, 남은 금액을 정할 수 없으면 null).
                                                                                                                                                                         
                                                                                                                          

const FOOTER = `※ ${DISCLAIMER}입니다. 본인이 사실을 확인·수정한 뒤 직접 보내는 참고 초안이며, 실명·연락처·계좌는 보내기 직전에 직접 적으세요.`;
// 서류 머리말: 만든 도구 이름과 초안 표시(맨 윗줄), 그다음 서류 제목.
const head = (title        )           => [DOC_HEADER, `[${title}]`];
const MONEY_EVENTS = new Set(['cash_refund', 'card_cancellation']);

// 이미 돌려받은 돈을 요청서에 반영한다. 원장 전체가 확인됐을 때만 남은 금액을 숫자로 쓴다(rules.md 회수 증빙).
                                                                                                                                             
function paidState(requested        , rec          )       {
  const actual = rec.actualReceivedKrw ?? 0;
  const voided = rec.confirmedUnbilledCancellationKrw ?? 0;
  const got = actual + voided;
  const parts           = [];
  if (actual > 0) parts.push(`${AMOUNT_LABEL.actualReceivedKrw} ${won(actual)}`);
  if (voided > 0) parts.push(`${AMOUNT_LABEL.confirmedUnbilledCancellationKrw} ${won(voided)}`);
  const moves = rec.movements.map((m) => `${m.on} ${won(m.amountKrw)}`).join(', ');
  const text = `${parts.join(', ')}${moves ? `(${moves})` : ''}`;
  if (rec.recoveryEvidence === 'review') return { state: 'review', remainingKrw: null, gotKrw: got, text };
  if (got === 0) return { state: 'none', remainingKrw: requested, gotKrw: 0, text };
  if (rec.recoveryEvidence !== 'complete') return { state: 'unknown_total', remainingKrw: null, gotKrw: got, text };
  const rest = requested - got;
  return { state: rest <= 0 ? 'paid' : 'remaining', remainingKrw: Math.max(0, rest), gotKrw: got, text };
}

// 1원 미만(0원 포함)이면 요청서를 만들지 않는다. 분수는 정확한 값이 1원보다 작을 때만 해당한다.
const subWon = (krw         , ex         )          =>
  (typeof krw === 'number' && krw < 1) || (!!ex && typeof (ex       ).numerator === 'number' && (ex       ).numerator < (ex       ).denominator);
const exactText = (ex     )         => (ex ? `정확히 ${ex.numerator}/${ex.denominator}원` : '0원');

function computeActionPack(req       , ctx     )       {
  const acc = newAcc();
  const input        = req.input ?? {};
  const p        = req.parties ?? {};
  const names = {
    consumer: p.consumer ?? '{소비자 성명}',
    vendor: p.vendor ?? '{업체명}',
    cardIssuer: p.cardIssuer ?? '{카드사}',
    item: p.item ?? '{계약 상품}',
  };
  const fit = input.fitness ? computeFitness(input.fitness, ctx) : null;
  const onl = input.online ? computeOnline(input.online, ctx) : null;
  const acd = input.academy ? computeAcademy(input.academy, ctx) : null;
  const crd = input.installment ? computeCard(input.installment, ctx) : null;
  const kca = computeKca(input.kca ?? {}, ctx);
  for (const b of [fit, onl, acd, crd, kca]) if (b) merge(acc, b.acc);

  const docs        = [];
  const rows        = [];
  const events          = req.events ?? [];
  const rec = evaluateRecovery(events       , req.recoveryHistoryComplete, ctx.asOf);
  ledgerAmounts(acc, rec);
  if (events.some((e) => MONEY_EVENTS.has(e.kind)) && (rec.recoveryEvidence === 'unverified' || rec.recoveryEvidence === 'review')) {
    need(acc, 'recovery_proof');
    note(acc, '입금·카드 취소 기록 중 최종 반영(evidence: posted)과 돈 이동 번호(movementId)가 확인되지 않은 것은 이미 받은 돈으로 빼지 않았습니다.');
  }
  if (fit) docs.push(fitnessNotice(fit, input.fitness, names, rows, rec, acc));
  if (onl) docs.push(onlineNotice(onl, input.online, names, rows, rec, acc));
  if (acd) docs.push(academyNotice(acd, input.academy, names, rows, rec, acc));
  if (crd) docs.push(cardNotice(crd, input.installment, names, rows));
  docs.push(kcaSheet(kca, { fit, onl, crd, acd }, input, names, rows, acc, rec));
  if (!fit && !onl && !crd && !acd) note(acc, '체육시설·온라인·할부 사실이 없어 업체·카드사 문서는 만들지 않았습니다.');

  const dated = rows.filter((x) => x.dueOn !== null).sort((a, b) => (a.dueOn  < b.dueOn  ? -1 : a.dueOn  > b.dueOn  ? 1 : 0));
  const undated = rows.filter((x) => x.dueOn === null);
  const generated = docs.filter((d) => d.generated);
  const status = generated.length ? 'ready' : 'review';
  const result        = {
    status,
    documents: docs,
    deadlineTable: [...dated, ...undated],
    officialLinks: [RULES.links.ccn1372, RULES.links.kcaContact, RULES.links.kcaOnlineFiling, RULES.links.kcaQueueNotice, RULES.links.kcaReliefForms, RULES.links.kcaReliefProcess],
    computed: {
      fitness: fit ? fit.result : null,
      online: onl ? onl.result : null,
      ...(acd ? { academy: acd.result } : {}),
      installment: crd ? crd.result : null,
      kca: kca.result,
    },
    // 판단 단위별 인용: 한 트랙의 조문·출처를 다른 트랙에 섞지 않는다(예: 소비자원 판단에는 K0만).
    trackCitations: Object.fromEntries(
      (
        [
          ['fitness', fit],
          ['online', onl],
          ['academy', acd],
          ['installment', crd],
          ['kca', input.kca ? kca : null],
        ]                           
      )
        .filter(([, b]) => b)
        .map(([t, b]) => [t, citeClauses(b .acc.clauses, ctx.asOf, b .acc.omit).map((c) => ({ id: c.id, sources: c.citations.map((x                ) => x.id) }))]),
    ),
    recovery: rec,
    actualReceivedKrw: rec.actualReceivedKrw,
    confirmedUnbilledCancellationKrw: rec.confirmedUnbilledCancellationKrw,
  };
  if (acc.need.length) result.need = [...acc.need];
  const summary = `${STATUS_LABELS[status]}: ${generated.map((d) => d.title).join(', ') || '만든 문서 없음'}. 기한표 ${rows.length}행.`;
  return { status, result, acc, summary };
}

function merge(acc     , other     )       {
  adoptClauses(acc, other);
  for (const n of other.need) if (!acc.need.includes(n)) acc.need.push(n);
  for (const s of other.stops) stop(acc, s.code, s.message);
  for (const n of other.notes) note(acc, n);
  acc.amounts.push(...other.amounts);
}

// 교육비 결과의 두 후보 금액(경계 해석 또는 산식 차이). 원 미만이 남으면 분수 그대로 쓴다.
function candidateOptions(r       )                  {
  const list = r.boundaryOptionsKrw ?? r.boundaryOptionsExact ?? r.basisOptionsKrw ?? r.basisOptionsExact;
  return Array.isArray(list) ? list.map(optionText) : null;
}

const componentLine = (b      )         =>
  b.acc.amounts
    .filter((a) => a.nature === 'component' && a.krw !== null)
    .map((a) => `${a.label} ${won(a.krw )}`)
    .join(', ');

const locators = (b      , ids          )         =>
  ids
    .filter((id) => b.acc.clauses.has(id))
    .map((id) => `${RULES.rules[id].title}(${RULES.rules[id].locator})`)
    .join('; ');

function fitnessNotice(b      , f       , n                        , rows       , rec          , acc     )      {
  const r = b.result         ;
  const doc      = { id: 'vendor_notice', title: '업체 환급 요청서', recipient: n.vendor, generated: false };
  if (typeof r.refundDueOn === 'string') rows.push({ item: '체육시설 법정 반환기한(업체가 반환)', dueOn: r.refundDueOn, basis: '반환사유 발생일 다음 영업일부터 3영업일', clauses: ['F9', 'T0'] });
  const amountKrw                = typeof r.requestedRefundKrw === 'number' ? r.requestedRefundKrw : null;
  if (amountKrw === null && (typeof r.annexReferenceKrw === 'number' || r.annexReferenceExact)) return settlementProposal(b, f, n, rec);
  const label = AMOUNT_LABEL.requestedRefundKrw;
  if (amountKrw === null) {
    doc.reason =
      b.status === 'conditional'
        ? `${label}: ${undetermined(requestedWhy(b.status, r))}. 귀책 입장(fitness.fault)을 고르거나 조건을 확인하면 그 금액으로 요청서를 만듭니다. 엔진은 귀책을 정하지 않습니다.`
        : subWon(null, r.refundExact)
          ? `계산한 ${label}이 1원 미만(${exactText(r.refundExact)})이라 요청서를 만들지 않았습니다.`
          : b.status === 'fractional'
            ? `${label}: ${undetermined(requestedWhy(b.status, r))}. 분수와 원 단위 범위를 확인한 뒤 직접 정하세요.`
            : `${label}: ${undetermined(requestedWhy(b.status, r))}이라 요청서를 만들지 않았습니다.`;
    return doc;
  }
  if (subWon(amountKrw, null)) {
    doc.reason = `계산한 ${label}이 ${won(amountKrw)}(1원 미만)이라 요청서를 만들지 않았습니다. 이용분과 인정 공제를 빼면 돌려받을 금액이 남지 않습니다.`;
    return doc;
  }
  const paid = paidState(amountKrw, rec);
  if (paid.state === 'review') {
    doc.reason = `입금 기록이 서로 맞지 않아(원장: ${LEDGER_LABELS.review}) 이미 받은 돈과 요청서 금액을 정하지 않았습니다. 기록을 정리해 다시 넣으세요.`;
    return doc;
  }
  if (paid.state === 'paid') {
    doc.reason = `${label} ${won(amountKrw)}을 이미 모두 돌려받아(${paid.text}) 요청서를 만들지 않았습니다.`;
    return doc;
  }
  if (paid.state === 'unknown_total') need(acc, 'recovery_history_complete');
  const basisNote = r.principalBasis === 'case_settlement' ? '(이 사건 당사자의 화해 금액)' : r.principalBasis === 'case_mediation' ? '(이 사건에서 성립한 조정 금액)' : r.principalBasis === 'case_contract' ? '(이 계약에서 정한 금액)' : '';
  const ask =
    paid.state === 'remaining'
      ? ` 이미 ${paid.text}을 받았으므로 남은 ${won(paid.remainingKrw )}의 지급을 요청합니다.`
      : paid.state === 'unknown_total'
        ? ` 이미 받은 ${paid.text}을 뺀 나머지의 지급을 요청합니다(입금 기록 전체를 확인하지 않아 남은 금액은 숫자로 적지 않았습니다).`
        : '';
  const lines = [
    ...head('환급 요청서'),
    `수신: ${n.vendor}`,
    `발신: ${n.consumer}`,
    `계약: ${n.item}${f.contractOn ? ` (계약일 ${f.contractOn})` : ''}`,
    '',
    `1. 본인은 위 계약의 해지를 통지합니다.${f.terminatedReceivedOn ? ` 해지 의사는 ${f.terminatedReceivedOn}에 귀사에 도달했습니다.` : ''}`,
    b.status === 'alternatives'
      ? `2. 시설을 정상적으로 이용하기 어려워 금전 반환을 선택하며, ${label}은 ${won(amountKrw)}입니다.${ask}`
      : `2. ${label}은 ${won(amountKrw)}입니다${basisNote}.${ask}`,
    `   계산: 결제 이용료 ${won(f.paidKrw)}${componentLine(b) ? `; ${componentLine(b)}` : ''}`,
    `   근거: ${locators(b, ['F1', 'F2', 'F4', 'F5', 'F6', 'F9', 'C2', 'C3', 'C4'].filter((id) => !(id === 'F4' && f.fault === 'consumer') && !(id === 'F5' && f.fault === 'provider')))}`,
  ];
  let k = 3;
  if (typeof r.depositRefundKrw === 'number') lines.push(`${k++}. 보증금 ${won(r.depositRefundKrw)}의 반환을 별도로 요청합니다.`);
  if (typeof r.refundDueOn === 'string') lines.push(`${k++}. 체육시설법 시행령에 따른 반환기한은 ${r.refundDueOn}입니다. 늦어지면 연 15%가 적용됩니다.`);
  if (r.vendorRepricingRejected) lines.push(`${k++}. 계약 때 정하지 않은 단가 ${won(r.vendorRepricingRejected.vendorUnitPriceKrw)}로 이용분을 다시 계산하지 마십시오. 계약 단가는 ${won(r.vendorRepricingRejected.agreedUnitPriceKrw)}입니다.`);
  if (f.transferOnly === true) lines.push(`${k++}. 양도 안내만으로는 해지 요청을 대신할 수 없습니다.`);
  lines.push(`${k++}. 공제하려는 항목이 있으면 항목별 금액과 근거를 서면으로 알려 주십시오.`, '', FOOTER);
  doc.generated = true;
  doc.text = lines.join('\n');
  doc.requestKrw = paid.remainingKrw;
  if (paid.gotKrw > 0) doc.alreadyReceivedKrw = paid.gotKrw;
  return doc;
}

// 분쟁해결기준만 근거일 때: 확정 청구가 아닌 합의 제안 초안(같은 이름·같은 금액, 기한·미지급 판단 없음).
// 이미 받은 돈은 적기만 하고 제안액에서 빼지 않는다(별표 금액으로 부족 지급액을 만들지 않음, rules.md 요청할 근거).
function settlementProposal(b      , f       , n                        , rec          )      {
  const r = b.result         ;
  const conditional = r.annexApplicability === 'conditional_no_other_method';
  const label = AMOUNT_LABEL.annexReferenceKrw;
  if (typeof r.annexReferenceKrw !== 'number' || r.annexReferenceKrw < 1) {
    const reason = subWon(r.annexReferenceKrw, r.annexReferenceExact)
      ? `계산한 ${label}이 1원 미만(${typeof r.annexReferenceKrw === 'number' ? won(r.annexReferenceKrw) : exactText(r.annexReferenceExact)})이라 합의 제안서를 만들지 않았습니다.`
      : `${label}에 원 미만이 남아(${exactText(r.annexReferenceExact)}) 하나로 정하지 않았습니다. 원 단위 범위를 확인한 뒤 직접 정하세요.`;
    return { id: 'settlement_proposal', title: '합의 제안서', recipient: n.vendor, generated: false, reason };
  }
  const got = (rec.actualReceivedKrw ?? 0) + (rec.confirmedUnbilledCancellationKrw ?? 0);
  const lines = [
    ...head('합의 제안서'),
    `수신: ${n.vendor}`,
    `발신: ${n.consumer}`,
    `계약: ${n.item}${f.contractOn ? ` (계약일 ${f.contractOn})` : ''}`,
    '',
    `1. 소비자분쟁해결기준(공정위 고시 제2025-14호 별표 Ⅱ)에 따른 ${AMOUNT_LABEL.annexReferenceKrw}은 ${won(r.annexReferenceKrw)}입니다.`,
    `2. 이 금액을 기준으로 합의를 제안합니다. 이 기준은 합의·권고용이며 확정 청구액이 아닙니다${conditional ? '(이 분쟁의 해결방법을 달리 정한 약정이 없는 경우)' : ''}.`,
    '3. 다른 의견이 있으면 금액과 근거를 서면으로 알려 주십시오.',
    ...(got > 0 ? [`4. 지금까지 받은 금액: ${AMOUNT_LABEL.actualReceivedKrw} ${won(rec.actualReceivedKrw ?? 0)}${rec.confirmedUnbilledCancellationKrw ? `, ${AMOUNT_LABEL.confirmedUnbilledCancellationKrw} ${won(rec.confirmedUnbilledCancellationKrw)}` : ''}(제안액에서 빼는 계산은 하지 않았습니다).`] : []),
    '',
    FOOTER,
  ];
  return { id: 'settlement_proposal', title: '합의 제안서', recipient: n.vendor, generated: true, text: lines.join('\n') };
}

// 철회 통지서 3항에 결제업자 청구 정지·취소 요청(제18조 제3항)이 들어가는 결제 조치.
const STOP_ASKED_IN_ITEM3 = new Set(['request_stop_or_cancel', 'split_cancel_and_refund_processor']);

function onlineNotice(b      , o       , n                        , rows       , rec          , acc     )      {
  const r = b.result         ;
  const doc      = { id: 'vendor_notice_online', title: '청약철회 통지서', recipient: n.vendor, generated: false };
  const mismatch = r.returnFreight === 'seller';
  if (r.withdrawalDeadline || r.safeSendBy) {
    const row      = { item: '청약철회 서면 발송 마감(소비자)', dueOn: r.withdrawalDeadline ?? null, basis: mismatch ? '공급일부터 3개월과 불일치를 알 수 있었던 날부터 30일 중 이른 날' : '계약서면 수령일 또는 공급일부터 7일(마지막 날 포함)', clauses: [mismatch ? 'E4' : 'E1', 'T0'] };
    if (!r.withdrawalDeadline && r.safeSendBy) row.safeSendBy = r.safeSendBy;
    if (r.effectiveOn) row.doneOn = r.effectiveOn;
    rows.push(row);
  }
  if (typeof r.refundDueOn === 'string') rows.push({ item: '판매자 환급 기한', dueOn: r.refundDueOn, basis: '반품 수령일(실물) 또는 철회일부터 3영업일', clauses: ['E6', 'T0'] });
  const label = AMOUNT_LABEL.requestedRefundKrw;
  if (!(b.status === 'withdrawable' || b.status === 'part_only')) {
    doc.reason = `철회 통지서를 만들지 않았습니다(${STATUS_LABELS[b.status]}${r.reason ? `: ${r.reason}` : ''}).`;
    return doc;
  }
  if (typeof r.requestedRefundKrw !== 'number') {
    doc.reason = `${label}: ${undetermined(requestedWhy(b.status, r))}이라 철회 통지서를 만들지 않았습니다. 확인할 사실을 넣으면 다시 만듭니다.`;
    return doc;
  }
  const deadlineText = r.withdrawalDeadline ?? r.safeSendBy ?? null;
  if (subWon(r.requestedRefundKrw, null)) {
    doc.reason = `계산한 ${label}이 ${won(r.requestedRefundKrw)}(1원 미만)이라 환급 요청이 담긴 통지서를 만들지 않았습니다. 철회 의사만 알리려면 ${deadlineText ? `${deadlineText}까지 ` : ''}서면으로 보내세요.`;
    return doc;
  }
  const paid = paidState(r.requestedRefundKrw, rec);
  if (paid.state === 'review') {
    doc.reason = `입금·취소 기록이 서로 맞지 않아(원장: ${LEDGER_LABELS.review}) 이미 받은 돈과 통지서 금액을 정하지 않았습니다. 기록을 정리해 다시 넣으세요.`;
    return doc;
  }
  if (paid.state === 'paid') {
    doc.reason = `${label} ${won(r.requestedRefundKrw)}을 이미 모두 돌려받거나 취소받아(${paid.text}) 통지서를 만들지 않았습니다.`;
    return doc;
  }
  if (paid.state === 'unknown_total') need(acc, 'recovery_history_complete');
  const freight = r.returnFreight === 'seller' ? '판매자' : r.returnFreight === 'consumer' ? '소비자(실제 운임만)' : '반품 대상 아님';
  const anchor = r.returnFreight === 'not_applicable' ? '철회한 날' : '반품을 받은 날';
  const lines = [
    ...head('청약철회 통지서'),
    `수신: ${n.vendor}`,
    `발신: ${n.consumer}`,
    `상품: ${n.item} (${label} ${won(r.requestedRefundKrw)}${typeof r.cancellationRequestedKrw === 'number' && r.cancellationRequestedKrw > 0 ? `, 이 중 ${AMOUNT_LABEL.cancellationRequestedKrw} ${won(r.cancellationRequestedKrw)}` : ''})`,
    ...(paid.state === 'remaining'
      ? [`이미 받은 금액: ${paid.text} → 남은 요청액 ${won(paid.remainingKrw )}`]
      : paid.state === 'unknown_total'
        ? [`이미 받은 금액: ${paid.text} → 남은 금액은 입금 기록 전체를 확인한 뒤 정합니다`]
        : []),
    '',
    `1. 본인은 전자상거래법 제17조 제${mismatch ? 3 : 1}항에 따라 위 계약의 청약을 ${b.status === 'part_only' ? '아직 제공되지 않은 부분에 한해 ' : ''}철회합니다.`,
    mismatch
      ? `2. 받은 상품이 표시·광고 또는 계약 내용과 달라 공급일부터 3개월, 불일치를 알 수 있었던 날부터 30일 중 이른 기한(${r.withdrawalDeadline ?? r.safeSendBy ?? '확인 중'}) 안에 철회합니다.`
      : `2. 철회 기한은 ${r.withdrawalDeadline ?? (r.safeSendBy ? `${r.safeSendBy}(공휴일 확인 전 안전 발송일)` : '공급 전이라 아직 시작되지 않음')}입니다.`,
    r.paymentAction === 'request_stop_or_cancel'
      ? `3. 카드 등 결제 대금 ${won(r.cancellationRequestedKrw)}을 아직 정산받지 않았다면 결제업자에게 즉시 청구 정지·취소를 요청해 주십시오(전자상거래법 제18조 제3항).`
      : r.paymentAction === 'refund_processor_and_notify'
        ? `3. 정산받은 결제 대금 ${won(r.receivedPriceRefundKrw)}은 ${anchor}부터 3영업일 안에 결제업자에게 환급하고 그 사실을 알려 주십시오(전자상거래법 제18조 제2·3항).`
        : r.paymentAction === 'split_cancel_and_refund_processor'
          ? `3. 정산받은 ${won(r.receivedPriceRefundKrw)}은 ${anchor}부터 3영업일 안에 결제업자에게 환급하고, 승인만 된 ${won(r.cancellationRequestedKrw)}은 결제업자에게 즉시 청구 정지·취소를 요청해 주십시오(전자상거래법 제18조 제3항).`
          : `3. ${AMOUNT_LABEL.requestedRefundKrw}은 ${won(r.requestedRefundKrw)}입니다. 판매자는 ${anchor}부터 3영업일 안에 환급해야 하며, 늦으면 연 15% 지연배상이 붙습니다(전자상거래법 제18조).`,
    `4. 반품 비용 부담: ${freight}. 판매자는 철회를 이유로 위약금·손해배상을 청구할 수 없습니다.`,
    // 3항이 이미 청구 정지·취소를 근거 조문과 함께 요청했으면 같은 요청을 다시 적지 않는다.
    ...(STOP_ASKED_IN_ITEM3.has(r.paymentAction) ? [] : ['5. 카드로 결제했다면 결제업자에게 즉시 청구 정지·취소를 요청해 주십시오.']),
    '',
    FOOTER,
  ];
  doc.generated = true;
  doc.text = lines.join('\n');
  doc.requestKrw = paid.remainingKrw;
  if (paid.gotKrw > 0) doc.alreadyReceivedKrw = paid.gotKrw;
  return doc;
}

// 교습비 반환 요청서(학원·교습소·독서실 운영자에게), 평생교육시설은 학습비 반환 요청서. 법정 산식·요청액·기산일과 5일 말일을 적는다.
const ACADEMY_REASON                         = {
  learner_withdrawal: '위 교습과정의 수강을 포기했습니다',
  operator_unable: '귀 기관이 교습이나 학습장소를 제공할 수 없게 되었습니다',
  registration_revoked: '등록말소 등으로 귀 기관이 교습을 할 수 없게 되었습니다',
  teaching_suspended: '교습정지로 귀 기관이 교습을 할 수 없게 되었습니다',
  closure: '귀 기관의 폐원·폐지로 교습을 받을 수 없게 되었습니다',
  relocation: '귀 기관의 이전으로 계약한 교습을 받을 수 없게 되었습니다',
  statutory_isolation: '학원법 제5조의2에 따른 격리로 교습을 받을 수 없게 되었습니다',
};

function academyNotice(b      , a       , n                        , rows       , rec          , acc     )      {
  const r = b.result         ;
  // 평생교육시설은 평생교육법의 용어(학습비)와 조항(LE0·L7·LE6)만 쓴다.
  const lifelong = r.route === 'lifelong_education_act';
  const title = lifelong ? '학습비 반환 요청서' : '교습비 반환 요청서';
  const doc      = { id: 'academy_refund_request', title, recipient: n.vendor, generated: false };
  const dueRow = (item        , dueOn        )       => {
    rows.push({ item, dueOn, basis: '반환사유 발생일부터 달력일 5일(말일이 토요일·공휴일이면 다음 비휴일)', clauses: [lifelong ? 'LE6' : 'L6', 'T0'] });
  };
  // 유리한 약정액이 요청액이면 기한의 근거도 약정(L9)이다. 약정 지급일이 법정 기한보다 늦으면 두 날짜를 각각 싣는다.
  const contract = r.principalBasis === 'case_contract';
  const agreementRow = (dueOn        , basis        )       => {
    rows.push({ item: '학원 반환 약정의 지급일(효력이 확인된 사전 약정)', dueOn, basis, clauses: ['L9'] });
  };
  if (typeof r.refundDueOn === 'string') {
    if (contract) agreementRow(r.refundDueOn, r.statutoryRefundDueOn ? `약정액 전체의 기한(법정 반환기한 ${r.statutoryRefundDueOn}보다 늦지 않음)` : '약정액 전체의 기한(법정 반환액은 0원)');
    else dueRow(`${lifelong ? '평생교육시설 학습비' : '학원 교습비등'} 반환기한(운영자가 반환)`, r.refundDueOn);
  } else if (typeof r.statutoryRefundDueOn === 'string') {
    dueRow('학원 교습비등 법정 반환액의 반환기한(약정 차액의 지급일은 약정서 확인)', r.statutoryRefundDueOn);
    if (contract && typeof r.agreementDueOn === 'string') agreementRow(r.agreementDueOn, '약정서에 적힌 지급일(법정 반환기한보다 늦어 따로 표시)');
  } else if (contract && typeof r.agreementDueOn === 'string') {
    // 법정 기한을 못 정해도(사유일 미입력·달력 범위 밖) 확인된 약정 지급일은 따로 싣는다.
    agreementRow(r.agreementDueOn, `약정서에 적힌 지급일(법정 반환액의 반환기한은 ${a.reasonOn ? '휴일 달력' : '반환사유 발생일'} 확인 전이라 따로 표시)`);
  }
  const label = AMOUNT_LABEL.requestedRefundKrw;
  const amountKrw                = typeof r.requestedRefundKrw === 'number' ? r.requestedRefundKrw : null;
  if (amountKrw === null && (typeof r.annexReferenceKrw === 'number' || r.annexReferenceExact)) return settlementProposal(b, a, n, rec);
  if (b.status === 'alternate_route') {
    doc.reason = `같은 교육비를 온라인 청약철회로 청구하기로 해 ${title}를 따로 만들지 않았습니다. 청약철회 통지서를 쓰세요(L8).`;
    return doc;
  }
  const options = candidateOptions(r);
  if (amountKrw === null) {
    doc.reason = options
      ? `${label}: ${undetermined(requestedWhy(b.status, r))}. ${(r.need ?? []).includes('route_election') ? `${lifelong ? '평생교육법' : '학원법'} 반환 경로를 고를 때의 ` : ''}두 금액은 ${options.join(' 또는 ')}이며, 근거를 확인한 뒤 한 금액으로 요청하세요.`
      : subWon(null, r.refundExact)
        ? `계산한 ${label}이 1원 미만(${exactText(r.refundExact)})이라 요청서를 만들지 않았습니다.`
        : b.status === 'fractional'
          ? `${label}: ${undetermined(requestedWhy(b.status, r))}. 분수와 원 단위 범위를 확인한 뒤 직접 정하세요.`
          : `${label}: ${undetermined(requestedWhy(b.status, r))}이라 요청서를 만들지 않았습니다.`;
    return doc;
  }
  if (subWon(amountKrw, null)) {
    doc.reason = `계산한 ${label}이 ${won(amountKrw)}(1원 미만)이라 요청서를 만들지 않았습니다. 법정 반환기준상 이 ${lifelong ? '학습기간' : '교습기간'}에 돌려받을 금액이 남지 않습니다.`;
    return doc;
  }
  const paid = paidState(amountKrw, rec);
  if (paid.state === 'review') {
    doc.reason = `입금 기록이 서로 맞지 않아(원장: ${LEDGER_LABELS.review}) 이미 받은 돈과 요청서 금액을 정하지 않았습니다. 기록을 정리해 다시 넣으세요.`;
    return doc;
  }
  if (paid.state === 'paid') {
    doc.reason = `${label} ${won(amountKrw)}을 이미 모두 돌려받아(${paid.text}) 요청서를 만들지 않았습니다.`;
    return doc;
  }
  if (paid.state === 'unknown_total') need(acc, 'recovery_history_complete');
  const ask =
    paid.state === 'remaining'
      ? ` 이미 ${paid.text}을 받았으므로 남은 ${won(paid.remainingKrw )}의 반환을 요청합니다.`
      : paid.state === 'unknown_total'
        ? ` 이미 받은 ${paid.text}을 뺀 나머지의 반환을 요청합니다(입금 기록 전체를 확인하지 않아 남은 금액은 숫자로 적지 않았습니다).`
        : '';
  const base = ACADEMY_REASON[a.reason] ?? '반환 사유가 생겼습니다';
  // 평생교육시설에는 학원법 용어(교습과정·폐원) 대신 평생교육법 용어를 쓴다.
  const reason = lifelong ? base.replace('교습과정', '학습과정').replace('폐원·폐지', '폐쇄').replace(/교습/g, '수업') : base;
  const lines = [
    ...head(title),
    `수신: ${n.vendor}`,
    `발신: ${n.consumer}`,
    `과정: ${n.item}${a.contractStartOn ? ` (${lifelong ? '학습기간' : '교습기간'} ${a.contractStartOn}~${a.contractEndOn ?? ''})` : ''}`,
    '',
    `1. 본인은 ${reason}${a.reasonOn ? `(${a.reasonOn})` : ''}. ${lifelong ? '평생교육법 제28조 제4항과 같은 법 시행령 제23조·별표 3에 따라 학습비의' : '학원법 제18조와 같은 법 시행령 제18조·별표 4에 따라 교습비등의'} 반환을 요청합니다.`,
    `2. ${label}은 ${won(amountKrw)}입니다.${ask}`,
    `   계산: ${[componentLine(b), r.calculationBasis].filter(Boolean).join('; ')}`,
    `   근거: ${locators(b, ['L1', 'L2', 'L3', 'L4', 'L5', 'L7', 'LE0', 'LE7S', 'L9'])}`,
  ];
  let k = 3;
  if (typeof r.refundDueOn === 'string' && contract) lines.push(`${k++}. 반환기한은 약정서에 적힌 지급일인 ${r.refundDueOn}입니다(${r.statutoryRefundDueOn ? `법정 반환기한 ${r.statutoryRefundDueOn}보다 늦지 않음` : '법정 반환액은 0원'}).`);
  else if (typeof r.refundDueOn === 'string') lines.push(`${k++}. 반환기한은 반환사유 발생일부터 5일인 ${r.refundDueOn}입니다(말일이 토요일·공휴일이면 다음 비휴일).`);
  else if (typeof r.statutoryRefundDueOn === 'string') lines.push(`${k++}. 법정 반환액 ${won(r.statutoryRefundKrw)}의 반환기한은 반환사유 발생일부터 5일인 ${r.statutoryRefundDueOn}입니다. 약정으로 더 받는 ${won(amountKrw - r.statutoryRefundKrw)}의 지급일은 ${typeof r.agreementDueOn === 'string' ? `약정서에 적힌 ${r.agreementDueOn}입니다` : '약정서에 따릅니다'}.`);
  else if (contract && typeof r.agreementDueOn === 'string') lines.push(`${k++}. 약정으로 더 받는 ${won(amountKrw - r.statutoryRefundKrw)}의 지급일은 약정서에 적힌 ${r.agreementDueOn}입니다. 법정 반환액 ${won(r.statutoryRefundKrw)}의 반환기한(반환사유 발생일부터 5일)은 ${a.reasonOn ? '휴일 달력을 확인해야' : '반환사유 발생일을 확인해야'} 정해집니다.`);
  if (typeof r.excludedSeparateSaleKrw === 'number' && r.excludedSeparateSaleKrw > 0) lines.push(`${k++}. 따로 산 교재 ${won(r.excludedSeparateSaleKrw)}은 이 요청에 넣지 않았습니다(판매자와 별도로 확인).`);
  lines.push(`${k++}. 법정 반환기준 밖의 위약금·등록비·교재 정가 등은 공제하지 마십시오. 공제하려는 항목이 있으면 항목별 금액과 근거를 서면으로 알려 주십시오.`, '', FOOTER);
  doc.generated = true;
  doc.text = lines.join('\n');
  doc.requestKrw = paid.remainingKrw;
  if (paid.gotKrw > 0) doc.alreadyReceivedKrw = paid.gotKrw;
  return doc;
}

function cardNotice(b      , h       , n                        , rows       )      {
  const r = b.result         ;
  const direct = h.channel === 'direct';
  const recipient = direct ? n.vendor : n.cardIssuer;
  const doc      = { id: 'card_defense_notice', title: '할부 항변(지급거절) 통지서', recipient, generated: false };
  // 수신인별 회신 기한을 따로 싣는다(가맹점 5영업일, 카드사 7영업일). 한쪽의 결과를 다른 쪽에 옮기지 않는다.
  if (typeof r.merchantRefusalNoticeDueOn === 'string') rows.push({ item: `${direct ? '사업자' : '가맹점'} 불수용 서면 통지 기한${r.merchantReplyState ? ` (현재: ${r.merchantReplyState})` : ''}`, dueOn: r.merchantRefusalNoticeDueOn, basis: '가맹점이 서면을 받은 날 다음 영업일부터 5영업일', clauses: ['H5', 'T0'] });
  if (typeof r.creditorRefusalNoticeDueOn === 'string') rows.push({ item: `카드사 불수용 서면 통지 기한${r.creditorReplyState ? ` (현재: ${r.creditorReplyState})` : ''}`, dueOn: r.creditorRefusalNoticeDueOn, basis: '카드사가 통지를 받은 날 다음 영업일부터 7영업일', clauses: ['H5', 'T0'] });
  if (b.status === 'notice_needed') rows.push({ item: `${direct ? '사업자' : '카드사'}에 지급거절 통지(수령 증빙 확보)`, dueOn: null, basis: '상한은 거절 당시 남은 할부금 기준이라 다음 결제일 전에 통지해야 줄지 않음', clauses: ['H4'] });
  if (!(b.status === 'notice_needed' || b.status === 'notified') || !(r.defenseCeilingKrw > 0) || !r.ground) {
    doc.reason = `항변 통지서를 만들지 않았습니다(${STATUS_LABELS[b.status]}${r.reason ? `: ${r.reason}` : ''}).`;
    return doc;
  }
  const remaining = Array.isArray(h.unpaidInstallmentsKrw) ? h.unpaidInstallmentsKrw.length : 0;
  const lines = [
    ...head('할부 항변(지급거절) 통지서'),
    `수신: ${recipient}${direct ? '(할부 사업자)' : '(신용제공자)'}`,
    `발신: ${n.consumer}`,
    '',
    `1. 본인이 ${direct ? '귀사' : n.vendor}와 맺은 ${n.item} 할부계약(할부가격 ${won(r.installmentPriceKrw)}, ${h.payments}회)에 관하여 할부거래법 제16조 제1항 제${r.groundItem}호 사유(${GROUND_LABELS[r.ground]})가 있어 남은 할부금의 지급을 거절합니다.`,
    `2. 거절 대상은 지급을 거절하는 때 아직 지급하지 않은 할부금 ${remaining}회분, 합계 ${won(r.defenseCeilingKrw)}입니다.`,
    '3. 이 통지는 이미 낸 할부금의 현금 환급 요청이 아닙니다.',
    `4. 이 서면을 받은 날부터 ${direct ? 5 : 7}영업일 안에 받아들일 수 없는 사유를 서면으로 알려 주지 않으면 지급거절을 받아들인 것으로 봅니다(같은 법 제16조 제5·6항).`,
    '5. 적법한 지급거절로 분쟁 중인 동안 이를 이유로 연체 등 불이익을 주지 마십시오(같은 조 제7항).',
    '',
    FOOTER,
  ];
  doc.generated = true;
  doc.text = lines.join('\n');
  return doc;
}

// 사실표의 소비자원 경로 줄은 금액 상태와 섞이지 않게 따로 쓴다.
const ONLINE_FILING                         = {
  consult_first: '1372 상담 먼저',
  guidance_required: '상담에서 피해구제 절차 안내를 받아야 함',
  within_guided_window: '안내받은 신청 기간 안',
  outside_online_window: '안내받은 온라인 신청 기간이 지남',
  verify_window: '안내받은 신청 기간 안인지 확인 필요',
  excluded: '제외 사유 확인',
};
const KCA_STATE                         = {
  review: '확인할 사실이 남음',
  consult_first: '1372 상담 먼저',
  supplement: '자료 보완 후 진행',
  assessable: '피해구제 신청 가능',
};

function kcaSheet(kca      , b                                                                            , input       , n                        , rows       , acc     , rec          )      {
  const doc      = { id: 'kca_fact_sheet', title: '1372 상담·피해구제용 사실표', recipient: '1372 소비자상담센터 / 한국소비자원', generated: false };
  const k = kca.result         ;
  if (kca.status === 'excluded') {
    doc.reason = `피해구제 제외 사유가 확인되어 신청용 사실표를 만들지 않았습니다: ${(k.reasons            ).map((x) => KCA_REASON_LABELS[x]).join(', ')}.`;
    return doc;
  }
  rows.push({ item: '1372 소비자상담 신청', dueOn: null, basis: '업체가 거절·무응답이거나 기한이 지나면 먼저 상담(피해구제 전 단계)', clauses: ['K0'] });
  const f        = input.fitness ?? {};
  const o        = input.online ?? {};
  const fr = (b.fit?.result ?? {})         ;
  const or_ = (b.onl?.result ?? {})         ;
  const cr = (b.crd?.result ?? {})         ;
  const ac        = input.academy ?? {};
  const ar = (b.acd?.result ?? {})         ;
  const disputes           = [];
  if (b.fit) disputes.push(`체육시설·계속거래 중도해지 환급(${STATUS_LABELS[b.fit.status]})`);
  if (b.onl) disputes.push(`온라인 구매 청약철회(${STATUS_LABELS[b.onl.status]})`);
  if (b.acd) disputes.push(`${ar.route === 'lifelong_education_act' ? '평생교육시설 학습비 반환' : '학원·평생교육시설 교습비 반환'}(${STATUS_LABELS[b.acd.status]})`);
  if (b.crd) disputes.push(`할부 항변(${STATUS_LABELS[b.crd.status]})`);
  // 금액이 없을 때는 결과 요약·서류와 같은 문구(금액을 확정하지 않음 + 이유)를 쓴다. 0원은 0원으로 적는다.
  const asks           = [];
  if (b.fit) {
    asks.push(`${AMOUNT_LABEL.requestedRefundKrw} ${wonOr(fr.requestedRefundKrw, requestedWhy(b.fit.status, fr))}`);
    if (typeof fr.annexReferenceKrw === 'number') asks.push(`${AMOUNT_LABEL.annexReferenceKrw} ${won(fr.annexReferenceKrw)}(합의 제안, 청구액 아님)`);
    else if (typeof fr.annexIfConsumerKrw === 'number' || typeof fr.annexIfProviderKrw === 'number')
      asks.push(`${AMOUNT_LABEL.annexReferenceKrw} 소비자 사정 ${wonOr(fr.annexIfConsumerKrw, '원 미만 범위')} / 사업자 사정 ${wonOr(fr.annexIfProviderKrw, '원 미만 범위')}(합의 제안, 청구액 아님)`);
    if (typeof fr.reportedCaseAmountKrw === 'number') asks.push(`공개 사례 금액 ${won(fr.reportedCaseAmountKrw)}(다른 사건 결과)`);
  }
  if (typeof fr.depositRefundKrw === 'number') asks.push(`별도로 돌려받을 보증금 ${won(fr.depositRefundKrw)}`);
  if (b.onl) asks.push(`${AMOUNT_LABEL.requestedRefundKrw} ${wonOr(or_.requestedRefundKrw, requestedWhy(b.onl.status, or_))}${typeof or_.cancellationRequestedKrw === 'number' && or_.cancellationRequestedKrw > 0 ? `(이 중 ${AMOUNT_LABEL.cancellationRequestedKrw} ${won(or_.cancellationRequestedKrw)})` : ''}`);
  if (b.acd) {
    asks.push(`${AMOUNT_LABEL.requestedRefundKrw} ${wonOr(ar.requestedRefundKrw, requestedWhy(b.acd.status, ar))}`);
    const options = candidateOptions(ar);
    if (options) asks.push(`${ar.boundaryOptionsKrw || ar.boundaryOptionsExact ? '경계 해석에 따른' : '산식에 따라 갈리는'} 두 금액 ${options.join(' / ')}(하나로 정하지 않음)`);
    if (ar.principalBasis === 'case_contract') asks.push(`법정 반환액 ${won(ar.statutoryRefundKrw)}(유리한 약정액과 비교, 더하지 않음)`);
    if (typeof ar.annexReferenceKrw === 'number') asks.push(`${AMOUNT_LABEL.annexReferenceKrw} ${won(ar.annexReferenceKrw)}(합의 제안, 청구액 아님)`);
  }
  if (b.crd) asks.push(`${AMOUNT_LABEL.defenseCeilingKrw} ${wonOr(cr.defenseCeilingKrw, '할부 항변 요건 확인 필요')}(현금 환급 아님, 위 금액과 더하지 않음)`);
  const main = typeof fr.requestedRefundKrw === 'number' ? fr.requestedRefundKrw : typeof or_.requestedRefundKrw === 'number' ? or_.requestedRefundKrw : typeof ar.requestedRefundKrw === 'number' ? ar.requestedRefundKrw : null;
  const rest = main !== null && rec.recoveryEvidence === 'complete' ? Math.max(0, main - (rec.actualReceivedKrw ?? 0) - (rec.confirmedUnbilledCancellationKrw ?? 0)) : null;
  const docsNeeded = ['계약서·약관', '영수증·결제 내역', '업체와 주고받은 메시지·통지서와 발송 증빙'];
  if (b.fit) docsNeeded.push('출석·예약·이용 기록');
  if (b.onl) docsNeeded.push('주문 확인·배송 조회·반품 송장과 판매자 수령 기록');
  if (b.acd) docsNeeded.push(ar.route === 'lifelong_education_act' ? '수강 계약서·수업 시간표·영수증과 수강·출석 기록, 포기 통지 또는 폐쇄·운영 중단 자료' : '수강 계약서·교습 시간표·영수증과 수강·출석 기록, 포기 통지 또는 폐원·격리 자료');
  if (b.crd) docsNeeded.push('매출전표·할부 명세·카드사 통지 수령 기록');
  const lines = [
    ...head('1372 상담·피해구제 신청용 사실표'),
    `- 소비자: ${n.consumer}`,
    `- 사업자: ${n.vendor}`,
    `- 품목·계약: ${n.item}`,
    `- 계약일: ${f.contractOn ?? o.contractOn ?? '미기재'}`,
    `- 결제액: ${typeof f.paidKrw === 'number' ? won(f.paidKrw) : typeof o.priceKrw === 'number' ? won(o.priceKrw) : typeof ac.paidKrw === 'number' ? won(ac.paidKrw) : '미기재'}`,
    `- 분쟁 요지: ${disputes.join('; ') || '미기재'}`,
    `- 요청 사항: ${asks.join('; ') || '미기재'}`,
    `- 준비 서류: ${docsNeeded.join(', ')}`,
    `- ${AMOUNT_LABEL.actualReceivedKrw}: ${wonOrUnverified(rec.actualReceivedKrw)} / ${AMOUNT_LABEL.confirmedUnbilledCancellationKrw}: ${wonOrUnverified(rec.confirmedUnbilledCancellationKrw)} (원장: ${LEDGER_LABELS[rec.recoveryEvidence]})`,
    ...(rest !== null ? [`- 남은 요청액: ${won(rest)}(원장 전체 확인 기준)`] : []),
    `- 피해구제 신청 요건(요청 금액과 별개): ${KCA_STATE[kca.status] ?? STATUS_LABELS[kca.status]}${kca.acc.need.length ? ` (확인할 것: ${kca.acc.need.map((c) => NEED_LABELS[c]).join('; ')})` : ''}`,
    `- 공식 경로: 1372 소비자상담(국번 없이 1372, 통화료 발신자 부담, 인터넷 상담 ${RULES.links.ccn1372.url}) → 상담 후 미해결이면 한국소비자원 피해구제(${RULES.links.kcaReliefForms.url})`,
    `- 온라인 피해구제 신청: 상담에서 피해구제 절차를 안내받은 사건이 대상(접수방법 ${RULES.links.kcaOnlineFiling.url}). 현재 판단: ${ONLINE_FILING[(kca.result         ).onlineApplication] ?? (kca.result         ).onlineApplication}`,
    `- 대기제 공지: ${RULES.rules.K0.parameters.temporaryQueue.since}부터 일시적으로 신청서를 등록한 뒤 순차 접수·연락(${RULES.rules.K0.parameters.temporaryQueue.lastVerifiedOn} 확인, ${RULES.links.kcaQueueNotice.url}). 등록은 기관 접수 확인이 아닙니다.`,
    '- 상태 구분: 상담 신청, 피해구제 접수, 사업자 합의, 조정결정, 실제 입금은 각각 다른 단계입니다.',
    '',
    FOOTER,
  ];
  if (kca.status === 'review') note(acc, '피해구제 신청 가능 여부가 확인되지 않아 사실표를 상담용으로 만들었습니다(K0).');
  doc.generated = true;
  doc.text = lines.join('\n');
  return doc;
}
return { computeActionPack };
})();
// ---- src/triage.ts
const __m_src_triage = (() => {
// triage_case: 품목·구매 경로·결제 방식으로 계산 트랙을 정하고, 빠진 사실과 안전 멈춤을 알려 준다. 금액은 내지 않는다.
const { computeAcademy } = __m_src_academy;
const { computeCard } = __m_src_card;
const { computeFitness } = __m_src_fitness;
const { computeKca } = __m_src_kca;
const { computeOnline } = __m_src_online;
                                             
const { clause, newAcc, note, stop } = __m_src_output;
const { RULES } = __m_src_rules;
const { needLabels } = __m_src_text;

                                 
                                                                      

const FITNESS_PROVIDER                         = {
  gym: 'fitness_facility',
  facility_pt: 'facility_pt',
  yoga: 'yoga',
  pilates: 'pilates',
  independent_trainer: 'independent_trainer',
};
const ONLINE_GOODS                         = { online_goods: 'physical', online_digital: 'digital', online_service: 'service' };
const OUT_OF_SCOPE                                                        = {
  airline: { name: '항공권', questions: ['구입처(항공사·여행사)와 운임 규정', '결항·지연·취소 사유와 통보 시점', '환불 요청일과 업체 회신'] },
  telecom: { name: '통신 서비스', questions: ['약정 기간과 위약금 고지 내용', '결합상품 여부', '해지 요청일과 처리 내역'] },
  travel: { name: '여행 상품', questions: ['계약 일정과 취소 통보일', '여행사 약관의 취소 수수료', '결제 금액과 결제 수단'] },
  other: { name: '이 품목', questions: ['계약서·약관의 해지·환불 조항', '결제 금액·결제일·결제 수단', '업체에 요청한 날과 회신 내용'] },
};
const INSTALLMENT_CHANNEL                         = { card_installment: 'credit_card', other_installment: 'other_indirect', direct_installment: 'direct' };
const TOOLS                        = {
  fitness: 'calc_fitness_refund',
  online: 'check_online_withdrawal',
  installment: 'check_card_defense',
  kca: 'build_action_pack',
  academy: 'calc_academy_refund',
};
// 교육비 트랙의 공급자 유형별 설명(L0). 자동 계산하지 않는 유형은 트랙 대신 안전 멈춤으로 안내한다.
const ACADEMY_WHY                         = {
  registered_academy: '등록 학원 교습비 반환(학원법 시행령 별표 4)',
  reported_teaching_center: '신고 교습소 교습비 반환(학원법 시행령 별표 4)',
  registered_reading_room: '등록 독서실 이용료 반환(학원법 시행령 별표 4, 게시 1일 요금)',
  registered_lifelong_facility: '평생교육시설 학습비 반환(평생교육법 시행령 별표 3)',
};

// runtime.requiredChecks의 확인 항목을 입력 필드와 짝지은 표.
const CHECKS                                                                     = {
  fitness: {
    legal_route: { label: '계약 상대와 분쟁 유형(체육시설 기준·계속거래 경로)', fields: ['provider', 'issue'] },
    ordinary_or_legal_membership: { label: '일반이용자 회원권인지(법정 회원제 아님)', fields: ['eligibleGeneralUser'] },
    consider_online_withdrawal_if_distance: { label: '온라인으로 샀다면 청약철회 먼저 확인', fields: [] },
    actual_payment: { label: '실제 결제액(보증금 제외)', fields: ['paidKrw'] },
    contract_unit: { label: '계약 단위와 총일수·총횟수', fields: ['unit', 'totalUnits', 'periodEndOn'] },
    usage_evidence: { label: '이용 기록(경과일수·이용횟수)', fields: ['usedUnits', 'usageEvidence', 'claimedUsed', 'terminatedReceivedOn'] },
    hold_or_bonus_if_relevant: { label: '휴회·증정기간(해당할 때)', fields: ['bonus', 'freezeStartOn', 'freezeEndOn'] },
    proof_of_termination_or_intended_notice: { label: '해지 통지와 도달 증빙', fields: ['terminationReceived', 'terminatedSentOn', 'terminatedReceivedOn'] },
    applicable_issue_specific_route_and_which_total_is_proved: { label: '적용 경로(체육시설법 반환기준·계속거래 약정)와 입증된 금액 기준(결제액·총계약대금·위약금)', fields: ['separateRefundTerms', 'refundTermsValidity', 'personalReasonPreventsUse', 'operatorCannotContinue', 'agreedKrw', 'agreedPenaltyKrw'] },
  },
  installment: {
    contract_parties: { label: '할부 유형과 구매대금 신용 약정', fields: ['channel', 'buyerSellerCreditorAgreement', 'creditArrangementEvidence'] },
    '2_months': { label: '할부 기간 2개월 이상', fields: ['termMonths'] },
    '3_payments': { label: '3회 이상 분할', fields: ['payments'] },
    supply_before_full_payment: { label: '완납 전 공급 약정', fields: ['supplyBeforeFull'] },
    covered_goods: { label: '적용 제외 품목 아님', fields: ['scopeExclusion'] },
    proved_ground: { label: '항변 사유 자료', fields: ['ground'] },
    unpaid_ledger: { label: '남은 할부금 명세', fields: ['unpaidInstallmentsKrw'] },
    notice_recipient_and_proof: { label: '통지 수신인과 발송 증빙', fields: ['notice', 'recipient', 'sentOn'] },
    merchant_and_creditor_receipts_and_response_evidence_separately: { label: '가맹점·카드사 각각의 수령일과 회신 증빙', fields: ['merchantReceivedOn', 'creditorReceivedOn', 'merchantResponseEvidence', 'creditorResponseEvidence'] },
  },
  online: {
    covered_distance_contract: { label: '국내 사업자와의 온라인 계약', fields: ['distanceB2C'] },
    ground: { label: '철회 사유', fields: ['reason'] },
    document_supply_or_alternative_anchor: { label: '서면 수령일·공급일(또는 주소·방해 기산일)', fields: ['documentOn', 'suppliedOn', 'supplyStatus', 'addressKnownOn', 'obstructionEndedOn'] },
    applicable_restrictions_and_safeguards: { label: '제한 사유와 판매자의 표시·시험 사용 조치', fields: ['exception'] },
    written_notice_or_evidence_of_other_notice: { label: '서면 발송 또는 다른 통지 증빙', fields: ['noticeMode', 'sentOn'] },
    return_received_if_physical: { label: '판매자 반품 수령일(실물)', fields: ['returnReceivedOn'] },
    supply_at_notice_time: { label: '철회 통지 당시 배송 여부', fields: ['supplyStatus', 'suppliedOn'] },
    payment_and_settlement_channel_if_material: { label: '결제수단과 판매자 정산 여부', fields: ['paymentMethod', 'sellerReceivedSettlement'] },
    separate_vendor_cost_claim_and_any_settlement: { label: '업체의 일부 소비 비용 청구와 상계 합의', fields: ['partialCostClaimed', 'partialCostSettlementConfirmed'] },
  },
  academy: {
    institution_course_and_jurisdiction: { label: '계약 상대의 등록·신고 유형과 해당 과정(학원·교습소·독서실·평생교육시설)', fields: ['institution', 'providerEvidence', 'domestic'] },
    claimant_role_authority: { label: '신청인이 학습자 본인인지, 대리인이면 권한·동의', fields: ['requester', 'authorityEvidence'] },
    applicable_independent_ground_and_effective_notice: { label: '반환 사유(수강 포기 전달·폐원·교습 불능·격리)와 그 날짜', fields: ['reason', 'reasonEvidence', 'noticeEvidence', 'serviceUnavailable', 'formalIsolation', 'reasonOn'] },
    tuition_vs_separate_goods: { label: '교습비와 별도 매매 교재·기타경비 구분', fields: ['feeEvidence', 'feeLines'] },
    paid_period_and_current_month: { label: '실제 낸 금액, 교습기간(한 달 이내·여러 달)과 월별 납부액', fields: ['paidKrw', 'period', 'billingMonths', 'contractStartOn', 'contractEndOn', 'currentMonthStartOn', 'favorableAgreement'] },
    eligible_schedule_or_actual_study_and_download_values: { label: '시간표상 총·경과 교습시간(회차), 원격 수강·저장 기록, 독서실 게시 1일 요금', fields: ['totalMinutes', 'elapsedMinutes', 'totalSessions', 'elapsedScheduledSessions', 'sessionMinutes', 'remainingSessions', 'actualStudyValueKrw', 'streamedUnits', 'downloadedUnits', 'openedUnits', 'contentStructure', 'postedDailyKrw', 'elapsedCoveredDays', 'totalClassDays', 'refundRequestedOn'] },
    calendar_5_days: { label: '반환사유 발생일(달력일 5일 기한)', fields: ['reasonOn'] },
    payment_execution_evidence: { label: '반환금 지급·미지급 원장 확인', fields: ['paymentState', 'performedOn'] },
    compare_online_and_separate_installment_defense: { label: '온라인 구매면 청약철회와의 경로 선택, 카드 할부면 항변 상한(더하지 않음)', fields: ['onlineGroundAssessed', 'chosenRoute', 'certifiedPaidScope'] },
  },
  kca: {
    relationship: { label: '소비자-사업자 거래', fields: ['relation'] },
    unresolved_consultation: { label: '1372 상담과 미해결 여부', fields: ['consulted'] },
    merchant_contact_or_location: { label: '업체 연락·소재', fields: ['contactable', 'locatable'] },
    claim_evidence: { label: '입증자료', fields: ['evidence'] },
    government_supply: { label: '국가·지자체 공급 여부', fields: ['governmentSupplied'] },
    other_ADR: { label: '다른 조정기구 신청 여부', fields: ['otherADR'] },
    court: { label: '소송 진행 여부', fields: ['lawsuitPending'] },
  },
};

function checklist(track       , facts       , purchaseChannel        ) {
  const order           = RULES.runtime.requiredChecks[track];
  return order.map((check) => {
    const c = CHECKS[track][check];
    const provided = check === 'consider_online_withdrawal_if_distance' ? purchaseChannel !== 'unknown' : c.fields.some((k) => facts[k] != null);
    return { check, label: c.label, provided };
  });
}

function computeTriage(req       , ctx     )       {
  const acc = newAcc();
  const category         = req.category;
  const purchaseChannel         = req.purchaseChannel ?? 'unknown';
  const payment         = req.payment ?? 'unknown';
  const input        = req.input ?? {};
  const tracks                            = [];
  let status = 'routed';
  const r                          = { category, purchaseChannel, payment };

  const addTrack = (track       , why        , facts       , preview             )       => {
    tracks.push({
      track,
      tool: TOOLS[track],
      why,
      checklist: checklist(track, facts, purchaseChannel),
      nextNeed: preview ? preview.acc.need : [],
      previewStatus: preview ? preview.status : null,
    });
  };

  if (OUT_OF_SCOPE[category]) {
    const o = OUT_OF_SCOPE[category];
    status = 'stop';
    stop(acc, 'out_of_scope_item', `${o.name} 분쟁은 품목별 별도 기준이 있어 이 에이전트가 금액을 계산하지 않습니다. 공식 기준과 1372 상담을 이용하세요.`);
    r.questions = o.questions;
    r.officialLinks = [RULES.links.itemStandards, RULES.links.ccn1372, RULES.links.kcaReliefForms];
  } else if (FITNESS_PROVIDER[category]) {
    const facts = { provider: FITNESS_PROVIDER[category], ...(input.fitness ?? {}) };
    clause(acc, 'F0');
    if (category === 'yoga' || category === 'pilates') {
      clause(acc, 'C1');
      note(acc, '요가·필라테스는 체육시설업이 아니라 계속거래 경로(방문판매법 제31·32조)로 계산합니다(F0).');
    }
    if (purchaseChannel === 'online') {
      clause(acc, 'P0');
      note(acc, '온라인으로 산 이용권은 법정 청약철회가 성립하는지 먼저 확인하고, 성립하면 계속거래 위약금을 얹지 않습니다(P0).');
      const of = { goodsType: 'service', ...(input.online ?? {}) };
      addTrack('online', '온라인 구매라 청약철회(전자상거래법 제17조)를 먼저 확인', of, computeOnline(of, ctx));
    }
    addTrack('fitness', '체육시설 이용권·PT 또는 요가·필라테스 중도해지 환급액', facts, computeFitness(facts, ctx));
  } else if (category === 'academy') {
    const facts        = input.academy ?? {};
    const preview = computeAcademy(facts, ctx);
    // 확인된 평생교육시설은 학원법 분류 조항(L0) 대신 평생교육법의 LE0을 인용하고 안내 문구도 평생교육법 용어로 쓴다.
    const lifelong = (preview.result         ).route === 'lifelong_education_act';
    clause(acc, lifelong ? 'LE0' : 'L0');
    if (preview.status === 'out_of_scope') {
      status = 'stop';
      for (const s of preview.acc.stops) stop(acc, s.code, s.message);
      r.nextTrack = (preview.result         ).nextTrack;
      r.officialLinks = [RULES.links.academyRefundTable, RULES.links.ccn1372, RULES.links.kcaReliefForms];
    } else {
      if (purchaseChannel === 'online') {
        clause(acc, 'L8');
        note(acc, `온라인으로 결제한 수강권은 ${lifelong ? '평생교육시설' : '학원'}이라는 이유만으로 빼지 않고 청약철회 요건을 따로 확인하며, 같은 교육비는 ${lifelong ? '평생교육법 학습비 반환' : '학원법 반환'}과 청약철회 중 한 경로에만 담습니다(L8).`);
        const of = { goodsType: 'service', ...(input.online ?? {}) };
        addTrack('online', '온라인 결제 수강권이라 청약철회(전자상거래법 제17조)도 확인', of, computeOnline(of, ctx));
      }
      addTrack('academy', ACADEMY_WHY[facts.institution] ?? '학원·교습소·독서실·평생교육시설 교습비 반환(계약 상대의 등록 유형 확인 필요)', facts, preview);
    }
  } else if (ONLINE_GOODS[category]) {
    const facts = { goodsType: ONLINE_GOODS[category], ...(input.online ?? {}) };
    addTrack('online', '온라인 구매 청약철회 가능 여부·기한·환급액', facts, computeOnline(facts, ctx));
  }

  if (INSTALLMENT_CHANNEL[payment]) {
    const facts = { channel: INSTALLMENT_CHANNEL[payment], ...(input.installment ?? {}) };
    addTrack('installment', '할부 결제라 남은 할부금 지급거절(할부거래법 제16조) 확인', facts, computeCard(facts, ctx));
  } else if (payment === 'card_lump_sum') {
    clause(acc, 'H1');
    note(acc, '일시불 결제(뒤에 카드사에서 분할로 바꾼 경우 포함)는 할부 항변 대상이 아닙니다(H1).');
  } else if (payment === 'cash_or_transfer') {
    note(acc, '현금·계좌이체 결제는 카드 할부 항변 경로가 없습니다. 업체 환급 청구와 1372 상담 경로를 씁니다.');
  }

  const kcaFacts        = input.kca ?? {};
  const kca = computeKca(kcaFacts, ctx);
  clause(acc, 'K0');
  if (input.kca) r.kca = kca.result;
  if (kca.status === 'excluded') {
    stop(acc, 'kca_pack_blocked', '피해구제 제외 사유가 확인되어 1372·피해구제 신청 서류를 접수 가능한 것처럼 만들지 않습니다.');
    if (kca.result.reasons && (kca.result.reasons            ).includes('unreachable_or_unlocatable_due_to_insolvency_closure_etc')) {
      if (INSTALLMENT_CHANNEL[payment]) clause(acc, 'H4');
      note(
        acc,
        INSTALLMENT_CHANNEL[payment]
          ? '업체가 폐업·연락 두절이어도 카드 할부라면 남은 할부금 지급거절(현금 환급 아님)은 따로 확인할 수 있습니다(H4·K0).'
          : '업체가 폐업·연락 두절이고 할부 결제가 아니면 회수 수단이 제한됩니다. 1372 상담으로 다른 경로를 확인하세요(K0).',
      );
    }
  }
  addTrack('kca', '1372 상담·한국소비자원 피해구제 경로와 서류 묶음', kcaFacts, kca);
  r.tracks = tracks;
  r.nextTools = tracks.map((t) => t.tool);
  const result = { status, ...r };
  const stops = acc.stops.map((s) => s.message).join(' ');
  const summary =
    status === 'stop'
      ? stops
      : `트랙: ${tracks.map((t) => `${t.track}(${t.tool})`).join(', ')}.${stops ? ` 멈춤: ${stops}` : ''} 다음에 확인할 사실: ${firstNeeds(tracks, needLabels(acc.clauses.has('LE0')))}.`;
  return { status, result, acc, summary };
}

function firstNeeds(tracks                           , labels                        )         {
  const codes           = [];
  for (const t of tracks) for (const c of t.nextNeed            ) if (!codes.includes(c)) codes.push(c);
  return codes.length ? codes.map((c) => labels[c]).join('; ') : '없음';
}
return { computeTriage };
})();
// ---- src/validate.ts
const __m_src_validate = (() => {
// rules.schema.json이 쓰는 JSON Schema 2020-12 부분집합만 검사하는 최소 검증기(외부 패키지 없음).
const { isValidDate } = __m_src_dates;

                                                      

                                  

function typeOf(v         )         {
  if (v === null) return 'null';
  if (Array.isArray(v)) return 'array';
  if (typeof v === 'number') return Number.isInteger(v) ? 'integer' : 'number';
  return typeof v;
}

function typeMatches(t        , v         )          {
  const actual = typeOf(v);
  if (t === 'number') return actual === 'number' || actual === 'integer';
  return actual === t;
}

function resolve(ref        , root        )         {
  if (!ref.startsWith('#/')) throw new Error(`지원하지 않는 $ref: ${ref}`);
  let node      = root;
  for (const key of ref.slice(2).split('/')) node = node?.[key];
  if (!node) throw new Error(`$ref 대상 없음: ${ref}`);
  return node;
}

const ok = (schema        , v         , root        )          => validate(schema, v, root).length === 0;

function validate(schema        , v         , root        , path = '$')          {
  const out          = [];
  if (schema.$ref) out.push(...validate(resolve(schema.$ref, root), v, root, path));
  if (schema.allOf) for (const s of schema.allOf) out.push(...validate(s, v, root, path));
  if (schema.anyOf && !schema.anyOf.some((s        ) => ok(s, v, root))) {
    out.push({ path, message: '허용된 형식 중 어느 것과도 맞지 않음' });
  }
  if (schema.oneOf && schema.oneOf.filter((s        ) => ok(s, v, root)).length !== 1) {
    out.push({ path, message: '허용된 형식 중 정확히 하나와 맞아야 함' });
  }
  if (schema.not && ok(schema.not, v, root)) out.push({ path, message: '허용되지 않는 형식(실제 사건 입력에 쓸 수 없는 필드 포함)' });
  if (schema.if) {
    if (ok(schema.if, v, root)) {
      if (schema.then) out.push(...validate(schema.then, v, root, path));
    } else if (schema.else) out.push(...validate(schema.else, v, root, path));
  }
  if ('const' in schema && JSON.stringify(schema.const) !== JSON.stringify(v)) {
    out.push({ path, message: `값은 ${JSON.stringify(schema.const)}이어야 함` });
  }
  if (schema.enum && !schema.enum.some((e         ) => JSON.stringify(e) === JSON.stringify(v))) {
    out.push({ path, message: `허용 값: ${schema.enum.map((e         ) => JSON.stringify(e)).join(', ')}` });
  }
  if (schema.type) {
    const types           = Array.isArray(schema.type) ? schema.type : [schema.type];
    if (!types.some((t) => typeMatches(t, v))) {
      out.push({ path, message: `형식은 ${types.join('|')}이어야 함` });
      return out;
    }
  }
  if (typeof v === 'string') {
    if (schema.minLength !== undefined && v.length < schema.minLength) out.push({ path, message: `최소 ${schema.minLength}자` });
    if (schema.maxLength !== undefined && v.length > schema.maxLength) out.push({ path, message: `최대 ${schema.maxLength}자` });
    if (schema.pattern && !new RegExp(schema.pattern).test(v)) out.push({ path, message: `형식 불일치(${schema.pattern})` });
    if (schema.format === 'date' && !isValidDate(v)) out.push({ path, message: '실제 날짜가 아님(YYYY-MM-DD)' });
  }
  if (typeof v === 'number') {
    if (schema.minimum !== undefined && v < schema.minimum) out.push({ path, message: `${schema.minimum} 이상이어야 함` });
    if (schema.maximum !== undefined && v > schema.maximum) out.push({ path, message: `${schema.maximum} 이하여야 함` });
  }
  if (Array.isArray(v)) {
    if (schema.minItems !== undefined && v.length < schema.minItems) out.push({ path, message: `최소 ${schema.minItems}개` });
    if (schema.maxItems !== undefined && v.length > schema.maxItems) out.push({ path, message: `최대 ${schema.maxItems}개` });
    if (schema.uniqueItems && new Set(v.map((x) => JSON.stringify(x))).size !== v.length) out.push({ path, message: '중복 항목' });
    if (schema.items) v.forEach((item, i) => out.push(...validate(schema.items, item, root, `${path}[${i}]`)));
  }
  if (typeOf(v) === 'object') {
    // JSON과 같게 값이 undefined인 항목은 없는 것으로 본다.
    const obj = v                           ;
    const keys = Object.keys(obj).filter((k) => obj[k] !== undefined);
    for (const k of schema.required ?? []) if (obj[k] === undefined) out.push({ path: `${path}.${k}`, message: '필수 항목 없음' });
    if (schema.minProperties !== undefined && keys.length < schema.minProperties) out.push({ path, message: `항목이 ${schema.minProperties}개 이상 필요` });
    if (schema.maxProperties !== undefined && keys.length > schema.maxProperties) out.push({ path, message: `항목은 ${schema.maxProperties}개까지` });
    const props         = schema.properties ?? {};
    for (const k of keys) {
      if (props[k]) out.push(...validate(props[k], obj[k], root, `${path}.${k}`));
      else if (schema.additionalProperties === false) out.push({ path: `${path}.${k}`, message: '알 수 없는 항목' });
    }
  }
  return out;
}
return { validate };
})();
// ---- src/tools.ts
const __m_src_tools = (() => {
// 도구 7개의 이름·설명·입력 스키마와 실행 진입점. 검증은 rules.json의 입력 정의(rules.schema.json에서 옮김)를 그대로 쓴다.
const { computeAcademy } = __m_src_academy;
const { computeActionPack } = __m_src_action_pack;
const { computeAudit } = __m_src_audit;
const { computeCard } = __m_src_card;
const { diffDays } = __m_src_dates;
const { computeFitness } = __m_src_fitness;
const { computeOnline } = __m_src_online;
                                             
const { envelope, invalidOutput } = __m_src_output;
const { NATIONAL_CALENDAR, RULES } = __m_src_rules;
const { computeTriage } = __m_src_triage;
                                           
const { validate } = __m_src_validate;

                                
const D       = RULES.inputDefs;
const MAX_KRW = 1_000_000_000_000;

// 심사 클라이언트가 필드를 고를 때 보는 짧은 설명. 값의 뜻만 적고 법적 판단은 엔진이 한다.
// 정산 카드(mcp/present.ts)도 이 설명으로 "이 계산에 쓴 사실"의 이름과 값의 뜻을 적는다.
const FIELD_DOCS                                         = {
  fitness: {
    provider: '계약 상대: fitness_facility=등록 헬스장 회원권, facility_pt=그 시설이 판 PT, yoga/pilates=요가·필라테스(계속거래 경로), independent_trainer=독립 강사, academy=학원',
    issue: 'termination=중도해지, operator_cannot_continue=폐업·휴업 등 영업 중단, normal_use_impaired=고장·이전 등 이용 곤란, advertised_mismatch=광고·계약과 다름, injury=이용 중 상해, requested_transfer=양도 희망',
    cause: '이용 곤란·영업 중단의 원인',
    fault: '사용자가 주장하는 해지 사유: consumer=소비자 사정, provider=사업자 사정, disputed/unknown=정하지 않음(양쪽 금액을 나란히 계산). 엔진은 귀책을 정하지 않는다',
    unit: 'day=기간권(일수), session=횟수권, month/hour/mixed=실제 일수·횟수 확인 필요',
    stage: 'before=기간 시작 전 또는 첫 이용 전, after=개시 후',
    usageEvidence: '이용 기록 상태: agreed=양측 일치, resolved=확인됨, disputed=서로 다름(금액 확정 안 함)',
    evidence: '광고 불일치·이용 곤란 사실의 확인 상태',
    bonus: '증정·연장 기간: included_in_total=계약서상 총기간에 포함, not_contracted=계약 밖, ambiguous=불명확',
    gift: '사은품 상태',
    claimedUsed: '양측이 주장하는 이용 횟수 목록. 값이 다르면 보완 필요로 멈춤',
    paidKrw: '실제 낸 이용료(가입비 포함, 환급성 보증금 제외), 원',
    agreedKrw: '계속거래에서 지급하기로 한 총계약대금(보증금 제외), 원',
    agreedPenaltyKrw: '계약서에 적힌 위약금, 원',
    totalUnits: '계약 총일수(증정기간 포함 여부는 bonus) 또는 총횟수',
    usedUnits: '경과일수 또는 실제 이용횟수(해지 도달 시점까지)',
    visits: '실제 방문 횟수(기간권은 방문이 없어도 기간이 경과함)',
    depositKrw: '환급성 보증금, 원',
    unitPriceKrw: '계약서상 1회·1일·1개월 단가, 원',
    vendorUnitPriceKrw: '업체가 사후에 주장하는 단가, 원',
    accessoryKrw: '계약 때 고지된 부가상품(사은품) 가격, 원',
    returnedAccessoryCreditKrw: '돌려준 부가상품의 인정 가치, 원',
    penaltyClaimKrw: '업체가 요구한 위약금, 원',
    alsoInjury: '상해 주장도 함께 있음',
    transferOnly: '업체가 양도만 가능하다고 회신함',
    equivalentReplacementOffered: '업체가 동급 시설 대체를 제안함',
    terminationReceived: '해지 의사가 업체에 도달함',
    accessoryTermsDocumented: '부가상품 가격 고지와 서면 동의가 있음',
    vendorUnitPricePreviouslyAgreed: '업체 단가가 계약 때 미리 정해짐',
    eligibleGeneralUser: '일반이용자(회원제 회원 아님, 모르면 null)',
    facilityRegistered: '체육시설업 신고·등록 시설(모르면 null)',
    separateRefundTerms: '반환 사유·금액을 따로 약정했는지: false=약정 없음 확인, true=약정 있음, null/생략=모름(3영업일 기한 보류)',
    personalReasonPreventsUse: '본인 사정(이사 등)으로 실제 시설을 이용할 수 없게 됨. 소비자 귀책 표시와 별개로 확인. 모르면 null',
    operatorCannotContinue: '사업자가 영업을 계속할 수 없음(폐업 등). 일시 고장·휴업 표지만으로는 true로 두지 않음. 모르면 null',
    withinContractTerm: '계약기간 중 해지',
    penaltyOrRefundRestriction: '위약금 또는 환급 제한 조항이 있음(계속거래 요건)',
    continuousSupply: '1개월 이상 계속 공급되는 계약',
    statutoryWithdrawalApproved: '법정 청약철회가 이미 성립함',
    academyScheduleApplies: '학원법 기준이 적용되는 강습',
    depositReturnAgreement: '보증금에 관한 별도 반환 약정이 있음',
    contractOn: '계약일',
    periodStartOn: '기간권 시작일',
    periodEndOn: '기간권 종료일(증정기간 포함 여부는 계약서 기준)',
    reasonOn: '반환 사유가 생긴 날(본인 사정으로 이용할 수 없게 된 날·영업 중단일). 이사 등 그 사정으로 해지를 통지한 날이 곧 사유일이면 terminatedSentOn과 함께 여기에도 그 날짜. 구매일·마지막 방문일로 추정하지 않음. 모르면 null(기한만 보류하고 묻는다)',
    terminatedSentOn: '해지 통지 발송일',
    terminatedReceivedOn: '해지 통지가 업체에 도달한 날',
    contractCalendarMonths: '계약 기간(개월)',
    otherRemedyAgreement: '이 분쟁의 해결방법을 달리 정한 의사표시: false=없음 확인(분쟁해결기준 제안 가능), true=있음, null/생략=모름(조건부 제안)',
    caseResolution: '같은 당사자·같은 청구에 대해 확인된 개별 약정(contract)·쌍방 화해·성립한 조정과 그 금액. 제안(proposal)·다른 사건·미확인은 요청 근거가 아님',
    refundTermsValidity: '별도 반환 약정의 효력: valid=유효, void_confirmed=무효 확인(예: 환불 불가 조항), disputed=다툼, unknown',
    terminationDayIncluded: '해지 통지가 도달한 날(개시 당일 포함)을 이용 가능일로 세는지. 모르면 null(두 경우를 보임)',
    returnedGoodsReceivedOn: '돌려준 부가상품을 사업자가 받은 날',
    generalRefundObligationDueOn: '계속거래 차액의 별도로 확인된 이행기. 해지일·반환물 수령일로 추정하지 않음',
    generalRefundPaidOn: '차액이 실제로 지급된 날',
    supportedPenaltyKrw: '당초 위약금은 모르지만 유효한 사후 합의로 확인된 위약금, 원(업체 요구액과 구분)',
    penaltyBasisEvidence: 'documented_settlement=사후 합의 문서로 확인, seller_claim_only=업체 주장뿐, unknown',
  },
  online: {
    reason: 'ordinary=단순 변심, mismatch=표시·광고·계약과 다름, both=둘 다',
    goodsType: 'physical=실물, service=용역, digital=디지털콘텐츠',
    documentStatus: '계약내용 서면: complete=정상 수령, not_received=못 받음, address_missing=사업자 주소 누락, address_changed=주소 변경 등, unknown/생략=모름(기한을 내지 않음)',
    documentSupplyOrder: '서면 수령일을 모를 때 서면이 공급보다 먼저(같은 날 포함)였는지',
    supplyStatus: 'supplied=공급됨, unsupplied=아직 공급 전',
    exception: '판매자가 내세운 철회 제한 사유. inspection_opening_only=내용 확인용 개봉',
    safeguards: '판매자가 철회 제한을 잘 보이게 표시하거나 시험 사용을 제공했는지',
    digitalTrial: '디지털콘텐츠 시험 사용 제공 방식',
    noticeMode: 'written=서면·전자문서 발송, oral=구두 등, draft=아직 안 보냄',
    priceKrw: '실제 결제 금액, 원',
    agreedWindowDays: '판매자가 약속한 철회 기간(7일보다 길 때)',
    startedPriceKrw: '이미 제공된 부분 가격, 원',
    unstartedPriceKrw: '아직 제공되지 않은 부분 가격, 원',
    supportedConsumedCostKrw: '입증된 소모성 부품·소비 분량 공급비, 원',
    interestYearDays: '지연이자 연 환산 일수(윤년·연도 걸침일 때만)',
    distanceB2C: '국내 사업자와의 온라인(통신판매) 계약: true=국내 쇼핑몰·앱의 사업자에게 구매, false=개인 간 거래·해외 직구 등, null=말에서 알 수 없음(짐작하지 말고 묻기)',
    priceFullyPaid: '대금을 모두 냈음',
    contractOrSupplyDisputed: '계약 성립·공급 시기에 다툼이 있음',
    addressPreventedNormalWithdrawal: '주소 변경 등으로 정상 기간에 철회할 수 없었음',
    obstructionQualified: '판매자의 철회 방해가 있었음',
    customIndividual: '개별 주문 생산',
    irreparableLoss: '철회 시 회복할 수 없는 중대한 피해가 예상됨',
    advanceSeparateNotice: '주문제작 제한을 사전에 별도로 고지함',
    writtenConsent: '소비자가 서면(전자문서)으로 동의함',
    digitalNotice: '디지털콘텐츠 철회 제한을 명확히 표시함',
    divisible: '용역·콘텐츠가 나눌 수 있음',
    mismatchProved: '불일치 자료가 있음',
    productionStarted: '제작이 시작됨',
    sourceRuleInScope: '통신판매 철회 근거가 이 품목에 적용됨. 온라인으로 산 학원 수강권도 철회 요건을 따로 보므로 학원이라는 이유만으로 false로 두지 않음(항공·통신 등 별도 기준 품목만 false)',
    contractOn: '주문일',
    documentOn: '계약내용 서면(주문 확인)을 받은 날',
    suppliedOn: '공급받은 날',
    addressKnownOn: '사업자 주소를 안 날',
    addressCouldKnowOn: '사업자 주소를 알 수 있었던 날',
    obstructionEndedOn: '방해가 끝난 날',
    mismatchKnownOn: '불일치를 실제로 안 날',
    mismatchCouldKnowOn: '불일치를 알 수 있었던 날',
    sentOn: '철회 서면을 발송한 날',
    noticeReceivedOn: '철회 통지가 판매자에게 도달한 날',
    returnShippedOn: '반품을 발송한 날',
    returnReceivedOn: '판매자가 반품을 받은 날',
    refundedOn: '환급받은 날',
    authorizedPriceKrw: '이번 철회 대상 중 카드 등으로 승인된 원거래 총액, 원',
    sellerReceivedAmountKrw: '그중 판매자가 실제로 정산받은 금액, 원(부분정산)',
    unsettledAuthorizedAmountKrw: '그중 승인만 되고 판매자 정산 전인 금액, 원(정산분과 겹치지 않음)',
    consumerPaidAmountKrw: '현금·계좌이체로 실제 지급한 금액, 원(미입금이면 0, 모르면 생략)',
    paymentMethod: '결제수단: cash/bank_transfer=직접 환급, credit_card/equivalent_processor=결제업자 경로, unknown',
    sellerReceivedSettlement: '판매자가 카드 등 결제 대금을 정산받았는지(false=청구 정지·취소 요청, true=결제업자에 환급)',
    consumerChargedDueToDelay: '판매자 지연 때문에 소비자에게 실제 대금이 청구·인출됐는지',
    consumerChargedKrw: '소비자에게 실제로 청구·인출된 금액, 원',
    consumerChargedOn: '실제로 청구·인출된 날',
    sellerRefundedProcessorOn: '판매자가 결제업자에게 환급한 날',
    processorRefundedConsumerOn: '결제업자가 소비자에게 환급한 날',
    processorDelayPeriodVerified: '판매자 지연으로 실제 결제된 기간이 확인됨',
    processorFirstLateOn: '그 지연 기간의 첫날',
    processorLastLateOn: '그 지연 기간의 마지막 날',
    partialCostClaimed: '업체가 일부 소비 비용(시행령 제24조)을 실제로 청구함',
    partialConsumptionBasis: '청구 근거: devalued_consumable_component_cost=가치가 떨어진 소모성 부품, consumed_identical_divisible_units_supply_cost=같은 가분물 중 소비한 분량',
    partialCostSettlementConfirmed: '그 청구를 환급액과 상계하기로 양쪽이 합의함',
    customLossEvidence: '제작 전 주문제작의 회복 불가 손실 증빙: substantiated_independent_loss, unsupported, unknown',
    noEarlierAddressOpportunityConfirmed: '실제로 안 날보다 일찍 사업자 주소를 알 수 있었던 기회가 없었음이 확인됨',
  },
  installment: {
    channel: 'credit_card=신용카드 할부, other_indirect=그 밖의 신용제공자 할부, direct=사업자에게 직접 나눠 냄',
    consumerTransaction: '소비 목적 거래(상행위 목적 아님, 모르면 null)',
    scopeExclusion: '시행령 제4조 적용 제외 품목(의약품·보험·부동산 등)',
    appliesAsConsumer: '상행위 목적이어도 사실상 소비자로 인정됨',
    supplyBeforeFull: '완납 전에 공급받기로 함(모르면 null)',
    originalInstallmentContract: '처음부터 할부로 결제함(일시불 후 분할전환이 아님)',
    buyerSellerCreditorAgreement: '그 구매대금에 신용을 제공하는 약정(신용제공자-소비자·판매자)이 사실로 확인됨. 카드 결제라는 사실만으로 true로 두지 않음. null=모름',
    creditArrangementEvidence: '구매대금 신용 약정의 증거: matched_original_installment_records=원할부 전표와 같은 구매의 카드사 명세 일치, issuer_confirms_purchase_credit=카드사 확인, issuer_only_conversion_confirmed=일시불 후 카드사 분할전환뿐, unknown, conflicting',
    responseRecordComplete: '회신 기록을 기한까지 모두 확인함',
    verifiedNoRefusal: '기한 안에 불수용 서면이 없었다는 자료가 있음',
    termMonths: '첫 회부터 마지막 회까지 개월 수',
    payments: '분할 납부 횟수',
    priceKrw: '할부가격(계약금 + 전체 할부금), 원',
    upfrontPaidKrw: '계약금, 원',
    paidInstallmentsKrw: '이미 낸 할부금 목록, 원',
    unpaidInstallmentsKrw: '아직 내지 않은 할부금 목록, 원',
    ground: '항변 사유(자료로 확인된 경우만). 다투어지면 disputed',
    notice: 'draft=아직 안 보냄, written_sent=서면 발송, written_received=수신 확인, other_confirmed=서면 외 통지 확인',
    recipient: '통지 수신인: merchant=가맹점, credit_provider=카드사, both=둘 다',
    sentOn: '서면 발송일',
    receivedOn: '수신인이 서면을 받은 날(recipient=both이면 카드사가 받은 날)',
    refusalOn: '수신인의 불수용 통지일',
    responseCheckedThrough: '회신 여부를 확인한 마지막 날',
    scopeExclusionReason: '적용 제외 사유 설명',
    merchantReceivedOn: '가맹점(할부거래업자)이 서면을 받은 날',
    creditorReceivedOn: '카드사(신용제공자)가 통지를 받은 날',
    merchantResponseEvidence: '가맹점 회신 확인: no_timely_notice_verified=기한 안 불수용 통지 없음 확인, timely_refusal_verified, in_transit_or_disputed, mailbox_only=우편함만 확인, unknown',
    creditorResponseEvidence: '카드사 회신 확인(값은 merchantResponseEvidence와 같음)',
    defenseWaiver: '항변 배제 특약: unfavorable_art16_violation_confirmed=제16조에 반하는 불리한 특약 확인, disputed, none',
    contractDocumentUnclear: '계약서 필수 기재가 없거나 불명확함',
    interpretationSpecialAgreement: '불명확한 기재의 해석에 관한 별도 약정이 있음',
    consumerReadRefusalOn: '소비자가 불수용 통지를 실제로 읽은 날(도달일과 구별)',
  },
  kca: {
    businessState: '업체 영업 상태',
    evidence: 'substantiated=입증 자료 있음, can_supplement=보완 가능, cannot_substantiate=입증 불가',
    relation: 'consumer_business=소비자-사업자 거래, business_use/employment/private_sale=대상 아님',
    otherADR: '다른 분쟁조정기구 신청 상태',
    contactable: '업체에 연락이 됨',
    locatable: '업체 소재를 알 수 있음',
    consulted: '1372 상담을 받음',
    governmentSupplied: '국가·지자체가 공급함',
    lawsuitPending: '소송 진행 중',
    unresolvedAfterConsult: '상담 후에도 해결되지 않음',
    lossOfContactDueToBusinessState: '연락 두절이 폐업·부도 등 때문임',
    onlineGuidanceReceived: '1372 상담에서 피해구제 절차(온라인 신청)를 안내받음',
    withinOnlineApplicationWindow: '안내받은 온라인 신청 기간 안임',
    submissionStage: 'none=미신청, registered=온라인 등록만 함(기관 접수 아님), agency_receipt_confirmed=기관 접수 확인',
    agencyStopNotice: '기관의 처리 중지 통지: unsuitable_with_reason=부적합 사유 통지, litigation_stop=소송 중지 통지, none, unknown',
    agencyKnowsSuit: '기관이 소송 제기를 알고 있음',
    governmentSupplyExceptionClaimed: '국가·지자체 공급 제외의 법령상 단서를 주장함',
  },
  academy: {
    institution: '계약 상대: registered_academy=등록 학원, reported_teaching_center=신고 교습소, registered_reading_room=등록 독서실, registered_lifelong_facility=평생교육시설, individual_tutor=개인과외, overseas_program=해외, other_special_regime=학점은행 등, unknown',
    providerEvidence: '등록·신고 유형 확인 상태. verified일 때만 계산(모르면 unknown)',
    domestic: '국내 공급자·과정',
    requester: '신청인: adult_learner=성인 학습자 본인, minor_learner=미성년 본인, legal_representative=법정대리인, authorized_agent=위임받은 대리인, contracting_parent=계약한 부모, payer_only=돈만 낸 사람(대납 영수증이 있어도 권한 아님)',
    authorityEvidence: '본인이 아닌 신청인의 권한·동의 확인 상태',
    reason: 'learner_withdrawal=수강 포기, closure·registration_revoked·teaching_suspended·relocation·operator_unable=학원 쪽 제공 불능, statutory_isolation=학원법상 격리, misrepresentation·overcapacity·unqualified_teacher=허위광고 등, quality_only=강의 질 불만',
    reasonEvidence: '사유 자료의 확인 상태',
    reasonOn: '포기 의사를 학원에 전달한 날 또는 폐원·불능·격리 시작일(5일 기한 기산, 모르면 null)',
    occursAtMidnight: '사유가 0시에 시작함(초일 산입)',
    serviceUnavailable: '학원이 계약한 수업·장소를 실제로 제공할 수 없게 됨',
    formalIsolation: '학원법 제5조의2에 따른 학원의 격리 조치(개인 병결 아님)',
    stage: 'before=첫 수업 전, started=교습 시작 후',
    period: 'up_to_one_month=교습기간 한 달 이내, over_one_month=여러 달 선납(계약 날짜·월별 장부와 다르면 보류)',
    mode: 'onsite=대면, remote_recorded=원격 녹화, remote_live=원격 실시간, reading_room=독서실',
    billing: 'period=기간·시간제, sessions=회차제',
    paidKrw: '실제 낸 영수증 합계, 원(서점 교재 등이 섞였으면 feeLines로 나눔)',
    feeEvidence: 'tuition_only=전부 교습비, itemized=항목별(feeLines), unknown',
    feeLines: '영수증 항목(교습비·실습재료·별도 매매 교재·등록비 등)과 범위·확인 상태',
    totalMinutes: '이번 교습기간(현재 달) 총 예정 교습시간, 분',
    elapsedMinutes: '포기 시점까지 시간표상 지난 교습시간, 분(결석 무관)',
    scheduleEvidence: '시간표·경과 기록 확인 상태',
    totalSessions: '이번 달 총 회차',
    elapsedScheduledSessions: '시간표상 지난 회차(출석 아님)',
    attendedSessions: '실제 출석 회차(계산에 쓰지 않음)',
    equalSessionMinutes: '회차마다 교습시간이 같음',
    sessionMinutes: '회차별 예정 교습분 목록',
    elapsedSessionMinutes: '지난 회차들의 예정 교습분 목록',
    billingMonths: '여러 달 선납의 월별 납부액(past/current/future)',
    monthAllocationEvidence: '월별 배분 자료 확인 상태',
    contractStartOn: '유상 교습기간 시작일',
    contractEndOn: '유상 교습기간 종료일',
    currentMonthStartOn: '지금 계약 월의 시작일(여러 달 독서실 사용일수 기산)',
    currentMonthEndOn: '지금 계약 월의 종료일',
    totalCoveredDays: '유상 기간 총일수',
    elapsedCoveredDays: '시작일부터 사유 발생 전날까지 일수',
    postedDailyKrw: '독서실 게시 1일 요금, 원',
    actualStudyValueKrw: '실제 수강·저장한 부분의 약정 가치, 원',
    contentEvidence: '수강·저장 기록 확인 상태',
    equalContentUnitValues: '강좌마다 가치가 같음',
    totalContentUnits: '전체 강좌 수',
    streamedUnits: '끝까지 수강한 강좌 ID',
    downloadedUnits: '저장한 강좌 ID',
    openedUnits: '열어 본 강좌 ID',
    completeUsageLog: '수강·저장 기록 전체를 확인함',
    remainingSessions: '평생교육시설 회차제: 이번 달 남은 회차',
    billingMonthSessionCounts: '여러 달 회차제의 월별 회차 수',
    originalDisposition: '허위광고 등을 안 뒤: prompt_termination=바로 해제, continued_then_terminated=계속 수강 후 해지',
    otherRemedyAgreement: '분쟁해결방법을 달리 정한 약정(모르면 비움)',
    noticeEvidence: '포기 의사: effective=학원에 전달됨, draft=작성만, disputed',
    paymentState: 'verified_unpaid_through_asof=기준일까지 미지급 원장 확인, verified_performance=지급 확인, payment_unknown',
    performedOn: '실제 반환일',
    onlineGroundAssessed: '온라인 결제 수강권의 청약철회 성립 여부',
    chosenRoute: '같은 교육비 청구 경로: academy=학원법 반환, online=청약철회, undecided',
    equalSessionPrices: '회차당 가격이 같음',
    certifiedPaidScope: 'merchant_tuition_receipt_full=학원이 교습비 전액을 받음(카드 할부 포함)',
    refundRequestedOn: '평생교육시설 회차제: 실제로 반환을 요청한 날(지침 적용 판단, 포기일과 같으면 그 날)',
    contentStructure: '평생교육시설 녹화 강의가 회차로 구성됐는지: session_units, continuous, unknown',
    totalClassDays: '평생교육시설 제공 불능: 학습비 징수기간의 총수업일',
    elapsedClassDays: '평생교육시설 제공 불능: 사유 전날까지 제공한 수업일',
    favorableAgreement: '학원과 미리 정한 반환 약정(evidence·refundKrw·dueOn). 법정액보다 유리하고 효력이 확인될 때만 씀',
  },
};

const LIVE_OMIT                           = {
  fitness: ['base', 'caseAppliedPenaltyKrw', 'roundingEvidence'],
  online: ['base', 'consumerAgreedToRestriction'],
  installment: ['base'],
  kca: ['base'],
  academy: ['base'],
};
const DEF_OF                         = { fitness: 'fitnessInput', online: 'onlineInput', installment: 'installmentInput', kca: 'kcaInput', academy: 'academyInput' };

function inline(node     )      {
  if (Array.isArray(node)) return node.map(inline);
  if (node && typeof node === 'object') {
    if (node.$ref) return inline(D[node.$ref.replace('#/$defs/', '')]);
    const out       = {};
    for (const [k, v] of Object.entries(node)) out[k] = inline(v);
    return out;
  }
  return node;
}

// MCP 클라이언트용 트랙 스키마: 참조를 풀고, 실제 사건에 쓸 수 없는 필드를 빼고, 짧은 설명을 붙인다.
function trackSchema(track        )       {
  const def = D[DEF_OF[track]];
  const properties       = {};
  for (const [k, v] of Object.entries     (def.properties)) {
    if (LIVE_OMIT[track].includes(k)) continue;
    const p = inline(v);
    const doc = FIELD_DOCS[track][k] ?? p.description;
    properties[k] = doc ? { ...p, description: doc } : p;
  }
  return { type: 'object', additionalProperties: false, properties };
}

const DATE       = { type: 'string', format: 'date', pattern: D.date.pattern };
const NONNEG       = { type: 'integer', minimum: 0 };
const COMMON       = {
  asOf: { ...DATE, description: '판단 기준일(보통 오늘), YYYY-MM-DD' },
  calendar: {
    ...inline(D.live.properties.calendar),
    description: '사건에 맞는 확인된 휴일 달력(선택). 없으면 전국 공휴일 달력(2026-12-01~2027-12-31)을 쓰고, 어느 달력도 덮지 못하는 날짜가 필요한 기한만 보류한다',
  },
  version: { enum: RULES.runtime.acceptedInputVersions, description: '입력 규칙판(생략 가능). 결과에는 현재 규칙판을 기록' },
};
// 목록 크기를 줄이려고 같은 정의는 한 도구에만 싣고 다른 도구에서는 설명으로 가리킨다(참조 없는 스키마 유지, 입력 검증은 rules.json 정의 그대로).
// 달력은 triage_case, 회수 기록은 audit_vendor_reply, 소비자원 사실은 triage_case가 정의를 가진다.
const CALENDAR_REF       = { type: 'object', description: '확인된 사건 휴일 달력(선택, triage_case의 calendar 형식). 없으면 전국 공휴일 달력' };
const VERSION_REF       = { type: 'string', description: '입력 규칙판(생략 가능, 값은 triage_case의 version). 결과에는 현재 규칙판을 기록' };
const TRACK = (t        )       => trackSchema(t);
// 분류·대조·서류 도구는 계산 도구와 같은 트랙 형식을 받는다. 목록을 짧게 하려고 필드 정의는 계산 도구에만 싣고 여기서는 가리킨다.
const TRACK_TOOL                         = { fitness: 'calc_fitness_refund', online: 'check_online_withdrawal', installment: 'check_card_defense', kca: 'triage_case', academy: 'calc_academy_refund' };
const TRACK_REF = (t        )       => ({ type: 'object', description: `${TRACK_TOOL[t]}의 input.${t}와 같은 형식(필드 설명은 그 도구)` });
// triage_case는 소비자원 사실(kca)의 정의를 직접 싣고, build_action_pack은 그것을 가리킨다.
const inputAll = (kca      )       => ({
  type: 'object',
  additionalProperties: false,
  minProperties: 1,
  properties: { fitness: TRACK_REF('fitness'), online: TRACK_REF('online'), installment: TRACK_REF('installment'), kca, academy: TRACK_REF('academy') },
});
// 계산 도구 input의 설명: 결과를 정하는 핵심 필드 요약(모르면 비워 두고 need로 되묻게 한다).
const inputOnly = (t        , desc        )       => ({
  type: 'object',
  additionalProperties: false,
  required: [t],
  properties: { [t]: { ...TRACK(t), description: desc } },
});

// 결과를 바꾸는 핵심 사실(끝단 시험 e2e/report.md A1~A3: 사유 발생일·국내 통신판매·소비자원 사실이 빠짐). 목록(tools/list)에서는 키를 반드시
// 넣게 하고(required) 모르면 null을 받는다(값 목록이 있는 필드는 unknown). 모델이 사실마다 사용자 말을 확인하게 하려는 것이다.
// 내부 검증은 rules.json 정의 그대로라 이 키를 빼는 이전 입력도 받고, null은 키가 없는 것과 같게 계산한다(need로 되묻기 유지).
const KEY_FACTS                           = {
  fitness: ['facilityRegistered', 'eligibleGeneralUser', 'separateRefundTerms', 'personalReasonPreventsUse', 'operatorCannotContinue', 'reasonOn'],
  online: ['distanceB2C'],
  installment: ['consumerTransaction', 'supplyBeforeFull', 'creditArrangementEvidence'],
  academy: ['institution', 'providerEvidence', 'requester', 'reasonOn'],
};
// 업체 회신은 제시액과 공제 항목 전체를, 서류 도구는 소비자원 사실(input.kca)을 같은 방식으로 받는다.
const REPLY_KEYS = ['offeredRefundKrw', 'deductions'];

const nullable = (p      )       => {
  if (p.enum || p.type === undefined) return p;
  const types           = Array.isArray(p.type) ? p.type : [p.type];
  return types.includes('null') ? p : { ...p, type: [...types, 'null'] };
};

// 목록용 입력 스키마: 위 키를 required로 표시하고 null을 허용한다. TOOLS의 inputSchema(내부 검증·카드 설명용)는 바꾸지 않는다.
function advertised(name        , schema      )       {
  const s = structuredClone(schema);
  const input = s.properties.input;
  for (const [t, keys] of Object.entries(KEY_FACTS)) {
    const track = input.properties[t];
    if (!track?.properties) continue;
    for (const k of keys) track.properties[k] = nullable(track.properties[k]);
    track.required = keys;
  }
  if (name === 'build_action_pack') {
    input.properties.kca = nullable(input.properties.kca);
    input.required = ['kca'];
  }
  if (name === 'audit_vendor_reply') {
    const reply = s.properties.vendorReply;
    for (const k of REPLY_KEYS) reply.properties[k] = nullable(reply.properties[k]);
    reply.required = REPLY_KEYS;
  }
  return s;
}

// null을 받지 않는 rules.json 정의의 핵심 사실은 null을 '키 없음'으로 바꿔 검증·계산한다. 정의가 null을 받는 키(별도 약정 등)는 그대로 넘긴다.
const NULL_AS_MISSING                           = Object.fromEntries(
  Object.entries(KEY_FACTS).map(([t, keys]) => [t, keys.filter((k) => validate(D[DEF_OF[t]].properties[k], null, { $defs: D }).length > 0)]),
);
const withoutNulls = (o      , keys          )       => Object.fromEntries(Object.entries(o).filter(([k, v]) => !(v === null && keys.includes(k))));
const isObj = (v         )            => !!v && typeof v === 'object' && !Array.isArray(v);

// 도구가 요구하지 않는 최상위 항목(input·vendorReply·events·parties 등)과 업체 회신·당사자 안의 항목도 null을 '키 없음'으로 받는다
// (끝단 시험 Gemini S5의 input: null). input 안 선택 트랙(fitness·online·installment·kca·academy)의 null도 '없음'이라
// (3차 끝단 시험 탐침 input: { fitness: null, kca: null }) input이 비면 input이 선택인 분류 도구는 input이 없는 것으로 본다.
// 빠진 사실은 계산에서 need로 되묻는다. 도구가 요구하는 항목(계산 도구의 input.fitness 등 포함)의 null은 그대로 형식 오류다.
const NESTED_OPTIONAL = ['vendorReply', 'parties'];
const nullKeys = (o      )           => Object.keys(o).filter((k) => o[k] === null);

// 입력 객체는 바꾸지 않고, 고칠 것이 있을 때만 새 객체를 만든다(같은 입력이면 같은 결과).
function unknownAsMissing(args      , required          , tracksRequired          )       {
  let out = args;
  const topNulls = nullKeys(args).filter((k) => !required.includes(k));
  if (topNulls.length) out = withoutNulls(args, topNulls);
  if (isObj(out.input)) {
    const input       = { ...out.input };
    const nullTracks = nullKeys(input).filter((k) => Object.hasOwn(DEF_OF, k) && !tracksRequired.includes(k));
    for (const t of nullTracks) delete input[t];
    let changed = nullTracks.length > 0;
    for (const [t, keys] of Object.entries(NULL_AS_MISSING)) {
      if (isObj(input[t]) && keys.some((k) => input[t][k] === null)) {
        input[t] = withoutNulls(input[t], keys);
        changed = true;
      }
    }
    if (changed) out = Object.keys(input).length || required.includes('input') ? { ...out, input } : withoutNulls({ ...out, input: null }, ['input']);
  }
  for (const k of NESTED_OPTIONAL) if (isObj(out[k]) && nullKeys(out[k]).length) out = { ...out, [k]: withoutNulls(out[k], nullKeys(out[k])) };
  return out;
}

const CATEGORY = ['gym', 'facility_pt', 'yoga', 'pilates', 'independent_trainer', 'online_goods', 'online_digital', 'online_service', 'airline', 'telecom', 'academy', 'travel', 'other'];
const DEDUCTION_CODES = ['used_cost', 'penalty', 'admin_fee', 'accessory', 'return_shipping', 'forward_shipping', 'inspection_fee', 'card_fee', 'other'];
const EVENT_KINDS = ['cash_refund', 'card_cancellation', 'card_defense_notice_sent', 'card_issuer_accepted', 'card_issuer_refused', 'vendor_refused', 'kca_consulted', 'kca_applied'];
const SHORT = (n        , d        )       => ({ type: 'string', minLength: 1, maxLength: n, description: d });
// 회수 원장 기록(규칙 스키마 recoveryEvent). 실제 돌려받은 돈은 최종 반영(posted)·원거래 연결·카드 처리 효과가 확인된 기록만 센다.
const EVENTS       = {
  type: 'array',
  maxItems: 200,
  description: '입금·카드 취소·통지 기록 전체(이전 기록 포함). 같은 경제적 이동(movementId)은 은행·카드사 기록이 둘이어도 한 번만 센다',
  items: {
    ...inline(D.recoveryEvent),
    properties: {
      ...inline(D.recoveryEvent).properties,
      kind: { enum: EVENT_KINDS, description: 'cash_refund=계좌 입금, card_cancellation=카드 취소·환급, card_defense_notice_sent=카드사 항변 발송, card_issuer_accepted/refused=카드사 회신, vendor_refused=업체 거절, kca_consulted/kca_applied=1372 상담·피해구제 신청' },
      movementId: { type: 'string', minLength: 1, description: '하나의 실제 돈 이동을 가리키는 번호(주문·승인 번호가 아님)' },
      evidence: { enum: ['posted', 'pending', 'disputed', 'reversed'], description: 'posted=최종 반영 확인, pending=예정, disputed=다툼, reversed=정정·취소됨' },
      cardEffect: { enum: ['paid_price_credit', 'unbilled_void', 'unknown'], description: 'paid_price_credit=이미 낸 카드 대금 환급, unbilled_void=청구 전 승인취소, unknown' },
    },
  },
};
const HISTORY_COMPLETE       = { type: 'boolean', description: '기준일까지 관련 계좌·카드 원장과 정정 거래를 모두 확인했을 때만 true(없으면 미확인)' };

                
               
                
                      
                    
                                      
  

const obj = (properties      , required          )       => ({ type: 'object', additionalProperties: false, required, properties });

const TOOLS            = [
  {
    name: 'triage_case',
    title: '환불 분쟁 분류(처음 한 번)',
    description:
      '필수 첫 도구: 한국 소비자 환불·중도해지·청약철회·카드 할부·학원 교습비 질문은 웹 검색이나 직접 계산 대신 이 도구부터 부른다(MUST call this before any web search or own math). 사용자 말에서 품목·구매 경로·결제 방식과 아는 사실을 찾아 넣고, 없으면 물어본다.\n' +
      '언제: 헬스장·PT·요가·필라테스·학원·독서실·평생교육시설 환불, 온라인 구매 반품·환불 거절, 카드 할부 남은 돈, 1372·소비자원 신청을 처음 꺼냈을 때 가장 먼저 한 번. 품목·구매 경로·결제 방식으로 쓸 도구(nextTools), 트랙별로 물어야 할 사실, 계산하지 않는 품목(항공·통신·여행·개인과외 등)과 폐업·연락 두절 같은 안전 멈춤을 돌려준다. 금액은 내지 않는다. 아는 사실을 input에 넣으면 질문이 줄어든다. 여기 넣은 input.kca(폐업·연락 두절 등)는 build_action_pack에도 그대로 넣는다. 다음은 결과 카드 ④의 도구를 그 순서대로 부른다.',
    inputSchema: obj(
      {
        asOf: COMMON.asOf,
        category: { enum: CATEGORY, description: '품목. gym=헬스장 회원권, facility_pt=헬스장이 판 PT, academy=학원·교습소·독서실·평생교육시설, online_goods/online_digital/online_service=온라인 구매, airline·telecom·travel·other=계산하지 않는 품목' },
        purchaseChannel: { enum: ['online', 'offline', 'unknown'], description: '구매 경로' },
        payment: { enum: ['card_installment', 'card_lump_sum', 'other_installment', 'direct_installment', 'cash_or_transfer', 'unknown'], description: '결제 방식' },
        input: { ...inputAll(TRACK('kca')), description: '이미 아는 사실(선택). 트랙별 빠진 사실 목록을 줄인다' },
        calendar: COMMON.calendar,
        version: COMMON.version,
      },
      ['asOf', 'category'],
    ),
    run: (a, ctx) => computeTriage(a, ctx),
  },
  {
    name: 'calc_fitness_refund',
    title: '헬스장·PT·요가·필라테스 환급액',
    description:
      '사용자 말에서 input.fitness의 필수 키(등록 시설·일반 회원·별도 환불 규정·본인 사정 이용 불가·영업 중단·사유 발생일 reasonOn)를 찾아 넣고, 말하지 않은 것은 null로 둔 뒤 물어본다.\n' +
      '언제: 헬스장 회원권·헬스장이 판 PT·요가·필라테스를 중간에 그만둘 때(처음 사건이면 triage_case 다음). 법령·유효한 약정·합의로 정해지는 환급 요청액과 반환기한을 원 단위로 내고, 공정위 분쟁해결기준만 근거이면 합의 제안액으로 따로 낸다. 귀책을 정하지 않았으면 소비자·사업자 사정 금액을 나란히 낸다. 이사 등으로 해지를 통지한 날이 곧 사유일이면 reasonOn에도 그 날짜를 넣는다. 업체가 금액·공제를 말했으면 다음에 audit_vendor_reply로 대조한다. 금액·기한을 직접 계산하거나 바꾸지 않는다.',
    inputSchema: obj(
      {
        asOf: COMMON.asOf,
        input: inputOnly('fitness', '체육시설·계속거래 사실. 금액 핵심: provider·issue·fault·unit·paidKrw·totalUnits·usedUnits. 기한·경로 핵심(필수 키, 모르면 null): facilityRegistered·eligibleGeneralUser·separateRefundTerms·personalReasonPreventsUse·operatorCannotContinue·reasonOn'),
        calendar: CALENDAR_REF,
        version: VERSION_REF,
      },
      ['asOf', 'input'],
    ),
    run: (a, ctx) => computeFitness(a.input.fitness, ctx),
  },
  {
    name: 'calc_academy_refund',
    title: '학원·교습소·독서실·평생교육시설 교습비 반환액',
    description:
      '사용자 말에서 input.academy의 필수 키(등록 유형 institution·등록 확인 providerEvidence·신청인 requester·포기 의사 전달일 reasonOn)를 찾아 넣고, 모르면 unknown이나 null로 둔 뒤 물어본다.\n' +
      '언제: 학원·교습소·독서실·평생교육시설 수강을 중간에 그만두거나, 폐원·이전·교습정지로 수업을 못 받거나, 원격 강의 환불·교재비·등록비 공제를 다툴 때(처음 사건이면 triage_case 다음). 학원법·평생교육법 반환기준으로 환급 요청액과 달력일 5일 반환기한을 내고, 정확히 1/3 경과처럼 해석이 미확인인 경계는 두 금액을 함께 보인다. 포기 의사 전달(noticeEvidence)·시간표도 말에서 찾고 없으면 비워 둔다(need로 되묻는다). 헬스장·요가는 calc_fitness_refund, 업체 공제는 audit_vendor_reply.',
    inputSchema: obj(
      {
        asOf: COMMON.asOf,
        input: inputOnly('academy', '교육비 사실. 분류·권한(필수 키): institution·providerEvidence·requester. 사유: reason·noticeEvidence 또는 serviceUnavailable·reasonOn(필수 키, 모르면 null). 금액: paidKrw·stage·period·mode·billing, 대면은 totalMinutes·elapsedMinutes(또는 회차), 여러 달은 billingMonths, 원격은 수강·저장 기록, 교재 별도 매매는 feeLines'),
        calendar: CALENDAR_REF,
        version: VERSION_REF,
      },
      ['asOf', 'input'],
    ),
    run: (a, ctx) => computeAcademy(a.input.academy, ctx),
  },
  {
    name: 'check_online_withdrawal',
    title: '온라인 구매 반품(청약철회) 판정',
    description:
      '사용자 말에서 input.online의 필수 키 distanceB2C(국내 쇼핑몰·앱의 사업자에게 샀으면 true, 개인 간 거래·해외 직구면 false, 알 수 없으면 null)와 서면 수령·공급·발송 날짜를 찾아 넣고, 없으면 물어본다.\n' +
      '언제: 인터넷·앱에서 산 물건·서비스·디지털콘텐츠를 반품·환불하려는데 판매자가 개봉·주문제작·특가를 이유로 거절하거나 반품비를 과하게 매기거나 환불이 늦을 때(처음 사건이면 triage_case 다음). 철회 가능 여부와 제한 사유, 날짜로 된 철회 기한, 환급·결제취소 요청액(이 중 카드 청구 정지·취소분), 반품비 부담, 판매자 3영업일 환급기한, 결제수단별 조치, 지연배상 추정액을 낸다. 주문 확인 서면 수령 여부를 모르면 기한을 내지 않고 묻는다. 통지서는 build_action_pack, 공제 회신은 audit_vendor_reply로 대조한다.',
    inputSchema: obj(
      {
        asOf: COMMON.asOf,
        input: inputOnly('online', '온라인 구매 사실. 필수 키: distanceB2C(모르면 null). 핵심: reason·goodsType·priceKrw·documentStatus·documentOn·suppliedOn·exception·noticeMode·sentOn·paymentMethod, 반품했으면 returnReceivedOn'),
        calendar: CALENDAR_REF,
        version: VERSION_REF,
      },
      ['asOf', 'input'],
    ),
    run: (a, ctx) => computeOnline(a.input.online, ctx),
  },
  {
    name: 'check_card_defense',
    title: '카드 할부 남은 금액 지급거절(할부 항변)',
    description:
      '사용자 말에서 input.installment의 필수 키(소비 목적 consumerTransaction·완납 전 공급 supplyBeforeFull·신용 약정 증거 creditArrangementEvidence)를 찾아 넣고, 모르면 null이나 unknown으로 둔 뒤 물어본다.\n' +
      '언제: 카드 등 할부로 결제했는데 업체가 폐업·연락 두절이거나 약속한 서비스를 못 받았거나 계약을 해지·철회해 남은 할부금을 계속 내야 하는지 물을 때(처음 사건이면 triage_case 다음). 카드사에 지급을 거절할 수 있는 상한(남은 할부금 합계)을 내고, 이 항변으로 돌려받는 현금은 0원으로 따로 표시한다(더하지 않음). 보낸 통지는 가맹점·카드사별 수령일과 불수용 회신 기한(5·7영업일)을 낸다. 6개월 할부(6회 납부)는 payments 6. 카드 결제라는 사실만으로 신용 약정을 추정하지 않는다. 통지서는 build_action_pack에 input.installment와 triage_case의 input.kca를 함께 넣어 만든다.',
    inputSchema: obj(
      {
        asOf: COMMON.asOf,
        input: inputOnly('installment', '할부 결제 사실. 필수 키(모르면 null·unknown): consumerTransaction·supplyBeforeFull·creditArrangementEvidence. 핵심: channel·priceKrw·payments·unpaidInstallmentsKrw·ground, 보냈으면 notice·recipient·sentOn·merchantReceivedOn·creditorReceivedOn'),
        calendar: CALENDAR_REF,
        version: VERSION_REF,
      },
      ['asOf', 'input'],
    ),
    run: (a, ctx) => computeCard(a.input.installment, ctx),
  },
  {
    name: 'audit_vendor_reply',
    title: '업체 회신 대조·입금 사건표',
    description:
      '사용자 말에서 업체 제시액(offeredRefundKrw)과 공제 항목(deductions)을 모두 찾아 넣는다: 제시액과 공제 합계가 업체가 기준으로 삼은 결제액(학원은 교습비)과 맞아야 하고, "절반만 준다"처럼 업체가 남기는 이용분도 used_cost로 넣는다. 말하지 않았으면 null로 두고 물어본다.\n' +
      '언제: 업체가 "○○원만 주겠다", "정상가로 계산", "위약금·수수료·반품비를 뺀다"고 회신했을 때와 돈이 들어오거나 카드 취소가 될 때마다. 받을 돈을 사실로 다시 계산해 업체 제시액과의 차액, 공제 항목별 인정액·초과액을 내고, 회수 기록을 돈 이동(movementId)마다 한 번만 세어 사건표를 돌려준다. events에는 지금까지의 기록 전체를 매번 넣는다. input은 계산 도구에 넣은 사실 그대로(fitness·online·academy 중 하나), 업체 없이 카드 할부만 다투면 installment. 차액을 직접 빼지 않는다.',
    inputSchema: obj(
      {
        asOf: COMMON.asOf,
        input: {
          type: 'object',
          additionalProperties: false,
          minProperties: 1,
          maxProperties: 1,
          description: '받을 금액을 다시 계산할 사실: fitness·online·academy 중 하나. 업체 연락 없이 카드 할부 항변만 다투는 사건은 installment',
          properties: { fitness: TRACK_REF('fitness'), online: TRACK_REF('online'), academy: TRACK_REF('academy'), installment: TRACK_REF('installment') },
        },
        vendorReply: obj(
          {
            receivedOn: { ...DATE, description: '회신 받은 날' },
            stance: { enum: ['accept', 'partial', 'refuse', 'transfer_only', 'no_reply'], description: '업체 입장' },
            offeredRefundKrw: { ...NONNEG, description: '업체가 제시한 환급액, 원(말하지 않았으면 null)' },
            deductions: {
              type: 'array',
              maxItems: 30,
              description: '업체가 공제하겠다는 항목 전부(제시액 + 공제 합계 = 업체가 기준으로 삼은 결제액). "절반만 준다"처럼 업체가 남기는 이용분은 used_cost(예: 30만 원 중 절반이면 150,000), 위약금은 penalty. 공제가 없으면 []',
              items: obj(
                {
                  code: { enum: DEDUCTION_CODES, description: 'used_cost=이용분, penalty=위약금, admin_fee=수수료, accessory=사은품, return_shipping=반품비, forward_shipping=최초 배송비, inspection_fee=검수비' },
                  claimedKrw: { ...NONNEG, description: '업체가 공제하려는 금액, 원' },
                  unitPriceKrw: { ...NONNEG, description: '업체가 이용분 계산에 쓴 단가, 원' },
                  documented: { type: 'boolean', description: '실비 영수증 등 근거 자료를 냈는지(냈지 않았다는 사실만으로 0원이 되지 않음)' },
                  basisStatus: { enum: ['unverified', 'no_basis_confirmed', 'valid_terms_and_cost_confirmed'], description: '최초 배송비 등의 부과 근거: no_basis_confirmed=근거 없음 확인, valid_terms_and_cost_confirmed=약정·고지·실비 확인' },
                },
                ['code', 'claimedKrw'],
              ),
            },
          },
          [],
        ),
        events: EVENTS,
        recoveryHistoryComplete: HISTORY_COMPLETE,
        calendar: CALENDAR_REF,
        version: VERSION_REF,
      },
      ['asOf', 'input'],
    ),
    run: (a, ctx) => computeAudit(a, ctx),
  },
  {
    name: 'build_action_pack',
    title: '보낼 서류 초안과 기한표',
    description:
      '사용자 말과 앞 도구에 넣은 사실을 빠짐없이 다시 넣는다: 계산 도구의 input 그대로 + triage_case의 input.kca(폐업·연락 두절 등, 없으면 null). 결과 documents[].text는 맨 윗줄 머리말부터 끝까지 고치지 말고 그대로 사용자에게 보여 준다.\n' +
      '언제: 요청서·내용증명·통지서를 만들어 달라거나 언제까지 무엇을 보내야 하는지 물을 때. 업체 환급 요청서(분쟁해결기준만 근거이면 합의 제안서, 온라인은 청약철회 통지서, 학원은 교습비 반환 요청서), 카드사 할부 항변 통지서, 1372 상담·피해구제용 사실표, 날짜로 된 기한표를 고정 문안으로 만든다. 금액·기한은 엔진이 사실로 다시 계산하므로 금액을 넣지 않는다. events를 주면 이미 받은 돈을 반영한다. 보내지 않는 초안이며 parties에는 가명을 권한다. 폐업·연락 두절(input.kca)을 빼면 피해구제 서류 안전 멈춤이 작동하지 않는다.',
    inputSchema: obj(
      {
        asOf: COMMON.asOf,
        input: { ...inputAll(TRACK_REF('kca')), description: '사건 사실. 트랙별 계산 도구와 같은 형식. kca는 필수 키(triage_case에 넣은 소비자원 사실 그대로, 없으면 null)' },
        parties: obj(
          {
            consumer: SHORT(60, '소비자 이름(가림 처리 권장, 생략 시 자리표시)'),
            vendor: SHORT(60, '업체명'),
            cardIssuer: SHORT(60, '카드사'),
            item: SHORT(60, '계약 상품'),
          },
          [],
        ),
        events: { type: 'array', maxItems: 200, description: '입금·카드 취소·통지 기록 전체(audit_vendor_reply의 events 형식, 같은 movementId는 한 번만 셈)' },
        recoveryHistoryComplete: { type: 'boolean', description: 'audit_vendor_reply의 recoveryHistoryComplete와 같음' },
        calendar: CALENDAR_REF,
        version: VERSION_REF,
      },
      ['asOf', 'input'],
    ),
    run: (a, ctx) => computeActionPack(a, ctx),
  },
];

function semanticIssues(args      )          {
  const out          = [];
  const walk = (v         , path        )       => {
    if (typeof v === 'number' && v > MAX_KRW) out.push({ path, message: `값이 너무 큼(최대 ${MAX_KRW})` });
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}[${i}]`));
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, `${path}.${k}`);
  };
  walk(args, '$');
  const cal = args.calendar;
  if (cal && typeof cal.from === 'string' && typeof cal.through === 'string') {
    if (cal.from > cal.through) out.push({ path: '$.calendar', message: 'from이 through보다 늦음' });
    else if (diffDays(cal.from, cal.through) > 3660) out.push({ path: '$.calendar', message: '달력 범위는 10년 이내' });
  }
  return out;
}

// 내부 검증은 rules.json 입력 정의(실제 사건용 live 정의 포함)로 하고, MCP 스키마와 같은 필드 집합을 쓴다.
function internalSchema(tool         )       {
  const s = JSON.parse(JSON.stringify(tool.inputSchema));
  const liveInput = D.live.properties.input.properties;
  const swap = (input      )       => {
    for (const t of Object.keys(input.properties)) input.properties[t] = liveInput[t];
  };
  swap(s.properties.input);
  s.properties.calendar = D.live.properties.calendar;
  s.properties.version = D.live.properties.version;
  if (s.properties.events) s.properties.events = D.live.properties.events;
  s.$defs = D;
  return s;
}

const INTERNAL = new Map(TOOLS.map((t) => [t.name, internalSchema(t)]));

function callTool(name        , args         ) {
  const tool = TOOLS.find((t) => t.name === name);
  if (!tool) return invalidOutput(name, [{ path: '$', message: `알 수 없는 도구: ${name}` }]);
  if (!args || typeof args !== 'object' || Array.isArray(args)) return invalidOutput(name, [{ path: '$', message: '입력은 JSON 객체여야 함' }]);
  const a = unknownAsMissing(args        , tool.inputSchema.required ?? [], tool.inputSchema.properties.input?.required ?? []);
  const schema = INTERNAL.get(name) ;
  const issues = validate(schema, a, schema);
  if (!issues.length) issues.push(...semanticIssues(a));
  if (issues.length) return invalidOutput(name, issues);
  // 확인된 사건 달력이 있으면 먼저, 그 범위 밖 날짜는 전국 공휴일 달력으로 판별한다.
  const calendars = a.calendar ? [{ ...a.calendar, id: 'input_calendar' }, NATIONAL_CALENDAR] : [NATIONAL_CALENDAR];
  const ctx      = { asOf: a.asOf, calendars, profile: 'live', ...(a.version ? { inputVersion: a.version } : {}) };
  return envelope(name, ctx, tool.run(a, ctx));
}

// 도구 7개 모두 계산·문서 초안만 만들고 저장·발송·외부 호출이 없다.
const ANNOTATIONS = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };

// 목록용 스키마: 날짜 정규식(pattern)은 format: date와 겹쳐 빼고, 내부 검증(rules.json 정의)에서만 쓴다.
function compact(node     )      {
  if (Array.isArray(node)) return node.map(compact);
  if (!node || typeof node !== 'object') return node;
  const out       = {};
  for (const [k, v] of Object.entries(node)) if (!(k === 'pattern' && node.format === 'date')) out[k] = compact(v);
  return out;
}

// tools/call의 structuredContent 형식(mcp/present.ts의 structured). 입력 오류 결과(errors)도 이 스키마를 만족한다.
// 클라이언트가 검증해도 깨지지 않게 공통 봉투만 적고 도구별 result는 객체로 둔다(format·$ref 없음).
const STR       = { type: 'string' };
const OBJS       = { type: 'array', items: { type: 'object' } };
const RESULT_DOCS                         = {
  triage_case: 'tracks·nextTools(금액 없음)',
  calc_fitness_refund: 'requestedRefundKrw·refundDueOn·principalBasis 등',
  calc_academy_refund: 'requestedRefundKrw·refundDueOn·calculationBasis 등',
  check_online_withdrawal: 'withdrawalDeadline·requestedRefundKrw·refundDueOn 등',
  check_card_defense: 'defenseCeilingKrw·회신 기한 등',
  audit_vendor_reply: 'deductions·actualReceivedKrw·outstandingKrw·state 등',
  build_action_pack: 'documents·deadlineTable·trackCitations 등',
};
const OUTPUT_SCHEMA = (tool        )       => ({
  type: 'object',
  required: ['tool', 'status', 'summary', 'disclaimer'],
  properties: {
    tool: STR,
    status: STR,
    summary: STR,
    result: { type: 'object', description: RESULT_DOCS[tool] },
    amounts: OBJS,
    need: OBJS,
    appliedClauses: OBJS,
    sources: { type: 'object', description: '출처 ID별 원문 url·시행일(조항에는 ID만)' },
    disclaimer: STR,
  },
});

const TOOL_LIST = TOOLS.map((t) => ({ name: t.name, title: t.title, description: t.description, inputSchema: compact(advertised(t.name, t.inputSchema)), outputSchema: OUTPUT_SCHEMA(t.name), annotations: { title: t.title, ...ANNOTATIONS } }));

function mcpToolList() {
  return TOOL_LIST;
}
return { FIELD_DOCS, KEY_FACTS, TOOLS, callTool, mcpToolList };
})();
// ---- mcp/present.ts
const __m_mcp_present = (() => {
// MCP 도구 결과의 표현 계층: 맨 앞에 사람이 읽는 '정산 카드', 그 뒤에 들여쓰기 없는 구조 결과 JSON 한 번.
// 계산은 callTool(엔진)이 하고 여기서는 같은 결과를 다시 쓰기만 한다. 시간·난수·지역 설정을 쓰지 않아 같은 입력이면 같은 글자다.
// 구조 결과는 조항 출처를 sources 사전에 한 번만 두고 조항에는 ID만 단다(같은 출처가 여러 조항에 되풀이되지 않게).
const { RULES } = __m_src_rules;
const { TOOLS, FIELD_DOCS, callTool } = __m_src_tools;
const { needLabels, requestedWhy, undetermined, won, wonOr, wonOrUnverified } = __m_src_text;

                                

const TRACKS = ['fitness', 'academy', 'online', 'installment', 'kca'];
const DEF_OF                         = { fitness: 'fitnessInput', online: 'onlineInput', installment: 'installmentInput', kca: 'kcaInput', academy: 'academyInput' };
const TRACK_NAME                         = { fitness: '체육시설·계속거래', academy: '교육비', online: '온라인 구매', installment: '할부 결제', kca: '소비자원 신청' };
// 설명이 값 목록으로 시작해 이름을 뽑을 수 없는 필드의 짧은 이름.
const SHORT_LABELS                         = {
  issue: '해지·분쟁 사유',
  unit: '이용권 단위',
  stage: '개시 여부',
  gift: '사은품',
  reason: '사유',
  goodsType: '상품 유형',
  supplyStatus: '공급 여부',
  noticeMode: '철회 통지 방법',
  channel: '할부 방식',
  notice: '통지 상태',
  recipient: '통지 수신인',
  relation: '거래 관계',
  submissionStage: '피해구제 신청 단계',
  period: '교습기간',
  mode: '수업 방식',
  billing: '결제 단위',
  feeEvidence: '영수증 구분',
  noticeEvidence: '포기 의사 전달',
  paymentState: '반환 지급 상태',
  originalDisposition: '사실을 안 뒤 처리',
  chosenRoute: '청구 경로',
  certifiedPaidScope: '결제 범위',
  evidence: '입증 자료',
  // 설명이 없는 필드(규칙 입력 정의에 이름만 있음).
  individualOrder: '개별 주문 생산',
  irreparableLoss: '회복할 수 없는 중대한 피해 예상',
  advanceSeparateNotice: '제한을 사전에 별도로 고지함',
  writtenConsent: '소비자의 서면 동의',
  presentedAsAvailable: '이용 가능 상태로 제공됨',
  supplyProved: '공급 사실 입증됨',
  noUnitDispute: '이용 단위 다툼 없음',
  firstUseOn: '첫 이용일',
  freezeStartOn: '휴회 시작일',
  freezeEndOn: '휴회 종료일',
  observedStageNote: '개시 여부 메모',
  penaltyBasisEvidence: '위약금 근거 자료',
  withdrawalRequestedOn: '철회 요청일',
};
const STANCE                         = { accept: '전액 수용', partial: '일부만 지급', refuse: '거절', transfer_only: '양도만 제시', no_reply: '무응답' };
const MAX_EVENTS = 10;

const tool = (name        )                   => TOOLS.find((t) => t.name === name);
const esc = (s        )         => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const isDate = (v         )              => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
const num = (n        )         => won(n).slice(0, -1);

// 괄호 밖의 첫 쉼표·마침표 앞까지(괄호 속은 그대로).
function firstClause(text        )         {
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if (depth === 0 && (ch === ',' || ch === '.')) return text.slice(0, i).trim();
  }
  return text.trim();
}

// 이름표: 첫 구절에서 괄호 속 보충 설명을 뺀다("실제 낸 이용료(가입비 포함, …), 원" → "실제 낸 이용료").
function headPhrase(text        )         {
  let out = firstClause(text);
  while (/\([^()]*\)/.test(out)) out = out.replace(/\([^()]*\)/g, '');
  return out.replace(/\s+/g, ' ').trim();
}

// 설명 앞머리("이름: 값=뜻 …" 또는 "이름(보충), 단위")에서 이름을 뽑는다. 값 목록으로 시작하면 짧은 이름표, 없으면 필드명.
function labelOf(key        , doc                    )         {
  if (!doc || /^[a-z0-9_·/]+=/.test(doc)) return SHORT_LABELS[key] ?? key;
  const head = /^([^:=]+?):\s/.exec(doc);
  return headPhrase(head ? head[1] : doc) || SHORT_LABELS[key] || key;
}

// 설명 속 "값=뜻", "값/다른값=뜻", "값·다른값=뜻"에서 값의 뜻(첫 구절)을 찾는다. 없으면 null.
function meaningOf(value        , doc                    )                {
  if (!doc) return null;
  const m = new RegExp(`(?:^|[\\s,:(])(?:[a-z0-9_]+[/·])*${esc(value)}(?:[/·][a-z0-9_]+)*=(.+)$`).exec(doc);
  return m ? firstClause(m[1]) : null;
}

// 설명 끝의 단위(", 분" 등). 금액(원)은 따로 원 단위로 적는다.
const unitOf = (doc                    )         => /,\s*(분|일|회|개월)(?:\(|$)/.exec(doc ?? '')?.[1] ?? '';

function valueText(key        , v         , doc         )         {
  if (v === null) return '모름';
  if (typeof v === 'boolean') {
    const m = meaningOf(String(v), doc);
    return `${v ? '예' : '아니오'}${m ? `(${m})` : ''}`;
  }
  if (typeof v === 'number') return /Krw$/.test(key) ? won(v) : `${num(v)}${unitOf(doc)}`;
  if (typeof v === 'string') {
    const m = isDate(v) ? null : meaningOf(v, doc);
    return m ? `${v}(${m})` : v;
  }
  if (Array.isArray(v)) {
    if (!v.length) return '없음';
    return v.map((x) => (x && typeof x === 'object' ? `{${objectText(x)}}` : valueText(key, x, doc))).join(', ');
  }
  return objectText(v        );
}

const objectText = (o      )         =>
  Object.entries(o)
    .map(([k, x]) => `${k}=${valueText(k, x)}`)
    .join(', ');

// ① 이 계산에 쓴 사실: 도구에 넘긴 사실을 규칙 입력 정의의 순서대로(같은 입력이면 같은 순서) 적는다.
function facts(name        , args      )           {
  const out           = [];
  const top = tool(name)?.inputSchema.properties ?? {};
  for (const k of ['category', 'purchaseChannel', 'payment']) {
    if (args[k] !== undefined) out.push(`- ${{ category: '품목', purchaseChannel: '구매 경로', payment: '결제 방식' }[k]}: ${valueText(k, args[k], top[k]?.description)}`);
  }
  const input       = args.input ?? {};
  for (const t of TRACKS) {
    const f                   = input[t];
    if (!f) continue;
    const keys = Object.keys(RULES.inputDefs[DEF_OF[t]].properties).filter((k) => f[k] !== undefined);
    out.push(`- [${TRACK_NAME[t]}]${keys.length ? '' : ' 입력한 사실 없음'}`);
    for (const k of keys) out.push(`  - ${labelOf(k, FIELD_DOCS[t][k])}: ${valueText(k, f[k], FIELD_DOCS[t][k])}`);
  }
  const reply                   = args.vendorReply;
  if (reply) {
    const codes = top.vendorReply?.properties?.deductions?.items?.properties?.code?.description;
    const cuts = (reply.deductions ?? []).map((d      ) => `${meaningOf(d.code, codes) ?? d.code} ${won(d.claimedKrw)}${typeof d.unitPriceKrw === 'number' ? `(단가 ${won(d.unitPriceKrw)})` : ''}`);
    out.push(`- 업체 회신: ${reply.receivedOn ?? '받은 날 미입력'} ${STANCE[reply.stance] ?? reply.stance ?? '입장 미입력'}${typeof reply.offeredRefundKrw === 'number' ? `, 제시액 ${won(reply.offeredRefundKrw)}` : ''}${cuts.length ? `, 공제 요구 ${cuts.join(', ')}` : ''}`);
  }
  const events         = args.events ?? [];
  if (events.length) {
    const ev = tool('audit_vendor_reply') .inputSchema.properties.events.items.properties;
    out.push(`- 회수 기록 ${events.length}건${events.length > MAX_EVENTS ? `(앞 ${MAX_EVENTS}건만 적음)` : ''}:`);
    for (const e of events.slice(0, MAX_EVENTS)) {
      out.push(`  - ${e.on ?? '날짜 미입력'} ${meaningOf(e.kind, ev.kind.description) ?? e.kind}${typeof e.amountKrw === 'number' ? ` ${won(e.amountKrw)}` : ''}${e.movementId ? ` / 이동 ${e.movementId}` : ''} / ${e.evidence ? (meaningOf(e.evidence, ev.evidence.description) ?? e.evidence) : '증빙 표시 없음'}`);
    }
  }
  if (args.recoveryHistoryComplete !== undefined) out.push(`- 원장 전체 확인: ${args.recoveryHistoryComplete ? '예' : '아니오'}`);
  if (args.calendar) out.push(`- 사건 휴일 달력: ${args.calendar.from}~${args.calendar.through}`);
  return out.length ? out : ['- 입력한 사실 없음'];
}

function amountText(a      )         {
  if (typeof a.krw === 'number') return won(a.krw);
  if (a.exact && a.bracketKrw) return `정확히 ${a.exact.numerator}/${a.exact.denominator}원(${won(a.bracketKrw[0])}~${won(a.bracketKrw[1])})`;
  return '금액을 확정하지 않음';
}

// 업체 회신 대조가 안에서 다시 계산한 계산 도구 결과(엔진 audit.ts와 같은 사실·기준일·달력·입력판으로 같은 계산을 한 번 더 부른다).
// 대조 결과에 없는 요청액 미확정 사유와 카드 할부 단독 사건의 불수용 통지 기한을 여기서 읽는다.
const TRACK_TOOL                         = { fitness: 'calc_fitness_refund', academy: 'calc_academy_refund', online: 'check_online_withdrawal', installment: 'check_card_defense' };
function entitlement(name        , args      , out      )              {
  const track                     = out.result?.track;
  if (name !== 'audit_vendor_reply' || !track || !args.input?.[track]) return null;
  const ent       = callTool(TRACK_TOOL[track], { asOf: args.asOf, ...(args.calendar ? { calendar: args.calendar } : {}), ...(args.version ? { version: args.version } : {}), input: { [track]: args.input[track] } });
  return ent.status === 'invalid_input' ? null : ent;
}
const needCodes = (out      )           => (out.need          ).map((x) => x.code);

// 요청액을 정하지 않았을 때의 줄: 엔진 요약과 같은 조건·같은 이유로 쓴다. 계산 도구는 적용 제외(체육시설·교육비)나
// 철회 기한 경과·제한 사유(온라인)이면 요약에도 이 줄이 없다. 대조 도구의 이유는 계산 도구 결과로 정한다(audit.ts와 같음).
function requestedLine(name        , out      , ent             )                {
  const r       = out.result ?? {};
  const label = '- 환급·결제취소 요청액(전체)';
  if (name === 'audit_vendor_reply') {
    if (r.track === 'installment') return '- 업체 환급 요청: 다루지 않음(업체 연락 없이 카드 할부 항변만 진행)';
    return `${label}: ${undetermined(ent ? requestedWhy(ent.status, { ...ent.result, need: needCodes(ent) }) : requestedWhy(out.status, { ...r, need: needCodes(out) }))}`;
  }
  if ((name === 'calc_fitness_refund' || name === 'calc_academy_refund') && out.status === 'out_of_scope') return null;
  if (name === 'check_online_withdrawal' && !['withdrawable', 'part_only', 'review'].includes(out.status)) return null;
  return `${label}: ${undetermined(requestedWhy(out.status, { ...r, need: needCodes(out) }))}`;
}

// 남은 금액을 정하지 않은 이유(audit.ts와 같은 순서): 요청액 미확정 → 입금 기록 충돌 → 원장 일부만 확인.
const outstandingWhy = (r      )         =>
  r.requestedRefundKrw === null ? '요청액이 정해지지 않음' : r.recovery?.recoveryEvidence === 'review' ? '입금 기록이 서로 맞지 않음' : '입금 기록 전체가 확인되지 않음';

// ② 금액: 엔진의 금액 행 이름 그대로, 성격을 붙이고 서로 더하지 않는다. 대조·항변 도구는 결과의 핵심 금액을 덧붙인다.
function amounts(name        , out      , ent             )           {
  const r       = out.result ?? {};
  if (name === 'triage_case') return ['- 분류 도구는 금액을 내지 않습니다(계산 도구에서 정함).'];
  const lines = (out.amounts          ).map((a) => `- ${a.includedIn ? '이 중 ' : ''}${a.label}: ${amountText(a)} [${a.natureLabel}]`);
  const hasRequested = (out.amounts          ).some((a) => a.nature === 'requested_refund');
  const requested = !hasRequested && 'requestedRefundKrw' in r && name !== 'check_card_defense' ? requestedLine(name, out, ent) : null;
  if (requested) lines.unshift(requested);
  if (r.calculationBasis) lines.push(`- 산식: ${r.calculationBasis}`);
  if (typeof r.cashRefundFromDefenseKrw === 'number') lines.push(`- 이 항변으로 돌려받는 현금: ${won(r.cashRefundFromDefenseKrw)}`);
  if (typeof r.penaltyCeilingKrw === 'number') lines.push(`- 위약금 상한(총계약대금의 10%, 공제액 아님): ${won(r.penaltyCeilingKrw)}`);
  if (typeof r.netAfterSettlementKrw === 'number') lines.push(`- 상계 합의를 반영한 정산액(요청액과 별도): ${won(r.netAfterSettlementKrw)}`);
  // 원장 전체가 확인돼 받은 돈을 뺀 요청서는 그 서류에 적은 남은 금액을 따로 보인다(요청액과 더하거나 빼지 않음).
  for (const d of r.documents ?? []) {
    if (d.generated && typeof d.requestKrw === 'number' && d.alreadyReceivedKrw > 0) lines.push(`- ${d.title}에 적은 남은 요청액: ${won(d.requestKrw)} (확인된 회수액 ${won(d.alreadyReceivedKrw)}을 뺀 금액)`);
  }
  if (name === 'audit_vendor_reply') {
    const cardOnly = r.track === 'installment';
    if (typeof r.vendorOfferedKrw === 'number') lines.push(`- 업체 제시액: ${won(r.vendorOfferedKrw)}${typeof r.shortfallKrw === 'number' ? ` (요청액과의 차액 ${won(r.shortfallKrw)})` : ''}`);
    for (const d of r.deductions ?? []) {
      lines.push(`- 공제 대조 ${d.label ?? d.code}: 요구 ${won(d.claimedKrw)} → 인정 ${typeof d.allowedKrw === 'number' ? won(d.allowedKrw) : '미정'}, 초과 ${typeof d.excessKrw === 'number' ? won(d.excessKrw) : '미정'}`);
    }
    // 카드 할부 단독 사건은 업체 공제를 대조하지 않고 남은 금액도 내지 않는다(사건표와 같음).
    if (typeof r.unjustifiedDeductionKrw === 'number' && !cardOnly) lines.push(`- 근거를 넘는 공제(확정분): ${won(r.unjustifiedDeductionKrw)}`);
    if (!(out.amounts          ).some((a) => a.nature === 'actual_received')) lines.push(`- 실제 돌려받은 금액(확인분): ${wonOrUnverified(r.actualReceivedKrw)}`);
    if ('outstandingKrw' in r && !cardOnly) lines.push(`- 남은 금액: ${wonOr(r.outstandingKrw, outstandingWhy(r))}`);
  }
  return lines.length ? lines : ['- 금액 행 없음'];
}

// ③ 기한: 도구마다 결과의 날짜 필드를 요약과 같은 이름으로 적는다(행동 묶음은 기한표 그대로).
// 셋째 값은 그 날짜를 정하는 조항(엔진이 그 날짜를 계산하는 경로의 조항)이며 ⑥의 핵심 원문을 고를 때만 쓴다.
const DATE_LABELS                                             = {
  calc_fitness_refund: [['refundDueOn', '법정 반환기한', 'F9'], ['returnedGoodsAdjustmentDueOn', '반환 부가상품 가감 기한', 'C4'], ['generalRefundDueOn', '차액의 확인된 이행기', 'C4']],
  check_online_withdrawal: [['withdrawalDeadline', '철회 기한', 'E1'], ['safeSendBy', '공휴일 확인 전 안전 발송일(달력이 끝날을 덮지 못해 확정 만료일 보류)', 'E1'], ['earliestOrdinaryDeadline', '공급일 기준 조건부 하한(서면 수령일 확인 전)', 'E1'], ['addressDeadlineUpperBound', '주소 기산 기한의 상한', 'E1'], ['effectiveOn', '철회 효력일(서면 발송일)', 'E5'], ['refundDueOn', '판매자 환급 기한(3영업일)', 'E6']],
  check_card_defense: [['dispatchOn', '서면 발송일', 'H4'], ['merchantEffectiveOn', '가맹점 항변 효력일', 'H4'], ['merchantRefusalNoticeDueOn', '가맹점 불수용 통지 기한(5영업일)', 'H5'], ['creditorNoticeConfirmedOn', '카드사 통지 수령 확인일', 'H4'], ['creditorRefusalNoticeDueOn', '카드사 불수용 통지 기한(7영업일)', 'H5'], ['refusalNoticeDueOn', '불수용 통지 기한', 'H5'], ['refusalOn', '불수용 통지일', 'H5']],
};
// 카드 할부 단독 대조의 사건표가 싣는 기한(수신인별 불수용 서면 기한).
const CARD_REPLY_DUES = new Set(['merchantRefusalNoticeDueOn', 'creditorRefusalNoticeDueOn']);

// 카드 ③에 보이는 기한 줄과 그 날짜를 정한 조항. ③과 ⑥(핵심 원문)이 같은 행을 쓰므로 보이지 않는 날짜의 조항은 고르지 않는다.
                                                               
function dateRows(name        , out      , ent             )            {
  const r       = out.result ?? {};
  const rows            = [];
  if (name === 'build_action_pack') {
    // 기한표 행의 첫 조항이 그 기한의 실체 조항이고 뒤의 T0(기간 계산)은 공통 규칙이라 첫 조항만 쓴다.
    for (const row of r.deadlineTable ?? []) {
      const date = row.dueOn ?? (isDate(row.safeSendBy) ? `${row.safeSendBy}(공휴일 확인 전 안전 발송일)` : null);
      rows.push({ line: `- ${row.item}: ${date ?? '날짜 없음'}${isDate(row.doneOn) ? ` (서면 발송 ${row.doneOn})` : ''}`, clause: date && row.clauses?.length ? row.clauses[0] : undefined });
    }
  } else if (name === 'calc_academy_refund') {
    const due = (out.appliedClauses          ).some((c) => c.id === 'LE6') ? 'LE6' : 'L6';
    const contract = r.principalBasis === 'case_contract';
    const byAgreement = contract && r.refundDueOn === r.agreementDueOn;
    if (isDate(r.refundDueOn)) rows.push({ line: `- 반환기한: ${r.refundDueOn}(${byAgreement ? '약정서에 적힌 지급일' : '반환사유 발생일부터 달력일 5일'})`, clause: byAgreement ? 'L9' : due });
    if (isDate(r.statutoryRefundDueOn) && r.statutoryRefundDueOn !== r.refundDueOn) rows.push({ line: `- 법정 반환액 부분의 반환기한: ${r.statutoryRefundDueOn}`, clause: due });
    if (isDate(r.agreementDueOn) && r.agreementDueOn !== r.refundDueOn) rows.push({ line: `- 약정서에 적힌 지급일: ${r.agreementDueOn}`, clause: 'L9' });
    if (isDate(r.statutoryWindowEndsOn) && !isDate(r.refundDueOn) && !isDate(r.statutoryRefundDueOn) && !(contract && r.statutoryRefundKrw === 0)) rows.push({ line: `- 법정 반환기간 끝: ${r.statutoryWindowEndsOn}`, clause: due });
  } else if (name === 'audit_vendor_reply') {
    if (r.track === 'installment' && ent) for (const row of dateRows('check_card_defense', ent, null)) if (row.key && CARD_REPLY_DUES.has(row.key)) rows.push(row);
    if (r.state) rows.push({ line: `- 기한 경과(기준일 ${out.asOf}): ${r.state.overdue ? '예' : '아니오'}` });
  } else {
    const shown = new Set        ();
    // 표시·광고 불일치 경로의 철회 기한은 E4(공급일부터 3개월·안 날부터 30일)가 정한다(행동 묶음 기한표와 같음).
    const withdrawal = r.deadlineBasis === 'mismatch' ? 'E4' : 'E1';
    for (const [k, label, c] of DATE_LABELS[name] ?? []) {
      // 단일 수신인 호환 필드는 수신인별 기한과 같은 날이면 다시 적지 않는다.
      if (!isDate(r[k]) || (k === 'refusalNoticeDueOn' && shown.has(r[k]))) continue;
      shown.add(r[k]);
      rows.push({ line: `- ${label}: ${r[k]}`, clause: k === 'withdrawalDeadline' || k === 'safeSendBy' ? withdrawal : c, key: k });
    }
  }
  return rows;
}

function deadlines(name        , out      , ent             )           {
  if (name === 'triage_case') return ['- 날짜는 계산 도구에서 정합니다.'];
  const lines = dateRows(name, out, ent).map((x) => x.line);
  return lines.length ? lines : ['- 날짜로 정한 기한 없음'];
}

const NEXT_AUDIT                         = {
  close: '모두 돌려받았습니다. 사건을 닫습니다.',
  check_ledger: '입금·취소 기록이 서로 맞지 않습니다. 기록을 정리해 다시 넣습니다.',
  handoff_1372: '1372 상담을 신청합니다(build_action_pack이 사실표를 만듭니다).',
  await_kca: '소비자원 처리 결과를 기다립니다.',
  await_vendor: '업체 회신·입금을 기다리고, 들어오면 기록 전체를 events에 넣어 다시 대조합니다.',
  // 카드 할부 단독 사건(input.installment만)의 다음 단계.
  send_card_notice: 'build_action_pack으로 카드사 할부 항변 통지서를 만들어 서면으로 보냅니다(발송·수령 증빙 보관).',
  await_card_reply: '③의 불수용 통지 기한까지 가맹점·카드사 회신을 확인하고, 회신·청구 기록을 events에 넣어 다시 대조합니다.',
  check_billing_stopped: '다음 카드 명세서에서 남은 할부금 청구가 실제로 멈췄는지 확인합니다(현금 환급은 아님).',
  check_card_facts: 'check_card_defense로 할부 항변 요건과 결과를 확인합니다. 항변할 수 없으면 업체 환급 경로(계산 도구·1372 상담)를 봅니다.',
};
const NEXT_CARD                         = {
  notice_needed: 'build_action_pack으로 카드사 할부 항변 통지서를 만들어 서면으로 보냅니다(발송·수령 증빙 보관).',
  notified: '③의 불수용 통지 기한까지 가맹점·카드사 회신을 확인하고 결과를 다시 넣습니다.',
  deemed_accepted: '카드사에 남은 할부금 청구가 멈췄는지 확인합니다(현금 환급은 아님).',
  ineligible: '할부 항변 대신 업체 환급 경로(계산 도구·1372 상담)를 확인합니다.',
  no_unpaid: '남은 할부금이 없어 항변할 금액이 없습니다. 업체 환급 경로를 확인합니다.',
};
// 할부 항변이 보완 상태인데 물을 사실이 없으면 회신 결과로 고른다(card.ts: 기한 안 불수용 통지, 도달 여부 다툼).
const CARD_REVIEW                         = {
  refused: '수신인이 기한 안에 불수용을 통지했습니다. 1372 상담을 신청합니다(build_action_pack이 사실표를 만듭니다).',
  review: '불수용 통지가 기한 안에 도달했는지(우편·전자문서 기록, 카드사 확인) 확인해 회신 결과를 다시 넣습니다.',
};
const ASK = '⑤의 사실을 사용자에게 물어 입력에 더한 뒤 같은 도구로 다시 부릅니다.';
// 생성형 AI 사용 사실(기획서 6장 고지문 첫 문장, AI 기본법 제31조 제1항). 서버 안내의 AI_NOTICE(protocol.ts)가 이 문장으로 시작한다.
// 긴 도구 연쇄 뒤 첫 응답에서 서버 안내의 고지를 빠뜨리지 않게(3차 끝단 시험 Claude S1·S5) 보통 첫 호출인 triage_case 카드 ⑦에만 싣는다.
const AI_USE = '생성형 AI가 대화를 돕고, 금액·기한·서류 문안은 공개 법령·기준을 대입한 결정적 도구가 만듭니다.';

// ④에 붙이는 넘길 값. 도구는 상태를 저장하지 않으므로 다음 도구에 이 호출의 기준일과 사실을 그대로 다시 넣게 한다(끝단 시험 A3: input.kca 누락).
const inputRef = (args      )         => {
  const ts = TRACKS.filter((t) => args.input?.[t] !== undefined && args.input?.[t] !== null);
  return ts.length ? `${ts.map((t) => `input.${t}`).join('·')} 그대로` : '사용자 말에서 찾은 사실(input)';
};
const pass = (args      , ...extra          )         => [`asOf ${args.asOf}`, inputRef(args), ...extra].join(', ');
const KCA_TOO = 'triage_case에 넣은 input.kca(없으면 null)';
const askAgain = (name        , args      )         => `${ASK} 사용자가 이미 말한 사실이면 묻지 않고 넣습니다(다시 부를 도구: ${name}, 넘길 값: ${pass(args)}에 ⑤의 답만 더함).`;

// ④ 다음 행동 하나: 결과 상태로 정해진 문장 하나를 고르고, 부를 도구와 넘길 값을 붙인다.
function nextAction(name        , args      , out      , gap         )         {
  const r       = out.result ?? {};
  const asking = (out.need          ).length > 0;
  const stopped = out.stops?.length ? `자동 계산하지 않습니다: ${out.stops[0].message}` : null;
  // 행동 묶음의 멈춤은 그 서류(예: 피해구제 사실표)에만 걸리므로 만든 초안이 있으면 초안 확인이 먼저다.
  if (name === 'build_action_pack') {
    const made = (r.documents ?? []).filter((d      ) => d.generated);
    const first = (r.deadlineTable ?? []).find((x      ) => isDate(x.dueOn));
    const cardOnly = !!args.input?.installment && !['fitness', 'online', 'academy'].some((t) => args.input?.[t]);
    const follow = cardOnly
      ? '보낸 뒤에는 check_card_defense에 같은 input.installment와 발송일·수령일을 더해 회신 기한을 확인합니다.'
      : '업체 회신·입금이 생기면 audit_vendor_reply에 같은 input과 vendorReply·events 전체를 넣어 대조합니다.';
    if (made.length) return `초안 ${made.length}건(${made.map((d      ) => d.title).join(', ')})을 확인·수정한 뒤 사용자가 직접 보냅니다${first ? `. 가장 이른 기한: ${first.item} ${first.dueOn}` : ''}. 초안은 documents[].text를 맨 윗줄 머리말부터 고치지 말고 그대로 보여 줍니다. ${follow}`;
    return stopped ?? (asking ? askAgain(name, args) : '만들 서류가 없습니다. 각 서류의 미생성 사유를 확인합니다.');
  }
  // 분류 도구의 멈춤은 그 트랙(예: 피해구제 신청)에만 걸리므로 엔진이 낸 다음 도구를 먼저 보이고 멈춤은 덧붙인다.
  if (name === 'triage_case') {
    const tools           = r.nextTools ?? [];
    if (!tools.length) return stopped ?? '다음 도구: 없음.';
    const passOn = ` 넘길 값: ${pass(args)}(계산 도구에는 해당 트랙만, build_action_pack에는 ${args.input?.kca ? 'input.kca까지 ' : ''}전부). ⑤ 중 사용자 말에 있는 사실은 더하고 없는 것은 null로 둡니다.`;
    return `다음 도구: ${tools.join(' → ')}.${out.stops?.length ? ` 멈춤: ${out.stops.map((x      ) => x.message).join(' ')}` : ''}${passOn}`;
  }
  if (stopped) return stopped;
  if (name === 'audit_vendor_reply') {
    // 제시액과 공제 요구 합계가 결제액과 맞지 않으면 빠진 공제 항목(⑤)부터 채워 다시 대조한다(끝단 시험 A4: 이용분 누락).
    // 입금·취소 기록 충돌(check_ledger)이 겹치면 충돌 안내를 먼저 보이고 다시 묻기를 덧붙인다(3차 끝단 시험 8-3 #5).
    const next                     = r.state?.next;
    if (gap || (out.status === 'review' && asking)) return next === 'check_ledger' ? `${NEXT_AUDIT.check_ledger} ${askAgain(name, args)}` : askAgain(name, args);
    if (!NEXT_AUDIT[next ?? '']) return asking ? askAgain(name, args) : NEXT_AUDIT.await_vendor;
    if (next === 'handoff_1372') return `${NEXT_AUDIT[next]} build_action_pack에 넘길 값: ${pass(args, ...(args.events ? ['events·recoveryHistoryComplete 그대로'] : []), 'parties')}.`;
    if (next === 'send_card_notice') return `${NEXT_AUDIT[next]} 넘길 값: ${pass(args, KCA_TOO, 'parties')}.`;
    if (next === 'check_card_facts') return `${NEXT_AUDIT[next]} 넘길 값: ${pass(args)}.`;
    return NEXT_AUDIT[next ];
  }
  if (name === 'check_card_defense') {
    if (out.status === 'review' || !NEXT_CARD[out.status]) return asking ? askAgain(name, args) : (CARD_REVIEW[r.creditorReplyState ?? r.merchantReplyState] ?? '보완이 필요한 이유를 결과의 안내(notes)에서 확인합니다.');
    if (out.status === 'notice_needed') return `${NEXT_CARD.notice_needed} 넘길 값: ${pass(args, KCA_TOO, 'parties')}.`;
    if (out.status === 'notified') return `${NEXT_CARD.notified} 회신을 확인하면 check_card_defense에 같은 input.installment와 merchantResponseEvidence·creditorResponseEvidence·responseCheckedThrough를 더해 다시 부릅니다.`;
    return NEXT_CARD[out.status];
  }
  if (out.status === 'alternate_route') return `check_online_withdrawal로 같은 교육비의 청약철회 기한·금액을 계산합니다. 넘길 값: asOf ${args.asOf}, 같은 결제의 input.online.`;
  // 요청액이 정해지지 않았는데 물을 사실이 있으면 먼저 묻는다(합의 제안액만 있는 결과도 귀책 선택 등이 남으면 묻기).
  // 체육시설·교육비는 금액이 나와도 물을 사실(예: 사유 발생일)이 남으면 기한·서류가 비므로 먼저 묻는다(끝단 시험 A1).
  // 온라인 철회는 반품 수령일 등이 남아도 철회 통지서를 기한 안에 보내는 것이 먼저다.
  const positive = (nature        )          => (out.amounts          ).some((a) => a.nature === nature && (typeof a.krw === 'number' ? a.krw > 0 : !!a.exact));
  const requested = positive('requested_refund');
  if (asking && (out.status === 'review' || !requested)) return askAgain(name, args);
  if (asking && name !== 'check_online_withdrawal') return `${askAgain(name, args)} 금액은 나왔지만 ⑤가 빠져 기한·서류가 완전하지 않으므로 다시 계산한 뒤 build_action_pack을 부릅니다.`;
  if (requested || positive('annex_reference')) {
    return `build_action_pack으로 서류 초안을 만들어 ③의 기한 안에 사용자가 직접 보냅니다(넘길 값: ${pass(args, KCA_TOO, 'parties')}). 업체가 이미 금액·공제를 말했으면 먼저 audit_vendor_reply에 같은 asOf·input과 vendorReply(제시액·공제 항목 전부)를 넣어 대조합니다.`;
  }
  if (out.status === 'expired' || out.status === 'excluded') return `철회 대신 다른 근거(표시·광고와 다름, 1372 상담)를 확인합니다. build_action_pack이 1372 사실표를 만듭니다(넘길 값: ${pass(args, KCA_TOO)}).`;
  return '돌려받을 금액이 남지 않아 요청서를 만들지 않습니다. 산식과 사실을 확인합니다.';
}

// ⑤ 사용자에게 할 질문과 답을 넣을 곳. 끝단 시험에서 빠졌거나 결과를 바꾸는 핵심 사실만 따로 적고, 나머지는 확인 항목 이름으로 묻는다.
const NEED_ASK                                   = {
  refund_reason_date: ['이사 등 본인 사정으로 더 다닐 수 없게 된 날(또는 업체가 영업을 멈춘 날)이 언제인가요? 그 사정으로 해지를 통지한 날과 같다면 그 날짜를 알려 주세요.', 'input.fitness.reasonOn'],
  facility_registration_and_user_type: ['체육시설로 신고·등록된 곳이고, 회원제가 아닌 일반 회원으로 가입하셨나요?', 'input.fitness.facilityRegistered·eligibleGeneralUser'],
  separate_refund_terms: ['계약서에 환불(반환) 사유나 금액을 따로 정한 조항이 있나요?', 'input.fitness.separateRefundTerms'],
  personal_inability_or_operator_discontinuation: ['이사 등 본인 사정으로 실제로 다닐 수 없게 되었나요, 아니면 업체가 영업을 계속할 수 없게 되었나요?', 'input.fitness.personalReasonPreventsUse·operatorCannotContinue'],
  fault_choice: ['해지 사유를 본인 사정과 업체 사정 중 어느 쪽으로 주장하시겠어요?', 'input.fitness.fault'],
  other_dispute_resolution_terms: ['약관이나 계약서에 이 분쟁의 해결 방법(환불 기준)을 따로 정한 내용이 있나요?', 'input.fitness.otherRemedyAgreement'],
  termination_receipt_date: ['해지 의사가 업체에 도달한 날은 언제이고, 증빙(문자·메일 등)이 있나요?', 'input.fitness.terminatedReceivedOn'],
  covered_distance_contract: ['국내 쇼핑몰·앱에서 사업자에게 산 것인가요(개인 간 중고거래나 해외 직구가 아닌지)?', 'input.online.distanceB2C'],
  contract_document_status: ['주문 확인 메일 같은 계약 내용 서면을 받으셨나요? 판매자 주소가 적혀 있었나요?', 'input.online.documentStatus'],
  contract_document_date: ['주문 확인 메일(계약 내용 서면)을 받은 날은 언제인가요?', 'input.online.documentOn'],
  supply_date: ['물건(서비스)을 받은 날은 언제인가요?', 'input.online.suppliedOn'],
  notice_dispatch_date: ['반품(철회) 의사를 서면·메일로 보낸 날은 언제인가요?', 'input.online.sentOn'],
  seller_return_receipt_date: ['판매자가 반품을 받은 날은 언제인가요(택배 접수일이 아님)?', 'input.online.returnReceivedOn'],
  payment_method: ['무엇으로 결제했나요(현금·계좌이체, 신용카드 등)?', 'input.online.paymentMethod'],
  seller_settlement_status: ['판매자가 카드 대금을 이미 정산받았다고 하나요?', 'input.online.sellerReceivedSettlement'],
  consumer_purpose: ['사업용이 아니라 개인적으로 쓰려고 산 것인가요?', 'input.installment.consumerTransaction'],
  supply_timing: ['대금을 다 내기 전에 서비스·물건을 받기로 한 계약인가요?', 'input.installment.supplyBeforeFull'],
  purchase_credit_arrangement: ['카드 결제 전표의 할부 내역과 카드사 명세서가 같은 거래로 맞나요, 또는 카드사가 그 할부를 확인해 주었나요?', 'input.installment.creditArrangementEvidence'],
  defense_ground: ['남은 할부금을 거절하는 이유(서비스 미제공·폐업·해지 등)를 보여 줄 자료가 있나요?', 'input.installment.ground'],
  merchant_receipt_date: ['가맹점(업체)이 서면을 받은 날은 언제인가요?', 'input.installment.merchantReceivedOn'],
  creditor_receipt_date: ['카드사가 서면을 받은 날은 언제인가요?', 'input.installment.creditorReceivedOn'],
  provider_and_course_classification: ['교육청에 등록된 학원·교습소(또는 독서실·평생교육시설)인가요? 등록증 등으로 확인되나요?', 'input.academy.institution·providerEvidence'],
  authority_for_learner: ['수강생 본인이 신청하나요? 아니라면 법정대리인이나 위임받은 대리인인가요?', 'input.academy.requester'],
  effective_waiver_or_reason_date: ['그만두겠다는 뜻을 학원에 실제로 전달한 날과 방법(문자 등)은 무엇인가요?', 'input.academy.reasonOn·noticeEvidence'],
  academy_reason_date: ['그만두겠다는 뜻을 전달한 날(또는 폐원·교습 불능이 시작된 날)은 언제인가요?', 'input.academy.reasonOn'],
  route_election: ['같은 교육비를 반환 기준(학원법·평생교육법)과 온라인 청약철회 중 어느 쪽으로 청구하시겠어요?', 'input.academy.chosenRoute'],
  recovery_history_complete: ['오늘까지 관련 계좌·카드 내역을 모두 확인했고, 다른 입금이나 취소는 없나요?', 'recoveryHistoryComplete'],
  recovery_proof: ['그 돈이 통장·카드 명세에 실제로 반영된 것을 확인했나요? 입금(승인) 번호가 있나요?', 'events[].evidence·movementId'],
  merchant_contact: ['업체와 지금 연락이 되고, 업체가 어디 있는지 아시나요?', 'input.kca.contactable·locatable'],
  contact_loss_cause: ['연락이 안 되는 것이 폐업·부도 때문인가요?', 'input.kca.lossOfContactDueToBusinessState'],
  consultation_status: ['1372 소비자상담을 이미 받으셨나요? 상담 뒤에도 해결되지 않았나요?', 'input.kca.consulted·unresolvedAfterConsult'],
  relation: ['개인 소비자로서 사업자와 거래한 것인가요?', 'input.kca.relation'],
  claim_evidence: ['계약서·영수증·문자 같은 증빙 자료가 있나요?', 'input.kca.evidence'],
  government_supply: ['국가나 지자체가 운영·공급한 시설·서비스인가요?', 'input.kca.governmentSupplied'],
  other_adr: ['다른 분쟁조정기구에 이미 신청하셨나요?', 'input.kca.otherADR'],
  lawsuit: ['이 일로 소송이 진행 중인가요?', 'input.kca.lawsuitPending'],
  issue_type: ['그만두는 이유가 무엇인가요(단순 해지, 업체 영업 중단, 고장·이전 등 이용 곤란, 광고와 다름 등)?', 'input.fitness.issue'],
  paid_amount: ['실제로 결제한 금액(가입비 포함, 보증금 제외)은 얼마인가요?', 'input.fitness.paidKrw'],
  contract_units: ['계약한 총 횟수(또는 총 일수)는 얼마인가요?', 'input.fitness.totalUnits'],
  used_units: ['지금까지 이용한 횟수(또는 지난 일수)는 얼마인가요?', 'input.fitness.usedUnits'],
  processor_delay_facts: ['판매자 지연 때문에 카드 대금이 실제로 청구·인출됐나요? 그 금액과 기간은요?', 'input.online.consumerChargedDueToDelay·consumerChargedKrw'],
};
// 확인할 사실이 아니라 사용자가 할 일인 항목: 묻지 않고 ④를 따른다.
const NEED_DO                         = {
  notice_to_credit_provider: '묻지 않음. ④대로 통지서를 만들어 카드사에 서면으로 보냅니다',
  send_written_notice_by_deadline: '묻지 않음. ④대로 철회 통지서를 기한 안에 서면으로 보냅니다',
};
const askLine = (code        , label        )         => {
  const q = NEED_ASK[code];
  if (q) return `- ${label} → 질문: "${q[0]}" (넣을 곳: ${q[1]})`;
  return NEED_DO[code] ? `- ${label} → ${NEED_DO[code]}` : `- ${label} → 질문: "이 사항을 알려 주세요."`;
};

// 업체 회신 대조에서 제시액과 공제 요구 합계가 반환 대상 결제액(체육시설 paidKrw, 교육비는 계산 도구가 정한 교습비등, 온라인 priceKrw)보다
// 적으면 공제 항목이 빠졌을 수 있다(예: "절반만 준다"의 이용분). 새 금액은 보이지 않고 ⑤에서 묻기만 한다.
// 엔진의 다음 단계가 공제 대조에 달린 때(1372 상담·업체 회신 대기)만 묻는다. 전부 거절·양도 제안, 결제액을 넘는 제시(사업자 귀책 가산),
// 별도 교재비까지 함께 공제한 학원 회신, 사건 종결·원장 정리·소비자원 대기는 엔진의 다음 단계를 그대로 따른다(종합 감사 FG-02).
const GAP_NEXT = new Set(['handoff_1372', 'await_vendor']);
function replyGap(name        , args      , out      , ent             )          {
  const reply                   = args.vendorReply;
  const track = ['fitness', 'academy', 'online'].find((t) => args.input?.[t]);
  if (name !== 'audit_vendor_reply' || typeof reply?.offeredRefundKrw !== 'number' || !track) return false;
  if (!GAP_NEXT.has(out.result?.state?.next) || reply.stance === 'refuse' || reply.stance === 'transfer_only') return false;
  const f       = args.input[track];
  const base = track === 'academy' ? ent?.result?.coveredPaidKrw : track === 'fitness' ? f.paidKrw : f.priceKrw;
  if (typeof base !== 'number') return false;
  const claimed = (Array.isArray(reply.deductions) ? reply.deductions : []).reduce((s        , d      ) => s + (typeof d?.claimedKrw === 'number' ? d.claimedKrw : 0), 0);
  return reply.offeredRefundKrw + claimed < base;
}
const GAP_LINE =
  '- 업체 제시액과 공제 요구 합계가 반환 대상 결제액과 맞지 않음 → 질문: "업체가 돌려주지 않겠다는 나머지 금액을 무엇이라고 설명했나요(이용분·위약금·수수료 등)?" (넣을 곳: vendorReply.deductions. "절반만 준다"처럼 업체가 남기는 이용분은 used_cost)';

// ⑤ 물어볼 것: 계산에 빠진 사실(분류 도구는 트랙별로 먼저 물을 사실)과 사용자에게 할 질문.
function asks(name        , out      , gap         )           {
  const items                     = [];
  if (name === 'triage_case') {
    const lifelong = (out.appliedClauses          ).some((c) => c.id === 'LE0');
    for (const t of out.result?.tracks ?? []) for (const c of t.nextNeed ?? []) if (!items.some(([x]) => x === c)) items.push([c, needLabels(lifelong)[c]]);
  } else for (const x of out.need          ) items.push([x.code, x.label]);
  const lines = items.map(([c, l]) => askLine(c, l));
  if (gap) lines.push(GAP_LINE);
  return lines.length ? lines : ['- 없음'];
}

// 카드에 보이는 날짜·공제 판정을 정한 조항(⑥ 핵심 원문 고르기용). 대조 도구는 공제 판정 조항을 먼저 쓴다.
function deadlineClauses(name        , out      , ent             )           {
  const shown = dateRows(name, out, ent).flatMap((x) => (x.clause ? [x.clause] : []));
  return name === 'audit_vendor_reply' ? [...(out.result?.deductions ?? []).flatMap((d      ) => d.clauses ?? []), ...shown] : shown;
}

// ⑥ 핵심 원문은 최대 세 개다. 먼저 결정 금액 행(요청액·지급거절 상한·합의 제안액·청구 정지 요청액)과 표시한 기한의 조항에서,
// 조항마다 출처를 앞에서부터 하나씩 번갈아 고른다. 모자라면 나머지 적용 조항에서 같은 방식으로 채운다. 실제로 적용된 조항만 쓴다.
const KEY_LINKS = 3;
const KEY_NATURES = new Set(['requested_refund', 'defense_ceiling', 'annex_reference', 'cancellation_request']);
function keySources(name        , out      , compact      , ent             )           {
  const clauses = compact.appliedClauses          ;
  const sourcesOf = new Map                  (clauses.map((c) => [c.id, c.sources]));
  const key           = [];
  const add = (id        )       => {
    if (sourcesOf.has(id) && !key.includes(id)) key.push(id);
  };
  for (const a of out.amounts          ) if (KEY_NATURES.has(a.nature)) for (const c of a.clauses ?? []) add(c);
  for (const c of deadlineClauses(name, out, ent)) add(c);
  const rest = clauses.map((c) => c.id).filter((id) => !key.includes(id));
  const picked           = [];
  for (const group of [key, rest]) {
    for (let depth = 0; picked.length < KEY_LINKS && group.some((id) => sourcesOf.get(id) .length > depth); depth++) {
      for (const id of group) {
        const s = sourcesOf.get(id) [depth];
        if (s !== undefined && !picked.includes(s)) picked.push(s);
        if (picked.length === KEY_LINKS) break;
      }
    }
  }
  return picked;
}

// ⑥ 근거: 적용 조항 ID 한 줄과 핵심 원문 링크 최대 세 개. 전체 출처(이름·시행일·확인일)는 구조 결과 sources에만 둔다.
function grounds(name        , out      , compact      , ent             )           {
  const clauses = compact.appliedClauses          ;
  if (!clauses.length) return ['- 인용 조항 없음'];
  const lines = [`- 적용 조항: ${clauses.map((c) => c.id).join('·')}`];
  for (const id of keySources(name, out, compact, ent)) lines.push(`- 원문 ${id} ${headPhrase(compact.sources[id].title)}: ${compact.sources[id].url}`);
  return lines;
}

// 구조 결과: 조항마다 펼쳐 둔 출처를 sources 사전으로 모은다. 조항의 기준일(asOf)은 모든 조항이 규칙 확인일과 같아 뺀다.
function structured(out      )       {
  if (!Array.isArray(out.appliedClauses)) return out;
  const sources       = {};
  const appliedClauses = out.appliedClauses.map((c      ) => {
    for (const s of c.citations) {
      if (sources[s.id]) continue;
      const { id: _id, ...rest } = s;
      sources[s.id] = rest;
    }
    return { id: c.id, title: c.title, locator: c.locator, sources: c.citations.map((s      ) => s.id) };
  });
  const { appliedClauses: _a, disclaimer, ...rest } = out;
  return { ...rest, appliedClauses, sources, disclaimer };
}

function renderCard(name        , args      , out      , compact       = structured(out))         {
  const title = tool(name)?.title ?? name;
  const head = `[정산 카드] ${title} · 기준일 ${out.asOf ?? args?.asOf ?? '미입력'} · 규칙판 ${out.rulesVersion}(규칙 확인 ${out.rulesVerifiedOn}, 다음 확인 예정 ${out.rulesNextCheckOn})`;
  if (out.status === 'invalid_input') {
    const errs = (out.errors          ).slice(0, 10).map((e) => `- ${e.path}: ${e.message}`);
    return [head, `판정: ${out.statusLabel}(계산하지 않음)`, ...errs, '다음 행동: 입력 형식을 고쳐 같은 도구로 다시 부릅니다.', `※ ${out.disclaimer}.`].join('\n');
  }
  const ent = entitlement(name, args, out);
  const gap = replyGap(name, args, out, ent);
  return [
    head,
    `판정: ${out.statusLabel}`,
    '① 이 계산에 쓴 사실(사용자 말과 다르면 고쳐 다시 계산)',
    ...facts(name, args),
    '② 금액(서로 더하지 않음)',
    ...amounts(name, out, ent),
    '③ 기한',
    ...deadlines(name, out, ent),
    '④ 다음 행동',
    `- ${nextAction(name, args, out, gap)}`,
    '⑤ 물어볼 것',
    ...asks(name, out, gap),
    '⑥ 근거 조항과 핵심 원문(전체 출처는 구조 결과 sources)',
    ...grounds(name, out, compact, ent),
    `⑦ ${name === 'triage_case' ? `첫 응답 맨 앞 고지(AI 기본법 제31조 제1항): ${AI_USE} ` : ''}${out.disclaimer}.`,
  ].join('\n');
}

// tools/call 결과: [정산 카드, 구조 결과 JSON(들여쓰기 없음)] + 같은 구조의 structuredContent.
// 빌더 코드에서도 이 함수를 부르면 MCP 서버와 같은 결과가 나온다(엔진 값만 필요하면 callTool).
function presentResult(name        , args         ) {
  const out       = callTool(name, args);
  const compact = structured(out);
  const a       = args && typeof args === 'object' && !Array.isArray(args) ? (args        ) : {};
  return {
    content: [
      { type: 'text', text: renderCard(name, a, out, compact) },
      { type: 'text', text: JSON.stringify(compact) },
    ],
    structuredContent: compact,
    isError: out.status === 'invalid_input',
  };
}
return { NEXT_AUDIT, AI_USE, structured, renderCard, presentResult };
})();
// ---- mcp/protocol.ts
const __m_mcp_protocol = (() => {
// MCP JSON-RPC 2.0 처리부: stdio 서버와 HTTP 핸들러가 함께 쓴다. 두 판을 함께 받는 dual-era 서버다.
// 레거시(2025-11-25 이전): initialize 핸드셰이크·ping·tools/list·tools/call. 응답은 종전과 같은 글자다.
// 현행(2026-07-28, https://modelcontextprotocol.io/specification/2026-07-28): 핸드셰이크 없이 요청마다 params._meta에
// 판본·클라이언트 능력을 싣는다. server/discover를 제공하고, 모든 결과에 resultType과 serverInfo(_meta)를,
// 발견·목록 결과에 캐시 힌트(ttlMs·cacheScope)를 단다. 도구 결과의 content·structuredContent·isError는 두 판이 같은 글자다.
const { ENGINE_VERSION } = __m_src_output;
const { OUTPUT_RULES_VERSION, RULES } = __m_src_rules;
const { DOC_HEADER } = __m_src_text;
const { TOOLS, mcpToolList } = __m_src_tools;
const { AI_USE, presentResult } = __m_mcp_present;

const SUPPORTED_PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
// 요청별 메타데이터 방식(현행) 판본. 레거시 판본은 initialize로만 협상한다.
const MODERN_PROTOCOL_VERSIONS = ['2026-07-28'];
const ALL_PROTOCOL_VERSIONS = [...MODERN_PROTOCOL_VERSIONS, ...SUPPORTED_PROTOCOL_VERSIONS];
// 현행판 _meta 키(basic/index#_meta)와 MCP 명세 오류 코드(basic/index#error-codes).
const META_VERSION = 'io.modelcontextprotocol/protocolVersion';
const META_CAPABILITIES = 'io.modelcontextprotocol/clientCapabilities';
const META_SERVER_INFO = 'io.modelcontextprotocol/serverInfo';
const HEADER_MISMATCH = -32020;
const UNSUPPORTED_PROTOCOL_VERSION = -32022;
// 도구 목록과 서버 정보는 배포된 묶음 안에서 바뀌지 않고 사용자별 값이 없다(server/utilities/caching).
const CACHE_HINT = { ttlMs: 3_600_000, cacheScope: 'public' };
const SERVER_INFO = { name: 'refund-agent-engine', title: '환불 받기 에이전트 엔진', version: ENGINE_VERSION };
// 끝단 시험(e2e/report.md)의 웹 검색 우회·사실 누락·서류 머리말 변경을 막으려고 지켜야 할 규칙을 앞에 둔다(안내가 잘려도 앞부분은 남게).
// 첫 응답의 생성형 AI 사전 고지(AI 기본법 제31조 제1항)와 이용자 본인의 확인·발송은 기획서 6장(법적 경계와 고지문)의 고지 문안 그대로다(종합 감사 FG-04).
const AI_NOTICE = `${AI_USE} 모든 결과는 참고용 계산이며, 최종 확인과 서류 발송은 이용자 본인이 합니다.`;
const INSTRUCTIONS =
  '필수: 한국 소비자 환불·중도해지·청약철회·카드 할부 항변·학원 교습비 반환·환불 요청서 질문에는 웹 검색이나 직접 계산·임의 서류 작성으로 대신하지 말고 이 서버 도구를 triage_case부터 부르세요. ' +
  'MUST call these tools (triage_case first) instead of web search or your own math for Korean refund, withdrawal, card-installment and academy-fee disputes. ' +
  `첫 응답 맨 앞에서 생성형 AI 사용을 먼저 알리세요(AI 기본법 제31조 제1항): "${AI_NOTICE}" 서류를 대신 보내거나 최종 판단을 내리지 말고, 발송과 판단은 이용자가 하게 하세요. ` +
  `${RULES.title}(규칙판 ${OUTPUT_RULES_VERSION}, 기준일 ${RULES.asOf})을 대입하는 결정적 도구입니다. 헬스장·PT·요가·필라테스 중도해지, 학원·교습소·독서실·평생교육시설 교습비 반환, 온라인 구매 청약철회 환불을 돕습니다. ` +
  '순서: triage_case → calc_fitness_refund·calc_academy_refund·check_online_withdrawal·check_card_defense → build_action_pack → (업체 회신·입금 후) audit_vendor_reply. 결과 카드 ④의 다음 도구와 넘길 값을 따르세요. ' +
  '상황별 다음 도구: 업체가 금액·공제를 말함 → 계산 도구 → audit_vendor_reply → build_action_pack. 입금·카드 취소 → audit_vendor_reply(events 전체) → build_action_pack(같은 events). 귀책 다툼 → calc_fitness_refund(fault disputed) → 사용자가 고른 뒤 다시. 카드 할부·폐업 → check_card_defense → build_action_pack(input.installment와 input.kca) → 통지 뒤 check_card_defense(수령일·회신). 온라인 반품 → check_online_withdrawal → build_action_pack. 학원 → calc_academy_refund → audit_vendor_reply → build_action_pack. ' +
  '결과를 바꾸는 사실(등록 시설·별도 환불 규정·이용 불가 사유와 그 날짜·국내 통신판매·소비 목적·신용 약정·학원 등록 유형·신청인·포기 의사 전달)은 사용자 말에서 찾아 넣고, 말하지 않았으면 짐작하지 말고 null로 둔 뒤 물어보세요. need가 있으면 그 사실을 먼저 물어보세요. ' +
  '도구는 상태를 저장하지 않습니다. 앞 도구에 넣은 사실(input의 각 트랙과 input.kca)을 다음 도구에도 빠짐없이 다시 넣으세요. 폐업·연락 두절(input.kca)을 build_action_pack에서 빼면 피해구제 서류 안전 멈춤이 작동하지 않습니다. ' +
  '금액·기한·조문은 도구 출력을 그대로 쓰고 직접 계산·반올림·합산·변형하지 마세요. 분수·범위 금액은 범위 그대로 보이고, 요청 환급액·지급거절 상한·실제 입금액을 더하지 마세요. 분쟁해결기준 합의 제안액은 청구액이 아닙니다. 귀책은 사용자가 고릅니다. 업체 제시액과의 차액은 audit_vendor_reply로 받고 직접 빼지 마세요. ' +
  `서류는 build_action_pack 결과 documents[].text를 맨 윗줄 "${DOC_HEADER}"부터 끝까지 고치지 말고 그대로 보여 주세요. 보내지 않는 초안이며, 다른 도구(캘린더·메시지 등)는 사용자가 확인한 뒤에만 씁니다. ` +
  'asOf는 사용자가 말한 날짜, 없으면 오늘 날짜이며 같은 사건을 다시 계산할 때는 같은 asOf를 씁니다. 입금·카드 취소가 생길 때마다 지금까지의 기록 전체를 events(movementId·evidence 포함)로 넣으세요. ' +
  `모든 결과는 "${RULES.disclaimer}"입니다.`;

                                

// 요청 id는 문자열 또는 정수다(basic#requests: null 불가). 오류 응답은 읽은 id만 되돌리고, 읽지 못했으면 id를 뺀다(null을 쓰지 않음).
const isRequestId = (v         )                       => typeof v === 'string' || (typeof v === 'number' && Number.isInteger(v));
const rpcError = (id         , code        , message        , data          ) => ({ jsonrpc: '2.0', ...(isRequestId(id) ? { id } : {}), error: data === undefined ? { code, message } : { code, message, data } });

// 지원하지 않는 판본(versioning#protocol-version-negotiation): 지원 판본 목록과 요청 판본을 data에 싣는다.
const unsupportedVersion = (id         , requested         ) =>
  rpcError(id, UNSUPPORTED_PROTOCOL_VERSION, 'Unsupported protocol version', { supported: ALL_PROTOCOL_VERSIONS, requested });

// tools/call의 arguments는 객체다(CallToolRequest). 아니면 도구 결과가 아니라 프로토콜 오류 -32602다(server/tools#error-handling).
const argumentsError = (m      , params      )              =>
  params.arguments !== undefined && (params.arguments === null || typeof params.arguments !== 'object' || Array.isArray(params.arguments))
    ? rpcError(m.id, -32602, "Invalid params for tools/call: 'arguments' must be an object")
    : null;

// 도구 목록은 한 쪽으로 다 주고 nextCursor를 내지 않으므로, 받은 cursor는 모두 잘못된 값이다(server/utilities/pagination: -32602 SHOULD).
const cursorError = (m      , params      )              =>
  params.cursor !== undefined && params.cursor !== null ? rpcError(m.id, -32602, 'Invalid params for tools/list: unknown cursor (this server returns every tool on one page)') : null;

const metaOf = (m      )              => {
  const meta = m.params && typeof m.params === 'object' ? m.params._meta : undefined;
  return meta && typeof meta === 'object' && !Array.isArray(meta) ? meta : null;
};

// 현행판 요청인지: server/discover이거나 _meta에 현행판 필드(판본·클라이언트 능력)가 있다. 다만 _meta 판본이 레거시 판본이면
// 레거시로 본다. initialize는 판을 고르는 요청이라 늘 레거시다(versioning#backward-compatibility-with-initialization-based-versions).
function isModernRequest(m         )          {
  if (!m || typeof m !== 'object' || Array.isArray(m)) return false;
  const msg = m        ;
  if (msg.method === 'initialize') return false;
  if (msg.method === 'server/discover') return true;
  const meta = metaOf(msg);
  if (!meta || !(META_VERSION in meta || META_CAPABILITIES in meta)) return false;
  return !(typeof meta[META_VERSION] === 'string' && SUPPORTED_PROTOCOL_VERSIONS.includes(meta[META_VERSION]));
}

const modernResult = (body      )       => ({ resultType: 'complete', ...body, _meta: { [META_SERVER_INFO]: SERVER_INFO } });

// 현행판: 요청마다 판본·능력을 확인하고 상태 없이 처리한다. 지원하는 메서드는 server/discover·tools/list·tools/call뿐이다(ping은 현행판에 없음).
function handleModern(m      )       {
  const meta = metaOf(m) ?? {};
  const version = meta[META_VERSION];
  if (typeof version !== 'string') return rpcError(m.id, -32602, `Invalid params: missing _meta "${META_VERSION}"`);
  // _meta에 레거시 판본을 적은 server/discover: 그 판본은 initialize로만 열므로 요청별 _meta로 쓸 수 있는 판본만 알린다(같은 값으로 다시 보내지 않게).
  if (SUPPORTED_PROTOCOL_VERSIONS.includes(version)) {
    return rpcError(m.id, UNSUPPORTED_PROTOCOL_VERSION, `Unsupported protocol version: ${version} is negotiated with initialize, not per-request _meta`, { supported: MODERN_PROTOCOL_VERSIONS, requested: version });
  }
  if (!MODERN_PROTOCOL_VERSIONS.includes(version)) return unsupportedVersion(m.id, version);
  const caps = meta[META_CAPABILITIES];
  if (!caps || typeof caps !== 'object' || Array.isArray(caps)) return rpcError(m.id, -32602, `Invalid params: missing _meta "${META_CAPABILITIES}"`);
  const params       = m.params;
  let result      ;
  switch (m.method) {
    case 'server/discover':
      result = modernResult({ supportedVersions: ALL_PROTOCOL_VERSIONS, capabilities: { tools: {} }, instructions: INSTRUCTIONS, ...CACHE_HINT });
      break;
    case 'tools/list':
      if (cursorError(m, params)) return cursorError(m, params);
      result = modernResult({ tools: mcpToolList(), ...CACHE_HINT });
      break;
    case 'tools/call':
      if (typeof params.name !== 'string' || !TOOLS.some((t) => t.name === params.name)) return rpcError(m.id, -32602, `Unknown tool: ${String(params.name)}`);
      if (argumentsError(m, params)) return argumentsError(m, params);
      result = modernResult(presentResult(params.name, params.arguments ?? {}));
      break;
    default:
      return rpcError(m.id, -32601, `Method not found: ${m.method}`);
  }
  return { jsonrpc: '2.0', id: m.id, result };
}

function handle(msg         )              {
  if (!msg || typeof msg !== 'object' || Array.isArray(msg)) return rpcError(undefined, -32600, 'Invalid Request');
  const m = msg        ;
  // 형식이 틀린 메시지는 id가 없어도 알림으로 보지 않고 -32600으로 답한다(basic#messages). id는 문자열·정수만 받는다.
  if (m.jsonrpc !== '2.0' || typeof m.method !== 'string') return rpcError(m.id, -32600, 'Invalid Request');
  const isNotification = !('id' in m);
  if (!isNotification && !isRequestId(m.id)) return rpcError(undefined, -32600, 'Invalid Request: id must be a string or integer');
  // 알림(notifications/cancelled 등)에는 두 판 모두 응답하지 않는다. 계산은 동기라 취소할 진행 중 요청이 없다.
  if (isModernRequest(m)) return isNotification ? null : handleModern(m);
  const params       = m.params && typeof m.params === 'object' ? m.params : {};
  let result      ;
  switch (m.method) {
    case 'initialize': {
      const requested = params.protocolVersion;
      result = {
        protocolVersion: SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : SUPPORTED_PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      };
      break;
    }
    case 'ping':
      result = {};
      break;
    case 'tools/list':
      if (cursorError(m, params)) return isNotification ? null : cursorError(m, params);
      result = { tools: mcpToolList() };
      break;
    case 'tools/call': {
      if (typeof params.name !== 'string' || !TOOLS.some((t) => t.name === params.name)) {
        return isNotification ? null : rpcError(m.id, -32602, `Unknown tool: ${String(params.name)}`);
      }
      if (argumentsError(m, params)) return isNotification ? null : argumentsError(m, params);
      // 맨 앞은 사람이 읽는 정산 카드, 그 뒤는 구조 결과 JSON 한 번(structuredContent와 같은 값, outputSchema 선언).
      result = presentResult(params.name, params.arguments ?? {});
      break;
    }
    default:
      if (isNotification) return null;
      return rpcError(m.id, -32601, `Method not found: ${m.method}`);
  }
  return isNotification ? null : { jsonrpc: '2.0', id: m.id, result };
}

// JSON-RPC 배치는 2025-03-26 이하 판에만 있다(2025-06-18 changelog에서 제거, 현행판 stdio·HTTP는 메시지 하나씩).
const BATCH_PROTOCOL_VERSIONS = ['2025-03-26', '2024-11-05'];

// 구문 분석이 끝난 메시지 하나 또는 배치. 응답할 것이 없으면(알림만) null.
// version은 HTTP 머리글 판본이나 stdio에서 initialize로 협상한 판본이다. 현행판 요청이 섞였거나 그 판본이 2025-06-18 이후면 배치를 거절한다.
function handleParsed(msg         , version                = null)                       {
  if (Array.isArray(msg)) {
    if (!msg.length) return rpcError(undefined, -32600, 'Invalid Request');
    if (msg.some(isModernRequest) || (version !== null && !BATCH_PROTOCOL_VERSIONS.includes(version))) {
      return rpcError(undefined, -32600, 'Invalid Request: JSON-RPC batching is not supported in this protocol version; send one message at a time');
    }
    const replies = msg.map(handle).filter((x)            => x !== null);
    return replies.length ? replies : null;
  }
  return handle(msg);
}

// stdio 연결 하나의 상태: initialize로 협상한 레거시 판본(배치를 받을지 정할 때만 쓴다).
                                                         

function handleLine(line        , session          )                {
  if (!line.trim()) return null;
  let msg         ;
  try {
    msg = JSON.parse(line);
  } catch {
    return JSON.stringify(rpcError(undefined, -32700, 'Parse error'));
  }
  const reply = handleParsed(msg, session?.protocolVersion ?? null);
  if (session && reply && !Array.isArray(reply) && reply.result && (msg        ).method === 'initialize') session.protocolVersion = reply.result.protocolVersion;
  return reply ? JSON.stringify(reply) : null;
}
return { SUPPORTED_PROTOCOL_VERSIONS, MODERN_PROTOCOL_VERSIONS, ALL_PROTOCOL_VERSIONS, META_VERSION, META_CAPABILITIES, META_SERVER_INFO, HEADER_MISMATCH, UNSUPPORTED_PROTOCOL_VERSION, AI_NOTICE, isRequestId, rpcError, unsupportedVersion, isModernRequest, handle, BATCH_PROTOCOL_VERSIONS, handleParsed, handleLine };
})();
// ---- mcp/http.ts
const __m_mcp_http = (() => {
// MCP Streamable HTTP(JSON 응답 방식) 핸들러: fetch 표준 Request → Response. 세션·SSE 없이 POST만 받는다.
// Node 어댑터(mcp/http-node.ts), 서버리스 런타임, 빌더 어디에나 그대로 붙일 수 있도록 Node 전용 API를 쓰지 않는다.
// 두 판을 함께 받는다. 레거시 요청은 종전과 같고, 현행판(2026-07-28) 요청은 머리글(MCP-Protocol-Version·Mcp-Method·Mcp-Name)을
// 본문과 대조하고 판본 오류는 400, 없는 메서드는 404로 돌려준다(basic/transports/streamable-http#request-metadata).
const { ALL_PROTOCOL_VERSIONS, HEADER_MISMATCH, MODERN_PROTOCOL_VERSIONS, handleParsed, isModernRequest, isRequestId, rpcError, unsupportedVersion } = __m_mcp_protocol;

                           
                                                                        
                                            
                        
  

                                

const LOCAL_ORIGIN = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;
const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };
// Mcp-Name을 머리글로 옮기는 메서드와 그 본문 값(params.name 또는 params.uri).
const NAMED                         = { 'tools/call': 'name', 'prompts/get': 'name', 'resources/read': 'uri' };
// 현행판 오류 중 HTTP 400으로 돌려주는 것: 잘못된 매개변수(_meta 누락 포함)·머리글 불일치·클라이언트 능력 누락·판본 미지원·잘못된 요청.
const MODERN_400 = new Set([-32600, -32602, HEADER_MISMATCH, -32021, -32022]);

const json = (status        , body         )           => new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
const plain = (status        , text        , extra                         = {})           =>
  new Response(text, { status, headers: { 'content-type': 'text/plain; charset=utf-8', ...extra } });

// q=0은 그 형식을 받지 않는다는 뜻이다(RFC 9110 12.4.2). JSON을 받을 수 있는 항목 중 q가 0보다 큰 것이 있어야 한다.
function acceptsJson(accept               )          {
  if (!accept) return true;
  return accept.split(',').some((part) => {
    const [type, ...params] = part.split(';').map((x) => x.trim().toLowerCase());
    const q = params.find((p) => p.startsWith('q='));
    if (q !== undefined && !(Number(q.slice(2)) > 0)) return false;
    return type === 'application/json' || type === 'application/*' || type === '*/*';
  });
}

// 머리글 값: 보이는 ASCII·공백·탭만 허용하고, "=?base64?…?=" 표지는 UTF-8로 풀어 비교한다(streamable-http#value-encoding).
// 표지로 시작하고 끝나는 값은 반드시 Base64로 읽는다. 표준 Base64(길이 4의 배수, 끝의 = 두 개까지)·UTF-8이 아니면 null(-32020).
const SENTINEL_HEAD = '=?base64?';
const SENTINEL_TAIL = '?=';
function headerValue(raw        )                {
  if (!/^[\x20-\x7E\t]*$/.test(raw)) return null;
  if (!raw.startsWith(SENTINEL_HEAD) || !raw.endsWith(SENTINEL_TAIL)) return raw;
  const b64 = raw.slice(SENTINEL_HEAD.length, raw.length - SENTINEL_TAIL.length);
  if (raw.length < SENTINEL_HEAD.length + SENTINEL_TAIL.length || b64.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(b64)) return null;
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)));
  } catch {
    return null;
  }
}

// 현행판 머리글 검증(streamable-http#server-validation). 문제가 있으면 HeaderMismatch(-32020) 오류를 돌려준다.
function modernHeaderError(headers         , msg         )              {
  // 배치와 형식이 틀린 메시지는 처리부가 -32600(400)으로 답한다. 이 판은 HTTP 알림의 머리글 요건을 정하지 않는다(알림은 202로 받는다).
  if (!msg || typeof msg !== 'object' || Array.isArray(msg)) return null;
  const m = msg        ;
  if (m.jsonrpc !== '2.0' || typeof m.method !== 'string' || !('id' in m) || !isRequestId(m.id)) return null;
  const mismatch = (text        )       => rpcError(m.id, HEADER_MISMATCH, `Header mismatch: ${text}`);
  const body = m.params?._meta?.['io.modelcontextprotocol/protocolVersion'];
  const version = headers.get('mcp-protocol-version');
  if (version === null) return mismatch('missing MCP-Protocol-Version header');
  if (version !== body) return mismatch(`MCP-Protocol-Version header value '${version}' does not match body value '${String(body)}'`);
  // Base64 표지는 Mcp-Name·Mcp-Param에만 쓰므로 Mcp-Method는 그대로 비교한다.
  const method = headers.get('mcp-method');
  if (method === null) return mismatch('missing Mcp-Method header');
  if (!/^[\x20-\x7E\t]*$/.test(method)) return mismatch('Mcp-Method header has invalid characters');
  if (method !== m.method) return mismatch(`Mcp-Method header value '${method}' does not match body value '${String(m.method)}'`);
  const field = NAMED[m.method];
  if (field) {
    // 본문 이름이 문자열이 아니면 머리글과 비교할 수 없다. 같은 글자의 불일치처럼 보이지 않게 잘못된 매개변수로 답한다(종합 감사 FG-11).
    if (typeof m.params?.[field] !== 'string') return rpcError(m.id, -32602, `Invalid params: params.${field} must be a string`);
    const rawName = headers.get('mcp-name');
    if (rawName === null) return mismatch('missing Mcp-Name header');
    const name = headerValue(rawName);
    if (name === null) return mismatch('Mcp-Name header has invalid characters or encoding');
    if (name !== m.params?.[field]) return mismatch(`Mcp-Name header value '${name}' does not match body value '${String(m.params?.[field])}'`);
  }
  return null;
}

async function handleRequest(request         , options              = {})                    {
  const origin = request.headers.get('origin');
  if (origin !== null && !(options.allowOrigin ?? ((o        ) => LOCAL_ORIGIN.test(o)))(origin)) return plain(403, 'Forbidden origin');
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: { allow: 'POST, OPTIONS' } });
  // 서버가 먼저 보내는 SSE 스트림과 세션 종료는 제공하지 않는다(현행판도 이전 클라이언트의 GET·DELETE에는 405).
  if (request.method !== 'POST') return plain(405, 'Method Not Allowed: this MCP endpoint accepts POST only', { allow: 'POST, OPTIONS' });
  const contentType = (request.headers.get('content-type') ?? '').split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') return plain(415, 'Content-Type must be application/json');
  if (!acceptsJson(request.headers.get('accept'))) return plain(406, 'This endpoint responds with application/json');
  const text = await request.text();
  if (new TextEncoder().encode(text).length > (options.maxBodyBytes ?? 1_000_000)) return plain(413, 'Request body too large');
  let msg         ;
  try {
    msg = JSON.parse(text);
  } catch {
    return json(400, rpcError(undefined, -32700, 'Parse error'));
  }
  const single = msg && typeof msg === 'object' && !Array.isArray(msg) ? (msg        ) : null;
  // 모르는 판본 머리글: 지원 판본 목록을 담은 UnsupportedProtocolVersionError(-32022)와 400. 레거시 클라이언트는 협상한 판본만 보낸다.
  const version = request.headers.get('mcp-protocol-version');
  if (version !== null && !ALL_PROTOCOL_VERSIONS.includes(version)) return json(400, unsupportedVersion(single?.id, version));
  const modern = (version !== null && MODERN_PROTOCOL_VERSIONS.includes(version)) || (Array.isArray(msg) ? msg.some(isModernRequest) : isModernRequest(msg));
  if (modern) {
    const bad = modernHeaderError(request.headers, msg);
    if (bad) return json(400, bad);
  }
  // 배치는 머리글 판본이 2025-03-26 이하이거나 없을 때(레거시 초기 요청)만 받는다.
  const reply = handleParsed(msg, version);
  if (reply === null) return new Response(null, { status: 202 });
  if (Array.isArray(reply)) return json(200, reply);
  // 받을 수 없는 입력(잘못된 요청·id를 읽지 못한 오류)은 두 판 모두 400이다(streamable-http#sending-messages).
  if (reply.error && (reply.error.code === -32600 || !('id' in reply))) return json(400, reply);
  if (modern && reply.error) return json(reply.error.code === -32601 ? 404 : MODERN_400.has(reply.error.code) ? 400 : 200, reply);
  return json(200, reply);
}
return { handleRequest };
})();
// ---- mcp/warmup.ts
const __m_mcp_warmup = (() => {
// 묶음을 불러올 때 도구 7개를 가상 입력으로 한 번씩 실행해 V8 지연 컴파일을 시작 단계로 옮긴다.
// 결과는 버리고 모듈 상태를 바꾸지 않는다(같은 입력이면 예열 여부와 관계없이 같은 바이트, bundle.test가 stdio와 대조).
// Cloudflare Workers 무료(요청당 CPU 10ms, 시작 1s)에서 새 isolate의 첫 요청 비용을 줄이려는 것이다.
const { handle } = __m_mcp_protocol;

const FIT = {
  provider: 'facility_pt', issue: 'termination', fault: 'consumer', unit: 'session', stage: 'after',
  paidKrw: 900000, totalUnits: 20, usedUnits: 4, unitPriceKrw: 45000, usageEvidence: 'agreed',
  facilityRegistered: true, eligibleGeneralUser: true, separateRefundTerms: false, personalReasonPreventsUse: true, reasonOn: '2027-01-11',
};
const ANNEX = { provider: 'fitness_facility', issue: 'termination', fault: 'disputed', unit: 'day', stage: 'after', paidKrw: 310000, totalUnits: 181, usedUnits: 47 };
const YOGA = {
  provider: 'yoga', issue: 'termination', fault: 'consumer', unit: 'session', stage: 'after', paidKrw: 480000, agreedKrw: 480000,
  totalUnits: 24, usedUnits: 6, agreedPenaltyKrw: 48000, contractCalendarMonths: 3, withinContractTerm: true, penaltyOrRefundRestriction: true, continuousSupply: true,
  separateRefundTerms: true, refundTermsValidity: 'valid', unitPriceKrw: 20000, terminationReceived: true, terminatedReceivedOn: '2027-01-10',
};
const ONLINE = {
  distanceB2C: true, reason: 'ordinary', goodsType: 'physical', priceKrw: 129000, documentOn: '2027-01-05', suppliedOn: '2027-01-06',
  noticeMode: 'written', sentOn: '2027-01-08', returnReceivedOn: '2027-01-11', paymentMethod: 'credit_card', priceFullyPaid: true,
  sellerReceivedSettlement: false, authorizedPriceKrw: 129000,
};
const CARD = {
  channel: 'credit_card', consumerTransaction: true, supplyBeforeFull: true, originalInstallmentContract: true,
  creditArrangementEvidence: 'issuer_confirms_purchase_credit', priceKrw: 600000, termMonths: 5, payments: 6,
  paidInstallmentsKrw: [100000], unpaidInstallmentsKrw: [100000, 100000, 100000, 100000, 100000], ground: 'supply_missing_by_due_date',
  notice: 'written_sent', recipient: 'both', sentOn: '2027-01-12', merchantReceivedOn: '2027-01-13', creditorReceivedOn: '2027-01-14',
};
const KCA = { businessState: 'open', contactable: true, locatable: true, relation: 'consumer_business', evidence: 'substantiated' };
const ACADEMY = {
  institution: 'registered_academy', providerEvidence: 'verified', requester: 'adult_learner', reason: 'learner_withdrawal', noticeEvidence: 'effective',
  reasonOn: '2027-01-11', stage: 'started', period: 'over_one_month', mode: 'onsite', billing: 'period', paidKrw: 690000, feeEvidence: 'itemized',
  feeLines: [
    { kind: 'tuition', amountKrw: 660000, scope: 'included_paid_component', evidence: 'verified' },
    { kind: 'separate_book_sale', amountKrw: 30000, scope: 'separate_sale', evidence: 'verified' },
  ],
  billingMonths: [{ role: 'current', paidKrw: 220000 }, { role: 'future', paidKrw: 440000 }], monthAllocationEvidence: 'verified',
  totalMinutes: 960, elapsedMinutes: 240, scheduleEvidence: 'verified',
};
const EVENTS = [
  { kind: 'cash_refund', on: '2027-01-20', amountKrw: 300000, movementId: 'w1', evidence: 'posted' },
  { kind: 'card_cancellation', on: '2027-01-20', amountKrw: 300000, movementId: 'w1', evidence: 'posted', cardEffect: 'paid_price_credit' },
];
const asOf = '2027-01-25';

const WARM_CALLS                                      = [
  ['triage_case', { asOf, category: 'facility_pt', purchaseChannel: 'offline', payment: 'card_installment', input: { fitness: FIT, installment: CARD, kca: KCA } }],
  ['calc_fitness_refund', { asOf, input: { fitness: FIT } }],
  ['calc_fitness_refund', { asOf, input: { fitness: ANNEX } }],
  ['calc_fitness_refund', { asOf, input: { fitness: YOGA } }],
  ['check_online_withdrawal', { asOf, input: { online: ONLINE } }],
  ['check_card_defense', { asOf, input: { installment: CARD } }],
  ['audit_vendor_reply', { asOf, input: { fitness: FIT }, vendorReply: { stance: 'partial', offeredRefundKrw: 500000, deductions: [{ code: 'penalty', claimedKrw: 200000 }] }, events: EVENTS, recoveryHistoryComplete: true }],
  ['audit_vendor_reply', { asOf, input: { installment: CARD } }],
  ['build_action_pack', { asOf, input: { fitness: FIT, installment: CARD, kca: KCA }, events: EVENTS }],
  ['build_action_pack', { asOf, input: { online: ONLINE } }],
  ['calc_academy_refund', { asOf, input: { academy: ACADEMY } }],
  ['audit_vendor_reply', { asOf, input: { academy: ACADEMY }, vendorReply: { stance: 'partial', offeredRefundKrw: 300000, deductions: [{ code: 'penalty', claimedKrw: 66000 }] } }],
  ['build_action_pack', { asOf, input: { academy: ACADEMY, installment: CARD } }],
];

function warmUp()       {
  handle({ jsonrpc: '2.0', id: 0, method: 'tools/list' });
  WARM_CALLS.forEach(([name, args], i) => handle({ jsonrpc: '2.0', id: i + 1, method: 'tools/call', params: { name, arguments: args } }));
}
return { WARM_CALLS, warmUp };
})();
const { handleRequest } = __m_mcp_http;
const { handle, handleLine, handleParsed, SUPPORTED_PROTOCOL_VERSIONS, MODERN_PROTOCOL_VERSIONS, ALL_PROTOCOL_VERSIONS } = __m_mcp_protocol;
const { presentResult, renderCard, structured } = __m_mcp_present;
const { TOOLS, callTool, mcpToolList } = __m_src_tools;
const { RULES, OUTPUT_RULES_VERSION, NATIONAL_CALENDAR } = __m_src_rules;
const { DISCLAIMER, ENGINE_VERSION } = __m_src_output;
__m_mcp_warmup.warmUp();
export { handleRequest, handle, handleLine, handleParsed, SUPPORTED_PROTOCOL_VERSIONS, MODERN_PROTOCOL_VERSIONS, ALL_PROTOCOL_VERSIONS, presentResult, renderCard, structured, TOOLS, callTool, mcpToolList, RULES, OUTPUT_RULES_VERSION, NATIONAL_CALENDAR, DISCLAIMER, ENGINE_VERSION };
