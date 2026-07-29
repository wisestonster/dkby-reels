import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // 접두사 없이 .env 전체를 읽는다. 여기서 읽은 값은 설정에만 쓰이고 클라이언트 번들에는 포함되지 않는다.
  const env = loadEnv(mode, process.cwd(), '');
  const allowedHost = env.DEV_ALLOWED_HOST;

  return {
    plugins: [react()],
    server: {
      // 외부에서 접근할 수 있도록 모든 인터페이스에 바인딩한다.
      host: true,
      port: 3010,
      strictPort: true,
      // Vite의 DNS 리바인딩 방어. 도메인으로 접속하려면 .env에 DEV_ALLOWED_HOST를 지정한다.
      allowedHosts: allowedHost ? [allowedHost] : [],
      proxy: {
        '/api': 'http://127.0.0.1:8787',
        '/uploads': 'http://127.0.0.1:8787'
      }
    },
    build: {
      outDir: 'dist'
    }
  };
});
