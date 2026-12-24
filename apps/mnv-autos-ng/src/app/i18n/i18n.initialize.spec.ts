import type { DsConfigService } from '@helvetia-design/angular';
import type { DsConfigState } from '@helvetia-design/core';
import type { TranslocoService } from '@jsverse/transloco';
import { Subject } from 'rxjs';
import { initializeI18n } from './i18n.initialize';

// Mock @helvetia-design/core module to capture the onDsConfigChange callback
let dsConfigChangeCallback: ((config: DsConfigState) => void) | null = null;

vi.mock('@helvetia-design/core', () => ({
	onDsConfigChange: vi.fn((callback: (config: DsConfigState) => void) => {
		dsConfigChangeCallback = callback;
	})
}));

describe('initializeI18n', () => {
	let mockTransloco: {
		getActiveLang: ReturnType<typeof vi.fn>;
		getAvailableLangs: ReturnType<typeof vi.fn>;
		setActiveLang: ReturnType<typeof vi.fn>;
		langChanges$: Subject<string>;
	};

	let mockDsConfig: {
		setLanguage: ReturnType<typeof vi.fn>;
		setAllowedLanguages: ReturnType<typeof vi.fn>;
	};

	beforeEach(() => {
		dsConfigChangeCallback = null;

		mockTransloco = {
			getActiveLang: vi.fn().mockReturnValue('es'),
			getAvailableLangs: vi.fn().mockReturnValue(['es', 'en']),
			setActiveLang: vi.fn(),
			langChanges$: new Subject<string>()
		};

		mockDsConfig = {
			setLanguage: vi.fn(),
			setAllowedLanguages: vi.fn()
		};
	});

	afterEach(() => {
		vi.clearAllMocks();
	});

	describe('Initialization', () => {
		it('should set the active Transloco language on Helvetia DS', async () => {
			const init = initializeI18n(mockTransloco as unknown as TranslocoService, mockDsConfig as unknown as DsConfigService);
			await init();

			expect(mockDsConfig.setLanguage).toHaveBeenCalledWith('es');
		});

		it('should set the available Transloco languages on Helvetia DS', async () => {
			const init = initializeI18n(mockTransloco as unknown as TranslocoService, mockDsConfig as unknown as DsConfigService);
			await init();

			expect(mockDsConfig.setAllowedLanguages).toHaveBeenCalledWith(['es', 'en']);
		});

		it('should return a resolved Promise', async () => {
			const init = initializeI18n(mockTransloco as unknown as TranslocoService, mockDsConfig as unknown as DsConfigService);
			await expect(init()).resolves.toBeUndefined();
		});
	});

	describe('Helvetia DS → Transloco sync (onDsConfigChange)', () => {
		it('should change Transloco language when Helvetia DS switches to an available language', async () => {
			mockTransloco.getActiveLang.mockReturnValue('es');
			const init = initializeI18n(mockTransloco as unknown as TranslocoService, mockDsConfig as unknown as DsConfigService);
			await init();

			// Simulate user clicking 'en' in the Helvetia DS footer
			dsConfigChangeCallback?.({ language: 'en' });

			expect(mockTransloco.setActiveLang).toHaveBeenCalledWith('en');
		});

		it('should NOT change Transloco language when Helvetia DS proposes an unavailable language (e.g. "de")', async () => {
			const init = initializeI18n(mockTransloco as unknown as TranslocoService, mockDsConfig as unknown as DsConfigService);
			await init();

			// Simulate Helvetia DS initializing with 'de' (default for CH region)
			dsConfigChangeCallback?.({ language: 'de' });

			expect(mockTransloco.setActiveLang).not.toHaveBeenCalled();
		});

		it('should NOT change language if Transloco already has that language active', async () => {
			mockTransloco.getActiveLang.mockReturnValue('es');
			const init = initializeI18n(mockTransloco as unknown as TranslocoService, mockDsConfig as unknown as DsConfigService);
			await init();

			// Helvetia DS notifies 'es' but it is already active in Transloco
			dsConfigChangeCallback?.({ language: 'es' });

			expect(mockTransloco.setActiveLang).not.toHaveBeenCalled();
		});
	});

	describe('Transloco → Helvetia DS sync (langChanges$)', () => {
		it('should update Helvetia DS language when Transloco changes language', async () => {
			const init = initializeI18n(mockTransloco as unknown as TranslocoService, mockDsConfig as unknown as DsConfigService);
			await init();

			// Simulate Transloco switching to 'en'
			mockTransloco.langChanges$.next('en');

			expect(mockDsConfig.setLanguage).toHaveBeenCalledWith('en');
		});

		it('should sync any available language to Helvetia DS', async () => {
			const init = initializeI18n(mockTransloco as unknown as TranslocoService, mockDsConfig as unknown as DsConfigService);
			await init();

			mockTransloco.langChanges$.next('es');

			expect(mockDsConfig.setLanguage).toHaveBeenCalledWith('es');
		});
	});
});
