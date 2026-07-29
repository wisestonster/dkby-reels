// 설정 화면

function SettingsScreen() {
  const t = window.THEME;

  const Section = ({ title, children }) => (
    <div style={{ marginBottom: 28 }}>
      <div style={{
        padding: '0 20px 8px', fontSize: 12, fontWeight: 700,
        color: t.textDim, letterSpacing: 0.5, textTransform: 'uppercase',
      }}>{title}</div>
      <div style={{ background: t.bgElev, borderRadius: 14, margin: '0 16px', overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );

  const Row = ({ icon: I, iconColor = '#3E7BFF', label, value, toggle, last }) => (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
      borderBottom: last ? 'none' : `1px solid ${t.border}`,
      cursor: 'pointer',
    }}>
      {I && (
        <div style={{
          width: 28, height: 28, borderRadius: 7,
          background: `${iconColor}22`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          <I size={16} style={{ color: iconColor }} />
        </div>
      )}
      <span style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{label}</span>
      {toggle !== undefined ? (
        <div style={{
          width: 42, height: 26, borderRadius: 13,
          background: toggle ? t.gradBrand : 'rgba(255,255,255,0.15)',
          padding: 2, transition: 'all 0.15s',
        }}>
          <div style={{
            width: 22, height: 22, borderRadius: '50%', background: '#fff',
            transform: toggle ? 'translateX(16px)' : 'translateX(0)',
            transition: 'transform 0.15s',
            boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
          }} />
        </div>
      ) : (
        <>
          {value && <span style={{ fontSize: 13, color: t.textMuted }}>{value}</span>}
          <window.IChevronRight size={16} style={{ color: t.textDim }} />
        </>
      )}
    </div>
  );

  return (
    <div style={{
      position: 'absolute', inset: 0, background: t.bg,
      color: '#fff', fontFamily: t.fontKR,
      display: 'flex', flexDirection: 'column',
      paddingTop: 54, overflow: 'hidden',
    }}>
      {/* 헤더 */}
      <div style={{
        padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <button style={{
          background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: 4,
        }}>
          <window.IChevronLeft size={22} />
        </button>
        <span style={{ fontSize: 18, fontWeight: 800 }}>설정 및 개인정보</span>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100, paddingTop: 8 }}>
        <Section title="계정">
          <Row icon={window.IUser} iconColor="#3E7BFF" label="계정 관리" />
          <Row icon={window.ILock} iconColor="#FF3EA5" label="개인정보 보호" value="공개" />
          <Row icon={window.IStar} iconColor="#FFC93E" label="도깨비 프리미엄" value="Pro" last />
        </Section>

        <Section title="콘텐츠 및 활동">
          <Row icon={window.IBell} iconColor="#FF3EA5" label="푸시 알림" toggle={true} />
          <Row icon={window.IMoon} iconColor="#B83EFF" label="다크 모드" toggle={true} />
          <Row icon={window.IGlobe} iconColor="#3E7BFF" label="언어" value="한국어" />
          <Row icon={window.IEye} iconColor="#3EFF9A" label="시청 기록" last />
        </Section>

        <Section title="크리에이터 도구">
          <Row icon={window.IFilm} iconColor="#FFC93E" label="크리에이터 대시보드" />
          <Row icon={window.ISparkle} iconColor="#B83EFF" label="AI 편집 도구" value="NEW" />
          <Row icon={window.IGift} iconColor="#FF3EA5" label="수익 창출" last />
        </Section>

        <Section title="지원">
          <Row icon={window.IChat} iconColor="#3E7BFF" label="고객센터" />
          <Row icon={window.IFlag} iconColor="#FF6B35" label="문제 신고" last />
        </Section>

        {/* 로그아웃 */}
        <div style={{ padding: '0 16px 20px' }}>
          <button style={{
            width: '100%', padding: '14px', borderRadius: 14,
            background: 'transparent', border: `1px solid ${t.border}`,
            color: '#FF3EA5', fontSize: 14, fontWeight: 700, cursor: 'pointer',
            fontFamily: t.fontKR,
          }}>로그아웃</button>
        </div>

        <div style={{
          textAlign: 'center', color: t.textDim, fontSize: 11,
          fontFamily: t.fontEN, paddingBottom: 20,
        }}>
          DKBY REELS v2.4.1 · Build 2026.7
        </div>
      </div>
    </div>
  );
}

window.SettingsScreen = SettingsScreen;
