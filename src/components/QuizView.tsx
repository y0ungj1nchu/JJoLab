import type { SleepQuestion } from '../types/sleep';
import { BadgeStarIcon, ProgressStarIcon } from './Icons';

interface QuizViewProps {
  questionIndex: number;
  totalQuestions: number;
  question: SleepQuestion;
  selectedOption: number | null;
  onSelectOption: (optIndex: number) => void;
  onPrev: () => void;
}

export function QuizView({
  questionIndex,
  totalQuestions,
  question,
  selectedOption,
  onSelectOption,
  onPrev,
}: QuizViewProps) {
  const stepNum = questionIndex + 1;
  const pct = (stepNum / totalQuestions) * 100;

  return (
    <section id="view-quiz" className="view view--active" aria-label="수면 설문">
      <header className="quiz-header">
        <button
          type="button"
          id="btn-prev"
          className="btn-back btn-back--icon"
          onClick={onPrev}
          aria-label="이전 질문"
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
          <span>LAB 01 · 수면</span>
        </span>

        <span id="quiz-step-label" className="step-pill">
          {stepNum} / {totalQuestions}
        </span>
      </header>

      <div
        className="progress-wrap"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={totalQuestions}
        aria-valuenow={stepNum}
        id="quiz-progressbar"
      >
        <div className="progress-track">
          <div
            className="progress-fill"
            id="quiz-progress-fill"
            style={{ width: `${pct}%` }}
          >
            <span className="progress-star" aria-hidden="true">
              <ProgressStarIcon />
            </span>
          </div>
        </div>
      </div>

      <div className="quiz-body">
        <article
          key={question.id}
          className="question-card question-card--animate"
          id="question-card"
        >
          <span className="question-category" id="question-category">
            {question.category}
          </span>
          <h2 className="question-title" id="question-title">
            {question.prompt}
          </h2>
          <p className="question-hint">가장 가까운 생활 습관 1가지를 선택해 주세요.</p>

          <div
            className="options-list"
            id="options-list"
            role="radiogroup"
            aria-labelledby="question-title"
          >
            {question.options.map((option, optIdx) => {
              const isSelected = selectedOption === optIdx;
              return (
                <button
                  key={option.num}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`option-btn${isSelected ? ' is-selected' : ''}`}
                  onClick={() => onSelectOption(optIdx)}
                >
                  <span className="option-btn__num">{option.num}</span>
                  <span className="option-btn__text">{option.text}</span>
                </button>
              );
            })}
          </div>
        </article>
      </div>

      <footer className="quiz-footer">
        <p className="disclaimer-short">솔직하게 답할수록 내 쪼랩 캐릭터가 정확해져요.</p>
      </footer>
    </section>
  );
}
