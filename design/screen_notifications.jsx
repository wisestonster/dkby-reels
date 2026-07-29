// 알림 화면

function NotificationsScreen() {
  const t = window.THEME;
  const [tab, setTab] = React.useState('all');

  const iconFor = (type) => {
    switch (type) {
      case 'like': return { icon: window.IHeartFill, color: '#FF3EA5' };
      case 'follow': return { icon: window.IUser, color: '#3E7BFF' };
      case 'comment': return { icon: window.IComment, color: '#FFC93E' };
      case 'mention': return { icon: window.IChat, color: '#B83EFF' };
      case 'live': return { icon: window.ILive, color: '#FF3EA5' };
      case 'gift': return { icon: window.IGift, color: '#FFC93E' };
      default: return { icon: window.IBell, color: '#fff' };
    }
  };

  return (
    <div style={{
      position: 'absolute', inset: 0, background: t.bg,
      color: '#fff', fontFamily: t.fontKR,
      display: 'flex', flexDirection: 'column',
      paddingTop: 54,
    }}>
      {/* 헤더 */}
      <div style={{
        padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        borderBottom: `1px solid ${t.border}`,
      }}>
        <span style={{ fontSize: 22, fontWeight: 800 }}>알림</span>
        <button style={{
          background: 'transparent', border: 'none', color: t.textMuted, cursor: 'pointer', padding: 4,
        }}>
          <window.ICheck size={22} />
        </button>
      </div>

      {/* 필터 탭 */}
      <div style={{ display: 'flex', gap: 8, padding: '12px 16px' }}>
        {[
          { id: 'all', label: '전체', count: null },
          { id: 'unread', label: '새 알림', count: 3 },
          { id: 'mentions', label: '@ 언급', count: 1 },
        ].map(x => (
          <button key={x.id} onClick={() => setTab(x.id)} style={{
            padding: '7px 14px', borderRadius: 999,
            background: tab === x.id ? '#fff' : 'transparent',
            border: tab === x.id ? 'none' : `1px solid ${t.border}`,
            color: tab === x.id ? '#0A0612' : '#fff',
            fontSize: 13, fontWeight: 700, cursor: 'pointer',
            fontFamily: t.fontKR, display: 'flex', alignItems: 'center', gap: 5,
          }}>
            {x.label}
            {x.count && (
              <span style={{
                background: tab === x.id ? '#FF3EA5' : '#FF3EA5',
                color: '#fff', fontSize: 10, fontWeight: 800,
                minWidth: 16, height: 16, borderRadius: 8, padding: '0 5px',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>{x.count}</span>
            )}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100 }}>
        {/* 오늘 섹션 */}
        <div style={{ padding: '4px 16px 4px', color: t.textDim, fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>
          오늘
        </div>
        {window.NOTIFICATIONS.filter(n => n.isNew).map(n => {
          const { icon: I, color } = iconFor(n.type);
          const creator = window.CREATORS.find(c => c.id === n.user);
          return (
            <div key={n.id} style={{
              display: 'flex', gap: 12, padding: '12px 16px', alignItems: 'center',
              background: 'rgba(255,62,165,0.04)',
              position: 'relative',
            }}>
              <div style={{
                position: 'absolute', left: 6, top: '50%', transform: 'translateY(-50%)',
                width: 6, height: 6, borderRadius: '50%', background: '#FF3EA5',
              }} />
              <div style={{ position: 'relative' }}>
                <window.Avatar creator={creator} size={44} ring={false} />
                <div style={{
                  position: 'absolute', bottom: -2, right: -2,
                  width: 20, height: 20, borderRadius: '50%',
                  background: color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `2px solid ${t.bg}`,
                }}>
                  <I size={11} style={{ color: '#fff' }} />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, lineHeight: 1.35 }}>
                  <span style={{ fontWeight: 700 }}>{creator.name}</span>
                  <span style={{ color: t.textMuted }}>{n.text}</span>
                </div>
                <div style={{ fontSize: 12, color: t.textDim, marginTop: 2 }}>{n.time}</div>
              </div>
              {n.preview ? (
                <div style={{
                  width: 40, height: 52, borderRadius: 6, flexShrink: 0,
                  background: 'linear-gradient(135deg, #FF3EA5, #3E7BFF)',
                }} />
              ) : n.type === 'follow' ? (
                <window.FollowButton size="sm" />
              ) : null}
            </div>
          );
        })}

        {/* 이전 섹션 */}
        <div style={{ padding: '16px 16px 4px', color: t.textDim, fontSize: 12, fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>
          이전
        </div>
        {window.NOTIFICATIONS.filter(n => !n.isNew).map(n => {
          const { icon: I, color } = iconFor(n.type);
          const creator = window.CREATORS.find(c => c.id === n.user);
          return (
            <div key={n.id} style={{
              display: 'flex', gap: 12, padding: '12px 16px', alignItems: 'center',
            }}>
              <div style={{ position: 'relative' }}>
                <window.Avatar creator={creator} size={44} ring={false} />
                <div style={{
                  position: 'absolute', bottom: -2, right: -2,
                  width: 20, height: 20, borderRadius: '50%',
                  background: color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: `2px solid ${t.bg}`,
                }}>
                  <I size={11} style={{ color: '#fff' }} />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, lineHeight: 1.35 }}>
                  <span style={{ fontWeight: 700 }}>{creator.name}</span>
                  <span style={{ color: t.textMuted }}>{n.text}</span>
                </div>
                <div style={{ fontSize: 12, color: t.textDim, marginTop: 2 }}>{n.time}</div>
              </div>
              {n.preview && (
                <div style={{
                  width: 40, height: 52, borderRadius: 6, flexShrink: 0,
                  background: 'linear-gradient(135deg, #FFC93E, #FF3EA5)',
                }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

window.NotificationsScreen = NotificationsScreen;
