import type { SleepTypeId, TierId } from '../types/sleep';

export function FlaskLogoIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none">
      <path d="M12.5 5.5H19.5" stroke="#5A4136" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M13.5 5.5V11.2L7.7 21.3C6.8 22.9 7.9 25 9.8 25H22.2C24.1 25 25.2 22.9 24.3 21.3L18.5 11.2V5.5"
        fill="#FFFDF7"
        stroke="#5A4136"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 19.2C11.8 18.2 14.1 20.1 16.5 19.1C18.7 18.2 20.6 18.5 22.4 19.4L23.5 21.4C24 22.3 23.4 23.4 22.3 23.4H9.7C8.6 23.4 8 22.3 8.5 21.4L9.6 19.2Z"
        fill="#D4B8FA"
      />
      <path
        d="M16 14.5L16.7 16.1L18.4 16.3L17.1 17.4L17.5 19.1L16 18.2L14.5 19.1L14.9 17.4L13.6 16.3L15.3 16.1L16 14.5Z"
        fill="#FFE17D"
        stroke="#5A4136"
        strokeWidth="1"
      />
    </svg>
  );
}

export function ChevronRightIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

export function BadgeStarIcon() {
  return (
    <svg className="lab-badge__star" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2.2L12.3 6.9L17.5 7.6L13.7 11.2L14.6 16.4L10 13.9L5.4 16.4L6.3 11.2L2.5 7.6L7.7 6.9L10 2.2Z"
        fill="#FFE17D"
        stroke="#8C6D3F"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroStarIcon() {
  return (
    <svg viewBox="0 0 28 28" fill="none">
      <path
        d="M14 3L16.8 9.6L24 10.4L18.5 15.1L20.1 22.2L14 18.4L7.9 22.2L9.5 15.1L4 10.4L11.2 9.6L14 3Z"
        fill="#FFE68C"
        stroke="#B69352"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroSparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.5C12.7 7.6 16.4 11.3 21.5 12C16.4 12.7 12.7 16.4 12 21.5C11.3 16.4 7.6 12.7 2.5 12C7.6 11.3 11.3 7.6 12 2.5Z"
        fill="#FFF19E"
        stroke="#B69352"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroMoonIcon() {
  return (
    <svg viewBox="0 0 44 44" fill="none">
      <path
        d="M27.5 8.5C21.5 9.8 18.3 16 20.2 22.1C22.1 28.2 28.6 31.3 34.4 29.2C31.3 34.2 25.1 36.7 19.1 34.8C12 32.5 8.1 24.9 10.4 17.8C12.5 11.1 19.6 7.2 27.5 8.5Z"
        fill="#FFF19E"
        stroke="#A6864C"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 22.5C19.3 23.3 20.6 23.3 21.4 22.5"
        stroke="#8B6E43"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M5.5 9.5H9.5L5.5 13.8H9.5"
        stroke="#8C77B8"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 4H16.5L11.5 9.2H16.5"
        stroke="#8C77B8"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProgressStarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none">
      <path
        d="M10 2.6L12.1 7L17 7.7L13.4 11.1L14.3 16L10 13.7L5.7 16L6.6 11.1L3 7.7L7.9 7L10 2.6Z"
        fill="#5A4136"
      />
    </svg>
  );
}

export function OrbitSparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.5C12.8 7.5 16.5 11.2 21.5 12C16.5 12.8 12.8 16.5 12 21.5C11.2 16.5 7.5 12.8 2.5 12C7.5 11.2 11.2 7.5 12 2.5Z"
        fill="#FFF19E"
        stroke="#9D7D3E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OrbitStarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3.2L14.7 8.8L20.8 9.6L16.4 13.9L17.4 20L12 17.1L6.6 20L7.6 13.9L3.2 9.6L9.3 8.8L12 3.2Z"
        fill="#FFE17D"
        stroke="#9D7D3E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OrbitMoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M15.8 4.4C11.8 5.3 9.6 9.5 10.9 13.6C12.2 17.6 16.5 19.7 20.4 18.3C18.3 21.6 14.2 23.3 10.2 22C5.4 20.4 2.8 15.3 4.4 10.5C5.8 6.1 10.5 3.5 15.8 4.4Z"
        fill="#D4B8FA"
        stroke="#6E53AD"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LoadingFlaskIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M24 10H40" stroke="#5A4136" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M27 10V22L14.5 44.5C12.8 47.5 15 51.5 18.5 51.5H45.5C49 51.5 51.2 47.5 49.5 44.5L37 22V10"
        fill="#FFFDF7"
        stroke="#5A4136"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M18.8 39C23.4 37.2 27.6 41.2 32.5 39C36.9 37 41.1 37.5 45.2 39.4L47.3 43.2C48.3 45 47 47.5 44.8 47.5H19.2C17 47.5 15.7 45 16.7 43.2L18.8 39Z"
        fill="#CBB3FA"
      />
      <path
        d="M32 28.5L33.5 31.8L37 32.3L34.4 34.7L35.1 38.2L32 36.5L28.9 38.2L29.6 34.7L27 32.3L30.5 31.8L32 28.5Z"
        fill="#FFE17D"
        stroke="#5A4136"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function TipBulbIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3.5C8.4 3.5 5.5 6.3 5.5 9.8C5.5 12.1 6.7 13.8 8.3 15C8.8 15.4 9.2 16.1 9.3 16.8H14.7C14.8 16.1 15.2 15.4 15.7 15C17.3 13.8 18.5 12.1 18.5 9.8C18.5 6.3 15.6 3.5 12 3.5Z"
        fill="#FFE484"
        stroke="#5A4136"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M9.6 19.6H14.4" stroke="#5A4136" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10.4 21.8H13.6" stroke="#5A4136" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="9.6" cy="8.2" r="1.2" fill="#FFFDF7" />
    </svg>
  );
}

export function InlineSparkleIcon({ strokeColor = '#6E53AD' }: { strokeColor?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none">
      <path
        d="M9.5 2.5C10.1 6.1 12.9 8.9 16.5 9.5C12.9 10.1 10.1 12.9 9.5 16.5C8.9 12.9 6.1 10.1 2.5 9.5C6.1 8.9 8.9 6.1 9.5 2.5Z"
        fill="#FFE17D"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <circle cx="15.8" cy="4.2" r="1.4" fill="#F7B2C4" />
    </svg>
  );
}

export function SaveCardIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <rect
        x="3.5"
        y="4.5"
        width="17"
        height="15"
        rx="4"
        fill="#FFFDF7"
        fillOpacity="0.16"
        stroke="#FFFDF7"
        strokeWidth="1.9"
      />
      <path d="M12 8.2V14.2" stroke="#FFE17D" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M9.2 11.8L12 14.6L14.8 11.8"
        stroke="#FFE17D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8 16.8H16" stroke="#FFFDF7" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SharePlaneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4.2 11.4L19.4 4.8L15.6 19.2L11.2 14.2L4.2 11.4Z"
        fill="#EFE6FF"
        stroke="#5A4136"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M19.4 4.8L11.2 14.2" stroke="#5A4136" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function RefreshIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none">
      <path
        d="M15.8 9.8C15.8 13.1 13.1 15.8 9.8 15.8C6.5 15.8 3.8 13.1 3.8 9.8C3.8 6.5 6.5 3.8 9.8 3.8C11.8 3.8 13.5 4.7 14.6 6.2"
        stroke="#76617B"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M14.8 3.3V6.6H11.5"
        stroke="#76617B"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PromoCheckIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="7" y="8" width="23" height="26" rx="6" fill="#FFFDF7" stroke="#5A4136" strokeWidth="2" />
      <rect
        x="13"
        y="5.5"
        width="11"
        height="4.5"
        rx="2.2"
        fill="#D4B8FA"
        stroke="#5A4136"
        strokeWidth="1.6"
      />
      <path
        d="M21.2 15.2C18.4 15.8 16.9 18.7 17.8 21.6C18.7 24.4 21.7 25.9 24.4 24.9C23 27.2 20.1 28.4 17.3 27.5C14 26.4 12.2 22.9 13.3 19.6C14.3 16.4 17.6 14.6 21.2 15.2Z"
        fill="#FFE17D"
        stroke="#5A4136"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="29" cy="27" r="6.5" fill="#B5DFB8" stroke="#5A4136" strokeWidth="1.8" />
      <path
        d="M26.3 27.1L28.2 29L32 25.2"
        stroke="#5A4136"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PromoRadarIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none">
      <polygon
        points="20,6 33.3,15.7 28.2,31.3 11.8,31.3 6.7,15.7"
        fill="#FAF7FF"
        stroke="#B9A2F2"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <polygon
        points="20,12 27.6,17.5 24.7,26.5 15.3,26.5 12.4,17.5"
        fill="none"
        stroke="#DFD4FA"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <polygon
        points="20,8.5 30.5,17 24.5,28 14,25.5 11.5,16.5"
        fill="#D4B8FA"
        fillOpacity="0.65"
        stroke="#5A4136"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="8.5" r="3" fill="#FFE17D" stroke="#5A4136" strokeWidth="1.5" />
      <circle cx="30.5" cy="17" r="2.6" fill="#F7B2C4" stroke="#5A4136" strokeWidth="1.4" />
    </svg>
  );
}

