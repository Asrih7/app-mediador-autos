import { Component, computed, signal } from '@angular/core';
import { DsButton, DsIcon, DsInput, DsPopup, DsTag } from '@helvetia-design/angular';
import { IconMenuDots, IconSearch } from '@helvetia-design/assets';
import { TranslocoDirective, translateSignal } from '@jsverse/transloco';
import { HISTORICOS_MOCK, Historico } from './historicos-tabla.mock';

type Columna = keyof Historico;
type Orden = { columna: Columna; direccion: 'ascending' | 'descending' };

const comparador = new Intl.Collator('es', { numeric: true, sensitivity: 'base' });

function normalizar(texto: string): string {
	return texto
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase()
		.trim();
}

function claveOrden(columna: Columna, valor: string | number): string {
	if (columna !== 'fechaGrabacion' && columna !== 'fechaEfecto') return String(valor);
	const [fecha, hora = ''] = String(valor).split(' ');
	return fecha.split('/').reverse().join('-') + ' ' + hora;
}

@Component({
	selector: 'lib-historicos-tabla',
	imports: [DsButton, DsIcon, DsInput, DsPopup, DsTag, TranslocoDirective],
	templateUrl: './historicos-tabla.component.html',
	styleUrl: './historicos-tabla.component.scss'
})
export class HistoricosTablaComponent {
	protected readonly columnas: readonly Columna[] = [
		'numero',
		'categoria',
		'tipoModificacion',
		'codigoUsuario',
		'fechaGrabacion',
		'fechaEfecto',
		'notificacion'
	];
	protected readonly iconoBuscar = IconSearch;
	protected readonly iconoMenu = IconMenuDots;
	protected readonly busqueda = signal('');
	protected readonly orden = signal<Orden | null>(null);
	private readonly pendientePeritaje = translateSignal('informacion_poliza.historicos.pendiente_peritaje');

	protected readonly historicosVisibles = computed(() => {
		const termino = normalizar(this.busqueda());
		const filas = HISTORICOS_MOCK.map((fila) => ({
			...fila,
			notificacion: fila.notificacion ? this.pendientePeritaje() : ''
		})).filter((fila) => this.columnas.some((columna) => normalizar(String(fila[columna])).includes(termino)));

		const orden = this.orden();
		if (!orden) return filas;
		const { columna, direccion } = orden;
		const factor = direccion === 'ascending' ? 1 : -1;
		return filas.sort(
			(a, b) => factor * comparador.compare(claveOrden(columna, a[columna]), claveOrden(columna, b[columna]))
		);
	});

	protected ordenar(columna: Columna): void {
		this.orden.update((actual) => ({
			columna,
			direccion: actual?.columna === columna && actual.direccion === 'ascending' ? 'descending' : 'ascending'
		}));
	}
}
