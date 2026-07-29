// 메인 피드 화면 (For You / 팔로잉)
// TikTok 스타일: 세로 풀스크린 비디오 + 오른쪽 액션 스택 + 하단 캡션

function ActionButton({ icon, label, active, activeColor = '#FF3EA5', variant, onClick }) {
  const t = window.THEME;
  const color = active ? activeColor : '#fff';
  const Icon = icon;

  // Tweaks variants
  if (variant === 'iconOnly') {
    return (
      <button onClick={onClick} style={{
        width: 44, height: 44, borderRadius: '50%',
        background: 'rgba(0,0,0,0.28)', backdropFilter: 'blur(10px)',
        border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
        color, cursor: 'pointer', padding: 0,
      }}>
        <Icon size={26} />
      </button>
    );
  }

  if (variant === 'pill') {
    return (
      <button onClick={onClick} style={{
        display: 'flex', alignItems: 'center', gap: 6,
        padding: '8px 14px', borderRadius: 999,
        background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.08)', color, cursor: 'pointer',
        fontFamily: t.fontEN, fontSize: 13, fontWeight: 700,
      }}>
        <Icon size={20} />
        <span>{label}</span>
      </button>
    );
  }

  if (variant === 'labeled') {
    return (
      <button onClick={onClick} style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
        background: 'transparent', border: 'none', color, cursor: 'pointer', padding: 4,
      }}>
        <div style={{
          width: 48, height: 48, borderRadius: 14,
          background: active ? `${activeColor}22` : 'rgba(255,255,255,0.08)',
          border: active ? `1px solid ${activeColor}` : '1px solid rgba(255,255,255,0.12)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={24} />
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, marginTop: 2, opacity: 0.9 }}>{label}</span>
      </button>
    );
  }

  // Default: stacked (TikTok)
  return (
    <button onClick={onClick} style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
      background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: 2,
    }}>
      <Icon size={32} style={{
        filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))',
        color,
      }} />
      <span style={{
        fontSize: 12, fontWeight: 700, fontFamily: window.THEME.fontEN,
        textShadow: '0 1px 4px rgba(0,0,0,0.6)',
      }}>{label}</span>
    </button>
  );
}

