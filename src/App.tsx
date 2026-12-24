import { useCallback, useEffect, useRef, useState } from 'react';
import { LandingView } from './components/LandingView';
import { LoadingView } from './components/LoadingView';
import { PromoView } from './components/PromoView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import { SleepTypeView } from './components/SleepTypeView';
import { WellnessView } from './components/WellnessView';
import {
  BALANCED_TYPE,
  QUESTIONS,
  SCORE_TIERS,
  SLEEP_TYPES,
  evaluateSleepResult,
  findSleepTypeById,
} from './data/sleepData';
import type { AppView, SleepResult, SleepTypeId } from './types/sleep';
import { downloadResultCard } from './utils/resultCardCanvas';
import { shareResult } from './utils/share';

export function App() {
  const [view, setView] = useState<AppView>('landing');
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    new Array(QUESTIONS.length).fill(null)
  );
  const [result, setResult] = useState<SleepResult | null>(null);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);

  const isTransitioningRef = useRef<boolean>(false);
  const timersRef = useRef<number[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  const clearScheduledTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    // Preload all 5 character portraits, 7 sleep-type illustrations, and 2 loading flask SVGs
    [
      ...SCORE_TIERS.map((tier) => tier.image),
      ...SLEEP_TYPES.map((type) => type.image),
      BALANCED_TYPE.image,
      'assets/loading-flask-empty.svg',
      'assets/loading-flask-full.svg',
    ].forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    return () => {
      clearScheduledTimers();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearScheduledTimers]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2400);
  }, []);

  const resetQuizState = useCallback(() => {
    clearScheduledTimers();
    isTransitioningRef.current = false;
    setCurrentQuestion(0);
    setAnswers(new Array(QUESTIONS.length).fill(null));
  }, [clearScheduledTimers]);

  const handleGoHome = useCallback(() => {
    resetQuizState();
    setView('landing');
  }, [resetQuizState]);

  const handleStartQuiz = useCallback(() => {
    resetQuizState();
    setView('quiz');
  }, [resetQuizState]);

  const startAnalysis = useCallback(
    (finalAnswers: number[]) => {
      clearScheduledTimers();
      setView('loading');

      const t = window.setTimeout(() => {
        const evaluated = evaluateSleepResult(finalAnswers);
        setResult(evaluated);
        setView('result');
      }, 1650);

      timersRef.current.push(t);
    },
    [clearScheduledTimers]
  );

  const handleSelectOption = useCallback(
    (optIdx: number) => {
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      const updatedAnswers = [...answers];
      updatedAnswers[currentQuestion] = optIdx;
      setAnswers(updatedAnswers);

      const t = window.setTimeout(() => {
        isTransitioningRef.current = false;
        if (currentQuestion < QUESTIONS.length - 1) {
          setCurrentQuestion((prev) => prev + 1);
        } else {
          startAnalysis(updatedAnswers as number[]);
        }
      }, 220);

      timersRef.current.push(t);
    },
    [answers, currentQuestion, startAnalysis]
  );

  const handlePrevQuestion = useCallback(() => {
    if (isTransitioningRef.current) return;
    if (currentQuestion === 0) {
      setView('landing');
    } else {
      setCurrentQuestion((prev) => prev - 1);
    }
  }, [currentQuestion]);

  const handleSaveCard = useCallback(async () => {
    if (!result) return;
    await downloadResultCard(result);
    showToast('결과 카드 이미지를 저장했어요!');
  }, [result, showToast]);

  const handleShare = useCallback(async () => {
    if (!result) return;
    const outcome = await shareResult(result);
    if (outcome === 'shared') {
      showToast('결과를 공유했어요!');
    } else if (outcome === 'copied') {
      showToast('결과와 링크가 복사되었어요!');
    } else if (outcome === 'failed') {
      showToast('브라우저에서 복사를 지원하지 않아요.');
    }
  }, [result, showToast]);

  return (
    <>
      <div className="desktop-backdrop">
        <main className="app-shell" aria-live="polite">
          {view === 'landing' && (
            <LandingView onStart={handleStartQuiz} onHome={handleGoHome} />
          )}

          {view === 'quiz' && (
            <QuizView
              questionIndex={currentQuestion}
              totalQuestions={QUESTIONS.length}
              question={QUESTIONS[currentQuestion]}
              selectedOption={answers[currentQuestion]}
              onSelectOption={handleSelectOption}
              onPrev={handlePrevQuestion}
            />
          )}

          {view === 'loading' && <LoadingView statusText="수면 패턴을 분석하는 중..." />}

          {view === 'result' && result && (
            <ResultView
              result={result}
              onHome={handleGoHome}
              onOpenSleepType={() => setView('sleepType')}
              onOpenPromo={() => setView('promo')}
              onSaveCard={handleSaveCard}
              onShare={handleShare}
              onRestart={handleStartQuiz}
            />
          )}

          {view === 'sleepType' && result && (
            <SleepTypeView
              result={result}
              onSelectSleepType={(typeId: SleepTypeId) => {
                setResult((prev) =>
                  prev ? { ...prev, sleepType: findSleepTypeById(typeId) } : prev
                );
              }}
              onBackToResult={() => setView('result')}
              onOpenPromo={() => setView('promo')}
            />
          )}

          {view === 'promo' && (
            <PromoView
              onBackToResult={() => setView('result')}
              onOpenWellness={() => setView('wellness')}
              onRestart={handleStartQuiz}
            />
          )}

          {view === 'wellness' && (
            <WellnessView
              onBackToPromo={() => setView('promo')}
              onBackToResult={() => setView('result')}
            />
          )}
        </main>
      </div>

      <div id="toast" className={`toast${toastVisible ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {toastMessage}
      </div>
    </>
  );
}

export default App;
