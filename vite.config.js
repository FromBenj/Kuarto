import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    root: 'frontend',
    publicDir: resolve(__dirname, 'public'),
    build: {
        rollupOptions: {
            input: 'frontend/main.js',
        },
        outDir: '../dist',
        emptyOutDir: true,
    },
    resolve: {
        alias: {
            '@': resolve(__dirname, 'frontend/js'),
        },
    },
    server: {
        port: 5173,
        open: false,
    },
});
