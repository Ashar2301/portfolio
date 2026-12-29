import { defineConfig } from 'vite'

export default defineConfig({
    root: 'src',
    publicDir: '../static',
    server: {
        host: true,
        port: 8080,
        open: true
    },
    build: {
        outDir: '../dist',
        emptyOutDir: true,
        sourcemap: true
    }
})