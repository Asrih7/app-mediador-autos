import {
	provideAppInitializer,
	inject,
	ApplicationConfig,
	provideBrowserGlobalErrorListeners,
	provideZonelessChangeDetection
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors, withXhr } from '@angular/common/http';
import { appRoutes } from './app.routes';
import { environment } from '../environments/environment';
import { provideStoreConfigOnEnvironment } from '@archit-lib-helvetiang/core/ocp-config';
import { HeOCPSSOProvider } from '@archit-lib-helvetiang/core/ocp-sso';
import { DsConfigService, provideDesignSystem } from '@helvetia-design/angular';
import { provideTransloco, TranslocoService } from '@jsverse/transloco';
import { TranslocoHttpLoader } from './i18n/transloco-loader';
import { initializeI18n } from './i18n/i18n.initialize';
import { API_CONFIG_TOKEN } from '@mnv-autos/shared';
import { authInterceptor, initializeAuthentication } from '@mnv-autos/core';

export const appConfig: ApplicationConfig = {
	providers: [
		provideZonelessChangeDetection(),
		provideBrowserGlobalErrorListeners(),
		provideRouter(appRoutes),
		provideHttpClient(withXhr(), withInterceptors([authInterceptor])),
		HeOCPSSOProvider(),
		provideStoreConfigOnEnvironment(environment),
		provideDesignSystem({
			defaults: {
				region: 'CH',
				language: 'en'
			}
		}),
		provideTransloco({
			config: {
				availableLangs: ['es', 'en'],
				defaultLang: 'es',
				reRenderOnLangChange: true,
				prodMode: false
			},
			loader: TranslocoHttpLoader
		}),
		provideAppInitializer(() => initializeI18n(inject(TranslocoService), inject(DsConfigService))()),
		provideAppInitializer(() => initializeAuthentication()),
		{
			provide: API_CONFIG_TOKEN,
			useValue: environment
		}
	]
};
