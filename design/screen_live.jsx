// 라이브 스트림 화면

function LiveScreen() {
  const t = window.THEME;
  const room = window.LIVE_ROOMS[0];
  const host = window.CREATORS.find(c => c.id === room.host);

  return (
    <div style={{
      position: 'absolute', inset: 0, background: '#000',
      color: '#fff', fontFamily: t.fontKR,
      overflow: 'hidden',
    }}>
      {/* 라이브 배경 (호스트 화면) */}
      <div style={{
        position: 'absolute', inset: 0,
        background: room.gradient,
      }}>
        <window.GrainOverlay opacity={0.08} />
        {/* 스팟라이트 효과 */}
        <div style={{
          position: 'absolute', top: '25%', left: '50%', transform: 'translateX(-50%)',
          width: 200, height: 260, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.15), transparent 70%)',
        }} />
      </div>

      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 15%, transparent 55%, rgba(0,0,0,0.9) 100%)',
        pointerEvents: 'none',
      }} />

      {/* 상단 헤더: 호스트 정보 + LIVE 배지 + 뷰어 수 */}
      <div style={{
        position: 'absolute', top: 54, left: 12, right: 12, zIndex: 10,
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(10px)',
          padding: '6px 10px 6px 6px', borderRadius: 999, flex: 1, minWidth: 0,
        }}>
          <window.Avatar creator={host} size={32} ring={false} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {host.name}
              </span>
              {host.verified && <window.VerifiedBadge size={12} />}
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{host.followers} 팔로워</div>
          </div>
          <button style={{
            padding: '5px 12px', borderRadius: 999, background: '#FF3EA5',
            border: 'none', color: '#fff', fontSize: 12, fontWeight: 800, cursor: 'pointer',
            fontFamily: t.fontKR,
          }}>+ 팔로우</button>
        </div>

        {/* LIVE + 뷰어 배지 */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 4,
          background: 'linear-gradient(135deg, #FF3EA5, #B83EFF)',
          padding: '6px 10px', borderRadius: 8,
          fontSize: 12, fontWeight: 800, fontFamily: t.fontEN,
        }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff', boxShadow: '0 0 6px #fff' }} />
          LIVE
        </div>

        <div style={{
          display: 'flex', alignItems: 'center', gap: 4,
          background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(10px)',
          padding: '6px 10px', borderRadius: 8,
          fontSize: 12, fontWeight: 700, fontFamily: t.fontEN,
        }}>
          <window.IEye size={13} />
          {room.viewers}
        </div>

        <button style={{
          width: 32, height: 32, borderRadius: '50%',
          background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(10px)',
          border: 'none', color: '#fff', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <window.IX size={18} />
        </button>
      </div>

      {/* 참여 유저 아바타 스트림 (상단) */}
      <div style={{
        position: 'absolute', top: 108, left: 12, zIndex: 10,
        display: 'flex', gap: -8,
      }}>
        {['🌃', '💃', '🎧', '🏮'].map((e, i) => (
          <div key={i} style={{
            width: 28, height: 28, borderRadius: '50%',
            background: window.CREATORS[i + 1].color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 14, border: '2px solid #0A0612',
            marginLeft: i === 0 ? 0 : -8,
          }}>{e}</div>
        ))}
        <div style={{
          padding: '4px 8px', borderRadius: 12, marginLeft: 4,
          background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(10px)',
          fontSize: 11, fontWeight: 700, fontFamily: t.fontEN, alignSelf: 'center',
        }}>+12.4K</div>
      </div>

      {/* 도깨비별 랭킹 (상단 우측) */}
      <div style={{
        position: 'absolute', top: 108, right: 12, zIndex: 10,
        background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(10px)',
        padding: '6px 10px', borderRadius: 8,
        display: 'flex', alignItems: 'center', gap: 6,
        border: '1px solid rgba(255,201,62,0.35)',
      }}>
        <window.IStar size={14} style={{ color: '#FFC93E' }} />
        <span style={{ fontSize: 12, fontWeight: 800, fontFamily: t.fontEN }}>2,847</span>
      </div>

      {/* 채팅 스트림 (하단) */}
      <div style={{
        position: 'absolute', left: 12, right: 84, bottom: 84, zIndex: 10,
        display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 280,
      }}>
        {[
          { user: 'seoul_night', avatar: '🌃', color: '#3E7BFF', text: '오빠 노래 잘하세요 💜', badge: 'MOD' },
          { user: 'lofi_beats', avatar: '🎧', color: '#3EFF9A', text: '이 노래 커버해주세요!!' },
          { user: 'hanbok_daily', avatar: '🏮', color: '#FF3EA5', text: '🌹🌹🌹', gift: 12 },
          { user: 'mukbang_queen', avatar: '🍜', color: '#FFC93E', text: '방금 왔어요 안녕하세요' },
          { user: '팬클럽1호', avatar: '👑', color: '#B83EFF', text: '오늘도 최고! 💖' },
        ].map((c, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'flex-start', gap: 6,
            padding: '6px 10px', borderRadius: 12,
            background: c.gift ? 'linear-gradient(90deg, rgba(255,62,165,0.35), rgba(255,201,62,0.35))' : 'rgba(0,0,0,0.35)',
            backdropFilter: 'blur(10px)', maxWidth: '100%',
            border: c.gift ? '1px solid #FFC93E' : '1px solid rgba(255,255,255,0.05)',
          }}>
            <div style={{
              width: 20, height: 20, borderRadius: '50%',
              background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, flexShrink: 0,
            }}>{c.avatar}</div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 1 }}>
                <span style={{ fontSize: 11, fontWeight: 700, color: c.color }}>{c.user}</span>
                {c.badge && (
                  <span style={{
                    fontSize: 8, fontWeight: 800, padding: '1px 4px', borderRadius: 3,
                    background: '#3E7BFF', color: '#fff', fontFamily: t.fontEN,
                  }}>{c.badge}</span>
                )}
              </div>
              <div style={{ fontSize: 13, color: '#fff', lineHeight: 1.3, wordBreak: 'break-word' }}>
                {c.text}
                {c.gift && (
                  <span style={{ marginLeft: 4, fontSize: 11, fontWeight: 800, color: '#FFC93E' }}>
                    ✨ 도깨비별 x{c.gift}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 우측 액션 스택 */}
      <div style={{
        position: 'absolute', right: 12, bottom: 84, zIndex: 10,
        display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'center',
      }}>
        {[
          { I: window.IHeartFill, color: '#FF3EA5', bg: 'rgba(255,62,165,0.2)' },
          { I: window.IGift, color: '#FFC93E', bg: 'rgba(255,201,62,0.2)' },
          { I: window.IShare, color: '#fff', bg: 'rgba(0,0,0,0.4)' },
          { I: window.IMoreV, color: '#fff', bg: 'rgba(0,0,0,0.4)' },
        ].map((x, i) => (
          <button key={i} style={{
            width: 44, height: 44, borderRadius: '50%',
            background: x.bg, backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: x.color, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <x.I size={22} />
          </button>
        ))}
      </div>

      {/* 하단 채팅 입력 */}
      <div style={{
        position: 'absolute', bottom: 34, left: 12, right: 12, zIndex: 10,
        display: 'flex', gap: 8, alignItems: 'center',
      }}>
        <div style={{
          flex: 1, padding: '10px 16px', borderRadius: 999,
          background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.1)',
          fontSize: 13, color: 'rgba(255,255,255,0.5)',
        }}>메시지 보내기...</div>
      </div>

      {/* 하트 파티클 효과 (플로팅) */}
      {[
        { l: '78%', b: 100, delay: 0, color: '#FF3EA5' },
        { l: '82%', b: 140, delay: 0.5, color: '#FFC93E' },
        { l: '74%', b: 180, delay: 1, color: '#B83EFF' },
      ].map((p, i) => (
        <div key={i} style={{
          position: 'absolute', left: p.l, bottom: p.b, zIndex: 8,
          color: p.color, fontSize: 20,
          opacity: 0.6 + (i * 0.15),
          filter: `drop-shadow(0 0 8px ${p.color})`,
          pointerEvents: 'none',
        }}>♥</div>
      ))}
    </div>
  );
}

window.LiveScreen = LiveScreen;
