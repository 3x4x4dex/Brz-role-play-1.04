
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: './index.html',
      },
      external: [
        'react',
        'react-dom',
        'recharts',
        '@google/genai',
        'lucide-react',
        '@supabase/supabase-js'
      ],
      output: {
        format: 'esm',
        entryFileNames: `assets/[name].js`,
        chunkFileNames: `assets/[name].js`,
        assetFileNames: `assets/[name].[ext]`
      }
    },
    target: 'esnext'
  },
  server: {
    port: 3000,
    host: true
  }
});
