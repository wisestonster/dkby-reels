// 탐색/검색 화면

function ExploreScreen() {
  const t = window.THEME;
  const [tab, setTab] = React.useState('trending');

  return (
    <div style={{
      position: 'absolute', inset: 0, background: t.bg,
      color: '#fff', fontFamily: t.fontKR,
      display: 'flex', flexDirection: 'column',
      paddingTop: 54,
    }}>
      {/* 검색 바 */}
      <div style={{ padding: '12px 16px 8px', display: 'flex', gap: 10, alignItems: 'center' }}>
        <div style={{
          flex: 1, display: 'flex', alignItems: 'center', gap: 10,
          background: t.surface, borderRadius: 12, padding: '10px 14px',
          border: `1px solid ${t.border}`,
        }}>
          <window.ISearch size={18} style={{ color: t.textMuted }} />
          <input placeholder="크리에이터, 태그, 사운드 검색" style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            color: '#fff', fontSize: 14, fontFamily: t.fontKR,
          }} />
        </div>
        <button style={{
          background: 'transparent', border: 'none', color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer',
        }}>취소</button>
      </div>

      {/* 탭 */}
      <div style={{
        display: 'flex', gap: 8, padding: '8px 16px 12px',
        borderBottom: `1px solid ${t.border}`,
      }}>
        {[
          { id: 'trending', label: '🔥 실시간' },
          { id: 'kpop', label: 'K-POP' },
          { id: 'mukbang', label: '먹방' },
          { id: 'dance', label: '댄스' },
          { id: 'travel', label: '여행' },
        ].map(x => (
          <button key={x.id} onClick={() => setTab(x.id)} style={{
            padding: '7px 14px', borderRadius: 999,
            background: tab === x.id ? t.gradBrand : 'transparent',
            border: tab === x.id ? 'none' : `1px solid ${t.border}`,
            color: '#fff', fontSize: 13, fontWeight: 700, cursor: 'pointer',
            fontFamily: t.fontKR, flexShrink: 0,
          }}>{x.label}</button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100 }}>
        {/* 실시간 트렌드 섹션 */}
        <div style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <window.IFire size={18} style={{ color: '#FFC93E' }} />
            <span style={{ fontSize: 15, fontWeight: 800 }}>지금 뜨는 태그</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {window.TRENDING.map(item => (
              <div key={item.tag} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
                borderBottom: `1px solid ${t.border}`,
              }}>
                <div style={{
                  width: 28, textAlign: 'center', fontSize: 16, fontWeight: 800,
                  color: item.rank <= 3 ? '#FFC93E' : t.textMuted,
                  fontFamily: t.fontEN,
                }}>{item.rank}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <span style={{ fontSize: 15, fontWeight: 700 }}>#{item.tag}</span>
                    {item.trending && (
                      <span style={{ fontSize: 10, fontWeight: 800, color: '#FF3EA5',
                        background: 'rgba(255,62,165,0.15)', padding: '2px 6px', borderRadius: 4 }}>
                        UP
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: t.textMuted, fontFamily: t.fontEN }}>
                    {item.views} views
                  </div>
                </div>
                <window.IChevronRight size={18} style={{ color: t.textDim }} />
              </div>
            ))}
          </div>
        </div>

        {/* 그리드 (썸네일들) */}
        <div style={{ padding: '8px 16px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <window.IGrid size={18} style={{ color: '#3E7BFF' }} />
            <span style={{ fontSize: 15, fontWeight: 800 }}>추천 영상</span>
          </div>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4,
          }}>
            {[
              { bg: 'linear-gradient(135deg, #FF3EA5, #B83EFF)', views: '284K', pin: true },
              { bg: 'linear-gradient(135deg, #FFC93E, #FF6B35)', views: '892K' },
              { bg: 'linear-gradient(135deg, #3E7BFF, #00E5FF)', views: '48K' },
              { bg: 'linear-gradient(135deg, #B83EFF, #3E7BFF)', views: '1.2M' },
              { bg: 'radial-gradient(circle, #FF3EA5, #0A0612)', views: '203K' },
              { bg: 'linear-gradient(135deg, #3EFF9A, #3E7BFF)', views: '67K' },
              { bg: 'linear-gradient(135deg, #FFC93E, #B83EFF)', views: '2.1M' },
              { bg: 'linear-gradient(135deg, #FF6B35, #C1272D)', views: '41K' },
              { bg: 'linear-gradient(135deg, #00E5FF, #B83EFF)', views: '89K' },
            ].map((v, i) => (
              <div key={i} style={{
                aspectRatio: '9/16', borderRadius: 10, background: v.bg,
                position: 'relative', overflow: 'hidden', cursor: 'pointer',
              }}>
                {v.pin && (
                  <div style={{
                    position: 'absolute', top: 6, left: 6,
                    background: '#FFC93E', color: '#0A0612',
                    fontSize: 9, fontWeight: 800, padding: '2px 5px', borderRadius: 4,
                  }}>PINNED</div>
                )}
                <div style={{
                  position: 'absolute', bottom: 6, left: 6, display: 'flex', alignItems: 'center', gap: 3,
                  color: '#fff', fontSize: 11, fontWeight: 700, fontFamily: t.fontEN,
                  textShadow: '0 1px 2px rgba(0,0,0,0.6)',
                }}>
                  <window.IPlay size={11} />{v.views}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

window.ExploreScreen = ExploreScreen;
