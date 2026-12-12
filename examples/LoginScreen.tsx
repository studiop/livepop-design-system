// Login — Figma › Patterns › Login
import { useState } from 'react';
import { Button, IconButton, SocialButton, TextButton, TextField } from 'livepop-ui';
import { col, gutter, safeTop, screen } from './screen';

export function LoginScreen({ onBack, onLogin }: { onBack?: () => void; onLogin?: (email: string, password: string) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div style={screen}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: `calc(${safeTop} + var(--lp-space-8)) ${gutter} var(--lp-space-48)` }}>
        <div style={col('var(--lp-space-40)')}>
          <header style={col('var(--lp-space-24)')}>
            <IconButton icon="outline-arrow-left" label="뒤로 가기" variant="tertiary" size="md" onClick={onBack} />
            <h1 className="lp-text-display-xs lp-reset">WELCOME<br />LIVEPOP</h1>
          </header>

          <form style={col('var(--lp-space-24)')} onSubmit={(e) => { e.preventDefault(); onLogin?.(email, password); }}>
            <div style={col('var(--lp-space-16)')}>
              <TextField size="lg" label="이메일" type="email" placeholder="hello@livepop.kr" value={email} onChange={(e) => setEmail(e.target.value)} />
              <TextField size="lg" label="비밀번호" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div style={{ ...col('var(--lp-space-20)'), alignItems: 'center' }}>
              <Button type="submit" variant="primary" size="lg" fullWidth>로그인</Button>
              <TextButton type="button">비밀번호를 잊으셨나요?</TextButton>
            </div>
          </form>
        </div>

        <footer style={col('var(--lp-space-24)')}>
          <div style={col('var(--lp-space-8)')}>
            <SocialButton brand="kakao" shape="label">카카오로 시작하기</SocialButton>
            <SocialButton brand="apple" shape="label">Apple로 시작하기</SocialButton>
            <SocialButton brand="google" shape="label">Google로 시작하기</SocialButton>
          </div>
          <p className="lp-text-caption-md lp-reset" style={{ textAlign: 'center', color: 'var(--lp-color-text-tertiary)' }}>
            로그인 시 <a href="#" style={{ color: 'inherit' }}>이용약관</a> 및 <a href="#" style={{ color: 'inherit' }}>개인정보처리방침</a>에 동의합니다.
          </p>
        </footer>
      </div>
    </div>
  );
}
