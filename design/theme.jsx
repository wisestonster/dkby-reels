// 도깨비릴스 디자인 시스템
// K-콘텐츠 특화 숏폼 앱 - 네온/도깨비불 컬러

const THEME = {
  // Core colors (도깨비불 팔레트)
  bg: '#0A0612',          // 딥 인디고-블랙
  bgElev: '#141024',      // 카드/시트 배경
  surface: '#1E1932',     // 인풋/필드
  border: 'rgba(255,255,255,0.08)',

  text: '#FFFFFF',
  textMuted: 'rgba(255,255,255,0.68)',
  textDim: 'rgba(255,255,255,0.44)',

  // 도깨비 네온
  pink: '#FF3EA5',        // 핫핑크 (좋아요/CTA)
  blue: '#3E7BFF',        // 일렉트릭 블루 (링크/포커스)
  cyan: '#00E5FF',        // 시안 (라이브)
  gold: '#FFC93E',        // 도깨비 골드 (하이라이트)
  purple: '#B83EFF',      // 퍼플 (그라디언트)
  green: '#3EFF9A',       // 팔로우/성공

  // 그라디언트
  gradBrand: 'linear-gradient(135deg, #FF3EA5 0%, #B83EFF 50%, #3E7BFF 100%)',
  gradLive: 'linear-gradient(135deg, #FF3EA5 0%, #FFC93E 100%)',
  gradGold: 'linear-gradient(135deg, #FFC93E 0%, #FF3EA5 100%)',
  gradGlow: 'radial-gradient(circle at 30% 20%, rgba(255,62,165,0.4), transparent 60%), radial-gradient(circle at 70% 80%, rgba(62,123,255,0.35), transparent 55%)',

  // Typography
  fontKR: '"Pretendard", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
  fontEN: '"Space Grotesk", "Pretendard", system-ui, sans-serif',
  fontMono: '"JetBrains Mono", ui-monospace, monospace',
};

// 액션 버튼 스타일 variant (Tweaks에서 조작)
// 'stacked' = TikTok style (아이콘 위, 숫자 아래)
// 'iconOnly' = 아이콘만
// 'pill' = 아이콘 + 숫자 가로 pill
// 'labeled' = 아이콘 + 텍스트 라벨

window.THEME = THEME;
