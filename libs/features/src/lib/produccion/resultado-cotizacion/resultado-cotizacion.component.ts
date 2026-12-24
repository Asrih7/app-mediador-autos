import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { DsButton, DsHeading, DsNotification } from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
	selector: 'lib-resultado-cotizacion',
	imports: [DsButton, DsHeading, DsNotification, TranslocoDirective],
	templateUrl: './resultado-cotizacion.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: './resultado-cotizacion.component.scss'
})
export class ResultadoCotizacionComponent {
	public readonly titulo = input.required<string>();
	public readonly numeroCotizacion = input.required<number>();
	public readonly mostrarListado = input(false);
	public readonly nuevoPresupuesto = output<void>();
	public readonly irListado = output<void>();
}
