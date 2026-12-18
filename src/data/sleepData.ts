import type {
  ScoreTier,
  SleepQuestion,
  SleepResult,
  SleepTypeId,
  SleepTypeInfo,
} from '../types/sleep';

export const QUESTIONS: SleepQuestion[] = [
  {
    id: 'duration',
    shortName: '수면시간',
    category: 'Q1 · 적정 수면시간 확보',
    prompt: '평소 하루 평균 몇 시간 정도 주무시나요?',
    options: [
      { num: '①', text: '7~9시간', score: 20 },
      { num: '②', text: '6~7시간 미만', score: 15 },
      { num: '③', text: '5~6시간 미만', score: 10 },
      { num: '④', text: '5시간 미만', score: 5 },
      { num: '⑤', text: '9시간 초과', score: 10 },
    ],
  },
  {
    id: 'regularity',
    shortName: '수면 규칙성',
    category: 'Q2 · 취침 및 기상 규칙성',
    prompt: '평소 잠자리에 들고 일어나는 시간이 얼마나 일정한가요?',
    options: [
      { num: '①', text: '매일 거의 비슷하다 (30분 이내 차이)', score: 20 },
      { num: '②', text: '대체로 비슷하다 (1시간 이내 차이)', score: 15 },
      { num: '③', text: '가끔 차이가 크다 (2시간 이내 차이)', score: 10 },
      { num: '④', text: '매일 불규칙하다', score: 5 },
    ],
  },
  {
    id: 'smartphone',
    shortName: '스마트폰 관리',
    category: 'Q3 · 취침 전 스마트폰 사용 관리',
    prompt: '잠자리에 들기 전 스마트폰을 얼마나 사용하나요?',
    options: [
      { num: '①', text: '사용하지 않는다', score: 20 },
      { num: '②', text: '10분 이내', score: 15 },
      { num: '③', text: '10~30분', score: 10 },
      { num: '④', text: '30분~1시간', score: 5 },
      { num: '⑤', text: '1시간 이상', score: 0 },
    ],
  },
  {
    id: 'caffeine',
    shortName: '카페인 관리',
    category: 'Q4 · 카페인 섭취 관리',
    prompt:
      '잠들기 전 6시간 이내에 커피, 에너지 음료 등 카페인이 포함된 음료를 얼마나 섭취하나요?',
    options: [
      { num: '①', text: '전혀 마시지 않는다', score: 20 },
      { num: '②', text: '거의 마시지 않는다', score: 15 },
      { num: '③', text: '가끔 마신다', score: 10 },
      { num: '④', text: '자주 마신다', score: 5 },
      { num: '⑤', text: '거의 매일 마신다', score: 0 },
    ],
  },
  {
    id: 'environment',
    shortName: '수면 환경',
    category: 'Q5 · 수면 환경 관리',
    prompt: '평소 잠을 자는 공간은 얼마나 쾌적한가요?',
    options: [
      { num: '①', text: '조용하고 어두우며 온도와 환기가 쾌적하다', score: 20 },
      { num: '②', text: '대체로 쾌적하다', score: 15 },
      { num: '③', text: '가끔 빛, 소음, 온도 등이 신경 쓰인다', score: 10 },
      { num: '④', text: '수면 환경이 자주 불편하다', score: 5 },
      { num: '⑤', text: '수면 환경이 매우 불편하다', score: 0 },
    ],
  },
];

export const SCORE_TIERS: ScoreTier[] = [
  {
    id: 'master',
    min: 90,
    max: 100,
    level: 'Lv.5',
    name: '수면 마스터',
    badge: '수면 마스터',
    description: '안정적인 수면 습관을 잘 유지하고 있어요!',
    characterName: '포근냥',
    image: 'assets/char-master.png',
  },
  {
    id: 'good',
    min: 80,
    max: 89,
    level: 'Lv.4',
    name: '굿 슬리퍼',
    badge: '굿 슬리퍼',
    description: '좋은 습관을 유지하고 있어요. 조금만 더 개선해 봐요!',
    characterName: '하트토끼',
    image: 'assets/char-good.png',
  },
  {
    id: 'grow',
    min: 70,
    max: 79,
    level: 'Lv.3',
    name: '수면 성장형',
    badge: '수면 성장형',
    description: '전반적으로 양호하지만 보완할 부분이 있어요.',
    characterName: '안경냥',
    image: 'assets/char-grow.png',
  },
  {
    id: 'caution',
    min: 60,
    max: 69,
    level: 'Lv.2',
    name: '수면 주의보',
    badge: '수면 주의보',
    description: '생활습관 중 몇 가지를 점검해 볼 필요가 있어요.',
    characterName: '모자멍',
    image: 'assets/char-caution.png',
  },
  {
    id: 'reset',
    min: 0,
    max: 59,
    level: 'Lv.1',
    name: '수면 리셋 필요',
    badge: '수면 리셋 필요',
    description: '작은 습관부터 하나씩 바꿔보는 건 어떨까요?',
    characterName: '새싹삐약',
    image: 'assets/char-reset.png',
  },
];