export function PromoGrowthIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none">
      <path
        d="M12.5 17.5L11 10.5L16.5 14C17.6 13.6 18.8 13.4 20 13.4C21.2 13.4 22.4 13.6 23.5 14L29 10.5L27.5 17.5C29.4 19.2 30.5 21.4 30.5 23.8C30.5 29.2 25.8 33 20 33C14.2 33 9.5 29.2 9.5 23.8C9.5 21.4 10.6 19.2 12.5 17.5Z"
        fill="#FFF7DF"
        stroke="#5A4136"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="16.5" cy="22.8" r="1.4" fill="#5A4136" />
      <circle cx="23.5" cy="22.8" r="1.4" fill="#5A4136" />
      <ellipse cx="14" cy="25.2" rx="2" ry="1.2" fill="#F7B2C4" />
      <ellipse cx="26" cy="25.2" rx="2" ry="1.2" fill="#F7B2C4" />
      <path
        d="M18.6 24.8C19.3 25.6 20.7 25.6 21.4 24.8"
        stroke="#5A4136"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M20 4.5L21.4 7.4L24.6 7.8L22.3 10L22.9 13.2L20 11.7L17.1 13.2L17.7 10L15.4 7.8L18.6 7.4L20 4.5Z"
        fill="#FFE17D"
        stroke="#5A4136"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TierIcon({ id }: { id: TierId }) {
  switch (id) {
    case 'master':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M5.5 22.5L4.5 11.5L11 16L16 8L21 16L27.5 11.5L26.5 22.5C26.3 24 25 25 23.5 25H8.5C7 25 5.7 24 5.5 22.5Z"
            fill="#FFE17D"
            stroke="#5A4136"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="7.5" r="2" fill="#FFFDF7" stroke="#5A4136" strokeWidth="1.5" />
          <circle cx="4.5" cy="10.5" r="1.7" fill="#F7B2C4" stroke="#5A4136" strokeWidth="1.4" />
          <circle cx="27.5" cy="10.5" r="1.7" fill="#F7B2C4" stroke="#5A4136" strokeWidth="1.4" />
          <ellipse cx="16" cy="20" rx="2.3" ry="1.8" fill="#D4B8FA" stroke="#5A4136" strokeWidth="1.3" />
          <circle cx="10.5" cy="19.5" r="1" fill="#FFFDF7" />
        </svg>
      );
    case 'good':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M21 6.5C15.8 7.5 13 12.6 14.5 17.6C16.1 22.7 21.5 25.3 26.3 23.6C23.8 27.6 18.8 29.6 13.8 28C8.1 26.1 5 19.9 6.9 14.1C8.6 8.8 14.4 5.4 21 6.5Z"
            fill="#FFE484"
            stroke="#5A4136"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 17.8C13.2 18.5 14.3 18.5 15 17.8"
            stroke="#5A4136"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <ellipse cx="11.2" cy="19.5" rx="1.6" ry="1" fill="#F7B2C4" />
          <path
            d="M23.5 7.5L24.4 9.5L26.5 9.8L25 11.2L25.4 13.3L23.5 12.3L21.6 13.3L22 11.2L20.5 9.8L22.6 9.5L23.5 7.5Z"
            fill="#D4B8FA"
            stroke="#5A4136"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'grow':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M16 10.5C16 7.8 13.6 6.2 11.4 7.5C12.2 9.4 13.8 10.5 16 10.5Z"
            fill="#B5DFB8"
            stroke="#5A4136"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M16 10.5C16 7.8 18.4 6.2 20.6 7.5C19.8 9.4 18.2 10.5 16 10.5Z"
            fill="#B5DFB8"
            stroke="#5A4136"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9 24.5C6.5 24.5 5 22.7 5 20.4C5 18.4 6.4 16.8 8.3 16.5C8.9 13.1 12 10.8 15.8 10.8C19.7 10.8 22.8 13.2 23.4 16.6C25.4 16.9 27 18.5 27 20.6C27 22.8 25.3 24.5 23 24.5H9Z"
            fill="#FFFDF7"
            stroke="#5A4136"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <ellipse cx="12.2" cy="19.8" rx="1.6" ry="1" fill="#F7B2C4" />
          <ellipse cx="19.8" cy="19.8" rx="1.6" ry="1" fill="#F7B2C4" />
          <circle cx="14.2" cy="18.6" r="1.1" fill="#5A4136" />
          <circle cx="17.8" cy="18.6" r="1.1" fill="#5A4136" />
        </svg>
      );
    case 'caution':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <rect x="5" y="12.5" width="22" height="14" rx="6.5" fill="#DFD2FA" stroke="#5A4136" strokeWidth="1.9" />
          <path d="M8.5 16.5C10.5 15.8 12.5 15.8 14 16.5" stroke="#5A4136" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M18 16.5C20 15.8 22 15.8 23.5 16.5" stroke="#5A4136" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M13 7.5H16.8L13 11.4H16.8"
            stroke="#6E53AD"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.2 4.5H23.8L19.2 9.2H23.8"
            stroke="#6E53AD"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'reset':
      return (
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M9.5 17C9.5 12.8 12.4 9.8 16 9.8C19.6 9.8 22.5 12.8 22.5 17V22.5H9.5V17Z"
            fill="#F7B2C4"
            stroke="#5A4136"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <rect x="7" y="22.5" width="18" height="4" rx="2" fill="#FFE17D" stroke="#5A4136" strokeWidth="1.7" />
          <path d="M16 5.5V7.8" stroke="#5A4136" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M7.5 10L5.5 8.2" stroke="#F0B429" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M24.5 10L26.5 8.2" stroke="#F0B429" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="13.2" cy="14.5" r="1.2" fill="#FFFDF7" />
        </svg>
      );
  }
}

