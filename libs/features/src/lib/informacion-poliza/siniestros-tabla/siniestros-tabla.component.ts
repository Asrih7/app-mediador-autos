import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { DsButton, DsIcon, DsInput, DsPagination } from '@helvetia-design/angular';
import { IconSearch } from '@helvetia-design/assets';
import { TranslocoDirective } from '@jsverse/transloco';
import { SINIESTROS_MOCK, SiniestroFila } from './siniestros-tabla.mock';

type ColumnaSiniestro = keyof SiniestroFila;
type DireccionOrden = 'asc' | 'desc';

const FILAS_POR_PAGINA = 15;

@Component({
	selector: 'lib-siniestros-tabla',
	imports: [DsButton, DsIcon, DsInput, DsPagination, TranslocoDirective],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: './siniestros-tabla.component.html',
	styleUrl: './siniestros-tabla.component.scss'
})
export class SiniestrosTablaComponent {
	protected readonly columnas: readonly { id: ColumnaSiniestro; clave: string }[] = [
		{ id: 'expediente', clave: 'expediente' },
		{ id: 'fechaOcurrencia', clave: 'fecha_ocurrencia' },
		{ id: 'fechaApertura', clave: 'fecha_apertura' },
		{ id: 'fechaCierre', clave: 'fecha_cierre' },
		{ id: 'garantiaAfectada', clave: 'garantia_afectada' }
	];

	protected readonly iconoBuscar = IconSearch;

	private readonly busquedaSignal = signal('');
	private readonly columnaSignal = signal<ColumnaSiniestro | null>(null);
	private readonly direccionSignal = signal<DireccionOrden>('asc');
	private readonly paginaSignal = signal(1);
	private readonly comparador = new Intl.Collator('es', { numeric: true, sensitivity: 'base' });

	readonly columnaOrden = this.columnaSignal.asReadonly();
	readonly direccionOrden = this.direccionSignal.asReadonly();
	readonly pagina = this.paginaSignal.asReadonly();

	protected readonly siniestrosOrdenados = computed(() => {
		const termino = this.normalizar(this.busquedaSignal());
		const filtrados = SINIESTROS_MOCK.filter((s) =>
			this.normalizar(
				[s.expediente, s.fechaOcurrencia, s.fechaApertura, s.fechaCierre, s.garantiaAfectada].join(' ')
			).includes(termino)
		);
		const columna = this.columnaSignal();
		if (!columna) return filtrados;
		const direccion = this.direccionSignal() === 'asc' ? 1 : -1;
		return [...filtrados].sort(
			(a, b) =>
				this.comparador.compare(this.claveOrden(columna, a[columna]), this.claveOrden(columna, b[columna])) * direccion
		);
	});

	protected readonly totalPaginas = computed(() => Math.ceil(this.siniestrosOrdenados().length / FILAS_POR_PAGINA));

	protected readonly siniestrosVisibles = computed(() => {
		const inicio = (this.paginaSignal() - 1) * FILAS_POR_PAGINA;
		return this.siniestrosOrdenados().slice(inicio, inicio + FILAS_POR_PAGINA);
	});

	protected onBuscar(event: CustomEvent<string | null | undefined>): void {
		this.busquedaSignal.set(event.detail ?? '');
		this.paginaSignal.set(1);
	}

	protected ordenar(columna: ColumnaSiniestro): void {
		this.direccionSignal.set(this.columnaSignal() === columna && this.direccionSignal() === 'asc' ? 'desc' : 'asc');
		this.columnaSignal.set(columna);
		this.paginaSignal.set(1);
	}

	protected onCambiarPagina(event: CustomEvent<number>): void {
		// evitar que el dsChange de la paginación suba hasta ds-tabs y se trate como cambio de pestaña.
		event.stopPropagation();
		const pagina = event.detail;
		if (Number.isInteger(pagina) && pagina >= 1 && pagina <= this.totalPaginas()) {
			this.paginaSignal.set(pagina);
		}
	}

	protected ordenAria(columna: ColumnaSiniestro): 'ascending' | 'descending' | null {
		if (this.columnaSignal() !== columna) return null;
		return this.direccionSignal() === 'asc' ? 'ascending' : 'descending';
	}

	private normalizar(texto: string): string {
		return texto
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '')
			.toLocaleLowerCase('es')
			.trim();
	}

	private claveOrden(columna: ColumnaSiniestro, valor: string): string {
		if (columna.startsWith('fecha')) {
			const [dia, mes, anio] = valor.split('/');
			return `${anio}-${mes}-${dia}`;
		}
		return valor;
	}
}
