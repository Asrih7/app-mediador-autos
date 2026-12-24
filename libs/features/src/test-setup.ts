import '@angular/compiler';
import '@analogjs/vitest-angular/setup-snapshots';
import { setupTestBed } from '@analogjs/vitest-angular/setup-testbed';

Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
	value: () =>
		new Proxy({} as Record<string, unknown>, {
			get: (target, prop: string) => (prop in target ? target[prop] : () => ({ data: [], width: 0 })),
			set: (target, prop: string, value) => ((target[prop] = value), true)
		}),
	writable: true
});

// jsdom no implementa scrollIntoView (lo usa ScrollOnRenderDirective)
Element.prototype.scrollIntoView = vi.fn();

setupTestBed();

// jsdom no implementa scrollIntoView (lo usa ScrollOnRenderDirective)
Element.prototype.scrollIntoView = vi.fn();

setupTestBed();
