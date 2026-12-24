/// <reference types='vitest' />
import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';

export default defineConfig(() => ({
	root: import.meta.dirname,
	cacheDir: '../../node_modules/.vite/libs/features',
	resolve: { tsconfigPaths: true },
	plugins: [angular()],
	test: {
		name: 'features',
		watch: false,
		globals: true,
		environment: 'jsdom',
		server: {
			deps: {
				// Helvetia (ESM) se pide con require desde @helvetia-design/angular: Vitest debe procesarlo.
				inline: [/[/]@helvetia-design[/]/]
			}
		},
		include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
		setupFiles: ['src/test-setup.ts'],
		reporters: ['default'],
		coverage: {
			reportsDirectory: '../../coverage/libs/features',
			provider: 'v8' as const
		}
	}
}));
