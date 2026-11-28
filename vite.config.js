import { defineConfig } from 'vite';
export default defineConfig({ base: process.env.GITHUB_ACTIONS ? '/dimension-x/' : './', build:{target:'es2022',sourcemap:false,rollupOptions:{output:{manualChunks:{three:['three']}}}}, server:{host:'0.0.0.0'} });
