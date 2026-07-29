// 메인 앱: 화면 라우팅 + 오버레이 + 탭바 통합

function App({ actionVariant, initialScreen = 'feed' }) {
  const [screen, setScreen] = React.useState(initialScreen);
  const [commentsOpen, setCommentsOpen] = React.useState(false);
  const [shareOpen, setShareOpen] = React.useState(false);
  const [currentVideoIdx, setCurrentVideoIdx] = React.useState(0);

  const nav = (to) => {
    if (to === 'upload') {
      setScreen('upload');
    } else {
      setScreen(to);
    }
  };

  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', background: '#000',
    }}>
      {screen === 'feed' && (
        <window.FeedScreen
          actionVariant={actionVariant}
          onOpenComments={() => setCommentsOpen(true)}
          onOpenShare={() => setShareOpen(true)}
          currentVideoIdx={currentVideoIdx}
          setCurrentVideoIdx={setCurrentVideoIdx}
        />
      )}
      {screen === 'explore' && <window.ExploreScreen />}
      {screen === 'notifications' && <window.NotificationsScreen />}
      {screen === 'profile' && <window.ProfileScreen />}
      {screen === 'live' && <window.LiveScreen />}
      {screen === 'onboarding' && <window.OnboardingScreen />}
      {screen === 'settings' && <window.SettingsScreen />}
      {screen === 'upload' && <window.UploadScreen onClose={() => setScreen('feed')} />}

      {/* 탭바 (upload/onboarding 제외) */}
      {!['upload', 'onboarding'].includes(screen) && (
        <window.TabBar active={screen} onNavigate={nav} />
      )}

      {/* 오버레이 */}
      <window.CommentsOverlay
        open={commentsOpen}
        onClose={() => setCommentsOpen(false)}
        video={window.FEED[currentVideoIdx]}
      />
      <window.ShareOverlay
        open={shareOpen}
        onClose={() => setShareOpen(false)}
      />
    </div>
  );
}

window.App = App;