function VideoOverlay({ video, actionVariant = 'stacked', onOpenComments, onOpenShare, muted, onToggleMute }) {
  const t = window.THEME;
  const creator = window.CREATORS.find(c => c.id === video.creator);
  const [liked, setLiked] = React.useState(false);
  const [saved, setSaved] = React.useState(false);

  return (
    <>
      {/* 배경 (썸네일 대체 gradient) */}
      <div style={{ position: 'absolute', inset: 0, background: video.bg }}>
        <window.GrainOverlay opacity={0.08} />
        {/* 도깨비불 파티클 */}
        <div style={{
          position: 'absolute', top: '30%', left: '20%', width: 6, height: 6, borderRadius: '50%',
          background: '#FFC93E', boxShadow: '0 0 20px 4px #FFC93E, 0 0 40px 8px rgba(255,201,62,0.5)',
        }} />
        <div style={{
          position: 'absolute', top: '55%', right: '30%', width: 4, height: 4, borderRadius: '50%',
          background: '#FF3EA5', boxShadow: '0 0 16px 3px #FF3EA5',
        }} />
        <div style={{
          position: 'absolute', top: '70%', left: '35%', width: 3, height: 3, borderRadius: '50%',
          background: '#00E5FF', boxShadow: '0 0 12px 3px #00E5FF',
        }} />
      </div>

      {/* 하단 그라디언트 페이드 */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, transparent 20%, transparent 55%, rgba(0,0,0,0.85) 100%)',
      }} />

      {/* 상단 탭: For You / 팔로잉 */}
      <div style={{
        position: 'absolute', top: 54, left: 0, right: 0, zIndex: 10,
        display: 'flex', justifyContent: 'center', gap: 24,
        fontFamily: t.fontKR,
      }}>
        <button style={{
          background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.65)',
          fontSize: 15, fontWeight: 600, cursor: 'pointer', padding: '4px 0',
        }}>팔로잉</button>
        <div style={{ width: 1, background: 'rgba(255,255,255,0.3)', margin: '4px 0' }} />
        <button style={{
          background: 'transparent', border: 'none', color: '#fff',
          fontSize: 16, fontWeight: 800, cursor: 'pointer', padding: '4px 0',
          textShadow: '0 1px 4px rgba(0,0,0,0.5)',
          position: 'relative',
        }}>
          추천
          <div style={{
            position: 'absolute', bottom: -6, left: '50%', transform: 'translateX(-50%)',
            width: 14, height: 3, borderRadius: 2, background: '#fff',
          }} />
        </button>
        <div style={{ width: 1, background: 'rgba(255,255,255,0.3)', margin: '4px 0' }} />
        <button style={{
          background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.65)',
          fontSize: 15, fontWeight: 600, cursor: 'pointer', padding: '4px 0',
          display: 'flex', alignItems: 'center', gap: 4,
        }}>
          <span style={{ color: '#FF3EA5' }}>●</span>LIVE
        </button>
      </div>

      {/* 상단 우측: 검색 아이콘 */}
      <button style={{
        position: 'absolute', top: 54, right: 16, zIndex: 10,
        background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: 6,
      }}>
        <window.ISearch size={24} style={{ filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.5))' }} />
      </button>

      {/* 우측 액션 스택 */}
      <div style={{
        position: 'absolute', right: 12, bottom: 100, zIndex: 10,
        display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center',
      }}>
        {/* 프로필 + 팔로우 버튼 */}
        <div style={{ position: 'relative', marginBottom: 4 }}>
          <window.Avatar creator={creator} size={52} ring={true} story={true} />
          <div style={{
            position: 'absolute', bottom: -8, left: '50%', transform: 'translateX(-50%)',
            width: 22, height: 22, borderRadius: '50%',
            background: t.gradBrand,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontSize: 16, fontWeight: 800, lineHeight: 1,
            border: '2px solid #0A0612',
          }}>+</div>
        </div>

        <ActionButton
          icon={liked ? window.IHeartFill : window.IHeart}
          label={liked ? window.fmt(285000) : video.likes}
          active={liked} activeColor="#FF3EA5" variant={actionVariant}
          onClick={() => setLiked(!liked)}
        />
        <ActionButton
          icon={window.IComment} label={video.comments}
          variant={actionVariant} onClick={onOpenComments}
        />
        <ActionButton
          icon={saved ? window.IBookmarkFill : window.IBookmark}
          label={video.saves} active={saved} activeColor="#FFC93E"
          variant={actionVariant} onClick={() => setSaved(!saved)}
        />
        <ActionButton
          icon={window.IShare} label={video.shares}
          variant={actionVariant} onClick={onOpenShare}
        />

        {/* 회전하는 음악 디스크 */}
        <div style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'radial-gradient(circle, #1E1932 0%, #0A0612 40%, #1E1932 45%, #0A0612 100%)',
          border: '2px solid rgba(255,255,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'spin 6s linear infinite',
          marginTop: 4,
        }}>
          <window.IMusic size={16} style={{ color: '#fff' }} />
        </div>
      </div>

      {/* 하단 좌측: 크리에이터 + 캡션 + 사운드 */}
      <div style={{
        position: 'absolute', left: 16, right: 88, bottom: 96, zIndex: 10,
        color: '#fff', fontFamily: t.fontKR,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ fontWeight: 800, fontSize: 15, textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>
            {creator.handle}
          </span>
          {creator.verified && <window.VerifiedBadge size={14} />}
          <span style={{ fontSize: 13, opacity: 0.7 }}>· {video.posted}</span>
        </div>

        <div style={{
          fontSize: 14, lineHeight: 1.4, marginBottom: 12,
          textShadow: '0 1px 4px rgba(0,0,0,0.6)', fontWeight: 500,
          maxWidth: '100%',
        }}>
          {video.caption.split(/(#\S+)/).map((part, i) =>
            part.startsWith('#') ? (
              <span key={i} style={{ color: '#FFC93E', fontWeight: 700 }}>{part}</span>
            ) : <span key={i}>{part}</span>
          )}
        </div>

        {/* 사운드 티커 */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '6px 10px', borderRadius: 999,
          background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.1)',
          maxWidth: '90%',
        }}>
          <window.IMusic size={14} style={{ color: '#fff', flexShrink: 0 }} />
          <span style={{
            fontSize: 12, fontWeight: 600,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{video.sound}</span>
        </div>
      </div>

      {/* 프로그레스 바 (하단) */}
      <div style={{
        position: 'absolute', bottom: 84, left: 0, right: 0, height: 2,
        background: 'rgba(255,255,255,0.15)', zIndex: 9,
      }}>
        <div style={{
          width: '38%', height: '100%',
          background: 'linear-gradient(90deg, #FF3EA5, #FFC93E)',
          boxShadow: '0 0 8px rgba(255,62,165,0.6)',
        }} />
      </div>

      {/* 좌측 뮤트 토글 (상단 오버레이) */}
      <button onClick={onToggleMute} style={{
        position: 'absolute', top: 100, right: 16, zIndex: 10,
        width: 36, height: 36, borderRadius: '50%',
        background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.1)',
        color: '#fff', cursor: 'pointer', padding: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {muted ? <window.IMute size={18} /> : <window.IVolume size={18} />}
      </button>
    </>
  );
}

function FeedScreen({ actionVariant, onOpenComments, onOpenShare, currentVideoIdx, setCurrentVideoIdx }) {
  const video = window.FEED[currentVideoIdx];
  const [muted, setMuted] = React.useState(false);

  return (
    <div style={{
      position: 'absolute', inset: 0, background: '#0A0612', overflow: 'hidden',
    }}>
      <VideoOverlay
        video={video} actionVariant={actionVariant}
        onOpenComments={onOpenComments} onOpenShare={onOpenShare}
        muted={muted} onToggleMute={() => setMuted(!muted)}
      />

      {/* 스와이프 힌트 (subtle) - 다음 영상 미리보기 */}
      <div style={{
        position: 'absolute', bottom: 84, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', gap: 3, zIndex: 5, pointerEvents: 'none', opacity: 0.4,
      }}>
        {window.FEED.map((_, i) => (
          <div key={i} style={{
            width: i === currentVideoIdx ? 16 : 4, height: 3, borderRadius: 2,
            background: '#fff', transition: 'all 0.3s',
          }} />
        ))}
      </div>

      {/* 개발용: 상하 화살표 클릭 (모바일에서는 스와이프) */}
      <div style={{
        position: 'absolute', right: 8, top: '45%', zIndex: 20,
        display: 'flex', flexDirection: 'column', gap: 8, opacity: 0.3,
      }}>
        <button onClick={() => setCurrentVideoIdx((currentVideoIdx - 1 + window.FEED.length) % window.FEED.length)}
                style={{ background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff', width: 24, height: 24, borderRadius: '50%', cursor: 'pointer', padding: 0 }}>▲</button>
        <button onClick={() => setCurrentVideoIdx((currentVideoIdx + 1) % window.FEED.length)}
                style={{ background: 'rgba(0,0,0,0.5)', border: 'none', color: '#fff', width: 24, height: 24, borderRadius: '50%', cursor: 'pointer', padding: 0 }}>▼</button>
      </div>
    </div>
  );
}

window.FeedScreen = FeedScreen;
