import { defineConfig } from 'vite';
import { cpSync } from 'node:fs';

// Keep the original Phase 2 assets in place; copy them only when building.
export default defineConfig({
    publicDir: false,
    esbuild: { jsx: 'automatic' },
    plugins: [{
        name: 'copy-phase2-assets',
        apply: 'build',
        closeBundle() {
            const files = [
                'images', 'output_1.css', 'output_2.css', 'output_3.css',
                'phase2_extra.css', 'light_1.css', 'light_2.css',
                'light_3.css', 'react.css'
            ];
            files.forEach(file => cpSync(file, `dist/${file}`, { recursive: true }));
        }
    }]
});
