// vite.config.prod.pusan.ts
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js';
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';

export default defineConfig(() => {
  const env = { ...loadEnv('prod', process.cwd(), '') };

  return {
    plugins: [
      react(),
      cssInjectedByJsPlugin(), // ★ 추가: CSS를 UMD JS가 실행 시 주입
      vanillaExtractPlugin(),
    ],
    define: {
      'process.env.NODE_ENV': '"production"',
      'process.env': JSON.stringify(env),
    },
    build: {
      lib: {
        entry: path.resolve(__dirname, 'src/index.ts'),
        name: 'ubion-courseware',
        formats: ['umd'],
        fileName: (format) => `ubion-courseware.${format}-prod.js`,
      },
      cssCodeSplit: false, // 유지해도 되고 true여도 플러그인이 주입해줍니다
      rollupOptions: {
        external: ['react', 'react-dom'],
        output: {
          globals: { react: 'React', 'react-dom': 'ReactDOM' },
          // CSS가 JS로 주입되므로 파일명 변경 로직은 사실상 의미 없어집니다
        },
      },
      exclude: ['src/patterns/**'],
    },
    resolve: {
      alias: { '@': path.resolve(__dirname, './src') },
    },
  };
});
