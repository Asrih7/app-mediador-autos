import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DsButton, DsCard, DsCardContent, DsHeading, DsIcon, DsNotification, DsTag } from '@helvetia-design/angular';
import { IconCheck, IconDocument } from '@helvetia-design/assets';
import { TranslocoDirective } from '@jsverse/transloco';
import { EstadoSuplemento, SUPLEMENTOS_MOCK, TAREAS_PENDIENTES_MOCK } from './tarea-contratacion.mock';

@Component({
	selector: 'lib-tarea-contratacion',
	imports: [DsButton, DsCard, DsCardContent, DsHeading, DsIcon, DsNotification, DsTag, TranslocoDirective],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: './tarea-contratacion.component.html',
	styleUrl: './tarea-contratacion.component.scss'
})
export class TareaContratacionComponent {
	protected readonly suplementos = SUPLEMENTOS_MOCK;
	protected readonly tareasPendientes = TAREAS_PENDIENTES_MOCK;
	protected readonly iconoCheck = IconCheck;
	protected readonly iconoDocumento = IconDocument;

	protected readonly coloresEstado: Readonly<Record<EstadoSuplemento, 'yellow-light' | 'green-light' | 'red-light'>> = {
		pendiente_peritaje: 'yellow-light',
		registrado: 'green-light',
		rechazado: 'red-light'
	};
}
