// vite.config.js
export default defineConfig({
  plugins: [react()],
  base: './',  // Relative paths
  build: {
    outDir: 'dist'
  }
})
