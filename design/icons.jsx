// 앱 전반 아이콘 세트 (경량 SVG)
// 24x24 기본, stroke=2, currentColor

const IconBase = ({ size = 24, children, fill = 'none', stroke = 'currentColor', strokeWidth = 2, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
       strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {children}
  </svg>
);

const IHome = (p) => <IconBase {...p}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></IconBase>;
const IHomeFill = (p) => <IconBase fill="currentColor" stroke="none" {...p}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></IconBase>;
const ISearch = (p) => <IconBase {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></IconBase>;
const IPlus = (p) => <IconBase {...p}><path d="M12 5v14M5 12h14"/></IconBase>;
const IBell = (p) => <IconBase {...p}><path d="M6 8a6 6 0 0 1 12 0c0 6 3 8 3 8H3s3-2 3-8"/><path d="M10 21a2 2 0 0 0 4 0"/></IconBase>;
const IUser = (p) => <IconBase {...p}><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></IconBase>;

const IHeart = (p) => <IconBase {...p}><path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.6z"/></IconBase>;
const IHeartFill = (p) => <IconBase fill="currentColor" stroke="none" {...p}><path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 22l7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.6z"/></IconBase>;
const IComment = (p) => <IconBase {...p}><path d="M21 15a3 3 0 0 1-3 3H8l-5 4V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3z"/></IconBase>;
const IShare = (p) => <IconBase {...p}><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><path d="m16 6-4-4-4 4"/><path d="M12 2v14"/></IconBase>;
const IBookmark = (p) => <IconBase {...p}><path d="M5 3h14v18l-7-4-7 4z"/></IconBase>;
const IBookmarkFill = (p) => <IconBase fill="currentColor" stroke="none" {...p}><path d="M5 3h14v18l-7-4-7 4z"/></IconBase>;
const IMore = (p) => <IconBase {...p}><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></IconBase>;
const IMoreV = (p) => <IconBase {...p}><circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/></IconBase>;

const IMusic = (p) => <IconBase {...p}><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></IconBase>;
const ILive = (p) => <IconBase {...p}><rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/></IconBase>;
const IPlay = (p) => <IconBase fill="currentColor" stroke="none" {...p}><path d="M6 4v16l14-8z"/></IconBase>;
const IPause = (p) => <IconBase fill="currentColor" stroke="none" {...p}><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></IconBase>;
const IVolume = (p) => <IconBase {...p}><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15 9a4 4 0 0 1 0 6"/><path d="M18 6a8 8 0 0 1 0 12"/></IconBase>;
const IMute = (p) => <IconBase {...p}><path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6M16 9l6 6"/></IconBase>;

const IChevronLeft = (p) => <IconBase {...p}><path d="m15 18-6-6 6-6"/></IconBase>;
const IChevronRight = (p) => <IconBase {...p}><path d="m9 18 6-6-6-6"/></IconBase>;
const IChevronDown = (p) => <IconBase {...p}><path d="m6 9 6 6 6-6"/></IconBase>;
const IX = (p) => <IconBase {...p}><path d="M6 6l12 12M18 6 6 18"/></IconBase>;
const ICheck = (p) => <IconBase {...p}><path d="M20 6 9 17l-5-5"/></IconBase>;
const ISend = (p) => <IconBase {...p}><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></IconBase>;

const IFlash = (p) => <IconBase {...p}><path d="M13 2 3 14h9l-1 8 10-12h-9z"/></IconBase>;
const ICamera = (p) => <IconBase {...p}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></IconBase>;
const IFlip = (p) => <IconBase {...p}><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></IconBase>;
const ITimer = (p) => <IconBase {...p}><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/></IconBase>;
const ISpeed = (p) => <IconBase {...p}><path d="M12 2v4M5 5l3 3M2 12h4M5 19l3-3"/><path d="M12 12 20 8"/></IconBase>;
const IEffects = (p) => <IconBase {...p}><path d="M5 3v4M3 5h4M6 17v4M4 19h4M13 3l2.5 5 5 .5-3.5 3.5.5 5-4.5-2.5-4.5 2.5.5-5L5 9l5-.5z"/></IconBase>;
const IGrid = (p) => <IconBase {...p}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></IconBase>;
const IFilm = (p) => <IconBase {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 8h4M3 16h4M17 8h4M17 16h4M7 12h10"/></IconBase>;

const IFire = (p) => <IconBase {...p}><path d="M12 2s5 4 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4-.5 2 .5 3 1.5 3 0-3 1.5-5 1.5-9z"/></IconBase>;
const IStar = (p) => <IconBase {...p}><path d="m12 3 2.9 6 6.6 1-4.8 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.5 10 9 9z"/></IconBase>;
const IGift = (p) => <IconBase {...p}><rect x="3" y="8" width="18" height="4"/><path d="M12 8v13M20 12v9H4v-9M7.5 8a2.5 2.5 0 1 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 1 1 0 5"/></IconBase>;
const ICrown = (p) => <IconBase {...p}><path d="m3 8 4 4 5-7 5 7 4-4v10H3z"/></IconBase>;
const IGlobe = (p) => <IconBase {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></IconBase>;
const ILock = (p) => <IconBase {...p}><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></IconBase>;
const ISparkle = (p) => <IconBase {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></IconBase>;
const IMoon = (p) => <IconBase {...p}><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></IconBase>;
const IEye = (p) => <IconBase {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></IconBase>;
const IDownload = (p) => <IconBase {...p}><path d="M12 3v13M6 12l6 6 6-6M4 21h16"/></IconBase>;
const ILink = (p) => <IconBase {...p}><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></IconBase>;
const IFlag = (p) => <IconBase {...p}><path d="M4 22V4h14l-2 5 2 5H4"/></IconBase>;
const IChat = (p) => <IconBase {...p}><path d="M8 12h.01M12 12h.01M16 12h.01M21 12a8 8 0 0 1-11 7.4L3 21l1.6-6A8 8 0 1 1 21 12z"/></IconBase>;

Object.assign(window, {
  IHome, IHomeFill, ISearch, IPlus, IBell, IUser,
  IHeart, IHeartFill, IComment, IShare, IBookmark, IBookmarkFill,
  IMore, IMoreV, IMusic, ILive, IPlay, IPause, IVolume, IMute,
  IChevronLeft, IChevronRight, IChevronDown, IX, ICheck, ISend,
  IFlash, ICamera, IFlip, ITimer, ISpeed, IEffects, IGrid, IFilm,
  IFire, IStar, IGift, ICrown, IGlobe, ILock, ISparkle, IMoon,
  IEye, IDownload, ILink, IFlag, IChat,
});
