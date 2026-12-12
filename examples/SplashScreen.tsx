// Splash — Figma › Patterns › Splash. The brand "bloom waves" transition (brand guide 16), keyframes copied from the Figma timeline.
// 9s loop in two halves: the flower shrinks then blooms to fill the screen, two waves follow, the new logo pops in with colors swapped.
// In an app play it once while loading, or stop it when the first screen is ready.

const LIME = 'var(--lp-color-bg-brand)';
const DARK = 'var(--lp-color-bg-inverse)';
const FLOWER = 'M221.992 0C256.27 0 284.058 27.7884 284.058 62.0664C284.058 74.2514 280.545 85.615 274.479 95.2031C274.828 95.1973 275.178 95.1943 275.529 95.1943C309.807 95.1944 337.595 122.983 337.595 157.261C337.595 191.539 309.807 219.326 275.529 219.326C275.389 219.326 275.248 219.324 275.107 219.323C280.788 228.695 284.058 239.69 284.058 251.448C284.058 285.726 256.27 313.514 221.992 313.514C199.299 313.514 179.451 301.335 168.627 283.157C157.803 301.335 137.955 313.514 115.262 313.514C80.9837 313.514 53.1964 285.726 53.1963 251.448C53.1963 239.691 56.4652 228.696 62.1445 219.325C62.1182 219.325 62.0917 219.326 62.0654 219.326C27.7875 219.326 0 191.539 0 157.261C0 122.983 27.7874 95.1944 62.0654 95.1943C62.3007 95.1943 62.5358 95.1956 62.7705 95.1982C56.7066 85.6113 53.1963 74.249 53.1963 62.0664C53.1963 27.7883 80.9837 0 115.262 0C137.954 0 157.802 12.1788 168.627 30.3564C179.451 12.1788 199.3 0 221.992 0Z';
const LOGO = 'M0 0L13.9717 0L13.9717 48.7391L39.9705 48.7391L39.9705 62.2407L0 62.2407L0 0Z M44.9523 0L58.924 0L58.924 62.2407L44.9523 62.2407L44.9523 0Z M66.3436 0L80.3153 0L80.3153 46.2505C86.4825 44.5268 91.0747 41.1914 94.0948 36.2444C97.1135 31.2982 98.6239 24.6739 98.6239 16.3753L98.6239 0L112.596 0L112.596 16.6614C112.596 26.8763 110.684 35.3814 106.863 42.1805C103.039 48.9788 97.6605 54.0225 90.7229 57.3091C83.7845 60.5981 75.6578 62.2407 66.3444 62.2407L66.3436 0Z M119.436 0L160.485 0L160.485 13.5016L133.408 13.5016L133.408 24.513L155.022 24.513L155.022 37.5359L133.408 37.5359L133.408 48.7391L160.485 48.7391L160.485 62.2407L119.436 62.2407L119.436 0Z M0 71.5225L11.0807 71.5225C13.3289 71.5225 15.3842 71.5558 17.2479 71.6184C19.1102 71.6826 20.7171 71.7785 22.0657 71.9053C26.626 72.4799 30.5769 73.8054 33.9177 75.8795C37.2569 77.9551 39.8273 80.6672 41.6265 84.0188C43.4241 87.3696 44.3245 91.1527 44.3245 95.3658C44.3245 100.026 43.1517 104.16 40.807 107.766C38.4616 111.373 35.2017 114.166 31.0267 116.144C26.8501 118.124 22.0323 119.113 16.5732 119.113L13.9717 119.113L13.9717 133.763L0 133.763L0 71.5225Z M16.5732 106.091C19.3343 106.091 21.7288 105.645 23.7521 104.751C25.7762 103.858 27.3808 102.629 28.5699 101.064C29.7574 99.5008 30.3528 97.5683 30.3528 95.2707C30.3528 92.9732 29.7894 91.0097 28.6664 89.3818C27.5419 87.7547 25.9684 86.5576 23.9451 85.7905C21.9218 85.0249 19.528 84.6421 16.7662 84.6421L13.9717 84.6421L13.9717 106.091L16.5732 106.091Z M64.2704 130.891C59.3234 128.019 55.42 124.093 52.5632 119.114C49.7041 114.135 48.2754 108.614 48.2754 102.548C48.2754 96.4817 49.7041 90.9779 52.5632 86.0302C55.4208 81.084 59.3234 77.1895 64.2704 74.3483C69.2159 71.5086 74.7403 70.0872 80.8437 70.0872C86.9471 70.0872 92.5026 71.5086 97.5134 74.3483C102.524 77.1903 106.442 81.0847 109.269 86.0302C112.094 90.9779 113.508 96.4848 113.508 102.548C113.508 108.611 112.094 114.134 109.269 119.114C106.441 124.093 102.524 128.02 97.5134 130.891C92.5026 133.764 86.9455 135.2 80.8437 135.2C74.7418 135.2 69.2159 133.764 64.2704 130.891Z M90.3353 119.065C93.1928 117.375 95.4419 115.091 97.08 112.219C98.7181 109.346 99.5367 106.186 99.5367 102.739C99.5367 99.2286 98.7181 96.0046 97.08 93.0675C95.4419 90.1319 93.1921 87.8173 90.3353 86.1245C87.4762 84.4333 84.3448 83.5872 80.9402 83.5872C77.5356 83.5872 74.4025 84.4487 71.545 86.1732C68.6859 87.897 66.4213 90.2116 64.7521 93.1154C63.0813 96.0216 62.2471 99.2286 62.2471 102.739C62.2471 106.186 63.0813 109.346 64.7521 112.219C66.4221 115.091 68.6859 117.375 71.545 119.065C74.4025 120.757 77.534 121.603 80.9402 121.603C84.3463 121.603 87.4754 120.757 90.3353 119.065Z M119.675 71.5225L130.756 71.5225C133.004 71.5225 135.06 71.5558 136.923 71.6184C138.786 71.6826 140.393 71.7785 141.741 71.9053C146.301 72.4799 150.252 73.8054 153.593 75.8795C156.932 77.9551 159.503 80.6672 161.302 84.0188C163.1 87.3696 164 91.1527 164 95.3658C164 100.026 162.827 104.16 160.483 107.766C158.137 111.373 154.877 114.166 150.702 116.144C146.526 118.124 141.708 119.113 136.249 119.113L133.647 119.113L133.647 133.763L119.675 133.763L119.675 71.5225Z M136.249 106.091C139.01 106.091 141.404 105.645 143.428 104.751C145.452 103.858 147.056 102.629 148.245 101.064C149.433 99.5008 150.028 97.5683 150.028 95.2707C150.028 92.9732 149.465 91.0097 148.342 89.3818C147.217 87.7547 145.644 86.5576 143.621 85.7905C141.597 85.0249 139.204 84.6421 136.442 84.6421L133.647 84.6421L133.647 106.091L136.249 106.091Z';

