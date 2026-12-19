import { ROLES } from '../utils/constants';

export function OpenPathLogo({ size = 34, darkText = false, subtitle = '' }) {
  return (
    <div className="d-inline-flex align-items-center gap-2">
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="opBookGrad1" x1="6" y1="10" x2="23" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8A7BFF" />
            <stop offset="1" stopColor="#5B4DF0" />
          </linearGradient>
          <linearGradient id="opBookGrad2" x1="25" y1="10" x2="42" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7568FF" />
            <stop offset="1" stopColor="#4F44E0" />
          </linearGradient>
        </defs>
        <path
          d="M7 13C7 11.3 8.4 10 10.1 10.2C14.8 10.8 19.6 12.6 22.8 15.2V37.2C19.2 35.1 14.3 33.6 9.8 33.1C8.2 32.9 7 31.6 7 30V13Z"
          fill="url(#opBookGrad1)"
        />
        <path
          d="M41 13C41 11.3 39.6 10 37.9 10.2C33.2 10.8 28.4 12.6 25.2 15.2V37.2C28.8 35.1 33.7 33.6 38.2 33.1C39.8 32.9 41 31.6 41 30V13Z"
          fill="url(#opBookGrad2)"
        />
        <path
          d="M11 16.5C14.2 17.1 17.3 18.2 19.5 19.6M11 21.5C14.2 22.1 17.3 23.2 19.5 24.6M37 16.5C33.8 17.1 30.7 18.2 28.5 19.6M37 21.5C33.8 22.1 30.7 23.2 28.5 24.6"
          stroke="#ECEBFF"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
      <div className="lh-sm text-start">
        <span
          className="fw-bold d-block"
          style={{
            fontSize: size >= 38 ? '1.38rem' : '1.18rem',
            color: darkText ? '#161848' : '#ffffff',
            letterSpacing: '-0.02em',
          }}
        >
          Open<span style={{ color: darkText ? '#5c4df0' : '#9082ff' }}>Path</span>
        </span>
        {subtitle && (
          <span
            className="d-block"
            style={{
              fontSize: '0.74rem',
              color: darkText ? '#64688c' : 'rgba(224,227,255,0.78)',
              fontWeight: 600,
            }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}

export function RoleBadgeIcon({ role, size = 64 }) {
  if (role === ROLES.CONTRIBUTOR) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="pencilGrad" x1="16" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6D5DF6" />
            <stop offset="1" stopColor="#4652EB" />
          </linearGradient>
        </defs>
        <path
          d="M42.8 13.4L50.6 21.2C52.1 22.7 52.1 25.1 50.6 26.6L26.9 50.3L14.5 53.5L17.7 41.1L41.4 17.4C42.9 15.9 41.3 11.9 42.8 13.4Z"
          fill="url(#pencilGrad)"
        />
        <path d="M37.5 18.7L45.3 26.5" stroke="#D9D7FF" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M34 51.5H50" stroke="#5B54F3" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }

  if (role === ROLES.REVIEWER) {
    return (
      <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="shieldGrad" x1="14" y1="8" x2="50" y2="56" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5C62F6" />
            <stop offset="1" stopColor="#464CE6" />
          </linearGradient>
        </defs>
        <path
          d="M32 9L51 16.6V31.5C51 43.2 42.8 52.1 32 56C21.2 52.1 13 43.2 13 31.5V16.6L32 9Z"
          fill="url(#shieldGrad)"
        />
        <path
          d="M23.5 32.5L29.5 38.5L41.5 26"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Default: Learner Graduation Cap
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="capGrad" x1="10" y1="14" x2="54" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6D5DF6" />
          <stop offset="1" stopColor="#4B46E6" />
        </linearGradient>
      </defs>
      <path d="M32 14L56 25.5L32 37L8 25.5L32 14Z" fill="url(#capGrad)" />
      <path
        d="M18 32V42.5C18 46.5 24.3 50 32 50C39.7 50 46 46.5 46 42.5V32L32 38.8L18 32Z"
        fill="#4D48DC"
      />
      <path d="M51 28V43" stroke="#6D5DF6" strokeWidth="3" strokeLinecap="round" />
      <circle cx="51" cy="45" r="3.2" fill="#6D5DF6" />
    </svg>
  );
}

export function HeroLaptopIllustration() {
  return (
    <div className="position-relative d-flex align-items-center justify-content-center py-3">
      <svg
        viewBox="0 0 540 420"
        className="w-100 op-float-slow"
        style={{ maxWidth: 520, filter: 'drop-shadow(0 24px 48px rgba(10, 10, 38, 0.55))' }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="OpenPath glowing laptop learning illustration"
      >
        <defs>
          <radialGradient id="heroGlow" cx="50%" cy="48%" r="50%">
            <stop offset="0%" stopColor="#7C6CFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#1B1C58" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="screenBg" x1="150" y1="115" x2="395" y2="275" gradientUnits="userSpaceOnUse">
            <stop stopColor="#121445" />
            <stop offset="1" stopColor="#252878" />
          </linearGradient>
          <linearGradient id="laptopBase" x1="100" y1="275" x2="420" y2="330" gradientUnits="userSpaceOnUse">
            <stop stopColor="#948FFF" />
            <stop offset="1" stopColor="#5D59CC" />
          </linearGradient>
          <linearGradient id="glowBook" x1="205" y1="155" x2="345" y2="245" gradientUnits="userSpaceOnUse">
            <stop stopColor="#B8D0FF" />
            <stop offset="1" stopColor="#6F95FF" />
          </linearGradient>
        </defs>

        <circle cx="275" cy="205" r="185" fill="url(#heroGlow)" />
        <ellipse
          cx="275"
          cy="210"
          rx="200"
          ry="82"
          transform="rotate(-10 275 210)"
          stroke="rgba(165, 160, 255, 0.28)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="275"
          cy="205"
          rx="165"
          ry="120"
          transform="rotate(14 275 205)"
          stroke="rgba(165, 160, 255, 0.18)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />

        {/* Laptop Lid */}
        <path
          d="M168 118C168 110 175 104 183 105L388 122C395 123 400 129 399 137L381 268L152 250L168 118Z"
          fill="#2E307E"
          stroke="#7A78D9"
          strokeWidth="2.5"
        />
        <path
          d="M178 125L385 140L370 256L164 240L178 125Z"
          fill="url(#screenBg)"
        />

        {/* Glowing Open Book inside Screen */}
        <path
          d="M214 164C214 157 220 153 227 154C244 157 262 165 274 174V235C261 227 242 220 223 218C217 217 213 212 213 206L214 164Z"
          fill="url(#glowBook)"
        />
        <path
          d="M342 174C342 167 336 162 329 162C312 162 293 167 280 174V235C294 229 314 225 332 226C338 226 342 222 342 216V174Z"
          fill="url(#glowBook)"
        />
        <path
          d="M227 170L261 178M227 184L261 192M227 198L261 206M328 178L293 181M328 192L293 195M328 206L293 209"
          stroke="#1D2268"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Laptop Keyboard Base */}
        <path
          d="M152 250L381 268L318 320C313 324 306 325 299 324L96 293C89 292 88 283 94 279L152 250Z"
          fill="url(#laptopBase)"
        />
        <path d="M156 263L338 279L307 302L126 278L156 263Z" fill="#2A2B72" opacity="0.82" />
        <path d="M175 293L222 300L207 310L160 303L175 293Z" fill="#4644A8" opacity="0.6" />

        {/* Floating Video Play Icon */}
        <g transform="translate(88 112)">
          <rect width="58" height="44" rx="14" fill="#6854F5" stroke="#9F92FF" strokeWidth="1.5" />
          <path d="M24 14L38 22L24 30V14Z" fill="#FFFFFF" />
        </g>

        {/* Floating Document Icon */}
        <g transform="translate(272 52)">
          <circle cx="24" cy="24" r="24" fill="#4F5BE6" stroke="#92A0FF" strokeWidth="1.5" />
          <rect x="15" y="13" width="18" height="22" rx="3" fill="#B5C5FF" />
          <path d="M19 19H29M19 24H29M19 29H25" stroke="#28308A" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Floating Graduation Cap */}
        <g transform="translate(394 74)">
          <path d="M36 10L68 25L36 40L4 25L36 10Z" fill="#7D7BFF" />
          <path d="M18 32V44C18 48 26 52 36 52C46 52 54 48 54 44V32L36 41L18 32Z" fill="#5D59DB" />
          <path d="M62 28V44" stroke="#B6B4FF" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Floating Secondary Cap */}
        <g transform="translate(432 204)">
          <circle cx="24" cy="24" r="22" fill="rgba(116, 102, 248, 0.25)" stroke="#7F78F2" strokeWidth="1.2" />
          <path d="M24 13L38 20L24 27L10 20L24 13Z" fill="#A29BFF" />
          <path d="M15 23V29C15 32 19 34 24 34C29 34 33 32 33 29V23" fill="#746CF5" />
        </g>

        {/* Sparkle Stars */}
        <path d="M118 202L122 192L126 202L136 206L126 210L122 220L118 210L108 206L118 202Z" fill="#B6B8FF" />
        <path d="M210 82L213 75L216 82L223 85L216 88L213 95L210 88L203 85L210 82Z" fill="#8C89FF" />
      </svg>
    </div>
  );
}
