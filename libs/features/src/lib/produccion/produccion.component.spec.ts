import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
	createEmptyComunicaciones,
	GuardarProyectoStateData,
	GuardarProyectoStore,
	SolicitarDerogacionStateData,
	SolicitarDerogacionStore
} from '@mnv-autos/data';
import { ProduccionComponent } from './produccion.component';
import { proveedoresDePrueba } from '../testing/test-providers';

describe('ProduccionComponent', () => {
	let fixture: ComponentFixture<ProduccionComponent>;
	let initializeGuardarProyecto: ReturnType<typeof vi.fn>;
	let initializeSolicitarDerogacion: ReturnType<typeof vi.fn>;

	beforeEach(async () => {
		initializeGuardarProyecto = vi.fn();
		initializeSolicitarDerogacion = vi.fn();

		await TestBed.configureTestingModule({
			imports: [ProduccionComponent],
			providers: [
				...proveedoresDePrueba(),
				{ provide: GuardarProyectoStore, useValue: { initializeData: initializeGuardarProyecto } },
				{ provide: SolicitarDerogacionStore, useValue: { initializeData: initializeSolicitarDerogacion } }
			]
		})
			.overrideComponent(ProduccionComponent, { set: { imports: [], template: '' } })
			.compileComponents();

		fixture = TestBed.createComponent(ProduccionComponent);
		fixture.detectChanges();
	});

	it('inicializa Guardar proyecto con comunicaciones vacías y sin nombre', () => {
		const estado = initializeGuardarProyecto.mock.calls[0][0] as GuardarProyectoStateData;

		expect(estado.comunicaciones).toEqual(createEmptyComunicaciones());
		expect(estado.nombreProyecto).toBe('');
	});

	it('inicializa Solicitar derogación con comunicaciones vacías y sin notas', () => {
		const estado = initializeSolicitarDerogacion.mock.calls[0][0] as SolicitarDerogacionStateData;

		expect(estado.comunicaciones).toEqual(createEmptyComunicaciones());
		expect(estado.notasDerogacion).toBe('');
	});
});
