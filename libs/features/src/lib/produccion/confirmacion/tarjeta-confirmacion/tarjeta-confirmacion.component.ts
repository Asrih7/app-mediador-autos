import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { DsCard, DsCardContent, DsHeading, DsIcon, DsNotification } from '@helvetia-design/angular';
import { IconCheck } from '@helvetia-design/assets';

@Component({
	selector: 'lib-tarjeta-confirmacion',
	imports: [DsCard, DsCardContent, DsHeading, DsIcon, DsNotification],
	templateUrl: './tarjeta-confirmacion.component.html',
	styleUrl: './tarjeta-confirmacion.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class TarjetaConfirmacionComponent {
	public readonly titulo = input.required<string>();
	public readonly referenciaLabel = input.required<string>();
	public readonly referencia = input.required<string | number>();
	protected readonly iconoCheck = IconCheck;
}
