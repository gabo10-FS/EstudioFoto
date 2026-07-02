// vite.config.js
import { defineConfig } from 'vite';

export default defineConfig({
  root: './',        
  base: './',        
  build: {
    outDir: 'www',   
    emptyOutDir: true, 
  },
  server: {
    port: 3000
  }
});
