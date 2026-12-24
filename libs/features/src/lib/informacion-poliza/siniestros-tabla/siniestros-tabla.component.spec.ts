import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SiniestrosTablaComponent } from './siniestros-tabla.component';
import { SINIESTROS_MOCK } from './siniestros-tabla.mock';
import { proveedoresDePrueba } from '../../testing/test-providers';

const FILAS_POR_PAGINA = 15;

describe('SiniestrosTablaComponent', () => {
	let fixture: ComponentFixture<SiniestrosTablaComponent>;
	let host: HTMLElement;

	const tabla = (): HTMLTableElement | null => host.querySelector('table.ds-table');
	const expedientesVisibles = (): string[] =>
		Array.from(host.querySelectorAll('tbody tr td span.expediente')).map((s) => s.textContent?.trim() ?? '');
	const paginacion = (): HTMLElement | null => host.querySelector('ds-pagination');
	const buscar = (termino: string): void => {
		fixture.componentInstance['onBuscar'](new CustomEvent('dsInput', { detail: termino }));
		fixture.detectChanges();
	};
	const cambiarPagina = (pagina: number): void => {
		fixture.componentInstance['onCambiarPagina'](new CustomEvent('dsChange', { detail: pagina }));
		fixture.detectChanges();
	};
	const aFechaOrdenable = (fecha: string): string => fecha.split('/').reverse().join('-');

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SiniestrosTablaComponent],
			providers: [...proveedoresDePrueba()]
		}).compileComponents();

		fixture = TestBed.createComponent(SiniestrosTablaComponent);
		host = fixture.nativeElement;
		await fixture.whenStable();
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(fixture.componentInstance).toBeTruthy();
	});

	it('renderiza las cinco columnas de cabecera', () => {
		expect(tabla()?.querySelectorAll('thead th').length).toBe(5);
	});

	it('muestra como máximo 15 filas por página', () => {
		expect(SINIESTROS_MOCK.length).toBe(18);
		expect(tabla()?.querySelectorAll('tbody tr').length).toBe(FILAS_POR_PAGINA);
		expect(expedientesVisibles()[0]).toBe(SINIESTROS_MOCK[0].expediente);
	});

	it('muestra la garantía afectada de cada siniestro de la página', () => {
		const garantias = Array.from(tabla()?.querySelectorAll('tbody tr td:last-child') ?? []).map((td) =>
			td.textContent?.trim()
		);

		expect(garantias).toEqual(SINIESTROS_MOCK.slice(0, FILAS_POR_PAGINA).map((s) => s.garantiaAfectada));
	});

	it('muestra la paginación cuando hay más de una página', () => {
		expect(paginacion()).not.toBeNull();
	});

	it('cambia a la segunda página con el resto de siniestros', () => {
		cambiarPagina(2);

		expect(tabla()?.querySelectorAll('tbody tr').length).toBe(SINIESTROS_MOCK.length - FILAS_POR_PAGINA);
		expect(expedientesVisibles()[0]).toBe(SINIESTROS_MOCK[FILAS_POR_PAGINA].expediente);
	});

	it('ignora números de página fuera de rango', () => {
		cambiarPagina(5);

		expect(expedientesVisibles()[0]).toBe(SINIESTROS_MOCK[0].expediente);
	});

	it('ordena por la columna pulsada y alterna el sentido', () => {
		const cabeceras = tabla()?.querySelectorAll('thead th') ?? [];
		const expedientes = SINIESTROS_MOCK.map((s) => s.expediente).sort();

		expect(cabeceras[0].getAttribute('aria-sort')).toBeNull();

		fixture.componentInstance['ordenar']('expediente');
		fixture.detectChanges();
		expect(cabeceras[0].getAttribute('aria-sort')).toBe('ascending');
		expect(expedientesVisibles()).toEqual(expedientes.slice(0, FILAS_POR_PAGINA));

		fixture.componentInstance['ordenar']('expediente');
		fixture.detectChanges();
		expect(cabeceras[0].getAttribute('aria-sort')).toBe('descending');
		expect(expedientesVisibles()[0]).toBe(expedientes[expedientes.length - 1]);
	});

	it('ordena las fechas dd/mm/yyyy cronológicamente', () => {
		fixture.componentInstance['ordenar']('fechaOcurrencia');
		fixture.detectChanges();

		const esperado = SINIESTROS_MOCK.map((s) => s.fechaOcurrencia)
			.sort((a, b) => aFechaOrdenable(a).localeCompare(aFechaOrdenable(b)))
			.slice(0, FILAS_POR_PAGINA);
		const fechas = Array.from(tabla()?.querySelectorAll('tbody tr td:nth-child(2)') ?? []).map((td) =>
			td.textContent?.trim()
		);

		expect(fechas).toEqual(esperado);
	});

	it('vuelve a la primera página al ordenar', () => {
		cambiarPagina(2);

		fixture.componentInstance['ordenar']('expediente');
		fixture.detectChanges();

		expect(tabla()?.querySelectorAll('tbody tr').length).toBe(FILAS_POR_PAGINA);
	});

	it('filtra los siniestros por número de expediente', () => {
		buscar('00341');

		expect(expedientesVisibles()).toEqual(['SIN-2026-00341']);
	});

	it('busca por garantía sin distinguir mayúsculas ni acentos', () => {
		buscar('COLISION CON');

		expect(expedientesVisibles()).toEqual(['SIN-2025-17290']);
	});

	it('busca por texto de garantía parcial', () => {
		buscar('granizo');

		expect(expedientesVisibles()).toEqual(['SIN-2024-15532', 'SIN-2023-05190']);
	});

	it('busca también por fechas', () => {
		buscar('18/10/2025');

		expect(expedientesVisibles()).toEqual(['SIN-2025-19920']);
	});

	it('oculta la paginación cuando el resultado cabe en una página', () => {
		buscar('00341');

		expect(paginacion()).toBeNull();
	});

	it('vuelve a la primera página al buscar', () => {
		cambiarPagina(2);

		buscar('2024');

		expect(fixture.componentInstance['pagina']()).toBe(1);
	});

	it('muestra el mensaje de sin resultados cuando no hay coincidencias', () => {
		buscar('no-existe');

		expect(tabla()).toBeNull();
		expect(host.querySelector('p[role="status"]')).not.toBeNull();
	});

	it('restablece la lista completa al borrar el texto de búsqueda', () => {
		buscar('no-existe');
		buscar('');

		expect(expedientesVisibles().length).toBe(FILAS_POR_PAGINA);
	});
});
