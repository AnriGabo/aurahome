import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Vite 8 bundles with Rolldown, so chunking is configured through
    // advancedChunks (manualChunks is a Rollup-only API).
    //
    // Split the big, rarely-changing libraries out of the app chunk: a content
    // edit then no longer forces visitors to re-download React/MUI/Swiper/GSAP,
    // and the browser can fetch them in parallel with the app code.
    rolldownOptions: {
      output: {
        advancedChunks: {
          groups: [
            { name: 'react', test: /node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/ },
            { name: 'mui', test: /node_modules[\\/](@mui|@emotion)[\\/]/ },
            { name: 'swiper', test: /node_modules[\\/]swiper[\\/]/ },
            { name: 'gsap', test: /node_modules[\\/]gsap[\\/]/ },
          ],
        },
      },
    },
  },
})
