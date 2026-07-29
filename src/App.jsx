import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, Bell, BellRing, Bookmark, Camera, Check, ChevronRight, CircleUserRound,
  Compass, Ellipsis, Eye, Film, Flame, Gift, Grid3X3, Heart, Home, ImagePlus,
  KeyRound, LayoutDashboard, Link, Lock, LogOut, Mail, Menu, MessageCircle, Mic2, Moon, Music2, Pause, Play,
  Plus, Search, Send, Settings, Share2, Sparkles, Star, Upload, UserPlus,
  Users, Volume2, VolumeX, WandSparkles, X
} from 'lucide-react';
import { api } from './api.js';

const tabs = [
  { id: 'feed', label: '홈', Icon: Home },
  { id: 'explore', label: '탐색', Icon: Compass },
  { id: 'upload', label: '만들기', Icon: Plus, primary: true },
  { id: 'dramas', label: '드라마픽', Icon: Film },
  { id: 'profile', label: '나', Icon: CircleUserRound }
];

function formatCount(value = 0) {
  const n = Number(value);
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 100_000 ? 0 : 1)}K`;
  return String(n);
}

function relativeTime(value) {
  const seconds = Math.max(1, Math.round((Date.now() - new Date(`${value}Z`).getTime()) / 1000));
  if (seconds < 60) return '방금 전';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}분 전`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}시간 전`;
  return `${Math.floor(seconds / 86400)}일 전`;
}

function Avatar({ value, size = 44, live = false }) {
  return (
    <span className={`avatar ${live ? 'avatar-live' : ''}`} style={{ '--avatar-size': `${size}px` }} aria-hidden="true">
      {value || '👤'}
    </span>
  );
}

function Logo({ compact = false }) {
  return (
    <span className="logo" aria-label="도깨비릴스">
      <span className="logo-flame">◆</span>
      {!compact && <span>DKBY <b>REELS</b></span>}
    </span>
  );
}

function Loading({ label = '불러오는 중' }) {
  return <div className="loading"><span className="loader" />{label}</div>;
}

function Empty({ icon = '✨', title, description }) {
  return <div className="empty"><span>{icon}</span><strong>{title}</strong><p>{description}</p></div>;
}

function Toast({ message }) {
  if (!message) return null;
  return <div className="toast" role="status">{message}</div>;
}

function BottomNav({ active, unread, onNavigate }) {
  return (
    <nav className="bottom-nav" aria-label="주요 메뉴">
      {tabs.map(({ id, label, Icon, primary }) => (
        <button
          key={id}
          className={`tab-button ${active === id ? 'active' : ''} ${primary ? 'create-tab' : ''}`}
          onClick={() => onNavigate(id)}
          aria-label={label}
          aria-current={active === id ? 'page' : undefined}
        >
          <span className="tab-icon">
            <Icon size={primary ? 25 : 23} strokeWidth={active === id ? 2.8 : 2} />
            {id === 'notifications' && unread > 0 && <span className="badge">{unread}</span>}
          </span>
          {!primary && <span>{label}</span>}
        </button>
      ))}
    </nav>
  );
}

function ActionButton({ Icon, label, active, color, onClick, ariaLabel }) {
  return (
    <button className={`feed-action ${active ? 'active' : ''}`} style={{ '--active-color': color }} onClick={onClick} aria-label={ariaLabel} aria-pressed={active}>
      <span><Icon size={31} fill={active ? 'currentColor' : 'none'} /></span>
      <small>{label}</small>
    </button>
  );
}

function VideoCard({ video, active, onLike, onSave, onComments, onShare, onLive, onExplore, onFollow, feedMode, onFeedModeChange }) {
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const node = videoRef.current;
    if (!node) return;
    if (active && !paused) node.play().catch(() => {});
    else node.pause();
  }, [active, paused]);

  return (
    <article className="video-card" style={{ background: video.background }} aria-label={`${video.display_name}님의 영상`}>
      {video.media_url ? (
        <video ref={videoRef} src={video.media_url} muted={muted} loop playsInline className="video-media" />
      ) : (
        <div className="video-placeholder" aria-hidden="true">
          <span className="ghost-letter">{video.avatar}</span>
          <i className="will-o-wisp one" /><i className="will-o-wisp two" /><i className="will-o-wisp three" />
        </div>
      )}
      <button className="video-tap-layer" onClick={() => setPaused((value) => !value)} aria-label={paused ? '재생' : '일시 정지'}>
        {paused && <Play size={56} fill="currentColor" />}
      </button>
      <div className="video-shade" />

      <header className="feed-topbar">
        <button className={feedMode === 'following' ? 'selected' : ''} onClick={() => onFeedModeChange('following')}>팔로잉</button>
        <button className={feedMode === 'recommended' ? 'selected' : ''} onClick={() => onFeedModeChange('recommended')}>추천</button>
        <button className="live-link" onClick={onLive}><span /> LIVE</button>
      </header>
      <button className="feed-search" onClick={onExplore} aria-label="검색"><Search size={24} /></button>
      {video.media_url && (
        <button className="sound-toggle" onClick={() => setMuted((value) => !value)} aria-label={muted ? '소리 켜기' : '음소거'}>
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      )}

      <div className="feed-actions">
        <button className="creator-action" onClick={onFollow} aria-label={`${video.display_name} 팔로우`}>
          <Avatar value={video.avatar} size={49} />
          <span><Plus size={15} /></span>
        </button>
        <ActionButton Icon={Heart} label={formatCount(video.likes)} active={Boolean(video.liked)} color="#ff3ea5" onClick={onLike} ariaLabel="좋아요" />
        <ActionButton Icon={MessageCircle} label={formatCount(video.comments)} onClick={onComments} ariaLabel="댓글 보기" />
        <ActionButton Icon={Bookmark} label={formatCount(video.saves)} active={Boolean(video.saved)} color="#ffc93e" onClick={onSave} ariaLabel="저장" />
        <ActionButton Icon={Share2} label="공유" onClick={onShare} ariaLabel="공유" />
        <span className="music-disc"><Music2 size={16} /></span>
      </div>

      <div className="video-copy">
        <div className="creator-line"><strong>{video.handle}</strong>{Boolean(video.verified) && <span className="verified">✓</span>}<small>· {relativeTime(video.created_at)}</small></div>
        <p>{video.caption}</p>
        <div className="sound-pill"><Music2 size={14} /><span>{video.sound}</span></div>
      </div>
      <div className="progress-track"><span /></div>
    </article>
  );
}

function FeedScreen({ navigate, onUnreadChange, toast, onRequireAuth }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [feedMode, setFeedMode] = useState('recommended');
  const [sheet, setSheet] = useState(null);
  const containerRef = useRef(null);

  const loadFeed = useCallback(async () => {
    try {
      setVideos(await api.feed(feedMode));
    } catch (error) {
      toast(error.message);
    } finally {
      setLoading(false);
    }
  }, [toast, feedMode]);

  useEffect(() => { loadFeed(); }, [loadFeed]);
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveIndex(Number(entry.target.dataset.index));
      });
    }, { root, threshold: 0.7 });
    root.querySelectorAll('[data-index]').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [videos]);

  const updateVideo = (id, patch) => setVideos((items) => items.map((item) => item.id === id ? { ...item, ...patch } : item));
  const toggle = async (video, type) => {
    const prior = Boolean(video[type]);
    updateVideo(video.id, { [type]: !prior, [`${type === 'liked' ? 'likes' : 'saves'}`]: Number(video[type === 'liked' ? 'likes' : 'saves']) + (prior ? -1 : 1) });
    try {
      const result = type === 'liked' ? await api.toggleLike(video.id) : await api.toggleSave(video.id);
      updateVideo(video.id, { [type]: result[type] });
    } catch (error) {
      updateVideo(video.id, { [type]: prior });
      toast(error.message);
    }
  };

  if (loading) return <Loading label="추천 피드를 만들고 있어요" />;
  if (!videos.length) return (
    <main className="feed-empty">
      {feedMode === 'following' && <button className="feed-back" onClick={() => setFeedMode('recommended')}><ArrowLeft size={18} /> 추천으로 돌아가기</button>}
      <Empty title={feedMode === 'following' ? '팔로잉 영상이 없어요' : '아직 영상이 없어요'} description={feedMode === 'following' ? '추천 피드로 돌아가 새로운 크리에이터를 만나보세요.' : '첫 번째 도깨비릴스를 올려보세요.'} />
    </main>
  );

  return (
    <>
      <main className="feed" ref={containerRef}>
        {videos.map((video, index) => (
          <div key={video.id} data-index={index} className="snap-page">
            <VideoCard
              video={video}
              active={index === activeIndex}
              feedMode={feedMode}
              onFeedModeChange={(mode) => { if (mode === 'following' && onRequireAuth?.()) return; setFeedMode(mode); setActiveIndex(0); }}
              onLike={() => onRequireAuth?.() || toggle(video, 'liked')}
              onSave={() => onRequireAuth?.() || toggle(video, 'saved')}
              onComments={() => onRequireAuth?.() || setSheet({ type: 'comments', video })}
              onShare={() => onRequireAuth?.() || setSheet({ type: 'share', video })}
              onLive={() => navigate('live')}
              onExplore={() => navigate('explore')}
              onFollow={async () => { if (onRequireAuth?.()) return; try { const result = await api.follow(video.user_id); toast(result.following ? `${video.display_name}님을 팔로우합니다.` : `${video.display_name}님 팔로우를 취소했습니다.`); } catch (error) { toast(error.message); } }}
            />
          </div>
        ))}
      </main>
      {sheet?.type === 'comments' && (
        <CommentsSheet
          video={sheet.video}
          onClose={() => setSheet(null)}
          onAdded={() => {
            updateVideo(sheet.video.id, { comments: Number(sheet.video.comments) + 1 });
            setSheet((value) => ({ ...value, video: { ...value.video, comments: Number(value.video.comments) + 1 } }));
          }}
          toast={toast}
        />
      )}
      {sheet?.type === 'share' && <ShareSheet video={sheet.video} onClose={() => setSheet(null)} toast={toast} />}
    </>
  );
}

function Sheet({ title, onClose, children, tall = false }) {
  return (
    <div className="sheet-layer" role="dialog" aria-modal="true" aria-label={title}>
      <button className="sheet-backdrop" onClick={onClose} aria-label="닫기" />
      <section className={`sheet ${tall ? 'sheet-tall' : ''}`}>
        <span className="sheet-handle" />
        <header><strong>{title}</strong><button onClick={onClose} aria-label="닫기"><X size={21} /></button></header>
        {children}
      </section>
    </div>
  );
}

function CommentsSheet({ video, onClose, onAdded, toast }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    api.comments(video.id).then(setComments).catch((error) => toast(error.message));
  }, [video.id, toast]);

  const submit = async (event) => {
    event.preventDefault();
    if (!text.trim() || sending) return;
    setSending(true);
    try {
      const comment = await api.addComment(video.id, text);
      setComments((items) => [comment, ...items]);
      setText('');
      onAdded();
    } catch (error) {
      toast(error.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <Sheet title={`댓글 ${formatCount(video.comments)}개`} onClose={onClose} tall>
      <div className="comment-list">
        {!comments.length && <Empty icon="💬" title="첫 댓글을 남겨보세요" description="따뜻한 한마디로 이야기를 시작해 보세요." />}
        {comments.map((comment) => (
          <article className="comment" key={comment.id}>
            <Avatar value={comment.avatar} size={38} />
            <div><div><strong>{comment.handle}</strong>{Boolean(comment.verified) && <span className="verified">✓</span>}<small>{relativeTime(comment.created_at)}</small></div><p>{comment.body}</p><button onClick={() => setText(`@${comment.handle} `)}>답글</button></div>
            <span><Heart size={17} /><small>{comment.likes || ''}</small></span>
          </article>
        ))}
      </div>
      <form className="comment-form" onSubmit={submit}>
        <Avatar value="🧑🏻‍💻" size={34} />
        <input value={text} onChange={(event) => setText(event.target.value)} placeholder="따뜻한 댓글을 남겨주세요" maxLength={500} aria-label="댓글" />
        <button disabled={!text.trim() || sending} aria-label="댓글 등록"><Send size={19} /></button>
      </form>
    </Sheet>
  );
}

function ShareSheet({ video, onClose, toast }) {
  const share = async (type) => {
    const url = `${location.origin}/?video=${video.id}`;
    if (type === 'copy') {
      await navigator.clipboard.writeText(url).catch(() => {});
      toast('링크를 복사했습니다.');
    } else if (navigator.share) {
      await navigator.share({ title: 'DKBY REELS', text: video.caption, url }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(url).catch(() => {});
      toast('공유 링크를 복사했습니다.');
    }
    onClose();
  };
  return (
    <Sheet title="공유하기" onClose={onClose}>
      <div className="share-preview" style={{ background: video.background }}><span>{video.avatar}</span><p>{video.caption}</p></div>
      <div className="share-actions">
        <button onClick={() => share('native')}><span className="share-pink"><Share2 /></span>기기 공유</button>
        <button onClick={() => share('copy')}><span className="share-blue"><Link /></span>링크 복사</button>
        <button onClick={async () => { try { await api.toggleSave(video.id); toast('컬렉션에 저장했습니다.'); onClose(); } catch (error) { toast(error.message); } }}><span className="share-gold"><Bookmark /></span>컬렉션</button>
        <button onClick={onClose}><span><Ellipsis /></span>더보기</button>
      </div>
    </Sheet>
  );
}

function ExploreScreen({ navigate, toast }) {
  const [data, setData] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('실시간');
  useEffect(() => { api.explore(category, query).then(setData).catch((error) => toast(error.message)); }, [category, query, toast]);
  const videos = data?.videos || [];
  const categories = ['실시간', ...(data?.categories || []).map((item) => item.label)];
  if (!data) return <Loading label="지금 뜨는 콘텐츠를 찾는 중" />;
  return (
    <main className="scroll-screen explore-screen">
      <header className="page-header">
        <Logo compact />
        <div className="search-box"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="영상, 크리에이터, 해시태그 검색" aria-label="검색" />{query && <button onClick={() => setQuery('')} aria-label="검색어 지우기"><X size={16} /></button>}</div>
      </header>
      <div className="chip-row" aria-label="카테고리">
        {categories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}
      </div>
      {query && <button className="search-back" onClick={() => setQuery('')}><ArrowLeft size={17} /> 이전 화면으로</button>}
      {!query && <>
        <section className="section-block">
          <div className="section-title"><div><small>DISCOVER</small><h2>지금 뜨는 태그</h2></div><Flame size={22} /></div>
          <div className="trend-list">
            {data.trending.map((trend, index) => (
              <button key={trend.slug} onClick={() => setQuery(trend.tag)} aria-label={`${trend.title} 챌린지 보기`}><b>{String(index + 1).padStart(2, '0')}</b><span><strong>#{trend.tag}</strong><small>{formatCount(trend.posts)}개 게시물 · 챌린지 보기</small></span><em>{trend.direction}</em><ChevronRight size={18} /></button>
            ))}
          </div>
        </section>
      </>}
      <section className="section-block">
        <div className="section-title"><div><small>{query ? 'SEARCH' : 'FOR YOU'}</small><h2>{query ? '검색 결과' : '추천 영상'}</h2></div><Grid3X3 size={20} /></div>
        {videos.length ? <div className="video-grid">{videos.map((video) => <button key={video.id} style={{ background: video.background }} onClick={() => navigate('feed')}><span>{video.avatar}</span>{video.media_url && <video src={video.media_url} muted />}<small><Play size={12} fill="currentColor" />{formatCount(video.views)}</small></button>)}</div> : <Empty icon="🔍" title="검색 결과가 없어요" description="다른 키워드로 찾아보세요." />}
      </section>
    </main>
  );
}

function DramaScreen({ toast }) {
  const [data, setData] = useState(null);
  const [category, setCategory] = useState('전체');
  const [selected, setSelected] = useState(null);
  useEffect(() => { api.dramas().then(setData).catch((error) => toast(error.message)); }, [toast]);
  if (!data) return <Loading label="드라마픽를 불러오는 중" />;
  const featured = data.featured;
  const groups = category === '전체' ? data.categories : [category];
  return (
    <main className="scroll-screen drama-screen">
      <header className="drama-header"><Logo compact /><strong>드라마픽</strong><button onClick={() => toast('찜 기능은 로그인 후 이용할 수 있습니다.')} aria-label="내 보관함"><Bookmark size={19} /></button></header>
      {featured && <section className="drama-hero" style={{ background: featured.poster_gradient }}><div className="drama-hero-shade" /><div className="drama-hero-copy"><small>TOP PICK · {featured.category}</small><h1>{featured.title}</h1><p>{featured.synopsis}</p><div><span><Star size={13} fill="currentColor" /> {featured.rating}</span><span>{featured.episodes}화</span></div><button onClick={() => setSelected(featured)}><Play size={16} fill="currentColor" /> 지금 재생</button></div></section>}
      <div className="drama-chips">{['전체', ...data.categories].map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>
      {groups.map((group) => <section className="drama-row" key={group}><div className="section-title"><div><small>{group.toUpperCase()}</small><h2>{group} 인기작</h2></div><ChevronRight size={20} /></div><div className="drama-rail">{data.dramas.filter((drama) => drama.category === group).map((drama) => <button className="drama-card" key={drama.id} onClick={() => setSelected(drama)}><span className="drama-poster" style={{ background: drama.poster_gradient }}><i><Play size={16} fill="currentColor" /></i><em>{drama.episodes}화</em></span><strong>{drama.title}</strong><small><Star size={11} fill="currentColor" /> {drama.rating}</small></button>)}</div></section>)}
      {selected && <div className="drama-detail" role="dialog" aria-modal="true"><button className="sheet-backdrop" onClick={() => setSelected(null)} aria-label="닫기" /><section><button className="drama-close" onClick={() => setSelected(null)} aria-label="닫기"><X /></button><div className="drama-detail-poster" style={{ background: selected.poster_gradient }}><Play size={34} fill="currentColor" /></div><small>{selected.category} · 총 {selected.episodes}화</small><h2>{selected.title}</h2><p>{selected.synopsis}</p><button className="gradient-button" onClick={() => toast(`${selected.title} 1화를 재생합니다.`)}><Play size={17} fill="currentColor" /> 1화 재생</button></section></div>}
    </main>
  );
}
function NotificationsScreen({ onUnreadChange, toast }) {
  const [filter, setFilter] = useState('all');
  const [items, setItems] = useState(null);
  const load = useCallback(() => {
    setItems(null);
    api.notifications(filter).then(setItems).catch((error) => toast(error.message));
  }, [filter, toast]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (videoTab !== 'videos') api.profileVideos(videoTab).then(setTabVideos).catch((error) => toast(error.message)); else if (profile) setTabVideos(profile.videos); }, [videoTab, profile, toast]);
  const readAll = async () => {
    try {
      await api.readNotifications();
      setItems((list) => list.map((item) => ({ ...item, unread: 0 })));
      onUnreadChange(0);
      toast('모든 알림을 읽었습니다.');
    } catch (error) { toast(error.message); }
  };
  return (
    <main className="scroll-screen">
      <header className="title-header"><div><small>ACTIVITY</small><h1>알림</h1></div><button onClick={readAll}><Check size={18} /> 모두 읽음</button></header>
      <div className="segmented"><button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>전체</button><button className={filter === 'unread' ? 'active' : ''} onClick={() => setFilter('unread')}>새 알림</button></div>
      {!items ? <Loading /> : <div className="notification-list">
        {!items.length && <Empty icon="🔔" title="새로운 알림이 없어요" description="새 소식이 생기면 바로 알려드릴게요." />}
        {items.map((item) => {
          const Icon = item.type === 'like' ? Heart : item.type === 'follow' ? UserPlus : item.type === 'comment' ? MessageCircle : BellRing;
          return <article key={item.id} className={item.unread ? 'unread' : ''}><div className="notification-avatar"><Avatar value={item.actor_avatar} size={48} /><span><Icon size={13} /></span></div><div><strong>{item.actor_handle}</strong><p>{item.message}</p><small>{relativeTime(item.created_at)}</small></div>{item.type === 'follow' ? <button className="mini-cta">팔로우</button> : <ChevronRight size={18} />}</article>;
        })}
      </div>}
    </main>
  );
}

function ProfileScreen({ navigate, toast }) {
  const [profile, setProfile] = useState(null);
  const [videoTab, setVideoTab] = useState('videos');
  const [tabVideos, setTabVideos] = useState([]);
  const [edit, setEdit] = useState(false);
  const [draft, setDraft] = useState({ display_name: '', bio: '' });
  const load = useCallback(() => api.profile().then((value) => {
    setProfile(value);
    setTabVideos(value.videos);
    setDraft({ display_name: value.display_name, bio: value.bio });
  }).catch((error) => toast(error.message)), [toast]);
  useEffect(() => { load(); }, [load]);
  useEffect(() => { if (videoTab !== 'videos') api.profileVideos(videoTab).then(setTabVideos).catch((error) => toast(error.message)); else if (profile) setTabVideos(profile.videos); }, [videoTab, profile, toast]);
  const save = async (event) => {
    event.preventDefault();
    try {
      const updated = await api.updateProfile(draft);
      setProfile((value) => ({ ...value, ...updated }));
      setEdit(false);
      toast('프로필을 저장했습니다.');
    } catch (error) { toast(error.message); }
  };
  if (!profile) return <Loading label="프로필을 불러오는 중" />;
  return (
    <main className="scroll-screen profile-screen">
      <header className="profile-top"><Logo compact /><strong>{profile.handle}</strong><button onClick={() => navigate('settings')} aria-label="설정"><Menu /></button></header>
      <section className="profile-hero">
        <Avatar value={profile.avatar} size={96} />
        <h1>{profile.display_name}<span className="verified">✓</span></h1><small>{profile.handle}</small>
        <div className="stats"><div><strong>{formatCount(profile.following)}</strong><span>팔로잉</span></div><div><strong>{formatCount(profile.followers)}</strong><span>팔로워</span></div><div><strong>{formatCount(profile.likes_received)}</strong><span>좋아요</span></div></div>
        <div className="profile-buttons"><button className="primary-outline" onClick={() => setEdit(true)}>프로필 편집</button><button onClick={() => navigator.share?.({ title: 'DKBY REELS', url: location.href })}><Share2 size={18} /> 공유</button><button onClick={() => navigate('interests')}><Sparkles size={18} /></button></div>
        <p className="bio">{profile.bio}</p>
      </section>
      <div className="profile-tabs">
        <button className={videoTab === 'videos' ? 'active' : ''} onClick={() => setVideoTab('videos')} aria-label="내 영상"><Grid3X3 size={20} /></button>
        <button className={videoTab === 'saved' ? 'active' : ''} onClick={() => setVideoTab('saved')} aria-label="저장한 영상"><Bookmark size={20} /></button>
        <button className={videoTab === 'liked' ? 'active' : ''} onClick={() => setVideoTab('liked')} aria-label="좋아요한 영상"><Heart size={20} /></button>
      </div>
      {tabVideos.length ? <div className="video-grid profile-grid">{tabVideos.map((video) => <button key={video.id} style={{ background: video.background }} onClick={() => navigate('feed')}>{video.media_url ? <video src={video.media_url} muted /> : <span>✨</span>}<small><Play size={12} fill="currentColor" />{formatCount(video.views)}</small></button>)}</div> : <Empty icon="🎬" title="나만의 첫 릴스를 만들어보세요" description="좋아하는 순간을 짧게 담아 공유해 보세요." />}
      {edit && <Sheet title="프로필 편집" onClose={() => setEdit(false)}>
        <form className="edit-form" onSubmit={save}><label>이름<input value={draft.display_name} onChange={(event) => setDraft({ ...draft, display_name: event.target.value })} maxLength={30} /></label><label>소개<textarea value={draft.bio} onChange={(event) => setDraft({ ...draft, bio: event.target.value })} maxLength={160} /></label><button className="gradient-button">저장하기</button></form>
      </Sheet>}
    </main>
  );
}

function UploadScreen({ navigate, onUploaded, toast }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [caption, setCaption] = useState('');
  const [sound, setSound] = useState('오리지널 사운드');
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState('kpop');
  const [sending, setSending] = useState(false);
  useEffect(() => { api.categories().then(setCategories).catch(() => {}); }, []);
  useEffect(() => {
    if (!file) return setPreview('');
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const submit = async (event) => {
    event.preventDefault();
    if (!caption.trim()) return toast('캡션을 입력해 주세요.');
    setSending(true);
    const form = new FormData();
    if (file) form.append('video', file);
    form.append('caption', caption);
    form.append('sound', sound);
    form.append('category_id', categoryId);
    try {
      await api.upload(form);
      toast('새 릴스를 게시했습니다!');
      onUploaded();
      navigate('feed');
    } catch (error) { toast(error.message); }
    finally { setSending(false); }
  };
  return (
    <main className="upload-screen">
      <header><button onClick={() => navigate('feed')} aria-label="닫기"><X /></button><Logo /><span /></header>
      <form onSubmit={submit}>
        <label className={`upload-preview ${preview ? 'has-video' : ''}`}>
          {preview ? <video src={preview} controls playsInline /> : <><span><Upload size={34} /></span><strong>영상 선택</strong><small>MP4, WebM · 최대 100MB</small></>}
          <input type="file" accept="video/*" onChange={(event) => setFile(event.target.files?.[0] || null)} />
        </label>
        <section className="upload-fields">
          <label>캡션<textarea value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="영상 이야기를 들려주세요. #해시태그" maxLength={300} /><small>{caption.length}/300</small></label>
          <label>사운드<div className="input-with-icon"><Music2 size={18} /><input value={sound} onChange={(event) => setSound(event.target.value)} maxLength={80} /></div></label><label>카테고리<select value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>{categories.map((category) => <option key={category.id} value={category.id}>{category.emoji} {category.label}</option>)}</select></label>
          <div className="upload-options"><button type="button"><Eye size={19} /><span>공개 범위<small>전체 공개</small></span><ChevronRight /></button><button type="button"><MessageCircle size={19} /><span>댓글 허용<small>사용</small></span><ChevronRight /></button></div>
          <button className="gradient-button" disabled={sending || !caption.trim()}>{sending ? '게시 중…' : '릴스 게시하기'}</button>
        </section>
      </form>
    </main>
  );
}

function InterestsScreen({ navigate, back, toast }) {
  const [items, setItems] = useState(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { api.interests().then(setItems).catch((error) => toast(error.message)); }, [toast]);
  if (!items) return <Loading />;
  const selected = items.filter((item) => Boolean(item.selected));
  const toggle = (id) => setItems((list) => list.map((item) => item.id === id ? { ...item, selected: !Boolean(item.selected) } : item));
  const save = async () => {
    if (selected.length < 3) return toast('관심사를 3개 이상 선택해 주세요.');
    setSaving(true);
    try {
      await api.saveInterests(selected.map((item) => item.id));
      toast('맞춤 피드에 반영했습니다.');
      navigate('profile');
    } catch (error) { toast(error.message); }
    finally { setSaving(false); }
  };
  return (
    <main className="interest-screen">
      <header><button onClick={() => back('profile')} aria-label="뒤로"><ArrowLeft /></button><span>2 / 3</span></header>
      <div className="onboarding-logo"><Logo /></div>
      <h1>좋아하는 것을<br />알려주세요</h1><p><b>3개 이상</b> 선택하면 취향에 맞는 피드를 만들어드려요.</p>
      <div className="interest-grid">{items.map((item) => <button key={item.id} className={Boolean(item.selected) ? 'active' : ''} style={{ '--chip-color': item.color }} onClick={() => toggle(item.id)} aria-pressed={Boolean(item.selected)}><span>{item.emoji}</span>{item.label}{Boolean(item.selected) && <Check size={15} />}</button>)}</div>
      <div className="interest-footer"><small><b>{selected.length}개</b> 선택함</small><button className="gradient-button" disabled={selected.length < 3 || saving} onClick={save}>{saving ? '저장 중…' : '맞춤 피드 만들기'}</button></div>
    </main>
  );
}

function SettingsScreen({ navigate, back, toast, onLogout, isAdmin }) {
  const [push, setPush] = useState(true);
  useEffect(() => { api.settings().then((value) => setPush(Boolean(value.push_notifications))).catch((error) => toast(error.message)); }, [toast]);
  const togglePush = () => setPush((value) => { const next = !value; api.updateSettings({ push_notifications: next }).catch((error) => toast(error.message)); return next; });
  const rows = [
    { group: '계정', items: [{ Icon: CircleUserRound, label: '계정 관리' }, { Icon: Lock, label: '개인정보 보호', value: '공개' }, { Icon: Star, label: '도깨비 프리미엄', value: 'Pro' }] },
    { group: '콘텐츠 및 활동', items: [{ Icon: Bell, label: '푸시 알림', toggle: true }, { Icon: Moon, label: '다크 모드', value: '사용 중' }, { Icon: Eye, label: '시청 기록' }] },
    { group: '크리에이터 도구', items: [{ Icon: Film, label: '크리에이터 대시보드' }, { Icon: WandSparkles, label: 'AI 편집 도구', value: 'NEW' }, { Icon: Gift, label: '수익 창출' }] }
  ];
  return (
    <main className="scroll-screen settings-screen">
      <header className="sub-header"><button onClick={() => back('profile')} aria-label="뒤로"><ArrowLeft /></button><h1>설정 및 개인정보</h1></header>
      {rows.map((group) => <section className="settings-group" key={group.group}><h2>{group.group}</h2><div>{group.items.map(({ Icon, label, value, toggle }) => <button key={label} onClick={() => toggle ? setPush((v) => !v) : toast(`${label} 기능은 다음 버전에서 제공됩니다.`)}><span className="setting-icon"><Icon size={17} /></span><strong>{label}</strong>{toggle ? <span className={`switch ${push ? 'on' : ''}`} role="switch" aria-checked={push}><i /></span> : <><small>{value}</small><ChevronRight size={17} /></>}</button>)}</div></section>)}
      {isAdmin && <button className="logout admin-entry" onClick={() => window.location.assign('/admin')}><LayoutDashboard size={18} /> 관리자 대시보드</button>}
      <button className="logout" onClick={onLogout}><LogOut size={18} /> 로그아웃</button>
      <p className="version">DKBY REELS v1.0.0 · SQLite Edition</p>
    </main>
  );
}

function LiveScreen({ navigate, back, onRequireAuth }) {
  const [messages, setMessages] = useState([
    { id: 1, user: 'minji.zip', text: '오늘 무대 너무 기대돼요! ✨' },
    { id: 2, user: 'seoulbites', text: '도깨비불 응원 보냅니다 🔥' }
  ]);
  const [text, setText] = useState('');
  const [hearts, setHearts] = useState(0);
  const send = (event) => {
    event.preventDefault();
    if (onRequireAuth?.()) return;
    if (!text.trim()) return;
    setMessages((items) => [...items, { id: Date.now(), user: 'dkby_jerry', text }]);
    setText('');
  };
  return (
    <main className="live-screen">
      <div className="live-bg"><i /><i /><i /></div>
      <header><div className="live-host"><Avatar value="💃" size={38} live /><span><strong>미래</strong><small>423K 팔로워</small></span><button>+ 팔로우</button></div><span className="live-badge">LIVE</span><span className="viewer"><Users size={14} />12.4K</span><button className="live-back" onClick={() => back('feed')} aria-label="이전 화면으로"><ArrowLeft size={18} /><span>이전</span></button></header>
      <div className="live-title"><small>DKBY LIVE · SEOUL</small><h1>신곡 포인트 안무<br />최초 공개 ✨</h1></div>
      <div className="live-chat">{messages.slice(-5).map((message) => <p key={message.id}><strong>{message.user}</strong> {message.text}</p>)}</div>
      <div className="heart-burst" aria-hidden="true">{hearts > 0 && <><span>♥</span><span>♥</span><span>♥</span></>}</div>
      <div className="live-controls"><form onSubmit={send}><input value={text} onChange={(event) => setText(event.target.value)} placeholder="메시지 보내기…" /><button aria-label="전송"><Send size={18} /></button></form><button className="gift-button"><Gift /></button><button className="heart-button" onClick={() => { setHearts((v) => v + 1); setTimeout(() => setHearts(0), 900); }}><Heart fill="currentColor" /></button></div>
    </main>
  );
}

function AdminDashboard({ navigate, back, toast }) {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('overview');
  const load = useCallback(() => api.adminOverview().then(setData).catch((error) => { toast(error.message); navigate('settings'); }), [navigate, toast]);
  useEffect(() => { load(); }, [load]);
  const updateVideo = async (id, visibility) => { try { await api.adminVideo(id, visibility); load(); } catch (error) { toast(error.message); } };
  const updateUser = async (id, is_suspended) => { try { await api.adminUser(id, is_suspended); load(); } catch (error) { toast(error.message); } };
  if (!data) return <Loading label="관리자 데이터를 불러오는 중" />;
  return (
    <main className="scroll-screen admin-screen">
      <header className="sub-header"><button onClick={() => back('settings')} aria-label="뒤로"><ArrowLeft /></button><div><small>ADMIN CONSOLE</small><h1>관리자 대시보드</h1></div></header>
      <div className="admin-tabs"><button className={tab === 'overview' ? 'active' : ''} onClick={() => setTab('overview')}>개요</button><button className={tab === 'videos' ? 'active' : ''} onClick={() => setTab('videos')}>콘텐츠</button><button className={tab === 'users' ? 'active' : ''} onClick={() => setTab('users')}>사용자</button></div>
      {tab === 'overview' && <><section className="admin-metrics"><div><Users /><strong>{formatCount(data.totals.users)}</strong><span>사용자</span></div><div><Film /><strong>{formatCount(data.totals.videos)}</strong><span>영상</span></div><div><MessageCircle /><strong>{formatCount(data.totals.comments)}</strong><span>댓글</span></div><div><Eye /><strong>{formatCount(data.totals.hidden)}</strong><span>비공개</span></div></section><section className="admin-section"><h2>카테고리 콘텐츠 현황</h2><div className="admin-category-list">{data.categories.map((item) => <div key={item.id}><span>{item.emoji}</span><strong>{item.label}</strong><i /><b>{item.count}</b></div>)}</div></section></>}
      {tab === 'videos' && <section className="admin-section"><h2>최근 콘텐츠</h2><div className="admin-list">{data.videos.map((video) => <article key={video.id}><div><strong>{video.handle}</strong><p>{video.caption}</p><small>{relativeTime(video.created_at)}</small></div><button className={video.visibility === 'public' ? 'admin-public' : 'admin-private'} onClick={() => updateVideo(video.id, video.visibility === 'public' ? 'private' : 'public')}>{video.visibility === 'public' ? '공개' : '비공개'}</button></article>)}</div></section>}
      {tab === 'users' && <section className="admin-section"><h2>최근 가입 사용자</h2><div className="admin-list">{data.users.map((member) => <article key={member.id}><Avatar value={member.avatar} size={36} /><div><strong>{member.display_name} {member.is_admin ? <em>ADMIN</em> : null}</strong><p>{member.email || member.handle}</p></div>{!member.is_admin && <button className={member.is_suspended ? 'admin-private' : 'admin-public'} onClick={() => updateUser(member.id, !member.is_suspended)}>{member.is_suspended ? '정지 해제' : '활성'}</button>}</article>)}</div></section>}
    </main>
  );
}
function AdminPortal({ user, onLogout }) {
  const [notice, setNotice] = useState('');
  const toast = useCallback((message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2600);
  }, []);
  if (!user.is_admin) {
    return <main className="admin-access-denied"><Logo /><Lock size={34} /><h1>관리자 전용 페이지입니다</h1><p>이 계정에는 관리자 권한이 없습니다.</p><a href="/">앱으로 돌아가기</a></main>;
  }
  return (
    <div className="admin-portal">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/"><Logo /></a>
        <div className="admin-sidebar-copy"><small>ADMIN PORTAL</small><strong>콘텐츠 운영 센터</strong><p>사용자와 콘텐츠를 한 곳에서 관리합니다.</p></div>
        <a className="admin-app-link" href="/"><Home size={18} /> 서비스 앱으로</a>
        <button className="admin-logout" onClick={onLogout}><LogOut size={18} /> 로그아웃</button>
      </aside>
      <section className="admin-workspace">
        <header className="admin-portal-header"><div><small>DKBY REELS / ADMIN</small><h1>관리자 대시보드</h1></div><div className="admin-operator"><Avatar value={user.avatar} size={34} /><span><strong>{user.display_name}</strong><small>Administrator</small></span></div></header>
        <AdminDashboard navigate={() => window.location.assign('/')} back={() => window.location.assign('/')} toast={toast} />
      </section>
      <Toast message={notice} />
    </div>
  );
}
function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const isRegister = mode === 'register';

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (isRegister && password !== confirm) return setError('비밀번호가 서로 일치하지 않습니다.');
    setPending(true);
    try {
      const result = isRegister
        ? await api.register({ email, password, display_name: displayName })
        : await api.login({ email, password });
      onAuthenticated(result.user, Boolean(result.created));
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setPending(false);
    }
  };

  return (
    <main className="auth-screen">
      <div className="auth-aurora" aria-hidden="true"><i /><i /><i /></div>
      <section className="auth-card">
        <Logo />
        <div className="auth-copy"><small>WELCOME TO DKBY REELS</small><h1>{isRegister ? '나만의 불빛을\n만들어보세요' : '반가워요,\n다시 만나서 기뻐요'}</h1><p>{isRegister ? '이메일로 계정을 만들고 나만의 K-콘텐츠 피드를 시작하세요.' : '도깨비릴스 계정으로 로그인하세요.'}</p></div>
        <div className="auth-tabs"><button className={!isRegister ? 'active' : ''} onClick={() => { setMode('login'); setError(''); }}>로그인</button><button className={isRegister ? 'active' : ''} onClick={() => { setMode('register'); setError(''); }}>회원가입</button></div>
        <form className="auth-form" onSubmit={submit}>
          {isRegister && <label>이름<div><CircleUserRound size={18} /><input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder="표시할 이름" maxLength={30} /></div></label>}
          <label>이메일<div><Mail size={18} /><input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" autoComplete="email" required /></div></label>
          <label>비밀번호<div><KeyRound size={18} /><input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder={isRegister ? '8자 이상 입력' : '비밀번호'} autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={8} required /></div></label>
          {isRegister && <label>비밀번호 확인<div><Lock size={18} /><input type="password" value={confirm} onChange={(event) => setConfirm(event.target.value)} placeholder="비밀번호를 한 번 더 입력" autoComplete="new-password" minLength={8} required /></div></label>}
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="gradient-button auth-submit" disabled={pending}>{pending ? '처리 중…' : isRegister ? '이메일로 가입하기' : '로그인'}</button>
        </form>
        <div className="auth-divider"><span />또는<span /></div>
        <div className="social-login" aria-label="추후 제공될 소셜 로그인">
          <button disabled title="준비 중"><b className="google-mark">G</b>Google <small>준비 중</small></button>
          <button disabled title="준비 중"><b className="kakao-mark">K</b>카카오톡 <small>준비 중</small></button>
          <button disabled title="준비 중"><b className="facebook-mark">f</b>Facebook <small>준비 중</small></button>
          <button disabled title="준비 중"><b className="naver-mark">N</b>네이버 <small>준비 중</small></button>
        </div>
        <p className="auth-notice">소셜 로그인은 현재 비활성화되어 있으며, 향후 연결될 예정입니다.</p>
      </section>
    </main>
  );
}

export default function App() {
  const isAdminPortal = window.location.pathname.replace(/\/+$/, '') === '/admin';
  const [screen, setScreen] = useState('feed');
  const [screenHistory, setScreenHistory] = useState([]);
  const [user, setUser] = useState(null);
  const [authRequired, setAuthRequired] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [unread, setUnread] = useState(0);
  const [toastMessage, setToastMessage] = useState('');
  const [feedVersion, setFeedVersion] = useState(0);
  const timer = useRef(null);

  const toast = useCallback((message) => {
    setToastMessage(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastMessage(''), 2600);
  }, []);

  useEffect(() => {
    api.me().then(({ user: authenticatedUser }) => {
      setUser(authenticatedUser);
      return api.notifications('unread').then((items) => setUnread(items.length));
    }).catch(() => setUser(null)).finally(() => setAuthLoading(false));
    return () => clearTimeout(timer.current);
  }, []);

  const navigate = useCallback((next) => {
    if (next === screen) return;
    setScreenHistory((items) => [...items, screen]);
    setScreen(next);
    window.scrollTo(0, 0);
  }, [screen]);
  const back = useCallback((fallback = 'feed') => {
    setScreenHistory((items) => {
      const previous = items.at(-1);
      setScreen(previous || fallback);
      return previous ? items.slice(0, -1) : items;
    });
    window.scrollTo(0, 0);
  }, []);
  const requireAuth = useCallback(() => {
    if (user) return false;
    setAuthRequired(true);
    return true;
  }, [user]);
  const onAuthenticated = (authenticatedUser, created) => {
    setUser(authenticatedUser);
    setAuthRequired(false);
    setScreen(created ? 'interests' : 'feed');
    api.notifications('unread').then((items) => setUnread(items.length)).catch(() => setUnread(0));
  };
  const logout = async () => {
    try { await api.logout(); } catch { /* 세션이 이미 만료된 경우에도 화면은 로그아웃 처리한다. */ }
    setUser(null); setUnread(0); setScreen('feed');
  };

  if (authLoading) return <div className="app-shell"><Loading label="로그인 상태를 확인하는 중" /></div>;
  if ((!user && (authRequired || isAdminPortal))) return <div className="app-shell"><AuthScreen onAuthenticated={onAuthenticated} /></div>;
  if (isAdminPortal) return <AdminPortal user={user} onLogout={logout} />;

  const content = {
    feed: <FeedScreen key={feedVersion} navigate={navigate} toast={toast} onRequireAuth={requireAuth} />,
    explore: <ExploreScreen navigate={navigate} toast={toast} />,
    dramas: <DramaScreen toast={toast} />,
    profile: <ProfileScreen navigate={navigate} toast={toast} />,
    upload: <UploadScreen navigate={navigate} toast={toast} onUploaded={() => setFeedVersion((v) => v + 1)} />,
    interests: <InterestsScreen navigate={navigate} back={back} toast={toast} />,
    settings: <SettingsScreen navigate={navigate} back={back} toast={toast} onLogout={logout} isAdmin={Boolean(user?.is_admin)} />,
    live: <LiveScreen navigate={navigate} back={back} onRequireAuth={requireAuth} />,
    admin: <AdminDashboard navigate={navigate} back={back} toast={toast} />
  }[screen];
  const hideNav = ['upload', 'interests', 'settings', 'live', 'admin'].includes(screen);
  const navigateFromNav = (next) => {
    if (!user && ['upload', 'profile'].includes(next)) return requireAuth();
    navigate(next);
  };
  return <div className={`app-shell screen-${screen}`}>{content}{!hideNav && <BottomNav active={screen} unread={unread} onNavigate={navigateFromNav} />}<Toast message={toastMessage} /></div>;
}