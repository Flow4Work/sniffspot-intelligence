export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview the member journey",
    "ko": "회원 여정 직접 체험",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Sign up for a trial and book one spot.",
      "Join Sniffspot, start the trial and note where credits confuse you."
    ],
    "stepsKo": [
      "무료 체험으로 가입해 스팟 하나를 예약합니다.",
      "가입, 체험 시작, 예약 중 크레딧이 헷갈리는 지점을 적습니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "onboarding-shadow",
    "phase": 0,
    "start": 1,
    "end": 5,
    "kind": "research",
    "en": "Shadow five trial signups",
    "ko": "체험 가입 5건 따라보기",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Review five trial session recordings start to finish.",
      "Note where new members stall before their first booking."
    ],
    "stepsKo": [
      "체험 세션 기록 5건을 처음부터 끝까지 봅니다.",
      "신규 회원이 첫 예약 전에 멈추는 지점을 적습니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "experiment-history",
    "phase": 0,
    "start": 2,
    "end": 12,
    "kind": "research",
    "en": "Audit past experiment history",
    "ko": "과거 실험 이력 감사",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "List the last 100 tests and what each one taught.",
      "Tag winners, losers and open questions by funnel stage."
    ],
    "stepsKo": [
      "최근 실험 100건과 각각의 학습을 정리합니다.",
      "승패와 남은 질문을 퍼널 단계별로 태그합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "member-interviews",
    "phase": 0,
    "start": 8,
    "end": 22,
    "kind": "research",
    "en": "Interview twelve members",
    "ko": "회원 12명 인터뷰",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Ask active, lapsed and churned members why they stay.",
      "Record each interview against one funnel moment."
    ],
    "stepsKo": [
      "활성·휴면·이탈 회원에게 남는 이유와 떠난 이유를 묻습니다.",
      "인터뷰마다 어느 퍼널 순간인지 표시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "metric-baseline",
    "phase": 0,
    "start": 3,
    "end": 10,
    "kind": "analytics",
    "en": "Baseline the growth funnel",
    "ko": "성장 퍼널 기준선 측정",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Pull ninety days of signup, activation and retention.",
      "Write the starting number for every funnel step."
    ],
    "stepsKo": [
      "90일치 가입·활성·유지 데이터를 뽑습니다.",
      "퍼널 단계마다 시작 수치를 적습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "cohort-analysis",
    "phase": 0,
    "start": 8,
    "end": 20,
    "kind": "analytics",
    "en": "Build cohort retention curves",
    "ko": "코호트 유지율 곡선 만들기",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Chart week four retention by signup month and tier.",
      "Flag the cohorts that drop fastest."
    ],
    "stepsKo": [
      "가입 월·등급별 4주차 유지율을 그립니다.",
      "가장 빨리 빠지는 코호트를 표시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "metric-baseline"
    ],
    "repeatEvery": 30
  },
  {
    "id": "trial-onboarding-test",
    "phase": 1,
    "start": 22,
    "end": 44,
    "kind": "experiment",
    "en": "Test a guided trial onboarding",
    "ko": "체험 온보딩 안내 실험",
    "channels": [
      "product"
    ],
    "steps": [
      "Split trial signups between a checklist and welcome.",
      "Run both for two weeks and read first bookings."
    ],
    "stepsKo": [
      "체험 가입자를 체크리스트와 현재 환영 화면으로 나눕니다.",
      "2주 운영 후 첫 예약 수를 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-shadow",
      "metric-baseline"
    ]
  },
  {
    "id": "hypothesis-pipeline",
    "phase": 1,
    "start": 14,
    "end": 28,
    "kind": "planning",
    "en": "Build the prioritized test pipeline",
    "ko": "우선순위 실험 파이프라인 구축",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Score forty growth ideas by impact and effort.",
      "Publish the ranked list with owners and dates."
    ],
    "stepsKo": [
      "성장 아이디어 40개를 임팩트와 노력으로 점수화합니다.",
      "담당자와 날짜를 붙여 순위 목록을 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "experiment-history",
      "metric-baseline"
    ]
  },
  {
    "id": "first-booking-nudge",
    "phase": 1,
    "start": 26,
    "end": 48,
    "kind": "conversion",
    "en": "Nudge the first booking sooner",
    "ko": "첫 예약 넛지 실험",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Nudge trial members with spots their credits cover.",
      "Hold a control group and compare trial conversion."
    ],
    "stepsKo": [
      "체험 회원에게 크레딧으로 예약 가능한 스팟을 알려 줍니다.",
      "대조군과 비교해 체험 전환율을 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-shadow",
      "metric-baseline"
    ]
  },
  {
    "id": "instrumentation-audit",
    "phase": 1,
    "start": 14,
    "end": 30,
    "kind": "analytics",
    "en": "Audit funnel instrumentation",
    "ko": "퍼널 계측 감사",
    "channels": [
      "analytics",
      "github"
    ],
    "steps": [
      "Check every signup to renewal event fires correctly.",
      "List missing events and properties in one doc."
    ],
    "stepsKo": [
      "가입부터 갱신까지 이벤트 발생을 점검합니다.",
      "빠진 이벤트와 속성을 한 문서에 정리합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "metric-baseline",
      "experiment-history"
    ]
  },
  {
    "id": "experiment-velocity-board",
    "phase": 1,
    "start": 22,
    "end": 38,
    "kind": "building",
    "en": "Build the experiment results board",
    "ko": "실험 결과 보드 만들기",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "One board showing live tests and past wins.",
      "Add velocity, win rate and each test's owner."
    ],
    "stepsKo": [
      "진행 중 실험과 과거 성과를 한 화면에 모읍니다.",
      "실험 속도, 승률, 담당자를 함께 표시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "experiment-history",
      "metric-baseline"
    ]
  },
  {
    "id": "lifecycle-email-map",
    "phase": 1,
    "start": 30,
    "end": 44,
    "kind": "documentation",
    "en": "Map lifecycle email touchpoints",
    "ko": "라이프사이클 이메일 지도",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Map every trial and renewal email with marketing.",
      "Find gaps between trial day one and renewal."
    ],
    "stepsKo": [
      "마케팅과 체험·갱신 이메일 전체를 그립니다.",
      "체험 첫날과 갱신 사이의 빈틈을 찾습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "member-interviews",
      "cohort-analysis"
    ]
  },
  {
    "id": "referral-loop-test",
    "phase": 2,
    "start": 34,
    "end": 56,
    "kind": "growth",
    "en": "Test a member referral loop",
    "ko": "회원 추천 루프 실험",
    "channels": [
      "product"
    ],
    "steps": [
      "Give members a shareable credit for invited friends.",
      "Pilot at ten percent and compare referred signups."
    ],
    "stepsKo": [
      "친구 초대 시 크레딧을 주는 공유 링크를 실험합니다.",
      "10%만 먼저 열고 추천 가입을 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "member-interviews",
      "hypothesis-pipeline"
    ]
  },
  {
    "id": "credit-expiry-test",
    "phase": 2,
    "start": 34,
    "end": 58,
    "kind": "experiment",
    "en": "Test credit expiry reminders",
    "ko": "크레딧 만료 알림 실험",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Remind members before unused credits expire.",
      "Compare bookings in the final expiry month."
    ],
    "stepsKo": [
      "쓰지 않은 크레딧 만료 전에 알림을 보냅니다.",
      "만료 마지막 달의 예약 수를 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cohort-analysis",
      "metric-baseline"
    ]
  },
  {
    "id": "habit-loop-reminder",
    "phase": 2,
    "start": 42,
    "end": 64,
    "kind": "conversion",
    "en": "Test a weekly visit reminder",
    "ko": "주간 방문 리마인더 실험",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Prompt members at their usual weekly visit time.",
      "Measure repeat bookings over four weeks."
    ],
    "stepsKo": [
      "회원이 자주 가는 요일에 방문 알림을 보냅니다.",
      "4주간 재예약 수를 측정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "cohort-analysis",
      "lifecycle-email-map"
    ],
    "repeatEvery": 7
  },
  {
    "id": "tier-banner-test",
    "phase": 2,
    "start": 48,
    "end": 68,
    "kind": "conversion",
    "en": "Test tier framing on pricing",
    "ko": "가격 등급 문구 실험",
    "channels": [
      "product"
    ],
    "steps": [
      "Compare the tier table with a visit-frequency quiz.",
      "Check trial starts and first month retention."
    ],
    "stepsKo": [
      "등급 표와 방문 빈도 퀴즈를 비교합니다.",
      "체험 시작과 첫 달 유지를 확인합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "hypothesis-pipeline",
      "trial-onboarding-test"
    ]
  },
  {
    "id": "weekly-test-review",
    "phase": 3,
    "start": 20,
    "end": 90,
    "kind": "monitoring",
    "en": "Run the weekly test review",
    "ko": "주간 실험 리뷰 운영",
    "channels": [
      "slack",
      "analytics"
    ],
    "steps": [
      "Read results every Monday and pick the next tests.",
      "Post one line of learning per finished test."
    ],
    "stepsKo": [
      "매주 월요일 결과를 읽고 다음 실험을 정합니다.",
      "끝난 실험마다 배운 점을 한 줄로 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "experiment-history",
      "metric-baseline"
    ],
    "repeatEvery": 7
  },
  {
    "id": "qa-runbook",
    "phase": 3,
    "start": 56,
    "end": 72,
    "kind": "testing",
    "en": "Write the experiment QA runbook",
    "ko": "실험 QA 런북 작성",
    "channels": [
      "docs"
    ],
    "steps": [
      "Check every live test for sample ratio mismatch.",
      "Write the pre-launch checklist for QA runs."
    ],
    "stepsKo": [
      "진행 중 실험마다 샘플 비율 불일치를 점검합니다.",
      "출시 전 QA 체크리스트를 문서로 만듭니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "instrumentation-audit",
      "experiment-velocity-board"
    ]
  },
  {
    "id": "concurrent-tests-playbook",
    "phase": 3,
    "start": 60,
    "end": 76,
    "kind": "documentation",
    "en": "Document concurrent test rules",
    "ko": "동시 실험 운영 규칙 문서화",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Write how many tests run at once and who signs off.",
      "Add a rule for overlapping test interactions."
    ],
    "stepsKo": [
      "동시에 돌릴 실험 수와 승인 기준을 적습니다.",
      "겹치는 실험이 서로 영향을 주는지 점검 규칙을 넣습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "experiment-velocity-board",
      "weekly-test-review"
    ]
  },
  {
    "id": "quarterly-growth-brief",
    "phase": 3,
    "start": 82,
    "end": 90,
    "kind": "video",
    "en": "Record the quarterly growth review video",
    "ko": "분기 성장 리뷰 영상 녹화",
    "channels": [
      "docs"
    ],
    "steps": [
      "Summarize wins, losses and the next ten tests.",
      "Record a 10-minute async readout for the team."
    ],
    "stepsKo": [
      "성과와 실패, 다음 실험 10개를 정리합니다.",
      "10분 비동기 리뷰 영상을 녹화해 팀에 공유합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-test-review",
      "qa-runbook",
      "concurrent-tests-playbook"
    ]
  }
];

