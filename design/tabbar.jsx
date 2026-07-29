// 하단 탭바

function TabBar({ active, onNavigate }) {
  const t = window.THEME;

  const items = [
    { id: 'feed', icon: window.IHome, iconActive: window.IHomeFill, label: '홈' },
    { id: 'explore', icon: window.ISearch, iconActive: window.ISearch, label: '탐색' },
    { id: 'upload', icon: null, iconActive: null, label: null, isPlus: true },
    { id: 'notifications', icon: window.IBell, iconActive: window.IBell, label: '알림', badge: 3 },
    { id: 'profile', icon: window.IUser, iconActive: window.IUser, label: '나' },
  ];

  const isFeed = active === 'feed' || active === 'live';

  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 90,
      paddingBottom: 20, paddingTop: 8,
      background: isFeed
        ? 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.85) 60%)'
        : `linear-gradient(180deg, transparent 0%, ${t.bg} 40%)`,
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
    }}>
      {items.map(item => {
        const isActive = active === item.id;

        if (item.isPlus) {
          return (
            <button key={item.id} onClick={() => onNavigate(item.id)} style={{
              width: 48, height: 34, borderRadius: 10,
              position: 'relative', background: 'transparent',
              border: 'none', cursor: 'pointer', padding: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {/* TikTok 스타일 3-color 플러스 */}
              <div style={{
                position: 'absolute', inset: 0, borderRadius: 10,
                background: '#FFC93E', transform: 'translate(-4px, 0)',
              }} />
              <div style={{
                position: 'absolute', inset: 0, borderRadius: 10,
                background: '#00E5FF', transform: 'translate(4px, 0)',
              }} />
              <div style={{
                position: 'relative', inset: 0, width: '100%', height: '100%',
                borderRadius: 10, background: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <window.IPlus size={22} style={{ color: '#000' }} strokeWidth={3} />
              </div>
            </button>
          );
        }

        const I = isActive ? item.iconActive : item.icon;
        const color = isFeed ? '#fff' : (isActive ? '#fff' : t.textMuted);

        return (
          <button key={item.id} onClick={() => onNavigate(item.id)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            background: 'transparent', border: 'none', cursor: 'pointer',
            padding: '4px 10px', minWidth: 52, position: 'relative',
          }}>
            <div style={{ position: 'relative' }}>
              <I size={22} style={{
                color,
                filter: isFeed ? 'drop-shadow(0 1px 3px rgba(0,0,0,0.6))' : 'none',
                strokeWidth: isActive ? 2.5 : 2,
              }} />
              {item.badge && (
                <div style={{
                  position: 'absolute', top: -3, right: -8,
                  minWidth: 16, height: 16, borderRadius: 8, padding: '0 4px',
                  background: '#FF3EA5', color: '#fff',
                  fontSize: 10, fontWeight: 800, fontFamily: t.fontEN,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '1.5px solid ' + (isFeed ? '#000' : t.bg),
                }}>{item.badge}</div>
              )}
            </div>
            <span style={{
              fontSize: 10, fontWeight: isActive ? 800 : 600, color,
              textShadow: isFeed ? '0 1px 3px rgba(0,0,0,0.5)' : 'none',
              fontFamily: window.THEME.fontKR,
            }}>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

window.TabBar = TabBar;
