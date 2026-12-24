import { ChangeDetectionStrategy, Component, inject, signal, viewChild, effect } from '@angular/core';
import { Router } from '@angular/router';
import {
	DsButton,
	DsHeading,
	DsIcon,
	DsInput,
	DsItem,
	DsList,
	DsPagination,
	DsPopup,
	DsSpinner,
	DsTag
} from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';

import { EstadoProyecto, ProductoProyecto, ProyectoGuardado, RecuperacionProyectoStore } from '@mnv-autos/data';
import { ColumnaOrdenable, ProyectosListadoUiState } from './proyectos-listado-ui.state';
import {
	BrandIconCarPurple,
	BrandIconMotorbikePurple,
	IconDownload,
	IconMenuDots,
	IconSearch,
	IconTrash
} from '@helvetia-design/assets';

export const COLORES_ESTADO: Readonly<
	Record<EstadoProyecto, 'yellow-light' | 'green-light' | 'red-light' | undefined>
> = {
	simulacion: 'yellow-light',
	incompleto: 'yellow-light',
	guardado: 'yellow-light',
	completo: 'green-light',
	derogacion_solicitada: undefined,
	derogacion_aceptada: 'green-light',
	derogacion_rechazada: 'red-light'
};

const FORMATO_PRIMA = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

@Component({
	selector: 'lib-recuperar-proyectos',
	imports: [
		DsButton,
		DsHeading,
		DsIcon,
		DsInput,
		DsItem,
		DsList,
		DsPagination,
		DsPopup,
		DsSpinner,
		DsTag,
		TranslocoDirective
	],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: './recuperar-proyectos.component.html',
	styleUrl: './recuperar-proyectos.component.scss'
})
export class RecuperarProyectosComponent {
	private readonly router = inject(Router);
	protected readonly recuperacionStore = inject(RecuperacionProyectoStore);

	private readonly menuAcciones = viewChild<DsPopup>('menuAcciones');
	private readonly proyectoAccionesSignal = signal<ProyectoGuardado | null>(null);

	protected readonly listado = new ProyectosListadoUiState();

	protected readonly isLoadingProject = this.recuperacionStore.isLoading;
	protected readonly proyectoAcciones = this.proyectoAccionesSignal.asReadonly();
	protected readonly columnas: readonly ColumnaOrdenable[] = [
		'numero',
		'producto',
		'documento',
		'nombre',
		'estado',
		'prima',
		'fecha'
	];

	protected readonly iconosProducto: Readonly<Record<ProductoProyecto, string>> = {
		auto: BrandIconCarPurple,
		moto: BrandIconMotorbikePurple
	};
	protected readonly iconoBuscar = IconSearch;
	protected readonly iconoMenu = IconMenuDots;
	protected readonly iconoEliminar = IconTrash;
	protected readonly iconoDescargar = IconDownload;
	protected readonly coloresEstado = COLORES_ESTADO;

	constructor() {
		this.recuperacionStore.cargarListadoProyectos(undefined, true);

		effect(() => {
			const coreDataArray = this.recuperacionStore.proyectosList();
			this.listado.actualizarDatosBase(coreDataArray);
		});
	}

	protected ejecutarRecuperacionDirecta(proyecto: ProyectoGuardado): void {
		if (!proyecto || !proyecto.numero) return;

		this.recuperacionStore.recuperarProyecto(proyecto).subscribe({
			next: (target) => void this.router.navigate([target.route]),
			error: (err) => console.error('Recovery tracking breakdown:', err)
		});
	}

	protected seleccionarProyecto(proyecto: ProyectoGuardado): void {
		this.proyectoAccionesSignal.set(proyecto);
	}

	protected cerrarMenuAcciones(): void {
		void this.menuAcciones()?.dismiss();
	}

	protected onBuscar(event: CustomEvent<string | null | undefined>): void {
		this.listado.buscar(event.detail ?? '');
	}

	protected onCambiarPagina(event: CustomEvent<number>): void {
		this.listado.cambiarPagina(event.detail);
	}

	protected formatearPrima(prima: number | null): string {
		return prima === null ? '—' : FORMATO_PRIMA.format(prima);
	}

	protected formatearFecha(fecha: string): string {
		const [anio, mes, dia] = fecha.split('-');
		return `${dia}/${mes}/${anio}`;
	}
}