/* One 532 × 768 Figma frame, centered on the screen. Scales from its center like in Figma. */
function Layer({ anim, flower, text, textX = 184, textAnim }: { anim: string; flower: string; text?: string; textX?: number; textAnim?: string }) {
  return (
    <svg className="lp-splash__layer" viewBox="0 0 532 768" style={{ animationName: anim }} aria-hidden>
      <path d={FLOWER} fill={flower} transform="matrix(0 -1 1 0 109.607 552.8)" />
      {text && (
        <g className="lp-splash__text" style={{ animationName: textAnim }}>
          <path d={LOGO} fill={text} transform={`translate(${textX} 316.8)`} />
        </g>
      )}
    </svg>
  );
}

function Half({ n, bg, fg }: { n: 'h1' | 'h2'; bg: string; fg: string }) {
  return (
    <div className="lp-splash__half" style={{ background: bg, animationName: `lp-sp-${n}` }}>
      <Layer anim={`lp-sp-${n}-core`} flower={fg} text={bg} textX={n === 'h1' ? 184.8 : 184} textAnim={`lp-sp-${n}-coretext`} />
      <Layer anim={`lp-sp-${n}-w1`} flower={bg} />
      <Layer anim={`lp-sp-${n}-w2`} flower={fg} />
      <Layer anim={`lp-sp-${n}-logo`} flower={bg} text={fg} textX={n === 'h1' ? 184 : 184.8} textAnim={`lp-sp-${n}-logotext`} />
    </div>
  );
}

export function SplashScreen() {
  return (
    <div className="lp-splash" role="img" aria-label="LivePop" style={{ position: 'relative', height: 'var(--lp-screen-h, 100dvh)', overflow: 'hidden', background: LIME }}>
      <style>{SPLASH_CSS}</style>
      <Half n="h1" bg={LIME} fg={DARK} />
      <Half n="h2" bg={DARK} fg={LIME} />
    </div>
  );
}

