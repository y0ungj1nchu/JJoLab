import { useEffect, useRef } from 'react';
import {
  BadgeStarIcon,
  ChevronRightIcon,
  InlineSparkleIcon,
  RefreshIcon,
} from './Icons';

interface PromoViewProps {
  onBackToResult: () => void;
  onRestart: () => void;
}

export function PromoView({ onBackToResult, onRestart }: PromoViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, []);

  return (
    <section id="view-promo" className="view view--active" aria-label="JJo Lab 앱 소개">
      <header className="quiz-header promo-header">
        <button
          type="button"
          id="btn-promo-back"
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
          <span>JJo Lab</span>
        </span>
      </header>

      <div className="promo-scroll" ref={scrollRef}>
        <div className="promo-page">
          <div className="promo-col promo-col--left">
            <div className="promo-hero">
              <span className="promo-hero__pill">
                <span className="inline-icon" aria-hidden="true">
                  <InlineSparkleIcon strokeColor="#6B5120" />
                </span>
                <span>우리 어플을 소개합니다</span>
              </span>
              <h2 className="promo-hero__title">
                매일 10초 수면 기록,
                <br />
                JJo Lab (쪼랩) 앱
              </h2>
              <p className="promo-hero__sub">작은 습관으로 나만의 쪼랩 캐릭터를 키워보세요</p>
            </div>

            <div className="promo-showcase" aria-label="쪼랩 캐릭터 성장 단계">
              <div className="growth-track">
                <div className="growth-step">
                  <div className="growth-avatar">
                    <img src="assets/char-reset.png" alt="Lv.1 새싹삐약" />
                  </div>
                  <span className="growth-lvl">Lv.1</span>
                </div>
                <span className="growth-arrow" aria-hidden="true">
                  <ChevronRightIcon size={18} />
                </span>
                <div className="growth-step">
                  <div className="growth-avatar">
                    <img src="assets/char-grow.png" alt="Lv.3 안경냥" />
                  </div>
                  <span className="growth-lvl">Lv.3</span>
                </div>
                <span className="growth-arrow" aria-hidden="true">
                  <ChevronRightIcon size={18} />
                </span>
                <div className="growth-step">
                  <div className="growth-avatar growth-avatar--max">
                    <img src="assets/char-master.png" alt="Lv.5 포근냥" />
                  </div>
                  <span className="growth-lvl growth-lvl--max">Lv.5</span>
                </div>
              </div>
            </div>
          </div>

          <div className="promo-col promo-col--right">
            <ul className="promo-list">
              <li className="promo-row">
                <span className="promo-row__icon" aria-hidden="true">
                  <img src="assets/promo-check.svg" alt="" className="promo-row__img" />
                </span>
                <div className="promo-row__body">
                  <h4 className="promo-row__title">10초 수면 체크</h4>
                  <p className="promo-row__desc">매일 5가지 수면 습관을 간편하게 기록</p>
                </div>
              </li>

              <li className="promo-row">
                <span className="promo-row__icon" aria-hidden="true">
                  <img src="assets/promo-radar.svg" alt="" className="promo-row__img" />
                </span>
                <div className="promo-row__body">
                  <h4 className="promo-row__title">수면 레이더 리포트</h4>
                  <p className="promo-row__desc">점수 변화와 보완 포인트를 한눈에 확인</p>
                </div>
              </li>

              <li className="promo-row">
                <span className="promo-row__icon" aria-hidden="true">
                  <img src="assets/promo-growth.svg" alt="" className="promo-row__img" />
                </span>
                <div className="promo-row__body">
                  <h4 className="promo-row__title">쪼랩 캐릭터 성장</h4>
                  <p className="promo-row__desc">꾸준히 실천할수록 내 캐릭터가 레벨업</p>
                </div>
              </li>
            </ul>

            <div className="promo-bottom">
              <p className="promo-closing-note">오늘도 쪼랩답게, JJo Lab 앱과 꿀잠을 연구해 보세요!</p>
              <button
                type="button"
                id="btn-promo-to-result"
                className="btn-primary btn-promo-back-cta"
                onClick={onBackToResult}
              >
                <span>내 결과로 돌아가기</span>
              </button>
              <button
                type="button"
                id="btn-promo-restart"
                className="btn-ghost btn-restart"
                onClick={onRestart}
              >
                <span className="btn-icon--sm" aria-hidden="true">
                  <RefreshIcon />
                </span>
                <span>처음부터 다시 테스트하기</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
