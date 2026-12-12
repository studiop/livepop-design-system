// Onboarding — Figma › Patterns › Onboarding
import { Button, Logo } from 'livepop-ui';
import deco from './assets/onboarding-deco.png';
import { col, gutter, safeBottom, screen } from './screen';

export function OnboardingScreen({ onStart, onLogin, onBrowse }: { onStart?: () => void; onLogin?: () => void; onBrowse?: () => void }) {
  return (
    <div style={screen}>
      {/* brand pop shapes with photos (one image exported from Figma) */}
      <img src={deco} alt="" aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: `0 ${gutter} calc(${safeBottom} + var(--lp-space-16))`, gap: 'var(--lp-space-24)' }}>
        <div style={{ ...col('var(--lp-space-24)'), alignItems: 'center', textAlign: 'center' }}>
          <Logo type="wordmark" height={24} style={{ color: 'var(--lp-color-text-primary)' }} />
          <div style={col('var(--lp-space-20)')}>
            {/* 44px is the designer's value on this screen (no text style in Figma) */}
            <h1 className="lp-text-display-sm lp-reset" style={{ fontSize: 44, lineHeight: '37px' }}>WATCH LIVE<br />POP IT</h1>
            <p className="lp-text-body-md-regular lp-reset" style={{ color: 'var(--lp-color-text-secondary)' }}>오늘은 어떤 팝업에 들러볼까요</p>
          </div>
        </div>
        <div style={col('var(--lp-space-12)')}>
          <Button variant="primary" size="lg" fullWidth onClick={onStart}>시작하기</Button>
          <Button variant="secondary" size="lg" fullWidth onClick={onLogin}>로그인</Button>
          <Button variant="tertiary" size="lg" fullWidth onClick={onBrowse}>둘러보기</Button>
        </div>
      </div>
    </div>
  );
}