export const SLEEP_TYPES: SleepTypeInfo[] = [
  {
    id: 'owl',
    name: '올빼미형',
    image: 'assets/type-owl.png',
    feature: '밤늦게까지 깨어 있는 것을 선호',
    tip: '자기 1시간 전 조명 낮추기',
    habits: [
      '자기 1시간 전 실내 조명 어둡게 낮추기',
      '내일 할 일은 잠들기 전에 미리 메모하기',
      '취침 알람을 맞춰 잠드는 시간 앞당기기',
    ],
  },
  {
    id: 'bed-phone',
    name: '침대와 한 몸형',
    image: 'assets/type-bed-phone.png',
    feature: '침대에서 스마트폰을 오래 사용',
    tip: '스마트폰은 침대 밖에서 충전하기',
    habits: [
      '스마트폰 충전기를 침대 밖 책상에 두기',
      '취침 30분 전 방해 금지 모드 켜기',
      '침대에서는 영상 대신 가벼운 스트레칭하기',
    ],
  },
  {
    id: 'weekend-binge',
    name: '주말 몰아자기형',
    image: 'assets/type-weekend-binge.png',
    feature: '평일 수면 부족을 주말에 보충',
    tip: '주말에도 평소보다 1시간 내 기상',
    habits: [
      '주말에도 평소보다 1시간 이내에 기상하기',
      '낮잠은 오후 3시 이전 20분 이내로 제한하기',
      '평일 수면 시간을 30분씩 조금 더 확보하기',
    ],
  },
  {
    id: 'worried-sheep',
    name: '걱정 많은 양형',
    image: 'assets/type-worried-sheep.png',
    feature: '잠자리에 누우면 생각이 많아짐',
    tip: '침실 어둡게 하고 1분 복식호흡',
    habits: [
      '침실의 빛·소음·온도를 쾌적하게 맞추기',
      '누워서 4초 들이마시고 6초 내쉬는 호흡하기',
      '생각이 많을 땐 노트에 짧게 적고 덮어두기',
    ],
  },
  {
    id: 'caffeine',
    name: '카페인 의존형',
    image: 'assets/type-caffeine.png',
    feature: '피곤함을 커피로 해결',
    tip: '오후 2시 이후엔 디카페인 마시기',
    habits: [
      '오후 2시 이후엔 디카페인이나 허브티 마시기',
      '오후 피곤함은 커피 대신 짧은 산책으로 풀기',
      '에너지 음료·초콜릿 등 숨은 카페인 줄이기',
    ],
  },
  {
    id: 'irregular',
    name: '불규칙 생활형',
    image: 'assets/type-irregular.png',
    feature: '매일 취침 및 기상시간이 다름',
    tip: '매일 같은 시간에 일어나 햇빛 쬐기',
    habits: [
      '취침보다 기상 시간을 매일 일정하게 고정하기',
      '일어나자마자 10분 이상 아침 햇빛 쬐기',
      '잠들기 전 나만의 짧은 취침 루틴 만들기',
    ],
  },
];

export const BALANCED_TYPE: SleepTypeInfo = {
  id: 'balanced',
  name: '균형 잡힌 꿀잠 리듬',
  image: 'assets/type-balanced.png',
  feature: '모든 수면 습관이 안정적으로 균형을 이루고 있어요',
  tip: '지금의 황금 수면 루틴 유지하기',
  habits: [
    '지금의 규칙적인 취침·기상 리듬 유지하기',
    '쾌적한 침실 환경과 카페인 관리 이어가기',
    '가끔 흐트러져도 다음 날 바로 리듬 되찾기',
  ],
};

export function findSleepTypeById(id: SleepTypeId): SleepTypeInfo {
  if (id === 'balanced') {
    return BALANCED_TYPE;
  }
  return SLEEP_TYPES.find((item) => item.id === id) ?? SLEEP_TYPES[0];
}

export function evaluateSleepResult(answers: number[]): SleepResult {
  if (!Array.isArray(answers) || answers.length !== QUESTIONS.length) {
    throw new Error('All 5 question answers are required.');
  }

  const scores = answers.map((optIndex, qIndex) => {
    const option = QUESTIONS[qIndex].options[optIndex];
    if (!option) {
      throw new Error(`Invalid option index ${optIndex} for question ${qIndex}`);
    }
    return option.score;
  });

  const total = scores.reduce((sum, val) => sum + val, 0);
  const tier =
    SCORE_TIERS.find((item) => total >= item.min && total <= item.max) ??
    SCORE_TIERS[SCORE_TIERS.length - 1];

  let sleepType: SleepTypeInfo;
  if (total === 100) {
    sleepType = BALANCED_TYPE;
  } else {
    const [s1, s2, s3, s4, s5] = scores;
    const minScore = Math.min(...scores);
    const q1Idx = answers[0];

    if (s3 === minScore) {
      if (s1 === minScore && q1Idx >= 1 && q1Idx <= 3) {
        sleepType = findSleepTypeById('owl');
      } else {
        sleepType = findSleepTypeById('bed-phone');
      }
    } else if (s4 === minScore) {
      sleepType = findSleepTypeById('caffeine');
    } else if (s1 === minScore && q1Idx === 4) {
      sleepType = findSleepTypeById('weekend-binge');
    } else if (s2 === minScore) {
      if (s1 === minScore && s1 <= 15) {
        sleepType = findSleepTypeById('weekend-binge');
      } else {
        sleepType = findSleepTypeById('irregular');
      }
    } else if (s1 === minScore) {
      sleepType = findSleepTypeById('owl');
    } else if (s5 === minScore) {
      sleepType = findSleepTypeById('worried-sheep');
    } else {
      sleepType = findSleepTypeById('worried-sheep');
    }
  }

  const minScoreAll = Math.min(...scores);
  const breakdown = QUESTIONS.map((q, idx) => ({
    id: q.id,
    shortName: q.shortName,
    score: scores[idx],
    maxScore: 20,
    isWeakest: total < 100 && scores[idx] === minScoreAll,
    isFull: scores[idx] === 20,
  }));

  return {
    total,
    scores,
    tier,
    sleepType,
    recommendedTypeId: sleepType.id,
    breakdown,
  };
}
