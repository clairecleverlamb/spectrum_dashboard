import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            '@components': path.resolve(__dirname, './src/components'),
            '@pages': path.resolve(__dirname, './src/pages'),
            '@hooks': path.resolve(__dirname, './src/hooks'),
            '@utils': path.resolve(__dirname, './src/utils'),
            '@types': path.resolve(__dirname, './src/types'),
            '@api': path.resolve(__dirname, './src/api'),
            '@store': path.resolve(__dirname, './src/store')
        }
    },
    define: {
        global: 'globalThis',
        'process.env': {}
    },
    server: {
        port: 5173
    },
    build: {
        outDir: 'dist',
        sourcemap: true,
        rollupOptions: {
            output: {
                manualChunks: {
                    vendor: ['react', 'react-dom'],
                    spectrum: ['@adobe/react-spectrum'],
                    utils: ['date-fns', 'lodash']
                }
            }
        }
    },
    optimizeDeps: {
        include: [
            'react',
            'react-dom',
            '@adobe/react-spectrum',
            'date-fns',
            'lodash'
        ]
    }
}); 