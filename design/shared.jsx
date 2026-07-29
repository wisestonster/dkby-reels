// 공용 컴포넌트: 아바타, 브랜드 로고, 버튼 등

// 도깨비릴스 로고
function DKBYLogo({ size = 28, color = '#fff' }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: window.THEME.fontEN }}>
      <div style={{
        width: size, height: size, borderRadius: size * 0.28,
        background: 'linear-gradient(135deg, #FF3EA5 0%, #B83EFF 50%, #3E7BFF 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 0 16px rgba(255,62,165,0.5)',
        position: 'relative',
      }}>
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24" fill="none">
          {/* 도깨비 뿔 형태 - 심플한 대칭 도형 */}
          <path d="M6 20 L8 8 L12 12 L16 8 L18 20 Z" fill="#fff"/>
          <circle cx="9.5" cy="16" r="1" fill="#0A0612"/>
          <circle cx="14.5" cy="16" r="1" fill="#0A0612"/>
        </svg>
      </div>
      <span style={{ fontWeight: 800, fontSize: size * 0.62, color, letterSpacing: -0.5 }}>DKBY</span>
    </div>
  );
}

// 아바타 (이모지 + 그라디언트 링)
function Avatar({ creator, size = 44, ring = true, live = false, story = false }) {
  const c = typeof creator === 'string'
    ? window.CREATORS.find(x => x.id === creator) || { avatar: '👤', color: '#3E7BFF' }
    : creator;
  const inner = size - (ring ? 4 : 0);
  const ringBg = live
    ? 'linear-gradient(135deg, #FF3EA5, #FFC93E)'
    : story
    ? 'linear-gradient(135deg, #FF3EA5, #B83EFF, #3E7BFF)'
    : c.color;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: ring ? ringBg : 'transparent',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', flexShrink: 0,
    }}>
      <div style={{
        width: inner, height: inner, borderRadius: '50%',
        background: c.color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: inner * 0.5,
        border: ring ? '2px solid #0A0612' : 'none',
      }}>{c.avatar}</div>
      {live && (
        <div style={{
          position: 'absolute', bottom: -2, left: '50%', transform: 'translateX(-50%)',
          background: 'linear-gradient(90deg, #FF3EA5, #FFC93E)',
          fontSize: 8, fontWeight: 800, letterSpacing: 0.5,
          padding: '2px 5px', borderRadius: 4, color: '#0A0612',
        }}>LIVE</div>
      )}
    </div>
  );
}

// 검증 배지
function VerifiedBadge({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M12 1 15 4l4-1 1 4 3 3-3 3 -1 4-4-1-3 3-3-3-4 1-1-4-3-3 3-3 1-4 4 1z"
            fill="#3E7BFF"/>
      <path d="m8 12 3 3 6-6" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// 팔로우 버튼
function FollowButton({ following = false, size = 'md', variant = 'gradient' }) {
  const isSmall = size === 'sm';
  if (following) {
    return (
      <button style={{
        padding: isSmall ? '5px 12px' : '7px 16px',
        fontSize: isSmall ? 12 : 13,
        fontWeight: 700,
        borderRadius: 8,
        border: '1px solid rgba(255,255,255,0.24)',
        background: 'transparent',
        color: '#fff',
        cursor: 'pointer',
        fontFamily: window.THEME.fontKR,
      }}>팔로잉</button>
    );
  }
  return (
    <button style={{
      padding: isSmall ? '5px 12px' : '7px 16px',
      fontSize: isSmall ? 12 : 13,
      fontWeight: 700,
      borderRadius: 8,
      border: 'none',
      background: variant === 'gradient' ? window.THEME.gradBrand : '#FF3EA5',
      color: '#fff',
      cursor: 'pointer',
      fontFamily: window.THEME.fontKR,
      boxShadow: '0 4px 12px rgba(255,62,165,0.35)',
    }}>+ 팔로우</button>
  );
}

// 카운터 숫자 포맷 (2.4K, 1.2M)
function fmt(n) {
  if (typeof n === 'string') return n;
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace('.0', '') + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace('.0', '') + 'K';
  return String(n);
}

// 노이즈 그레인 오버레이 (필름/도깨비 느낌)
function GrainOverlay({ opacity = 0.06 }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none', opacity,
      mixBlendMode: 'overlay',
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
    }} />
  );
}

Object.assign(window, { DKBYLogo, Avatar, VerifiedBadge, FollowButton, fmt, GrainOverlay });
