import { useEffect, useRef } from 'react';
import { BALANCED_TYPE, SLEEP_TYPES } from '../data/sleepData';
import type { SleepResult, SleepTypeId } from '../types/sleep';
import {
  BadgeStarIcon,
  ChevronRightIcon,
  InlineSparkleIcon,
  TipBulbIcon,
} from './Icons';

interface SleepTypeViewProps {
  result: SleepResult;
  onSelectSleepType: (typeId: SleepTypeId) => void;
  onBackToResult: () => void;
  onOpenPromo: () => void;
}

export function SleepTypeView({
  result,
  onSelectSleepType,
  onBackToResult,
  onOpenPromo,
}: SleepTypeViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, []);

  const { total, sleepType, recommendedTypeId, breakdown } = result;
  const selectableTypes =
    recommendedTypeId === 'balanced' ? [BALANCED_TYPE, ...SLEEP_TYPES] : SLEEP_TYPES;
  const isRecommended = sleepType.id === recommendedTypeId;
  const weakestItems = breakdown.filter((b) => b.isWeakest);
  const focusSummary =
    total === 100
      ? '모든 수면 습관 만점 · 100 / 100점'
      : `보완 포인트 · ${weakestItems.map((b) => b.shortName).join(', ')} (${weakestItems[0]?.score ?? 0}/20점)`;

  return (
    <section id="view-sleep-type" className="view view--active" aria-label="내 수면 유형">
      <header className="quiz-header type-header">
        <button
          type="button"
          id="btn-type-back"
          className="btn-back btn-back--icon"
          onClick={onBackToResult}
          aria-label="결과로 돌아가기"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <span className="lab-badge lab-badge--sm">
          <BadgeStarIcon />
          <span>LAB 01 · 수면 유형</span>
        </span>
      </header>

      <div className="type-scroll" ref={scrollRef}>
        <div className="type-page">
          <div className="type-selector" role="group" aria-label="수면 유형 선택">
            <div className="type-selector__head">
              <span className="type-selector__label">수면 유형 직접 선택하기</span>
            </div>
            <div
              className={`type-selector__grid${selectableTypes.length === 7 ? ' is-seven' : ''}`}
            >
              {selectableTypes.map((typeItem) => {
                const isSelected = typeItem.id === sleepType.id;
                const isRecItem = typeItem.id === recommendedTypeId;
                return (
                  <button
                    key={typeItem.id}
                    type="button"
                    id={`btn-select-type-${typeItem.id}`}
                    className={`type-chip${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => onSelectSleepType(typeItem.id)}
                  >
                    {isRecItem && <span className="type-chip__rec">추천</span>}
                    <img src={typeItem.image} alt="" className="type-chip__thumb" />
                    <span className="type-chip__name">{typeItem.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="type-col type-col--left">
            <article className="type-spotlight-card">
              <div key={sleepType.id} className="type-spotlight-inner type-swap-animate">
                <span className="type-eyebrow-pill" id="type-eyebrow-label">
                  <span className="inline-icon" aria-hidden="true">
                    <InlineSparkleIcon strokeColor="#6B5120" />
                  </span>
                  <span>{isRecommended ? '내 추천 수면 유형' : '내가 선택한 수면 유형'}</span>
                </span>

                <div className="type-illust-frame">
                  <img
                    id="type-page-img"
                    src={sleepType.image}
                    alt={`${sleepType.name} 일러스트`}
                    className="type-illust-frame__img"
                  />
                </div>

                <h2 className="type-hero-name" id="type-page-name">
                  {sleepType.name}
                </h2>
                <p className="type-hero-feature" id="type-page-feature">
                  {sleepType.feature}
                </p>

                <p className="sleep-type-tip type-spotlight-tip">
                  <span className="tip-icon" aria-hidden="true">
                    <TipBulbIcon />
                  </span>
                  <span>{sleepType.tip}</span>
                </p>

                <span className="type-focus-chip" id="type-focus-chip">
                  {focusSummary}
                </span>
              </div>
            </article>
          </div>

          <div className="type-col type-col--right">
            <article className="type-habits-card">
              <div className="card-section-head">
                <span className="section-eyebrow">오늘 밤부터 실천해 보세요</span>
                <span className="section-subnote">추천 습관 3가지</span>
              </div>
              <ul key={sleepType.id} className="type-habits-list type-swap-animate">
                {sleepType.habits.map((habit, idx) => (
                  <li key={habit} className="type-habit-item">
                    <span className="type-habit-num">{idx + 1}</span>
                    <span className="type-habit-text">{habit}</span>
                  </li>
                ))}
              </ul>
            </article>

            <div className="type-bottom">
              <button
                type="button"
                id="btn-type-to-promo"
                className="btn-primary btn-promo-back-cta"
                onClick={onOpenPromo}
              >
                <span>우리 어플 구경하기</span>
                <span className="btn-cta__arrow" aria-hidden="true">
                  <ChevronRightIcon size={18} />
                </span>
              </button>
              <button
                type="button"
                id="btn-type-to-result"
                className="btn-secondary btn-type-back-secondary"
                onClick={onBackToResult}
              >
                <span>내 결과로 돌아가기</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
