import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { visualizer } from 'rollup-plugin-visualizer'

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    // Bundle analyzer (only when ANALYZE=true)
    mode === 'analyze' && visualizer({
      filename: 'dist/stats.html',
      open: true,
      gzipSize: true,
      brotliSize: true,
    })
  ].filter(Boolean),
  
  // Build optimizations
  build: {
    target: 'es2015',
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunks
          'react-vendor': ['react', 'react-dom'],
          'router-vendor': ['react-router-dom'],
          'firebase-vendor': ['firebase/app', 'firebase/firestore', 'firebase/auth'],
          
          // Component chunks
          'ui-components': [
            './src/components/PremiumButton.jsx',
            './src/components/PremiumCard.jsx',
            './src/components/PremiumInput.jsx',
            './src/components/PremiumModal.jsx',
            './src/components/PremiumBadge.jsx',
            './src/components/PremiumTable.jsx',
            './src/components/PremiumToast.jsx',
            './src/components/PremiumProgress.jsx',
            './src/components/PremiumSkeleton.jsx',
            './src/components/PremiumDropdown.jsx'
          ]
        }
      }
    },
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  
  // Development optimizations
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'firebase/app',
      'firebase/firestore',
      'firebase/auth'
    ]
  },
  
  // Server configuration
  server: {
    hmr: {
      overlay: false
    }
  }
}))
