/// <reference types='vitest' />
import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';
import { fileURLToPath } from 'node:url';

export default defineConfig(() => ({
	root: fileURLToPath(new URL('.', import.meta.url)),
	cacheDir: '../../node_modules/.vite/apps/mnv-autos-ng',
	resolve: { tsconfigPaths: true },
	plugins: [angular()],

	test: {
		name: 'mnv-autos-ng',
		watch: false,
		globals: true,
		environment: 'jsdom',
		include: ['{src,tests}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
		setupFiles: ['src/test-setup.ts'],
		server: {
			deps: {
				inline: [/[/]@helvetia-design[/]/]
			}
		},
		reporters: ['default'],

		coverage: {
			provider: 'v8',
			reportsDirectory: '../../coverage/apps/mnv-autos-ng',
			reporter: ['text', 'lcov', 'json'], // text: muestra tabla en terminal, lcov: para Sonar
			lines: 1,
			functions: 1,
			branches: 1
		}
	}
}));
