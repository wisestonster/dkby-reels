// 프로필 화면

function ProfileScreen() {
  const t = window.THEME;
  const [tab, setTab] = React.useState('videos');
  const me = { name: '내 프로필', handle: '@my_dokkaebi', avatar: '🌙', color: '#B83EFF',
    bio: 'K-콘텐츠 크리에이터 · 서울 🇰🇷\n매일 새로운 도깨비 이야기 🔮\n협업 문의: DM으로',
    followers: '12.4K', following: '284', likes: '284.9K' };

  return (
    <div style={{
      position: 'absolute', inset: 0, background: t.bg,
      color: '#fff', fontFamily: t.fontKR,
      display: 'flex', flexDirection: 'column',
      paddingTop: 44, overflow: 'hidden',
    }}>
      {/* 상단 헤더 (핸들 + 메뉴) */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <window.ILock size={14} style={{ color: t.textMuted }} />
          <span style={{ fontSize: 17, fontWeight: 800, fontFamily: t.fontEN }}>{me.handle}</span>
          <window.IChevronDown size={16} style={{ color: t.textMuted }} />
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          <button style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: 0 }}>
            <window.IPlus size={22} />
          </button>
          <button style={{ background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: 0 }}>
            <window.IMoreV size={22} />
          </button>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100 }}>
        {/* 프로필 헤더 */}
        <div style={{ padding: '12px 16px 20px', textAlign: 'center' }}>
          {/* 아바타 (큰) */}
          <div style={{ display: 'inline-block', position: 'relative', marginBottom: 12 }}>
            <div style={{
              width: 96, height: 96, borderRadius: '50%',
              background: t.gradBrand, padding: 3,
            }}>
              <div style={{
                width: '100%', height: '100%', borderRadius: '50%',
                background: me.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 48, border: '3px solid #0A0612',
              }}>{me.avatar}</div>
            </div>
            <div style={{
              position: 'absolute', bottom: -2, right: -2,
              width: 28, height: 28, borderRadius: '50%',
              background: t.gradBrand, display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '3px solid #0A0612', color: '#fff', fontSize: 18, fontWeight: 800, lineHeight: 1,
            }}>+</div>
          </div>

          {/* 이름 + 검증 */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginBottom: 6 }}>
            <span style={{ fontSize: 18, fontWeight: 800 }}>{me.name}</span>
          </div>

          {/* 통계 */}
          <div style={{
            display: 'flex', justifyContent: 'center', gap: 28, marginTop: 14, marginBottom: 16,
          }}>
            {[
              { label: '팔로잉', value: me.following },
              { label: '팔로워', value: me.followers },
              { label: '좋아요', value: me.likes },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800, fontFamily: t.fontEN }}>{s.value}</div>
                <div style={{ fontSize: 12, color: t.textMuted, marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTA 버튼들 */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            <button style={{
              flex: 1, padding: '10px', borderRadius: 10,
              background: t.surface, border: `1px solid ${t.border}`,
              color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: t.fontKR,
            }}>프로필 편집</button>
            <button style={{
              flex: 1, padding: '10px', borderRadius: 10,
              background: t.surface, border: `1px solid ${t.border}`,
              color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: t.fontKR,
            }}>프로필 공유</button>
            <button style={{
              padding: '10px 12px', borderRadius: 10,
              background: t.surface, border: `1px solid ${t.border}`,
              color: '#fff', cursor: 'pointer',
            }}>
              <window.IUser size={16} />
            </button>
          </div>

          {/* 바이오 */}
          <div style={{
            fontSize: 13, lineHeight: 1.5, color: t.textMuted,
            whiteSpace: 'pre-line', textAlign: 'left',
          }}>{me.bio}</div>
        </div>

        {/* 하이라이트 링 */}
        <div style={{
          display: 'flex', gap: 12, padding: '0 16px 16px',
          overflowX: 'auto',
        }}>
          {[
            { emoji: '🎵', label: '뮤직' },
            { emoji: '💃', label: '댄스' },
            { emoji: '🍜', label: '먹방' },
            { emoji: '🏮', label: '한복' },
            { emoji: '➕', label: '새로' },
          ].map((h, i) => (
            <div key={i} style={{ textAlign: 'center', flexShrink: 0 }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                background: i === 4 ? t.surface : t.gradBrand,
                padding: 2, marginBottom: 4,
              }}>
                <div style={{
                  width: '100%', height: '100%', borderRadius: '50%',
                  background: t.bgElev, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22,
                }}>{h.emoji}</div>
              </div>
              <div style={{ fontSize: 11, color: t.textMuted }}>{h.label}</div>
            </div>
          ))}
        </div>

        {/* 탭 */}
        <div style={{
          display: 'flex', borderBottom: `1px solid ${t.border}`,
          position: 'sticky', top: 0, background: t.bg, zIndex: 5,
        }}>
          {[
            { id: 'videos', icon: window.IGrid, label: '영상' },
            { id: 'saved', icon: window.IBookmark, label: '저장' },
            { id: 'liked', icon: window.IHeart, label: '좋아요' },
          ].map(x => {
            const I = x.icon;
            return (
              <button key={x.id} onClick={() => setTab(x.id)} style={{
                flex: 1, padding: '12px 0', background: 'transparent',
                border: 'none', borderBottom: tab === x.id ? '2px solid #FF3EA5' : '2px solid transparent',
                color: tab === x.id ? '#fff' : t.textMuted,
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                fontSize: 13, fontWeight: 700, fontFamily: t.fontKR,
              }}>
                <I size={18} />
              </button>
            );
          })}
        </div>

        {/* 영상 그리드 */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 2,
          padding: '2px 0',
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
            { bg: 'linear-gradient(135deg, #B83EFF, #FF3EA5)', views: '12K' },
            { bg: 'linear-gradient(135deg, #3EFF9A, #FFC93E)', views: '5K' },
            { bg: 'linear-gradient(135deg, #FF3EA5, #3E7BFF)', views: '892' },
          ].map((v, i) => (
            <div key={i} style={{
              aspectRatio: '9/16', background: v.bg,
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
  );
}

window.ProfileScreen = ProfileScreen;
