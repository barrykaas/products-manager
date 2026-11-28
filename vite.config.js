import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import eslint from 'vite-plugin-eslint';


// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), eslint()],
    resolve: {
        alias: {
            'src': '/src'
        }
    },
    server: {
        // Same path layout as production (balans.kaasklup.nl/api/...):
        // forward /api/v2 and /api/media to the local Django runserver.
        proxy: {
            '/api': {
                target: 'http://127.0.0.1:8000',
            },
        }
    }
})
