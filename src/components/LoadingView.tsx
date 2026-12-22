import {
  OrbitMoonIcon,
  OrbitSparkleIcon,
  OrbitStarIcon,
} from './Icons';

interface LoadingViewProps {
  statusText: string;
}

export function LoadingView({ statusText }: LoadingViewProps) {
  return (
    <section id="view-loading" className="view view--active" aria-label="결과 분석 중">
      <div className="loading-box">
        <div className="loading-orbit" aria-hidden="true">
          <span className="orbit-star orbit-star--1">
            <OrbitSparkleIcon />
          </span>
          <span className="orbit-star orbit-star--2">
            <OrbitStarIcon />
          </span>
          <span className="orbit-star orbit-star--3">
            <OrbitMoonIcon />
          </span>
          <div className="loading-flask">
            <img
              src="assets/loading-flask-empty.svg"
              alt=""
              className="loading-flask__img loading-flask__img--empty"
            />
            <img
              src="assets/loading-flask-full.svg"
              alt=""
              className="loading-flask__img loading-flask__img--fill"
            />
            <span className="loading-flask__drop loading-flask__drop--1" />
            <span className="loading-flask__drop loading-flask__drop--2" />
            <span className="loading-flask__drop loading-flask__drop--3" />
          </div>
        </div>
        <p className="loading-badge">JJo Lab 수면 연구실 분석 중</p>
        <h2 className="loading-title" id="loading-status">
          {statusText}
        </h2>
        <p className="loading-sub">잠시만 기다리면 나만의 쪼랩 캐릭터가 등장해요!</p>
      </div>
    </section>
  );
}
