import s from './presentation.module.css'

export function NeonArt() {
  return <svg className={s.neonArt} viewBox="0 0 600 520" aria-hidden="true">
    <defs>
      <radialGradient id="orb" cx=".3" cy=".22" r=".8">
        <stop stopColor="#e6c9ff" /><stop offset=".22" stopColor="#a855f7" />
        <stop offset=".52" stopColor="#5123b8" /><stop offset=".82" stopColor="#161532" /><stop offset="1" stopColor="#080910" />
      </radialGradient>
      <linearGradient id="neonStroke" x2="1" y2="1">
        <stop stopColor="#ff42db" /><stop offset=".5" stopColor="#923cff" /><stop offset="1" stopColor="#24d9ff" />
      </linearGradient>
      <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    <path d="M45 313 94 250 69 216 148 154 123 112 221 84 249 37 350 58 405 27 485 79 549 67 528 150 580 200 546 274 566 340 489 385 467 456 369 446 309 490 230 458 140 472 124 412 57 382Z" fill="#6d20e8" opacity=".28" />
    <path d="m72 337 86-132 107-102 173-20 84 72" fill="none" stroke="#882cff" strokeWidth="25" strokeLinecap="round" opacity=".32" />
    <g transform="rotate(-13 315 260)" opacity=".9">
      <rect x="119" y="105" width="308" height="173" rx="12" fill="#10101d" stroke="#a83dff" strokeWidth="3" />
      <image href="/presentation/neon-art-preview.png" x="125" y="111" width="296" height="161" preserveAspectRatio="xMidYMid slice" />
    </g>
    <g className={s.orbMotion}>
      <circle cx="342" cy="291" r="130" fill="url(#orb)" stroke="#c55cff" strokeWidth="3" />
      <path d="M235 219q92-62 192 0l17 44q-96-38-209 5Z" fill="#24204c" stroke="#6e46dc" strokeWidth="3" />
      <path d="M233 266q106-47 216-3l-8 63q-93 44-202 3Z" fill="#090a18" stroke="#5e3fa6" strokeWidth="4" />
      <path d="M266 292q22-26 43-2m54-8q24-22 46 0" fill="none" stroke="#dc62ff" strokeWidth="9" strokeLinecap="round" filter="url(#neonGlow)" />
      <path d="M295 354q43 18 86-4" fill="none" stroke="#9d47ff" strokeWidth="4" strokeLinecap="round" />
      <path d="M217 255q-19 2-23 28l-2 29q5 19 27 20m233-88q25 3 30 24l3 35q-2 20-25 26" fill="#251453" stroke="#a543ff" strokeWidth="5" />
      <path d="m311 170 13-25 20 18" fill="none" stroke="#34dcff" strokeWidth="4" />
    </g>
    <ellipse cx="333" cy="294" rx="221" ry="58" transform="rotate(-25 333 294)" fill="none" stroke="url(#neonStroke)" strokeWidth="4" filter="url(#neonGlow)" />
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5">
      <path d="m72 103 8-32 19 17 14-26 13 30 23-15-9 31-63 12Z" stroke="#ffca39" transform="rotate(-12 100 90)" />
      <path d="m510 54-26 48 24-6-19 47 47-60-28 8 18-37" stroke="#2dd4ff" />
      <path d="m58 375 17-14 15 13-12 18-20-17Zm441 10 10-16 9 16 18 4-16 8-4 19-10-17-17-4Z" stroke="#e65bff" />
      <path d="m99 427 53-18m-39 32 64-26" stroke="#a93cff" />
    </g>
    <g fill="#caff35"><circle cx="81" cy="202" r="5" /><circle cx="526" cy="321" r="4" /><circle cx="182" cy="448" r="4" /></g>
    <g fill="#e650ff"><circle cx="167" cy="83" r="4" /><circle cx="544" cy="182" r="5" /></g>
  </svg>
}
