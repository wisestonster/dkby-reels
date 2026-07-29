// 페이크 콘텐츠 데이터 - K-콘텐츠 특화
// 크리에이터, 비디오, 댓글, 알림

const CREATORS = [
  { id: 'dokkaebi_official', name: '도깨비공식', handle: '@dokkaebi_official', avatar: '🔮', color: '#FF3EA5', verified: true, followers: '2.4M' },
  { id: 'seoul_night', name: '서울의밤', handle: '@seoul_night', avatar: '🌃', color: '#3E7BFF', verified: true, followers: '892K' },
  { id: 'kpop_dance', name: '케이팝댄스', handle: '@kpop_dance', avatar: '💃', color: '#B83EFF', verified: true, followers: '5.1M' },
  { id: 'mukbang_queen', name: '먹방여왕', handle: '@mukbang_queen', avatar: '🍜', color: '#FFC93E', verified: false, followers: '412K' },
  { id: 'hanbok_daily', name: '한복데일리', handle: '@hanbok_daily', avatar: '🏮', color: '#FF3EA5', verified: true, followers: '203K' },
  { id: 'busan_beach', name: '부산바다', handle: '@busan_beach', avatar: '🌊', color: '#00E5FF', verified: false, followers: '78K' },
  { id: 'lofi_beats', name: '로파이비츠', handle: '@lofi_beats', avatar: '🎧', color: '#3EFF9A', verified: true, followers: '1.2M' },
  { id: 'trot_king', name: '트로트킹', handle: '@trot_king', avatar: '🎤', color: '#FFC93E', verified: true, followers: '634K' },
];

const FEED = [
  {
    id: 'v1',
    creator: 'dokkaebi_official',
    caption: '도깨비불이 서울 하늘에 나타났다 🔮✨ #도깨비릴스 #K민속',
    sound: '도깨비릴스 오리지널 - 밤의 서울',
    likes: '284.2K', comments: '3,421', shares: '18.9K', saves: '9,203', views: '2.1M',
    tags: ['도깨비릴스', 'K민속', '오리지널'],
    // 배경 gradient (썸네일 대체)
    bg: 'radial-gradient(ellipse at 30% 20%, #FF3EA5 0%, transparent 55%), radial-gradient(ellipse at 70% 70%, #B83EFF 0%, transparent 55%), linear-gradient(180deg, #1A0B2E 0%, #0A0612 100%)',
    duration: '00:47',
    posted: '2시간 전',
  },
  {
    id: 'v2',
    creator: 'kpop_dance',
    caption: '뉴진스 신곡 커버 안무 🕺 완벽 카피 도전! Full ver ↓',
    sound: '♫ NewJeans - Supernatural',
    likes: '892.1K', comments: '12.4K', shares: '124K', saves: '45.2K', views: '8.9M',
    tags: ['뉴진스', 'dancecover', 'kpop'],
    bg: 'linear-gradient(135deg, #FF6B9D 0%, #FFC93E 50%, #3E7BFF 100%)',
    duration: '00:58',
    posted: '5시간 전',
  },
  {
    id: 'v3',
    creator: 'mukbang_queen',
    caption: '떡볶이 3인분 챌린지 성공 🌶️🔥 매운맛 지옥',
    sound: '먹방여왕 오리지널',
    likes: '43.7K', comments: '891', shares: '2,102', saves: '5,411', views: '312K',
    tags: ['먹방', '떡볶이', '챌린지'],
    bg: 'radial-gradient(circle at 50% 40%, #FF6B35 0%, #C1272D 60%, #1A0612 100%)',
    duration: '01:12',
    posted: '1일 전',
  },
];

const COMMENTS = [
  { id: 'c1', user: 'seoul_night', avatar: '🌃', text: '와 이 조명 진짜 도깨비같아요 🔮', time: '32분 전', likes: 1204, verified: true, pinned: true },
  { id: 'c2', user: 'lofi_beats', avatar: '🎧', text: '배경음 뭐에요?? 너무 좋음', time: '1시간 전', likes: 892, verified: true },
  { id: 'c3', user: 'busan_beach', avatar: '🌊', text: '부산에서도 촬영 와주세요 🙏', time: '1시간 전', likes: 421 },
  { id: 'c4', user: 'hanbok_daily', avatar: '🏮', text: '한복이랑 콜라보 어떠세요! 💌', time: '2시간 전', likes: 302, verified: true },
  { id: 'c5', user: 'trot_king', avatar: '🎤', text: '형님 이번 것도 대박 🔥🔥', time: '2시간 전', likes: 189, verified: true },
  { id: 'c6', user: 'mukbang_queen', avatar: '🍜', text: '이거보고 야식 시켰어요 ㅋㅋㅋ', time: '3시간 전', likes: 156 },
];

const NOTIFICATIONS = [
  { id: 'n1', type: 'like', user: 'kpop_dance', avatar: '💃', text: '님이 회원님 영상을 좋아합니다', time: '3분 전', preview: true, isNew: true },
  { id: 'n2', type: 'follow', user: 'seoul_night', avatar: '🌃', text: '님이 회원님을 팔로우하기 시작했습니다', time: '18분 전', isNew: true },
  { id: 'n3', type: 'comment', user: 'lofi_beats', avatar: '🎧', text: '"배경음 뭐에요?? 너무 좋음"', time: '1시간 전', preview: true, isNew: true },
  { id: 'n4', type: 'mention', user: 'hanbok_daily', avatar: '🏮', text: '님이 댓글에서 회원님을 언급했습니다', time: '2시간 전' },
  { id: 'n5', type: 'live', user: 'trot_king', avatar: '🎤', text: '님이 라이브 방송을 시작했습니다', time: '2시간 전' },
  { id: 'n6', type: 'like', user: 'busan_beach', avatar: '🌊', text: '외 6명이 회원님 댓글을 좋아합니다', time: '어제', preview: true },
  { id: 'n7', type: 'gift', user: 'mukbang_queen', avatar: '🍜', text: '님이 도깨비별 12개를 선물했습니다 ✨', time: '어제' },
];

const TRENDING = [
  { tag: '뉴진스커버', views: '482M', trending: true, rank: 1 },
  { tag: '도깨비챌린지', views: '128M', trending: true, rank: 2 },
  { tag: '먹방', views: '892M', rank: 3 },
  { tag: '트로트리믹스', views: '64M', trending: true, rank: 4 },
  { tag: '한강라멘', views: '41M', rank: 5 },
  { tag: 'K뷰티루틴', views: '203M', rank: 6 },
];

const LIVE_ROOMS = [
  { id: 'l1', host: 'trot_king', avatar: '🎤', title: '트로트 신곡 라이브 🎵', viewers: '12.4K', category: '음악', gradient: 'linear-gradient(135deg, #FFC93E, #FF3EA5)' },
  { id: 'l2', host: 'kpop_dance', avatar: '💃', title: '팬미팅 실시간', viewers: '48.9K', category: '엔터', gradient: 'linear-gradient(135deg, #B83EFF, #3E7BFF)' },
  { id: 'l3', host: 'mukbang_queen', avatar: '🍜', title: '심야 라멘 먹방', viewers: '3.2K', category: '푸드', gradient: 'linear-gradient(135deg, #FF6B35, #C1272D)' },
  { id: 'l4', host: 'seoul_night', avatar: '🌃', title: '서울 야경 산책', viewers: '921', category: '여행', gradient: 'linear-gradient(135deg, #3E7BFF, #B83EFF)' },
];

Object.assign(window, { CREATORS, FEED, COMMENTS, NOTIFICATIONS, TRENDING, LIVE_ROOMS });
