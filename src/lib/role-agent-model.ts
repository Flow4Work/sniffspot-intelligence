type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "pipeline",
    "name": [
      "Experiment pipeline loop",
      "실험 파이프라인 루프"
    ],
    "steps": [
      "Pull new signal from funnel and cohort analysis, member interviews and past test learnings, then write each idea as a testable hypothesis with one primary metric.",
      "Score every hypothesis on impact, confidence, effort and learning value and hand the top items to design and engineering with an owner and launch date."
    ],
    "measurement": [
      "Scored hypotheses added per week and share that reach a shipped test",
      "주당 점수화한 가설 수와 출시 실험으로 이어진 비율"
    ],
    "channels": [
      "analytics",
      "docs"
    ]
  },
  {
    "id": "research",
    "name": [
      "Customer research to hypothesis",
      "고객 조사에서 가설로"
    ],
    "steps": [
      "Tag every interview, review and support thread to one funnel moment, tier and member tenure.",
      "Turn any theme heard three or more times into a hypothesis card quoting the exact words."
    ],
    "measurement": [
      "Interviews per month and themes promoted to a hypothesis",
      "월 인터뷰 수와 가설로 승격한 테마 수"
    ],
    "channels": [
      "docs",
      "gmail"
    ]
  },
  {
    "id": "weekly",
    "name": [
      "Weekly test readout",
      "주간 실험 결과 읽기"
    ],
    "steps": [
      "Every Monday check each live test for sample ratio mismatch and guardrails before reading the primary metric.",
      "Write one line of learning per finished test and pick the next wave from the ranked pipeline."
    ],
    "measurement": [
      "Tests read per week, win rate and average test duration",
      "주당 판독 실험 수, 승률, 평균 실험 기간"
    ],
    "channels": [
      "slack",
      "analytics"
    ]
  },
  {
    "id": "instrumentation",
    "name": [
      "Instrumentation and QA loop",
      "계측·QA 루프"
    ],
    "steps": [
      "Before launch confirm variant assignment, exposure events and the primary metric fire on every surface the test touches.",
      "After launch check sample ratio, guardrails and data freshness daily and flag engineering the same day."
    ],
    "measurement": [
      "Share of tests passing QA before launch and data issues caught per week",
      "출시 전 QA 통과 비율과 주당 발견한 데이터 이슈 수"
    ],
    "channels": [
      "analytics",
      "github"
    ]
  },
  {
    "id": "lifecycle",
    "name": [
      "Lifecycle and growth loop tests",
      "라이프사이클·성장 루프 실험"
    ],
    "steps": [
      "Map each trial, expiry, renewal and referral touchpoint with Marketing, then pick the one gap with the highest expected lift.",
      "Ship the message or product change as a holdout test with a guardrail on cancellation and complaints."
    ],
    "measurement": [
      "Lift on trial conversion, credit redemption and repeat bookings",
      "체험 전환, 크레딧 사용, 재예약 상승분"
    ],
    "channels": [
      "gmail",
      "experiment"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "research",
  "onboarding-shadow": "research",
  "experiment-history": "pipeline",
  "member-interviews": "research",
  "metric-baseline": "pipeline",
  "cohort-analysis": "pipeline",
  "trial-onboarding-test": "lifecycle",
  "hypothesis-pipeline": "pipeline",
  "first-booking-nudge": "lifecycle",
  "instrumentation-audit": "instrumentation",
  "experiment-velocity-board": "weekly",
  "lifecycle-email-map": "lifecycle",
  "referral-loop-test": "lifecycle",
  "credit-expiry-test": "lifecycle",
  "habit-loop-reminder": "lifecycle",
  "tier-banner-test": "lifecycle",
  "weekly-test-review": "weekly",
  "qa-runbook": "instrumentation",
  "concurrent-tests-playbook": "instrumentation",
  "quarterly-growth-brief": "weekly"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
