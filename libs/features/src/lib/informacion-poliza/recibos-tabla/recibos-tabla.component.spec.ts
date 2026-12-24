import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FILAS_POR_PAGINA, RecibosTablaComponent } from './recibos-tabla.component';
import { RECIBOS_MOCK } from './recibos.mock';
import { importProvidersFrom } from '@angular/core';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { proveedoresDePrueba } from '../../testing/test-providers';

describe('RecibosTablaComponent', () => {
	let component: RecibosTablaComponent;
	let fixture: ComponentFixture<RecibosTablaComponent>;

	const host = (): HTMLElement => fixture.nativeElement as HTMLElement;
	const filas = (): number => host().querySelectorAll('tbody tr').length;
	const numerosVisibles = (): string[] =>
		Array.from(host().querySelectorAll('tbody tr td:first-child')).map((celda) => celda.textContent?.trim() ?? '');

	const buscar = (texto: string): void => {
		component['onBuscar'](new CustomEvent('dsInput', { detail: texto }));
		fixture.detectChanges();
	};

	const ordenar = (columna: Parameters<RecibosTablaComponent['ordenar']>[0]): void => {
		component['ordenar'](columna);
		fixture.detectChanges();
	};

	const cambiarPagina = (pagina: number): void => {
		component['onCambiarPagina'](new CustomEvent('dsChange', { detail: pagina }));
		fixture.detectChanges();
	};

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [RecibosTablaComponent],
			providers: [
				...proveedoresDePrueba(),
				importProvidersFrom(
					TranslocoTestingModule.forRoot({
						langs: { es: { informacion_poliza: { recibos: { resultados: '{{ total }} resultados' } } } },
						translocoConfig: { defaultLang: 'es', availableLangs: ['es'] },
						preloadLangs: true
					})
				)
			]
		}).compileComponents();

		fixture = TestBed.createComponent(RecibosTablaComponent);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});

	it('renderiza como máximo FILAS_POR_PAGINA filas en la primera página', () => {
		expect(filas()).toBe(Math.min(FILAS_POR_PAGINA, RECIBOS_MOCK.length));
	});

	it('muestra el número de recibo en la primera fila', () => {
		const primeraCelda = host().querySelector('tbody tr td');

		expect(primeraCelda?.textContent?.trim()).toBe(RECIBOS_MOCK[0].numero);
	});

	it('renderiza el buscador con su icono', () => {
		expect(host().querySelector('ds-input.buscador')).not.toBeNull();
		expect(host().querySelector('ds-icon[slot="start"]')).not.toBeNull();
	});

	it('muestra el total de resultados', () => {
		expect(host().textContent).toContain(`${RECIBOS_MOCK.length} resultados`);
	});

	it('muestra la paginación cuando hay más de una página', () => {
		expect(host().querySelector('ds-pagination')).not.toBeNull();
	});

	it('cambia a la segunda página con el resto de filas', () => {
		cambiarPagina(2);

		expect(filas()).toBe(RECIBOS_MOCK.length - FILAS_POR_PAGINA);
	});

	it('vuelve a la primera página al buscar', () => {
		cambiarPagina(2);
		buscar('6823410');

		expect(filas()).toBe(1);
	});

	it('filtra por número de recibo', () => {
		buscar('6823410');

		expect(filas()).toBe(1);
		expect(host().querySelector('tbody tr td')?.textContent?.trim()).toBe('6823410');
	});

	it('filtra por estado sin distinguir mayúsculas', () => {
		buscar('COBRADO');

		const cobrados = RECIBOS_MOCK.filter((recibo) => recibo.estado === 'cobrado').length;
		expect(filas()).toBe(Math.min(FILAS_POR_PAGINA, cobrados));
	});

	it('muestra todos los recibos al borrar el término', () => {
		buscar('6823410');
		buscar('');

		expect(filas()).toBe(Math.min(FILAS_POR_PAGINA, RECIBOS_MOCK.length));
	});

	it('muestra un mensaje cuando no hay coincidencias', () => {
		buscar('no-existe');

		expect(filas()).toBe(0);
		expect(host().querySelector('p[role="status"]')).not.toBeNull();
	});

	it('renderiza una cabecera ordenable por cada columna de datos', () => {
		expect(host().querySelectorAll('thead th ds-button').length).toBe(6);
	});

	it('ordena por importe ascendente y después descendente', () => {
		const importes = RECIBOS_MOCK.map((recibo) => recibo.importe);
		const minimo = RECIBOS_MOCK.find((recibo) => recibo.importe === Math.min(...importes))!;
		const maximo = RECIBOS_MOCK.find((recibo) => recibo.importe === Math.max(...importes))!;

		ordenar('importe');
		expect(numerosVisibles()[0]).toBe(minimo.numero);

		ordenar('importe');
		expect(numerosVisibles()[0]).toBe(maximo.numero);
	});

	it('ordena las fechas de efecto cronológicamente', () => {
		ordenar('fecha_efecto');

		expect(numerosVisibles()[0]).toBe('6744156'); // 21/09/2024, la más antigua del mock
	});

	it('marca aria-sort en la columna ordenada', () => {
		ordenar('estado');

		const cabeceras = Array.from(host().querySelectorAll('thead th'));
		expect(cabeceras[2].getAttribute('aria-sort')).toBe('ascending');
		expect(cabeceras[0].getAttribute('aria-sort')).toBeNull();
	});
});
