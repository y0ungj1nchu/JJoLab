import { useCallback, useEffect, useRef, useState } from 'react';
import {
  WELLNESS_DEFINITION,
  WELLNESS_TYPES,
  type WellnessItem,
} from '../data/wellnessData';
import { BadgeStarIcon, ChevronRightIcon, InlineSparkleIcon } from './Icons';

interface WellnessViewProps {
  onBackToPromo: () => void;
  onBackToResult: () => void;
}

export function WellnessView({
  onBackToPromo,
  onBackToResult,
}: WellnessViewProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [activeWellness, setActiveWellness] = useState<WellnessItem | null>(null);

  const closeModal = useCallback(() => {
    setActiveWellness(null);
    const trigger = triggerRef.current;
    if (trigger) {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, []);

  useEffect(() => {
    if (!activeWellness) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeWellness, closeModal]);

  return (
    <section
      id="view-wellness"
      className="view view--active"
      aria-label="8가지 웰니스 종류"
    >
      <header className="quiz-header wellness-header">
        <button
          type="button"
          id="btn-wellness-back"
          className="btn-back btn-back--icon"
          onClick={onBackToPromo}
          aria-label="앱 소개로 돌아가기"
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
          <span>JJo Lab · 웰니스</span>
        </span>
      </header>

      <div className="wellness-scroll" ref={scrollRef}>
        <div className="wellness-page">
          <div className="wellness-intro-card">
            <span className="promo-hero__pill">
              <span className="inline-icon" aria-hidden="true">
                <InlineSparkleIcon strokeColor="#6B5120" />
              </span>
              <span>Wellness Guide</span>
            </span>
            <h2 className="wellness-intro-card__title">웰니스(Wellness)</h2>
            <p className="wellness-intro-card__desc">{WELLNESS_DEFINITION}</p>
          </div>

          <div className="wellness-board">
            <div className="wellness-board__head">
              <h3 className="wellness-board__title">8가지 웰니스 종류</h3>
              <p className="wellness-board__hint">
                궁금한 영역을 눌러 설명을 확인해 보세요
              </p>
            </div>

            <div
              className="wellness-card-grid"
              role="group"
              aria-label="웰니스 종류"
            >
              {WELLNESS_TYPES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  id={`btn-wellness-${item.id}`}
                  className="wellness-card-btn"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setActiveWellness(item);
                  }}
                >
                  <div className="wellness-card-btn__top">
                    <span className="wellness-card-btn__code">{item.code}</span>
                  </div>
                  <div className="wellness-card-btn__body">
                    <span className="wellness-card-btn__name">{item.name}</span>
                    <span className="wellness-card-btn__tag">{item.shortTag}</span>
                  </div>
                  <span className="wellness-card-btn__arrow" aria-hidden="true">
                    <ChevronRightIcon size={14} />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="wellness-bottom">
            <button
              type="button"
              id="btn-wellness-to-result"
              className="btn-ghost btn-restart"
              onClick={onBackToResult}
            >
              <span>내 결과로 돌아가기</span>
            </button>
            <button
              type="button"
              id="btn-wellness-to-promo"
              className="btn-primary btn-promo-back-cta"
              onClick={onBackToPromo}
            >
              <span>앱 소개로 돌아가기</span>
            </button>
          </div>
        </div>
      </div>

      {activeWellness && (
        <div
          id="wellness-modal-backdrop"
          className="wellness-modal-backdrop"
          role="presentation"
          onClick={closeModal}
        >
          <div
            ref={modalRef}
            id="wellness-modal"
            className="wellness-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wellness-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="wellness-modal__head">
              <div className="wellness-detail__meta">
                <span className="wellness-detail__eyebrow">
                  {activeWellness.code} / 08 · 웰니스 영역
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                id="btn-wellness-modal-close"
                className="wellness-modal__close"
                aria-label="닫기"
                onClick={closeModal}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <h3 className="wellness-detail__title" id="wellness-modal-title">
              {activeWellness.name}
            </h3>
            <p className="wellness-detail__summary" id="wellness-modal-summary">
              {activeWellness.summary}
            </p>

            <div className="wellness-activities-wrap">
              <span className="wellness-activities__label">주요 활동</span>
              <ul className="wellness-activities">
                {activeWellness.activities.map((activity) => (
                  <li key={activity} className="wellness-activity-item">
                    <span className="wellness-activity-dot" aria-hidden="true" />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              id="btn-wellness-modal-ok"
              className="btn-primary wellness-modal__ok"
              onClick={closeModal}
            >
              <span>확인</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
