import {
  BadgeStarIcon,
  ChevronRightIcon,
  FlaskLogoIcon,
  HeroMoonIcon,
  HeroSparkleIcon,
  HeroStarIcon,
} from './Icons';

interface LandingViewProps {
  onStart: () => void;
  onHome: () => void;
}

export function LandingView({ onStart, onHome }: LandingViewProps) {
  return (
    <section id="view-landing" className="view view--active" aria-label="메인 화면">
      <div className="landing-bg" aria-hidden="true">
        <img src="assets/hero-scene.png" alt="" className="landing-bg__img" />
        <div className="landing-bg__top-fade" />
        <div className="landing-bg__bottom-fade" />
      </div>

      <header className="top-header">
        <button
          type="button"
          className="brand-logo"
          onClick={onHome}
          aria-label="JJo Lab 처음으로"
        >
          <span className="brand-logo__icon" aria-hidden="true">
            <FlaskLogoIcon />
          </span>
          <span className="brand-logo__text">JJo Lab (쪼랩)</span>
        </button>

        <span className="lab-badge">
          <BadgeStarIcon />
          <span>LAB 01 · 수면</span>
        </span>
      </header>

      <div className="hero-copy">
        <div className="hero-deco hero-deco--star-left" aria-hidden="true">
          <HeroStarIcon />
        </div>
        <div className="hero-deco hero-deco--sparkle" aria-hidden="true">
          <HeroSparkleIcon />
        </div>
        <div className="hero-deco hero-deco--moon" aria-hidden="true">
          <HeroMoonIcon />
        </div>

        <h1 className="hero-title">
          오늘 밤 내 수면,
          <br />
          몇 점짜리 쪼랩일까?
        </h1>
        <p className="hero-sub">5가지 질문으로 만나는 나만의 쪼랩 캐릭터</p>
      </div>

      <div className="hero-spacer" aria-hidden="true" />

      <footer className="landing-footer">
        <button type="button" id="btn-start" className="btn-primary btn-cta" onClick={onStart}>
          <span>수면 연구 시작하기</span>
          <span className="btn-cta__arrow" aria-hidden="true">
            <ChevronRightIcon size={18} />
          </span>
        </button>
        <p className="disclaimer-short">본 테스트는 웰니스 참고용이며 의학적 진단이 아닙니다.</p>
      </footer>
    </section>
  );
}
