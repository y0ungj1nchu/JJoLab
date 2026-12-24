export type WellnessId =
  | 'physical'
  | 'intellectual'
  | 'emotional'
  | 'social'
  | 'spiritual'
  | 'environmental'
  | 'occupational'
  | 'financial';

export interface WellnessItem {
  id: WellnessId;
  code: string;
  name: string;
  shortTag: string;
  summary: string;
  activities: [string, string, string, string, string];
}

export const WELLNESS_DEFINITION =
  '웰빙(Well-being)과 건강을 뜻하는 피트니스(Fitness)의 합성어예요.';

export const WELLNESS_TYPES: WellnessItem[] = [
  {
    id: 'physical',
    code: '01',
    name: '신체적 웰니스',
    shortTag: '수면 · 운동 · 영양',
    summary:
      '신체의 건강을 유지하고 체력과 기능을 향상시키기 위한 영역이에요. 규칙적인 운동, 적절한 영양 섭취, 충분한 수면 등 건강한 생활 습관을 포함해요.',
    activities: [
      '규칙적인 운동 및 신체 활동',
      '균형 잡힌 식사와 영양 관리',
      '충분한 수면',
      '수분 섭취',
      '신체 건강 상태 관리',
    ],
  },
  {
    id: 'intellectual',
    code: '02',
    name: '지적 웰니스',
    shortTag: '학습 · 창의 · 탐구',
    summary:
      '창의적인 능력을 발견하고 새로운 지식과 기술을 습득하며 지속적인 학습과 자기 발전을 추구하는 영역이에요. 다양한 생각을 탐구하며 사고력과 문제 해결 능력을 키워가요.',
    activities: [
      '독서',
      '새로운 분야 학습',
      '창의적 활동',
      '취미 개발',
      '새로운 경험 및 도전',
    ],
  },
  {
    id: 'emotional',
    code: '03',
    name: '정서적 웰니스',
    shortTag: '감정 · 수용 · 휴식',
    summary:
      '자신의 감정을 인식하고 이해하며 적절하게 표현하고 조절하는 능력과 관련된 영역이에요. 긍정적인 감정뿐 아니라 슬픔, 불안, 분노 등 다양한 감정을 건강하게 받아들이는 것도 중요해요.',
    activities: [
      '감정 기록 및 감정 인식',
      '자기 수용과 자기 격려',
      '감정 표현',
      '스트레스 상황에서의 감정 조절',
      '자신을 위한 휴식과 돌봄',
    ],
  },
  {
    id: 'social',
    code: '04',
    name: '사회적 웰니스',
    shortTag: '소통 · 공감 · 관계',
    summary:
      '가족, 친구, 동료 등 주변 사람들과 건강한 관계를 형성하고 유지하며 사회적 소속감과 연결감을 느끼는 영역이에요.',
    activities: [
      '가족 및 친구와의 소통',
      '타인에 대한 배려와 공감',
      '건강한 관계 형성',
      '공동체 활동 참여',
      '사회적 지지와 소속감 형성',
    ],
  },
  {
    id: 'spiritual',
    code: '05',
    name: '영적 웰니스',
    shortTag: '가치 · 성찰 · 평화',
    summary:
      '삶의 의미와 가치, 목적을 탐색하고 내면의 평화와 삶의 방향성을 형성하는 영역이에요. 특정 종교에 국한되지 않으며 개인의 가치관과 신념, 삶에 대한 성찰을 포함해요.',
    activities: [
      '삶의 가치와 목표 탐색',
      '자기 성찰',
      '자연과의 교감',
      '감사하는 마음 갖기',
      '삶의 의미와 방향에 대한 고민',
    ],
  },
  {
    id: 'environmental',
    code: '06',
    name: '환경적 웰니스',
    shortTag: '공간 · 자연 · 지속가능',
    summary:
      '개인이 생활하는 환경과 자연환경이 건강과 삶의 질에 미치는 영향을 고려하는 영역이에요. 안전하고 쾌적한 환경을 조성하고 자연과 조화로운 생활을 추구해요.',
    activities: [
      '쾌적하고 정돈된 생활 공간 만들기',
      '자연과 함께하는 활동',
      '환경 보호 및 지속 가능한 생활',
      '안전한 생활환경 조성',
      '주변 환경과의 건강한 관계 형성',
    ],
  },
  {
    id: 'occupational',
    code: '07',
    name: '직업적 웰니스',
    shortTag: '일 · 학업 · 균형',
    summary:
      '자신의 일과 학업, 직업적 활동에서 만족감과 의미를 찾고 개인의 능력과 가치관에 맞는 균형을 유지하는 영역이에요.',
    activities: [
      '일과 휴식의 균형',
      '직업 및 학업 만족도 향상',
      '개인의 능력과 강점 개발',
      '목표 설정 및 성취',
      '업무 스트레스 관리',
    ],
  },
  {
    id: 'financial',
    code: '08',
    name: '재정적 웰니스',
    shortTag: '소비 · 저축 · 계획',
    summary:
      '개인의 재정 상태를 안정적으로 관리하고 경제적 스트레스를 줄이며, 자신의 경제적 상황에 대한 안정감과 미래에 대한 준비를 갖추는 영역이에요.',
    activities: [
      '지출 및 소비 관리',
      '저축과 재정 계획',
      '경제적 목표 설정',
      '합리적인 소비 습관',
      '재정적 스트레스 관리',
    ],
  },
];