export function SleepTypeIcon({ id }: { id: SleepTypeId }) {
  switch (id) {
    case 'owl':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <path
            d="M12.5 14L10 9L16 11.8C17.3 11.3 18.6 11 20 11C21.4 11 22.7 11.3 24 11.8L30 9L27.5 14C29.4 16 30.5 18.8 30.5 22C30.5 28.4 25.8 33 20 33C14.2 33 9.5 28.4 9.5 22C9.5 18.8 10.6 16 12.5 14Z"
            fill="#EFE6FF"
            stroke="#5A4136"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="15.8" cy="20.2" r="4" fill="#FFFDF7" stroke="#5A4136" strokeWidth="1.6" />
          <circle cx="24.2" cy="20.2" r="4" fill="#FFFDF7" stroke="#5A4136" strokeWidth="1.6" />
          <circle cx="15.8" cy="20.2" r="1.5" fill="#5A4136" />
          <circle cx="24.2" cy="20.2" r="1.5" fill="#5A4136" />
          <ellipse cx="12.5" cy="24.2" rx="1.7" ry="1" fill="#F7B2C4" />
          <ellipse cx="27.5" cy="24.2" rx="1.7" ry="1" fill="#F7B2C4" />
          <path
            d="M18.6 23L20 24.8L21.4 23H18.6Z"
            fill="#FFE17D"
            stroke="#5A4136"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M32.5 7.5C30.8 7.9 29.9 9.6 30.5 11.3C31 13 32.8 13.8 34.4 13.2C33.5 14.6 31.8 15.3 30.2 14.8C28.2 14.1 27.1 12 27.8 10C28.4 8.2 30.3 7.1 32.5 7.5Z"
            fill="#FFE17D"
            stroke="#5A4136"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'bed-phone':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <rect x="6" y="21" width="28" height="12" rx="5.5" fill="#D4B8FA" stroke="#5A4136" strokeWidth="2" />
          <rect x="8.5" y="16" width="11.5" height="7" rx="3.5" fill="#FFFDF7" stroke="#5A4136" strokeWidth="1.8" />
          <rect x="20" y="6.5" width="12.5" height="20.5" rx="3.4" fill="#FFFDF7" stroke="#5A4136" strokeWidth="2" />
          <rect x="22" y="9" width="8.5" height="13.5" rx="1.6" fill="#B6D9FF" stroke="#5A4136" strokeWidth="1.2" />
          <path
            d="M26.2 13L27 14.7L28.8 14.9L27.5 16.1L27.8 17.9L26.2 17L24.6 17.9L24.9 16.1L23.6 14.9L25.4 14.7L26.2 13Z"
            fill="#FFE17D"
          />
          <circle cx="26.2" cy="24.6" r="1" fill="#5A4136" />
        </svg>
      );
    case 'weekend-binge':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <path
            d="M9 26C6.5 26 5 24.2 5 22C5 20.1 6.3 18.6 8 18.2C8.5 14.6 11.6 12 15.2 12C17.2 12 19 12.8 20.3 14.1C21.4 13.4 22.8 13 24.2 13C28 13 31 15.8 31.4 19.4C33.5 19.8 35 21.6 35 23.8C35 26.2 33 28 30.5 28H9V26Z"
            fill="#FFFDF7"
            stroke="#5A4136"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 24.5H32.5V29.5C32.5 31.4 31 33 29 33H11C9 33 7.5 31.4 7.5 29.5V24.5Z"
            fill="#D4B8FA"
            stroke="#5A4136"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M23 7.2H26.5L23 11H26.5"
            stroke="#8A6FD1"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M29 4.5H33.5L29 9.2H33.5"
            stroke="#6E53AD"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'worried-sheep':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <path
            d="M12.5 16.5C11 14 12.8 10.5 15.8 10.5C16.8 8.5 19.2 7.8 21.2 8.8C23.2 7.8 25.8 8.8 26.4 11C29.2 11.2 31 14 29.8 16.6C31.5 18.4 31.2 21.5 29 23C29.4 25.8 27 28.2 24.2 27.8C22.6 29.6 19.4 29.6 17.8 27.8C15 28.2 12.6 25.8 13 23C10.8 21.5 10.5 18.4 12.5 16.5Z"
            fill="#FFFDF7"
            stroke="#5A4136"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <ellipse cx="21" cy="21" rx="6.2" ry="5.2" fill="#FFEFE3" stroke="#5A4136" strokeWidth="1.6" />
          <circle cx="18.8" cy="20.4" r="1.2" fill="#5A4136" />
          <circle cx="23.2" cy="20.4" r="1.2" fill="#5A4136" />
          <ellipse cx="17.2" cy="22.4" rx="1.4" ry="0.9" fill="#F7B2C4" />
          <ellipse cx="24.8" cy="22.4" rx="1.4" ry="0.9" fill="#F7B2C4" />
          <path
            d="M19.8 22.8C20.4 23.4 21.6 23.4 22.2 22.8"
            stroke="#5A4136"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="33.5" cy="9.5" r="3" fill="#FFE17D" stroke="#5A4136" strokeWidth="1.3" />
        </svg>
      );
    case 'caffeine':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <path
            d="M9.5 15.5H26.5V24.5C26.5 29.2 22.7 33 18 33C13.3 33 9.5 29.2 9.5 24.5V15.5Z"
            fill="#FFFDF7"
            stroke="#5A4136"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M26.5 17.5H29.2C31.2 17.5 32.8 19.1 32.8 21.1C32.8 23.1 31.2 24.7 29.2 24.7H26.5"
            stroke="#5A4136"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M18 20.5C17 19 14.5 19.2 14.5 21.3C14.5 23.4 18 25.8 18 25.8C18 25.8 21.5 23.4 21.5 21.3C21.5 19.2 19 19 18 20.5Z"
            fill="#F7B2C4"
            stroke="#5A4136"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M14 11.5C13.2 9.8 14.6 8.5 14 6.8" stroke="#B9A2F2" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M18.5 11.5C17.7 9.8 19.1 8.5 18.5 6.8" stroke="#B9A2F2" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M23 11.5C22.2 9.8 23.6 8.5 23 6.8" stroke="#B9A2F2" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'irregular':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="11.5" cy="10.5" r="4" fill="#FFE17D" stroke="#5A4136" strokeWidth="1.8" />
          <circle cx="28.5" cy="10.5" r="4" fill="#FFE17D" stroke="#5A4136" strokeWidth="1.8" />
          <circle cx="20" cy="21" r="11.5" fill="#FFFDF7" stroke="#5A4136" strokeWidth="2" />
          <circle cx="20" cy="21" r="8.2" fill="#F4EEFF" />
          <path
            d="M20 15.8V21.2L23.8 23.5"
            stroke="#5A4136"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12.5 31L10.5 34" stroke="#5A4136" strokeWidth="2" strokeLinecap="round" />
          <path d="M27.5 31L29.5 34" stroke="#5A4136" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'balanced':
      return (
        <svg viewBox="0 0 40 40" fill="none">
          <path
            d="M23.5 9.5C18.2 10.6 15.3 16 17 21.3C18.6 26.6 24.3 29.4 29.4 27.6C26.7 31.9 21.4 34 16.2 32.3C10 30.3 6.7 23.7 8.7 17.5C10.5 11.8 16.6 8.3 23.5 9.5Z"
            fill="#FFE17D"
            stroke="#5A4136"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M28 8L29.3 10.7L32.3 11.1L30.1 13.2L30.6 16.1L28 14.7L25.4 16.1L25.9 13.2L23.7 11.1L26.7 10.7L28 8Z"
            fill="#D4B8FA"
            stroke="#5A4136"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="31.5" cy="21.5" r="2" fill="#F7B2C4" />
        </svg>
      );
  }
}
