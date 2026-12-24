import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DsButton, DsHeading, DsIcon, DsStack, DsTab, DsTabPanel, DsTabs, DsTag } from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';
import { HistoricosTablaComponent } from './historicos-tabla/historicos-tabla.component';
import { RecibosTablaComponent } from './recibos-tabla/recibos-tabla.component';
import { SiniestrosTablaComponent } from './siniestros-tabla/siniestros-tabla.component';
import { PolizaComponent } from './poliza/poliza.component';
import { MOCK_DATOS_POLIZA } from './poliza/poliza.mock';
import { CurrencyPipe, registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';

registerLocaleData(localeEs);

export const TAB_POLIZA = 'poliza';
export const TAB_RECIBOS = 'recibos';
export const TAB_SINIESTROS = 'siniestros';
export const TAB_HISTORICOS = 'historicos';

@Component({
	selector: 'lib-informacion-poliza',
	imports: [
		DsHeading,
		DsTab,
		DsTabPanel,
		DsTabs,
		RecibosTablaComponent,
		SiniestrosTablaComponent,
		HistoricosTablaComponent,
		TranslocoDirective,
		DsStack,
		DsButton,
		DsTag,
		DsIcon,
		PolizaComponent,
		RecibosTablaComponent,
		SiniestrosTablaComponent,
		TranslocoDirective,
		CurrencyPipe
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: './informacion-poliza.component.html',
	styleUrl: './informacion-poliza.component.scss'
})
export class InformacionPolizaComponent {
	protected readonly pestanaActiva = signal<string>(TAB_POLIZA);

	protected readonly TAB_POLIZA = TAB_POLIZA;
	protected readonly TAB_RECIBOS = TAB_RECIBOS;
	protected readonly TAB_SINIESTROS = TAB_SINIESTROS;
	protected readonly TAB_HISTORICOS = TAB_HISTORICOS;

	private readonly VALID_TABS = [TAB_POLIZA, TAB_RECIBOS, TAB_SINIESTROS, TAB_HISTORICOS];

	protected readonly detallesPoliza = MOCK_DATOS_POLIZA;

	protected cambiarPestana(event: CustomEvent<{ value: string }>): void {
		const valor = event.detail?.value;
		// dsChange de elementos hijos (p. ej. el buscador al perder el foco) también sube hasta ds-tabs.
		// Solo aceptamos valores de pestaña válidos para no dejar la pantalla sin pestaña activa.
		if (this.VALID_TABS.includes(valor)) {
			this.pestanaActiva.set(valor);
		}
	}
}
