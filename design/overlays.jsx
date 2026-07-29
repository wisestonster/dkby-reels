// 오버레이: 댓글 시트, 공유 시트

function CommentsOverlay({ open, onClose, video }) {
  const t = window.THEME;
  if (!open) return null;

  return (
    <>
      {/* 백드롭 */}
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)',
        zIndex: 100, backdropFilter: 'blur(2px)',
      }} />

      {/* 시트 */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 101,
        height: '75%', background: t.bg,
        borderRadius: '20px 20px 0 0',
        display: 'flex', flexDirection: 'column',
        color: '#fff', fontFamily: t.fontKR,
        boxShadow: '0 -12px 40px rgba(0,0,0,0.4)',
      }}>
        {/* 핸들 */}
        <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 4px' }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.2)' }} />
        </div>

        {/* 헤더 */}
        <div style={{
          padding: '10px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderBottom: `1px solid ${t.border}`,
        }}>
          <span style={{ fontSize: 15, fontWeight: 800 }}>댓글 {video?.comments || '3,421'}개</span>
          <button onClick={onClose} style={{
            background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: 4,
          }}>
            <window.IX size={20} />
          </button>
        </div>

        {/* 정렬 옵션 */}
        <div style={{ padding: '10px 16px', display: 'flex', gap: 8 }}>
          {['인기순', '최신순'].map((x, i) => (
            <button key={x} style={{
              padding: '5px 12px', borderRadius: 999,
              background: i === 0 ? 'rgba(255,255,255,0.1)' : 'transparent',
              border: `1px solid ${t.border}`,
              color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer',
              fontFamily: t.fontKR,
            }}>{x}</button>
          ))}
        </div>

        {/* 댓글 리스트 */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '4px 0' }}>
          {window.COMMENTS.map(c => {
            const creator = window.CREATORS.find(x => x.id === c.user);
            return (
              <div key={c.id} style={{
                display: 'flex', gap: 10, padding: '12px 16px', alignItems: 'flex-start',
                background: c.pinned ? 'rgba(255,201,62,0.05)' : 'transparent',
              }}>
                <window.Avatar creator={creator} size={36} ring={false} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  {c.pinned && (
                    <div style={{ fontSize: 10, fontWeight: 800, color: '#FFC93E', marginBottom: 2, display: 'flex', alignItems: 'center', gap: 3 }}>
                      📌 크리에이터가 고정한 댓글
                    </div>
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 3 }}>
                    <span style={{ fontSize: 13, color: t.textMuted, fontWeight: 600 }}>{creator.handle}</span>
                    {creator.verified && <window.VerifiedBadge size={11} />}
                  </div>
                  <div style={{ fontSize: 14, lineHeight: 1.4, marginBottom: 6 }}>{c.text}</div>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center', fontSize: 12, color: t.textMuted }}>
                    <span>{c.time}</span>
                    <button style={{ background: 'none', border: 'none', color: t.textMuted, cursor: 'pointer', padding: 0, fontSize: 12, fontWeight: 600 }}>답글</button>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                  <button style={{ background: 'none', border: 'none', color: t.textMuted, cursor: 'pointer', padding: 2 }}>
                    <window.IHeart size={18} />
                  </button>
                  <span style={{ fontSize: 11, color: t.textDim, fontFamily: t.fontEN }}>{c.likes}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 입력 바 */}
        <div style={{
          padding: '10px 16px 20px', borderTop: `1px solid ${t.border}`,
          background: t.bgElev,
        }}>
          {/* 이모지 빠른 반응 */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 10, justifyContent: 'space-around' }}>
            {['❤️', '😂', '🔥', '👏', '😍', '🎉', '💯'].map(e => (
              <button key={e} style={{
                background: 'transparent', border: 'none', fontSize: 22, cursor: 'pointer', padding: 2,
              }}>{e}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <window.Avatar creator={{ avatar: '🌙', color: '#B83EFF' }} size={32} ring={false} />
            <div style={{
              flex: 1, display: 'flex', alignItems: 'center', gap: 8,
              padding: '9px 14px', borderRadius: 22,
              background: t.surface, border: `1px solid ${t.border}`,
            }}>
              <input placeholder="댓글 추가..." style={{
                flex: 1, background: 'transparent', border: 'none', outline: 'none',
                color: '#fff', fontSize: 14, fontFamily: t.fontKR,
              }} />
              <button style={{
                background: 'transparent', border: 'none', color: t.textMuted, cursor: 'pointer', padding: 0,
              }}>@</button>
            </div>
            <button style={{
              width: 36, height: 36, borderRadius: '50%',
              background: t.gradBrand, border: 'none', color: '#fff', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <window.ISend size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function ShareOverlay({ open, onClose }) {
  const t = window.THEME;
  if (!open) return null;

  const platforms = [
    { name: '카카오톡', emoji: '💬', color: '#FEE500' },
    { name: '스토리', emoji: '📸', color: '#B83EFF' },
    { name: 'DM', emoji: '✉️', color: '#3E7BFF' },
    { name: '라인', emoji: '💚', color: '#3EFF9A' },
    { name: 'X', emoji: '𝕏', color: '#000' },
    { name: 'WhatsApp', emoji: '🟢', color: '#25D366' },
  ];

  const actions = [
    { icon: window.ILink, label: '링크 복사', color: '#3E7BFF' },
    { icon: window.IDownload, label: '동영상 저장', color: '#3EFF9A' },
    { icon: window.IBookmark, label: '컬렉션에 추가', color: '#FFC93E' },
    { icon: window.IShare, label: 'GIF 만들기', color: '#B83EFF' },
    { icon: window.IUser, label: '중복 사용자', color: '#FF3EA5' },
    { icon: window.IFlag, label: '신고', color: '#FF6B35' },
  ];

  return (
    <>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)',
        zIndex: 100, backdropFilter: 'blur(3px)',
      }} />
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 101,
        background: t.bg,
        borderRadius: '20px 20px 0 0',
        color: '#fff', fontFamily: t.fontKR,
        paddingBottom: 20,
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 4px' }}>
          <div style={{ width: 36, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.2)' }} />
        </div>

        <div style={{ padding: '8px 16px 4px', textAlign: 'center', fontSize: 15, fontWeight: 800 }}>
          공유하기
        </div>

        {/* 빠른 공유 - 친구들 */}
        <div style={{ padding: '12px 16px 16px', overflowX: 'auto', display: 'flex', gap: 14, WebkitOverflowScrolling: 'touch' }}>
          {window.CREATORS.slice(0, 6).map(c => (
            <div key={c.id} style={{ textAlign: 'center', flexShrink: 0, width: 60 }}>
              <window.Avatar creator={c} size={52} ring={false} />
              <div style={{ fontSize: 11, marginTop: 4, color: t.textMuted, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {c.name}
              </div>
            </div>
          ))}
        </div>

        <div style={{ height: 1, background: t.border, margin: '4px 16px' }} />

        {/* 소셜 플랫폼 */}
        <div style={{
          padding: '16px 16px 8px', display: 'flex', gap: 16,
          overflowX: 'auto',
        }}>
          {platforms.map(p => (
            <div key={p.name} style={{ textAlign: 'center', flexShrink: 0, width: 60 }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%',
                background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24, margin: '0 auto',
                color: '#fff', fontWeight: 800,
              }}>{p.emoji}</div>
              <div style={{ fontSize: 11, marginTop: 6, color: '#fff' }}>{p.name}</div>
            </div>
          ))}
        </div>

        <div style={{ height: 1, background: t.border, margin: '8px 16px' }} />

        {/* 액션 */}
        <div style={{
          padding: '12px 16px', display: 'flex', gap: 12,
          overflowX: 'auto',
        }}>
          {actions.map(a => {
            const I = a.icon;
            return (
              <div key={a.label} style={{ textAlign: 'center', flexShrink: 0, width: 68 }}>
                <div style={{
                  width: 52, height: 52, borderRadius: '50%',
                  background: t.surface, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `1px solid ${t.border}`, margin: '0 auto',
                  color: a.color,
                }}>
                  <I size={22} />
                </div>
                <div style={{ fontSize: 11, marginTop: 6, color: '#fff', lineHeight: 1.2 }}>{a.label}</div>
              </div>
            );
          })}
        </div>

        {/* 취소 */}
        <div style={{ padding: '12px 16px 0' }}>
          <button onClick={onClose} style={{
            width: '100%', padding: '14px', borderRadius: 12,
            background: t.surface, border: 'none',
            color: '#fff', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: t.fontKR,
          }}>취소</button>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { CommentsOverlay, ShareOverlay });
