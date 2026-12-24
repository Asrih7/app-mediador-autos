import { EnvironmentProviders, importProvidersFrom, Provider } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TranslocoTestingModule, TranslocoTestingOptions } from '@jsverse/transloco';
import { provideDesignSystem } from '@helvetia-design/angular';
import { API_CONFIG_TOKEN } from '@mnv-autos/shared';

const translocoOptions: TranslocoTestingOptions = {
	langs: { es: {}, en: {} },
	translocoConfig: { defaultLang: 'es' },
	preloadLangs: true
};

/**
 * Proveedores mínimos para montar componentes que usan HTTP y Transloco en tests.
 * Úsalos en el `providers` del TestBed.
 */
export function proveedoresDePrueba(): Array<Provider | EnvironmentProviders> {
	return [
		provideHttpClient(),
		provideHttpClientTesting(),
		importProvidersFrom(TranslocoTestingModule.forRoot(translocoOptions)),
		{
			provide: API_CONFIG_TOKEN,
			useValue: {
				apiPaths: { login: '/mnv-seguridad-sb/auth/login', autos: '/mnv-bff-autos-sb' },
				technicalCredentials: { usuario: 'test', password: 'test' }
			}
		},
		provideDesignSystem()
	];
}
