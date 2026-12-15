import { useEffect, useRef } from 'react';
import type { SleepResult } from '../types/sleep';
import {
  BadgeStarIcon,
  FlaskLogoIcon,
  InlineSparkleIcon,
  RefreshIcon,
  SaveCardIcon,
  SharePlaneIcon,
  SleepTypeIcon,
  TierIcon,
  TipBulbIcon,
} from './Icons';
import { RadarChart } from './RadarChart';

interface ResultViewProps {
  result: SleepResult;
  onHome: () => void;
  onOpenPromo: () => void;
  onSaveCard: () => void;
  onShare: () => void;
  onRestart: () => void;
}

export function ResultView({
  result,
  onHome,
  onOpenPromo,
  onSaveCard,
  onShare,
  onRestart,
}: ResultViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [result]);

  const { total, tier, sleepType, breakdown } = result;

  return (
    <section id="view-result" className="view view--active" aria-label="수면 연구 결과">
      <header className="top-header top-header--result">
        <button
          type="button"
          className="brand-logo"
          onClick={onHome}
          aria-label="JJo Lab 처음으로"
        >
          <span className="brand-logo__icon" aria-hidden="true">
            <FlaskLogoIcon />
          </span>
          <span className="brand-logo__text">JJo Lab (쪼렙)</span>
        </button>

        <span className="lab-badge lab-badge--sm">
          <BadgeStarIcon />
          <span>LAB 01 · 수면</span>
        </span>
      </header>

      <div className="result-scroll" ref={scrollRef}>
        <div className="result-grid">
          <div className="result-col result-col--left">
            {/* Hero Result Card */}
            <article className="result-card result-card--hero">
              <div className="result-top-meta">
                <span className="level-chip" id="res-level-chip">
                  MY LEVEL · {tier.level}
                </span>
                <div className="score-pill">
                  <strong id="res-score">{total}</strong>
                  <span>/ 100점</span>
                </div>
              </div>

              <p className="char-heading">당신의 캐릭터</p>

              <div className="char-frame">
                <img
                  id="res-char-img"
                  src={tier.image}
                  alt={`${tier.characterName} 일러스트`}
                  className="char-frame__img"
                />
              </div>

              <div className="res-tier-wrap">
                <h2 className="res-char-title" id="res-char-name">
                  {tier.characterName}
                </h2>
                <div className="res-tier-badge" id="res-tier-title">
                  <span className="tier-icon" id="res-tier-icon" aria-hidden="true">
                    <TierIcon id={tier.id} />
                  </span>
                  <span id="res-tier-name">{tier.name}</span>
                </div>
                <p className="res-tier-desc" id="res-tier-desc">
                  {tier.description}
                </p>
              </div>
            </article>

            {/* Weakest-Habit Sleep Type Card */}
            <article className="result-card result-card--type">
              <div className="card-section-head">
                <span className="section-eyebrow">내 수면 유형</span>
              </div>
              <div className="sleep-type-banner">
                <span className="sleep-type-emoji" id="res-type-emoji" aria-hidden="true">
                  <SleepTypeIcon id={sleepType.id} />
                </span>
                <div className="sleep-type-info">
                  <h3 className="sleep-type-name" id="res-type-name">
                    {sleepType.name}
                  </h3>
                  <p className="sleep-type-feature" id="res-type-feature">
                    {sleepType.feature}
                  </p>
                </div>
              </div>
              <p className="sleep-type-tip" id="res-type-tip">
                <span className="tip-icon" aria-hidden="true">
                  <TipBulbIcon />
                </span>
                <span id="res-type-tip-text">{sleepType.tip}</span>
              </p>
            </article>
          </div>

          <div className="result-col result-col--right">
            {/* 5-Area Score Radar Report */}
            <article className="result-card result-card--radar">
              <div className="card-section-head">
                <span className="section-eyebrow">수면 습관 리포트</span>
                <span className="section-subnote">20점 만점</span>
              </div>
              <RadarChart breakdown={breakdown} />
            </article>

            {/* App Intro Transition Banner Button */}
            <button
              type="button"
              id="btn-open-promo"
              className="promo-cta-banner"
              onClick={onOpenPromo}
            >
              <span className="promo-cta-banner__icon" aria-hidden="true">
                <FlaskLogoIcon />
              </span>
              <span className="promo-cta-banner__text">
                <span className="promo-cta-banner__eyebrow">
                  <span className="inline-icon" aria-hidden="true">
                    <InlineSparkleIcon strokeColor="#6E53AD" />
                  </span>
                  <span>우리 어플을 소개합니다</span>
                </span>
                <span className="promo-cta-banner__title">JJo Lab (쪼렙) 앱 구경하기</span>
              </span>
              <span className="promo-cta-banner__arrow" aria-hidden="true">
                →
              </span>
            </button>

            {/* Action Buttons */}
            <div className="result-actions">
              <div className="result-actions__row">
                <button
                  type="button"
                  id="btn-save-card"
                  className="btn-primary btn-action"
                  onClick={onSaveCard}
                >
                  <span className="btn-icon" aria-hidden="true">
                    <SaveCardIcon />
                  </span>
                  <span>이미지 저장</span>
                </button>
                <button
                  type="button"
                  id="btn-share"
                  className="btn-secondary btn-action"
                  onClick={onShare}
                >
                  <span className="btn-icon" aria-hidden="true">
                    <SharePlaneIcon />
                  </span>
                  <span>링크 공유</span>
                </button>
              </div>
              <button
                type="button"
                id="btn-restart"
                className="btn-ghost btn-restart"
                onClick={onRestart}
              >
                <span className="btn-icon--sm" aria-hidden="true">
                  <RefreshIcon />
                </span>
                <span>다시 테스트하기</span>
              </button>
            </div>
          </div>

          <footer className="result-footer">
            <p className="disclaimer-full">
              ※ 본 설문은 수면과 관련된 생활습관을 확인하기 위해 자체적으로 설계한 평가 도구이며,
              의학적인 수면의 질 측정이나 진단을 목적으로 하지 않습니다.
            </p>
          </footer>
        </div>
      </div>
    </section>
  );
}