const roadmapVersion = "20261223-sniffspot-v2";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'sniffspot-growth-strategy-v1';
    const revisionKey = 'sniffspot-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Join Sniffspot as a member, start the 7-day free trial with its 10 bonus credits and book one spot. Note where the credit math (most visits cost 10-20 credits, tiers of 21, 64 and 129 credits) and the trial flow are unclear.",
    "briefKo": "Sniffspot 회원으로 가입해 보너스 10크레딧이 붙은 7일 무료 체험을 시작하고 스팟 하나를 예약해 봅니다. 대부분 방문이 10~20크레딧이고 등급이 21·64·129크레딧이라는 계산과 체험 흐름이 헷갈리는 지점을 적습니다.",
    "kpi": "One end-to-end trial booking with 8 or more friction notes",
    "kpiKo": "이탈·마찰 지점 8개 이상을 적은 체험 예약 완주 1건",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "onboarding-shadow": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Watch five recent trial signups from account creation to first booking in session recordings and support threads. Mark the exact screen where a member stalls before paying.",
    "briefKo": "최근 체험 가입 5건을 세션 기록과 문의 스레드에서 가입부터 첫 예약까지 따라 봅니다. 회원이 결제 전에 멈추는 정확한 화면을 표시합니다.",
    "kpi": "Five sessions reviewed, each with at least one tagged stall point",
    "kpiKo": "세션 5건 검토, 건마다 멈춤 지점 1개 이상 태그",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "experiment-history": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Sniffspot says it has run hundreds of product experiments, so pull the last 100 tests from the experiment log and write what each tested, the result and the learning. Group them by funnel step so the new pipeline does not repeat old tests.",
    "briefKo": "Sniffspot은 제품 실험을 수백 건 해 왔다고 밝히므로, 실험 기록에서 최근 100건을 뽑아 무엇을 시험했고 결과와 학습이 무엇인지 적습니다. 새 파이프라인이 옛 실험을 반복하지 않도록 퍼널 단계별로 묶습니다.",
    "kpi": "100 tests tagged with funnel stage, result and learning",
    "kpiKo": "실험 100건에 퍼널 단계·결과·학습 태그 완료",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "member-interviews": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Interview twelve members across active, lapsed and churned in Bronze, Silver and Gold; ask about the last visit booked and the last month without one. Capture triggers like reactive dogs, weather and leftover credit balance.",
    "briefKo": "Bronze·Silver·Gold 등급의 활성·휴면·이탈 회원 12명을 인터뷰해 마지막 예약과 예약이 없던 달을 묻습니다. 반응성 있는 반려견, 날씨, 남은 크레딧 잔액 같은 계기를 기록합니다.",
    "kpi": "12 interviews, each tagged to one funnel moment",
    "kpiKo": "인터뷰 12건, 건마다 퍼널 순간 1개 태그",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "metric-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the member funnel from visitor to membership view, trial start, first booking and renewal, then pull 90 days of each. This becomes the number every experiment has to lift.",
    "briefKo": "방문자에서 가격 페이지 조회, 체험 시작, 첫 예약, 갱신까지 회원 퍼널을 정의하고 90일치를 뽑습니다. 모든 실험이 올려야 하는 기준 숫자가 됩니다.",
    "kpi": "90-day baseline for trial start, first booking and renewal in one doc",
    "kpiKo": "체험 시작·첫 예약·갱신의 90일 기준선 문서 1부",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "cohort-analysis": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Chart retention by signup month, tier and whether the bonus trial credits were ever used, with the 7-day trial and monthly credit refresh as the cycle. Flag the cohorts that drop between week one and week four.",
    "briefKo": "가입 월, 등급, 보너스 체험 크레딧 사용 여부로 유지율을 그리고 7일 체험과 월간 크레딧 갱신을 주기로 삼습니다. 1주차에서 4주차 사이에 빠지는 코호트를 표시합니다.",
    "kpi": "Cohort curves for 6+ signup months with 3 flagged drop points",
    "kpiKo": "가입 월 6개 이상 코호트 곡선과 하락 지점 3개 표시",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "trial-onboarding-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The trial gives 10 bonus credits while most visits cost 10-20 credits, so test a checklist onboarding that shows spots inside the bonus credits against today's welcome screen for all new trial signups.",
    "briefKo": "체험은 보너스 크레딧 10개를 주지만 대부분 방문은 10~20크레딧이라, 보너스로 예약되는 스팟을 보여 주는 체크리스트 온보딩을 현재 환영 화면과 비교합니다. 대상은 신규 체험 가입자 전체입니다.",
    "kpi": "Trial start to paid conversion, +8% relative",
    "kpiKo": "체험 시작 대비 유료 전환 8% 상대 상승",
    "gate": "Launch only after trial funnel events pass the instrumentation audit.",
    "gateKo": "계측 감사에서 체험 퍼널 이벤트가 통과한 뒤 출시합니다.",
    "url": "/market-research/opportunities"
  },
  "hypothesis-pipeline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn funnel data, cohort curves, the 100-test history and member interviews into at least 40 hypotheses, scored on impact, confidence, effort and learning value as the posting defines prioritization. Share the ranked pipeline with engineering, design and data.",
    "briefKo": "퍼널 데이터, 코호트 곡선, 실험 100건 이력, 회원 인터뷰를 가설 40개 이상으로 바꾸고 공고가 말한 임팩트·확신·노력·학습 가치로 점수화합니다. 순위 파이프라인을 엔지니어링·디자인·데이터에 공유합니다.",
    "kpi": "40 scored hypotheses and the top 10 with owners",
    "kpiKo": "점수화한 가설 40개와 담당자 붙은 상위 10개",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "first-booking-nudge": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Trial members get only 10 bonus credits, less than a typical 10-20 credit visit, so many finish the trial without booking. Test an email or push nudge listing spots their credits already cover against a holdout.",
    "briefKo": "체험 회원은 보너스 10크레딧만 받아 일반 방문 10~20크레딧보다 적기 때문에 예약 없이 체험을 끝내기 쉽습니다. 크레딧으로 예약되는 스팟을 담은 이메일·푸시를 홀드아웃과 비교합니다.",
    "kpi": "Trial to paid conversion, +10% relative",
    "kpiKo": "체험에서 유료 전환 10% 상대 상승",
    "gate": "Stop if 14-day cancellations or support complaints rise.",
    "gateKo": "14일 내 해지나 문의 불만이 늘면 중단합니다.",
    "url": "/market-research/opportunities"
  },
  "instrumentation-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Walk the funnel in the event stream and check that visitor, trial start, first booking, credit expiry notice, tier change and renewal each fire with tier and experiment variant. Write the gaps in one doc with owners for engineering.",
    "briefKo": "이벤트 스트림에서 방문, 체험 시작, 첫 예약, 크레딧 만료 알림, 등급 변경, 갱신이 등급과 실험 변형 속성과 함께 발생하는지 확인합니다. 빠진 부분은 담당자와 함께 한 문서로 정리합니다.",
    "kpi": "Funnel events audited and gap list with owners",
    "kpiKo": "퍼널 이벤트 감사 완료와 담당자 붙은 누락 목록",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "experiment-velocity-board": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build one shared board of live, queued and finished tests with owner, start date, metric, result and learning. It replaces scattered notes and becomes the base for scaling to dozens of concurrent tests.",
    "briefKo": "진행·대기·종료 실험을 담당자, 시작일, 지표, 결과, 학습과 함께 한 보드에 모읍니다. 흩어진 메모를 대신하고 수십 개 동시 실험으로 확장하는 기반이 됩니다.",
    "kpi": "Board live with every current and recent test",
    "kpiKo": "현재와 최근 실험 전체가 담긴 보드 가동",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "lifecycle-email-map": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "With Marketing, list every email and push from trial day 0 to renewal, including the billing mails at trial end and on the 1st of the month. Mark the empty days and hand the top three gaps to the pipeline.",
    "briefKo": "마케팅과 함께 체험 0일부터 갱신까지 모든 이메일과 푸시를 적고, 체험 종료와 매달 1일 결제 메일도 포함합니다. 비어 있는 날을 표시하고 상위 3개 빈틈을 파이프라인에 넘깁니다.",
    "kpi": "Full trial-to-renewal map with 3 gaps ranked",
    "kpiKo": "체험부터 갱신까지 전체 지도와 빈틈 3개 순위",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "referral-loop-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Sniffspot shows no referral offer on its public pages, so pilot a give-credit get-credit invite for 10% of active members over three weeks and compare invited signups and their first bookings to organic ones.",
    "briefKo": "Sniffspot 공개 페이지에는 추천 제도가 보이지 않으므로, 활성 회원 10%를 대상으로 3주간 크레딧을 주고받는 초대를 시범 운영합니다. 초대 가입과 첫 예약을 자연 유입과 비교합니다.",
    "kpi": "Invites sent per active member and referred first-booking rate",
    "kpiKo": "활성 회원당 초대 수와 추천 회원 첫 예약률",
    "gate": "Keep credit cost per referred member under first-month margin.",
    "gateKo": "추천 회원 한 명당 크레딧 비용이 첫 달 마진 아래여야 합니다.",
    "url": "/market-research/opportunities"
  },
  "credit-expiry-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Sniffspot credits stay valid two more months after issue, so unused balances expire quietly. Test a reminder seven days before expiry that suggests nearby spots and books in one tap.",
    "briefKo": "Sniffspot 크레딧은 발급 후 두 달 더 유효해 쓰지 않은 잔액이 조용히 만료됩니다. 만료 7일 전에 근처 스팟을 추천하고 한 번에 예약하게 하는 알림을 시험합니다.",
    "kpi": "Credits redeemed in the final expiry window, +15% relative",
    "kpiKo": "만료 마지막 구간 크레딧 사용 15% 상대 상승",
    "gate": "Unsubscribe and complaint rate must not rise.",
    "gateKo": "수신거부와 불만 비율이 오르면 안 됩니다.",
    "url": "/market-research/opportunities"
  },
  "habit-loop-reminder": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Most members visit weekly or more, so test a reminder at each member's usual weekday and time that links straight to a favorite spot. Read repeat bookings over four weeks against a holdout.",
    "briefKo": "회원 대부분이 주 1회 이상 방문하므로 자주 가는 요일과 시간에 즐겨찾기 스팟으로 이어지는 알림을 시험합니다. 4주간 재예약을 홀드아웃과 비교해 읽습니다.",
    "kpi": "Repeat bookings per member over four weeks",
    "kpiKo": "4주간 회원당 재예약 수",
    "gate": "Notification opt-outs must not increase.",
    "gateKo": "알림 수신 거부가 늘면 안 됩니다.",
    "url": "/market-research/opportunities"
  },
  "tier-banner-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The pricing page asks members to pick Bronze, Silver or Gold from visit frequency while most visits cost 10-20 credits. Test a two-question frequency quiz that recommends one tier against the current tier table.",
    "briefKo": "가격 페이지는 대부분 방문이 10~20크레딧인데 방문 빈도만으로 Bronze·Silver·Gold를 고르게 합니다. 두 문항 빈도 퀴즈로 등급 하나를 추천하는 안을 현재 등급 표와 비교합니다.",
    "kpi": "Trial starts per membership page view, +8% relative",
    "kpiKo": "가격 페이지 조회당 체험 시작 8% 상대 상승",
    "gate": "First-month cancellation rate must stay flat or fall.",
    "gateKo": "첫 달 해지율이 유지되거나 낮아져야 합니다.",
    "url": "/market-research/opportunities"
  },
  "weekly-test-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every Monday read the results of all live and finished tests, flag sample ratio mismatch, and pick the next wave from the ranked pipeline. Post one line of learning per test so accumulated knowledge stays visible across the team.",
    "briefKo": "매주 월요일 진행·종료 실험 결과를 읽고 샘플 비율 불일치를 표시한 뒤 순위 파이프라인에서 다음 물결을 고릅니다. 실험마다 배운 점 한 줄을 공유해 학습이 팀에 쌓이게 합니다.",
    "kpi": "Review held every Monday with a written next-wave decision",
    "kpiKo": "매주 월요일 리뷰와 다음 실험 결정 기록",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "qa-runbook": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write the pre-launch QA checks for every experiment: sample ratio mismatch, variant assignment, event firing, guardrail metrics and rollback. Run them on each live test before its readout is trusted.",
    "briefKo": "샘플 비율 불일치, 변형 배정, 이벤트 발생, 가드레일 지표, 롤백까지 실험 출시 전 QA 점검을 문서로 만듭니다. 판독을 믿기 전에 진행 중 실험마다 적용합니다.",
    "kpi": "QA checklist applied to every live test",
    "kpiKo": "진행 중 실험 전체에 QA 체크리스트 적용",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "concurrent-tests-playbook": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define how many tests run at once per surface, who signs off, and how overlapping tests are excluded or sequenced. The goal is higher velocity without washing out results, as the posting asks.",
    "briefKo": "화면별로 동시에 돌릴 실험 수, 승인자, 겹치는 실험을 배제하거나 순서를 나누는 규칙을 정합니다. 공고가 요구한 대로 결과가 흐려지지 않으면서 속도를 올리는 것이 목표입니다.",
    "kpi": "Playbook published with concurrency limits per surface",
    "kpiKo": "화면별 동시 실험 한도가 담긴 플레이북 배포",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "quarterly-growth-brief": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Close the first 90 days with a recorded async readout: what each test taught, the measured lift on trial start, first booking and renewal, and the next ten tests for the following quarter.",
    "briefKo": "첫 90일을 비동기 리뷰 영상으로 마무리합니다. 실험별 학습, 체험 시작·첫 예약·갱신에서 측정한 상승분, 다음 분기에 돌릴 실험 10개를 담습니다.",
    "kpi": "Readout video shared with product, data and marketing",
    "kpiKo": "제품·데이터·마케팅에 리뷰 영상 공유 완료",
    "gate": "",
    "gateKo": "",
    "url": "/"
  }
};
