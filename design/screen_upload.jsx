// 촬영/업로드 화면

function UploadScreen({ onClose }) {
  const t = window.THEME;
  const [mode, setMode] = React.useState('60s');
  const [recording, setRecording] = React.useState(false);

  return (
    <div style={{
      position: 'absolute', inset: 0, background: '#000',
      color: '#fff', fontFamily: t.fontKR,
      display: 'flex', flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* 카메라 프리뷰 (플레이스홀더 - 그라디언트) */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(circle at 40% 40%, #2a1a3f 0%, #0A0612 100%)',
      }}>
        <window.GrainOverlay opacity={0.1} />
        {/* 그리드 라인 (룰 오브 서드) */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.15 }}>
          <div style={{ position: 'absolute', left: '33.33%', top: 0, bottom: 0, width: 1, background: '#fff' }} />
          <div style={{ position: 'absolute', left: '66.66%', top: 0, bottom: 0, width: 1, background: '#fff' }} />
          <div style={{ position: 'absolute', top: '33.33%', left: 0, right: 0, height: 1, background: '#fff' }} />
          <div style={{ position: 'absolute', top: '66.66%', left: 0, right: 0, height: 1, background: '#fff' }} />
        </div>
        {/* 얼굴 프레임 힌트 */}
        <div style={{
          position: 'absolute', top: '30%', left: '50%', transform: 'translateX(-50%)',
          width: 180, height: 220, borderRadius: '50% 50% 45% 45%',
          border: '2px dashed rgba(255,255,255,0.2)',
        }} />
        <div style={{
          position: 'absolute', top: '55%', left: '50%', transform: 'translate(-50%, -50%)',
          color: 'rgba(255,255,255,0.35)', fontSize: 11, fontFamily: t.fontEN, letterSpacing: 0.5,
        }}>CAMERA PREVIEW</div>
      </div>

      {/* 상단 컨트롤 바 */}
      <div style={{
        position: 'relative', zIndex: 10, paddingTop: 54,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '54px 16px 16px',
      }}>
        <button onClick={onClose} style={{
          background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)',
          border: 'none', width: 36, height: 36, borderRadius: '50%',
          color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <window.IX size={20} />
        </button>
        {/* 사운드 선택 */}
        <button style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '8px 14px', borderRadius: 999,
          background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.15)',
          color: '#fff', cursor: 'pointer', fontFamily: t.fontKR,
          fontSize: 13, fontWeight: 700, maxWidth: 200,
        }}>
          <window.IMusic size={16} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            사운드 선택
          </span>
        </button>
        <button style={{
          background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)',
          border: 'none', width: 36, height: 36, borderRadius: '50%',
          color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <window.IChevronDown size={20} />
        </button>
      </div>

      {/* 우측 세로 툴 스택 */}
      <div style={{
        position: 'absolute', top: 120, right: 12, zIndex: 10,
        display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center',
      }}>
        {[
          { I: window.IFlip, label: '전환' },
          { I: window.ISpeed, label: '속도' },
          { I: window.ISparkle, label: '뷰티' },
          { I: window.IFilm, label: '필터' },
          { I: window.ITimer, label: '타이머' },
          { I: window.IFlash, label: '플래시' },
        ].map((x, i) => (
          <button key={i} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', padding: 0,
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <x.I size={20} />
            </div>
            <span style={{ fontSize: 10, fontWeight: 600, textShadow: '0 1px 3px rgba(0,0,0,0.6)' }}>{x.label}</span>
          </button>
        ))}
      </div>

      {/* 좌측 이펙트 트레이 (프리뷰) */}
      <div style={{
        position: 'absolute', left: 12, bottom: 220, zIndex: 10,
        display: 'flex', flexDirection: 'column', gap: 8,
      }}>
        {['🌟', '🔮', '🦋', '🐉'].map((e, i) => (
          <div key={i} style={{
            width: 44, height: 44, borderRadius: 12,
            background: i === 0 ? 'linear-gradient(135deg, #FF3EA5, #B83EFF)' : 'rgba(0,0,0,0.4)',
            border: i === 0 ? '2px solid #FFC93E' : '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 22, cursor: 'pointer',
          }}>{e}</div>
        ))}
      </div>

      {/* 하단 컨트롤 */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10,
        paddingBottom: 34, background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.6) 100%)',
      }}>
        {/* 모드 선택 */}
        <div style={{
          display: 'flex', justifyContent: 'center', gap: 20,
          paddingBottom: 24, paddingTop: 16,
        }}>
          {['15s', '60s', '3m', '템플릿'].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{
              background: 'transparent', border: 'none',
              color: mode === m ? '#FFC93E' : 'rgba(255,255,255,0.65)',
              fontSize: 14, fontWeight: mode === m ? 800 : 600, cursor: 'pointer',
              fontFamily: t.fontEN, position: 'relative', padding: '4px 2px',
              textShadow: '0 1px 3px rgba(0,0,0,0.5)',
            }}>
              {m}
              {mode === m && (
                <div style={{
                  position: 'absolute', bottom: -6, left: '50%', transform: 'translateX(-50%)',
                  width: 4, height: 4, borderRadius: '50%', background: '#FFC93E',
                }} />
              )}
            </button>
          ))}
        </div>

        {/* 촬영 버튼 + 사이드 컨트롤 */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 32px 20px',
        }}>
          {/* 갤러리 */}
          <button style={{
            width: 46, height: 46, borderRadius: 10,
            background: 'linear-gradient(135deg, #3E7BFF, #B83EFF)',
            border: '2px solid rgba(255,255,255,0.3)',
            cursor: 'pointer', color: '#fff',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: 0,
          }}>
            <window.IGrid size={18} />
          </button>

          {/* 촬영 버튼 (큰) */}
          <button onClick={() => setRecording(!recording)} style={{
            width: 84, height: 84, borderRadius: '50%',
            background: recording ? '#FF3EA5' : 'transparent',
            border: '5px solid #fff', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 0, boxShadow: recording ? '0 0 30px rgba(255,62,165,0.6)' : '0 0 20px rgba(255,255,255,0.15)',
            transition: 'all 0.2s',
          }}>
            <div style={{
              width: recording ? 28 : 68, height: recording ? 28 : 68, borderRadius: recording ? 6 : '50%',
              background: recording ? '#fff' : 'linear-gradient(135deg, #FF3EA5, #FFC93E)',
              transition: 'all 0.2s',
            }} />
          </button>

          {/* 이펙트 */}
          <button style={{
            width: 46, height: 46, borderRadius: 10,
            background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.15)',
            cursor: 'pointer', color: '#fff',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: 0,
          }}>
            <window.IEffects size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

window.UploadScreen = UploadScreen;
