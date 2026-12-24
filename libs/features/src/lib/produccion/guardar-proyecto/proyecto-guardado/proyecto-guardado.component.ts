import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { DsButton, DsIcon, DsModalService } from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';
import { DescargarPresupuestoModalComponent } from '../descargar-presupuesto-modal/descargar-presupuesto-modal.component';
import { TarjetaConfirmacionComponent } from '../../confirmacion/tarjeta-confirmacion/tarjeta-confirmacion.component';
import { IconDownload } from '@helvetia-design/assets';

@Component({
	selector: 'lib-proyecto-guardado',
	imports: [DatePipe, DsButton, DsIcon, TarjetaConfirmacionComponent, TranslocoDirective],
	templateUrl: './proyecto-guardado.component.html',
	styleUrl: './proyecto-guardado.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProyectoGuardadoComponent {
	private readonly modalService = inject(DsModalService);

	public readonly numeroCotizacion = input.required<number>();
	public readonly cliente = input.required<string>();
	public readonly fechaGuardado = input.required<Date>();
	public readonly inicio = output<void>();
	public readonly irProyectos = output<void>();

	protected readonly iconoDescargar = IconDownload;

	protected async abrirModal(): Promise<void> {
		await this.modalService.create(DescargarPresupuestoModalComponent, undefined, { modalWidth: 420 });
	}
}
