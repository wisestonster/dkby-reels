// 온보딩 화면 (관심사 선택)

function OnboardingScreen() {
  const t = window.THEME;
  const [selected, setSelected] = React.useState(new Set(['kpop', 'mukbang', 'kdrama']));

  const interests = [
    { id: 'kpop', label: 'K-POP', emoji: '🎤', color: '#FF3EA5' },
    { id: 'kdrama', label: 'K-드라마', emoji: '🎬', color: '#B83EFF' },
    { id: 'mukbang', label: '먹방', emoji: '🍜', color: '#FFC93E' },
    { id: 'dance', label: '댄스', emoji: '💃', color: '#FF3EA5' },
    { id: 'beauty', label: 'K-뷰티', emoji: '💄', color: '#B83EFF' },
    { id: 'travel', label: '여행', emoji: '✈️', color: '#3E7BFF' },
    { id: 'game', label: '게임', emoji: '🎮', color: '#3EFF9A' },
    { id: 'pet', label: '반려동물', emoji: '🐕', color: '#FFC93E' },
    { id: 'fashion', label: '패션', emoji: '👗', color: '#FF3EA5' },
    { id: 'trot', label: '트로트', emoji: '🎵', color: '#B83EFF' },
    { id: 'sports', label: '스포츠', emoji: '⚽', color: '#00E5FF' },
    { id: 'comedy', label: '코미디', emoji: '😂', color: '#FFC93E' },
    { id: 'edu', label: '교육', emoji: '📚', color: '#3E7BFF' },
    { id: 'craft', label: 'DIY', emoji: '🎨', color: '#3EFF9A' },
    { id: 'diy', label: '민속/전통', emoji: '🏮', color: '#FF3EA5' },
  ];

  const toggle = (id) => {
    const next = new Set(selected);
    if (next.has(id)) next.delete(id); else next.add(id);
    setSelected(next);
  };

  return (
    <div style={{
      position: 'absolute', inset: 0, background: t.bg,
      color: '#fff', fontFamily: t.fontKR,
      display: 'flex', flexDirection: 'column',
      paddingTop: 54, overflow: 'hidden',
    }}>
      {/* 배경 글로우 */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.5, pointerEvents: 'none',
        background: 'radial-gradient(circle at 30% 10%, #FF3EA5 0%, transparent 40%), radial-gradient(circle at 70% 90%, #3E7BFF 0%, transparent 40%)',
      }} />

      {/* 상단 스킵 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', position: 'relative', zIndex: 5 }}>
        <div />
        <button style={{
          background: 'transparent', border: 'none', color: t.textMuted,
          fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: t.fontKR,
        }}>건너뛰기</button>
      </div>

      {/* 진행 표시 */}
      <div style={{ padding: '0 16px 16px', display: 'flex', gap: 6, position: 'relative', zIndex: 5 }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            flex: 1, height: 3, borderRadius: 2,
            background: i <= 1 ? t.gradBrand : 'rgba(255,255,255,0.15)',
          }} />
        ))}
      </div>

      {/* 헤더 */}
      <div style={{ padding: '20px 24px 24px', position: 'relative', zIndex: 5 }}>
        <div style={{ marginBottom: 12 }}>
          <window.DKBYLogo size={32} />
        </div>
        <h1 style={{
          fontSize: 28, fontWeight: 800, lineHeight: 1.2, margin: 0, marginBottom: 10,
          letterSpacing: -0.5,
        }}>
          좋아하는 것을<br />알려주세요
        </h1>
        <p style={{
          fontSize: 14, color: t.textMuted, margin: 0, lineHeight: 1.5,
        }}>
          <span style={{ color: '#FFC93E', fontWeight: 700 }}>3개 이상</span> 선택하면
          맞춤 피드를 만들어드려요
        </p>
      </div>

      {/* 관심사 그리드 */}
      <div style={{
        flex: 1, padding: '0 16px 24px', overflowY: 'auto',
        position: 'relative', zIndex: 5,
      }}>
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 8,
        }}>
          {interests.map(x => {
            const active = selected.has(x.id);
            return (
              <button key={x.id} onClick={() => toggle(x.id)} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                padding: '10px 14px', borderRadius: 999,
                background: active ? x.color : t.surface,
                border: active ? `1px solid ${x.color}` : `1px solid ${t.border}`,
                color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer',
                fontFamily: t.fontKR,
                boxShadow: active ? `0 4px 16px ${x.color}55` : 'none',
                transition: 'all 0.15s',
              }}>
                <span style={{ fontSize: 16 }}>{x.emoji}</span>
                {x.label}
                {active && <window.ICheck size={14} />}
              </button>
            );
          })}
        </div>
      </div>

      {/* 하단 CTA */}
      <div style={{
        padding: '16px 20px 44px', position: 'relative', zIndex: 5,
        background: `linear-gradient(180deg, transparent 0%, ${t.bg} 40%)`,
      }}>
        <div style={{
          textAlign: 'center', marginBottom: 12,
          fontSize: 12, color: t.textMuted,
        }}>
          <span style={{ color: '#FFC93E', fontWeight: 700 }}>{selected.size}개</span> 선택함
        </div>
        <button style={{
          width: '100%', padding: '16px', borderRadius: 14,
          background: selected.size >= 3 ? t.gradBrand : t.surface,
          border: 'none', color: '#fff',
          fontSize: 15, fontWeight: 800, cursor: 'pointer', fontFamily: t.fontKR,
          boxShadow: selected.size >= 3 ? '0 8px 24px rgba(255,62,165,0.35)' : 'none',
          opacity: selected.size >= 3 ? 1 : 0.5,
        }}>
          {selected.size >= 3 ? '피드 만들기 →' : `${3 - selected.size}개 더 선택하세요`}
        </button>
      </div>
    </div>
  );
}

window.OnboardingScreen = OnboardingScreen;