const SPLASH_CSS = `
.lp-splash__half { position: absolute; inset: 0; animation: 9s linear infinite both; }
.lp-splash__layer { position: absolute; left: 50%; top: 50%; width: 532px; height: 768px; margin: -384px 0 0 -266px; overflow: visible; transform-origin: 50% 50%; animation: 9s linear infinite both; }
.lp-splash__text { transform-box: fill-box; transform-origin: 50% 50%; animation: 9s linear infinite both; }
@media (prefers-reduced-motion: reduce) { .lp-splash__half, .lp-splash__layer, .lp-splash__text { animation-play-state: paused; } }
@keyframes lp-sp-h1 {
  0% { opacity: 1; animation-timing-function: linear; }
  49.99% { opacity: 1; animation-timing-function: linear; }
  50.0% { opacity: 0; animation-timing-function: linear; }
  100% { opacity: 0; }
}
@keyframes lp-sp-h2 {
  0% { opacity: 0; animation-timing-function: linear; }
  49.99% { opacity: 0; animation-timing-function: linear; }
  50.0% { opacity: 1; animation-timing-function: linear; }
  100% { opacity: 1; }
}
@keyframes lp-sp-h1-core {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  6.11% { transform: scale(1); animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }
  10.56% { transform: scale(0.78); animation-timing-function: cubic-bezier(0.38, 0.08, 0.3, 1); }
  22.78% { transform: scale(8); animation-timing-function: linear; }
  100% { transform: scale(8); }
}
@keyframes lp-sp-h1-coretext {
  0% { transform: scale(1); animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  5.78% { transform: scale(1); animation-timing-function: cubic-bezier(0.5, 0, 0.75, 0); }
  8.89% { transform: scale(0); animation-timing-function: linear; }
  100% { transform: scale(0); }
}
@keyframes lp-sp-h1-w1 {
  0% { transform: scale(0); animation-timing-function: linear; }
  12.78% { transform: scale(0); animation-timing-function: cubic-bezier(0.38, 0.08, 0.3, 1); }
  25.0% { transform: scale(8); animation-timing-function: linear; }
  100% { transform: scale(8); }
}
@keyframes lp-sp-h1-w2 {
  0% { transform: scale(0); animation-timing-function: linear; }
  14.44% { transform: scale(0); animation-timing-function: cubic-bezier(0.38, 0.08, 0.3, 1); }
  26.67% { transform: scale(8); animation-timing-function: linear; }
  100% { transform: scale(8); }
}
@keyframes lp-sp-h1-logo {
  0% { transform: scale(0); animation-timing-function: linear; }
  16.22% { transform: scale(0); animation-timing-function: cubic-bezier(0.28, 0.68, 0.35, 1); }
  19.89% { transform: scale(1.08); animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  22.89% { transform: scale(1); animation-timing-function: linear; }
  100% { transform: scale(1); }
}
@keyframes lp-sp-h1-logotext {
  0% { transform: scale(0); animation-timing-function: linear; }
  18.0% { transform: scale(0); animation-timing-function: cubic-bezier(0.28, 0.68, 0.35, 1); }
  21.22% { transform: scale(1.07); animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  24.0% { transform: scale(1); animation-timing-function: linear; }
  100% { transform: scale(1); }
}
@keyframes lp-sp-h2-core {
  0% { transform: scale(1); animation-timing-function: linear; }
  56.11% { transform: scale(1); animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1); }
  60.56% { transform: scale(0.78); animation-timing-function: cubic-bezier(0.38, 0.08, 0.3, 1); }
  72.78% { transform: scale(8); animation-timing-function: linear; }
  100% { transform: scale(8); }
}
@keyframes lp-sp-h2-coretext {
  0% { transform: scale(1); animation-timing-function: linear; }
  55.78% { transform: scale(1); animation-timing-function: cubic-bezier(0.5, 0, 0.75, 0); }
  58.89% { transform: scale(0); animation-timing-function: linear; }
  100% { transform: scale(0); }
}
@keyframes lp-sp-h2-w1 {
  0% { transform: scale(0); animation-timing-function: linear; }
  62.78% { transform: scale(0); animation-timing-function: cubic-bezier(0.38, 0.08, 0.3, 1); }
  75.0% { transform: scale(8); animation-timing-function: linear; }
  100% { transform: scale(8); }
}
@keyframes lp-sp-h2-w2 {
  0% { transform: scale(0); animation-timing-function: linear; }
  64.44% { transform: scale(0); animation-timing-function: cubic-bezier(0.38, 0.08, 0.3, 1); }
  76.67% { transform: scale(8); animation-timing-function: linear; }
  100% { transform: scale(8); }
}
@keyframes lp-sp-h2-logo {
  0% { transform: scale(0); animation-timing-function: linear; }
  66.22% { transform: scale(0); animation-timing-function: cubic-bezier(0.28, 0.68, 0.35, 1); }
  69.89% { transform: scale(1.08); animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  72.89% { transform: scale(1); animation-timing-function: linear; }
  100% { transform: scale(1); }
}
@keyframes lp-sp-h2-logotext {
  0% { transform: scale(0); animation-timing-function: linear; }
  68.0% { transform: scale(0); animation-timing-function: cubic-bezier(0.28, 0.68, 0.35, 1); }
  71.22% { transform: scale(1.07); animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  74.0% { transform: scale(1); animation-timing-function: linear; }
  100% { transform: scale(1); }
}
`;
