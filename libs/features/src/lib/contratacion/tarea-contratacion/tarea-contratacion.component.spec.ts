import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TareaContratacionComponent } from './tarea-contratacion.component';
import { SUPLEMENTOS_MOCK, TAREAS_PENDIENTES_MOCK } from './tarea-contratacion.mock';
import { proveedoresDePrueba } from '../../testing/test-providers';

describe('TareaContratacionComponent', () => {
	let fixture: ComponentFixture<TareaContratacionComponent>;
	let host: HTMLElement;

	const filas = (): HTMLTableRowElement[] => Array.from(host.querySelectorAll('tbody tr'));

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [TareaContratacionComponent],
			providers: [...proveedoresDePrueba()]
		}).compileComponents();

		fixture = TestBed.createComponent(TareaContratacionComponent);
		host = fixture.nativeElement;
		await fixture.whenStable();
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(fixture.componentInstance).toBeTruthy();
	});

	it('muestra el banner de suplemento registrado con su icono', () => {
		expect(host.querySelector('ds-notification')).not.toBeNull();
		expect(host.querySelector('ds-notification ds-icon')).not.toBeNull();
	});

	it('renderiza una fila por cada suplemento del mock', () => {
		expect(filas().length).toBe(SUPLEMENTOS_MOCK.length);
	});

	it('renderiza las seis columnas, incluida la de descarga', () => {
		expect(host.querySelectorAll('thead th').length).toBe(6);
	});

	it('muestra el cliente y las fechas de cada suplemento', () => {
		const primera = filas()[0].querySelectorAll('td');

		expect(primera[0].textContent?.trim()).toBe(SUPLEMENTOS_MOCK[0].cliente);
		expect(primera[1].textContent?.trim()).toBe(SUPLEMENTOS_MOCK[0].fechaGrabacion);
		expect(primera[2].textContent?.trim()).toBe(SUPLEMENTOS_MOCK[0].fechaEfecto);
	});

	it('muestra el estado con una etiqueta por fila', () => {
		expect(host.querySelectorAll('tbody ds-tag').length).toBe(SUPLEMENTOS_MOCK.length);
	});

	it('incluye el botón de descarga en cada fila', () => {
		expect(host.querySelectorAll('tbody td.is-narrow ds-button').length).toBe(SUPLEMENTOS_MOCK.length);
	});

	it('renderiza una fila por cada tarea pendiente', () => {
		const tareas = host.querySelectorAll('ul li');

		expect(tareas.length).toBe(TAREAS_PENDIENTES_MOCK.length);
		expect(tareas[0].querySelector('span')?.textContent?.trim()).toBe(TAREAS_PENDIENTES_MOCK[0].nombre);
	});
});
