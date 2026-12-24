import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { DsButton, DsIcon, DsInput, DsItem, DsList, DsPagination, DsPopup, DsTag } from '@helvetia-design/angular';
import { IconDocument, IconDownload, IconMenuDots, IconSearch } from '@helvetia-design/assets';
import { TranslocoDirective } from '@jsverse/transloco';
import { EstadoRecibo, Recibo, RECIBOS_MOCK } from './recibos.mock';

const FORMATO_IMPORTE = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' });

export const FILAS_POR_PAGINA = 15;

/** Columnas ordenables; el valor coincide con la clave de traducción `columnas.<valor>`. */
export type ColumnaRecibo = 'numero' | 'importe' | 'estado' | 'fecha_efecto' | 'fecha_vencimiento' | 'forma_cobro';

export type DireccionOrden = 'asc' | 'desc';

const COLUMNAS: readonly ColumnaRecibo[] = [
	'numero',
	'importe',
	'estado',
	'fecha_efecto',
	'fecha_vencimiento',
	'forma_cobro'
];

/** Minúsculas y sin tildes, para que "Cobrado" y "cobrado" coincidan. */
const normalizar = (texto: string): string =>
	texto
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.trim();

/** Convierte dd/mm/yyyy en yyyymmdd para que las fechas se ordenen cronológicamente. */
const claveFecha = (fecha: string): string => fecha.split('/').reverse().join('');

const valorOrden = (recibo: Recibo, columna: ColumnaRecibo): string | number => {
	switch (columna) {
		case 'numero':
			return recibo.numero;
		case 'importe':
			return recibo.importe;
		case 'estado':
			return recibo.estado;
		case 'fecha_efecto':
			return claveFecha(recibo.fechaEfecto);
		case 'fecha_vencimiento':
			return claveFecha(recibo.fechaVencimiento);
		case 'forma_cobro':
			return recibo.formaCobro;
	}
};

const compararValores = (a: string | number, b: string | number): number =>
	typeof a === 'number' && typeof b === 'number'
		? a - b
		: String(a).localeCompare(String(b), 'es', { numeric: true });

@Component({
	selector: 'lib-recibos-tabla',
	imports: [DsButton, DsIcon, DsInput, DsItem, DsList, DsPagination, DsPopup, DsTag, TranslocoDirective],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: './recibos-tabla.component.html',
	styleUrl: './recibos-tabla.component.scss'
})
export class RecibosTablaComponent {
	protected readonly columnas = COLUMNAS;

	protected readonly busqueda = signal('');
	protected readonly columnaOrden = signal<ColumnaRecibo | null>(null);
	protected readonly direccionOrden = signal<DireccionOrden>('asc');

	protected readonly recibosFiltrados = computed<readonly Recibo[]>(() => {
		const termino = normalizar(this.busqueda());
		if (!termino) {
			return RECIBOS_MOCK;
		}
		return RECIBOS_MOCK.filter((recibo) => this.coincide(recibo, termino));
	});

	protected readonly recibosVisibles = computed<readonly Recibo[]>(() => {
		const columna = this.columnaOrden();
		const base = this.recibosFiltrados();
		if (!columna) {
			return base;
		}
		const factor = this.direccionOrden() === 'asc' ? 1 : -1;
		return [...base].sort(
			(a, b) => compararValores(valorOrden(a, columna), valorOrden(b, columna)) * factor
		);
	});

	protected readonly pagina = signal(1);

		protected readonly totalResultados = computed(() => this.recibosVisibles().length);

		protected readonly totalPaginas = computed(() => Math.ceil(this.totalResultados() / FILAS_POR_PAGINA));

		protected readonly recibosPagina = computed<readonly Recibo[]>(() => {
			const inicio = (this.pagina() - 1) * FILAS_POR_PAGINA;
			return this.recibosVisibles().slice(inicio, inicio + FILAS_POR_PAGINA);
		});

		protected readonly coloresEstado: Readonly<Record<EstadoRecibo, 'yellow-light' | 'green-light' | 'red-light'>> = {
		pendiente: 'yellow-light',
		cobrado: 'green-light',
		anulado: 'red-light'
	};

	protected readonly iconoBuscar = IconSearch;
	protected readonly iconoMenu = IconMenuDots;
	protected readonly iconoConsulta = IconDocument;
	protected readonly iconoDescarga = IconDownload;

	protected onBuscar(event: CustomEvent<string | null | undefined>): void {
		this.busqueda.set(event.detail ?? '');
		this.pagina.set(1);
	}

	/** Mismo comportamiento que Recuperar proyectos: primer clic asc, segundo desc, cambiar de columna empieza en asc. */
	protected ordenar(columna: ColumnaRecibo): void {
		this.direccionOrden.set(this.columnaOrden() === columna && this.direccionOrden() === 'asc' ? 'desc' : 'asc');
		this.columnaOrden.set(columna);
		this.pagina.set(1);
	}

	protected onCambiarPagina(event: CustomEvent<number>): void {
		// Evita que el dsChange de la paginación llegue a ds-tabs y cambie la pestaña activa.
		event.stopPropagation();
		const pagina = event.detail;
		if (Number.isInteger(pagina) && pagina >= 1 && pagina <= this.totalPaginas()) {
			this.pagina.set(pagina);
		}
	}

	protected ordenAria(columna: ColumnaRecibo): 'ascending' | 'descending' | null {
		if (this.columnaOrden() !== columna) {
			return null;
		}
		return this.direccionOrden() === 'asc' ? 'ascending' : 'descending';
	}

	protected iconoOrden(columna: ColumnaRecibo): 'caret-up' | 'caret-down' {
		return this.columnaOrden() === columna && this.direccionOrden() === 'asc' ? 'caret-up' : 'caret-down';
	}

	protected formatearImporte(importe: number): string {
		return FORMATO_IMPORTE.format(importe);
	}

	private coincide(recibo: Recibo, termino: string): boolean {
		const campos = [
			recibo.numero,
			recibo.estado,
			recibo.formaCobro,
			recibo.fechaEfecto,
			recibo.fechaVencimiento,
			this.formatearImporte(recibo.importe)
		];
		return campos.some((campo) => normalizar(campo).includes(termino));
	}
}
