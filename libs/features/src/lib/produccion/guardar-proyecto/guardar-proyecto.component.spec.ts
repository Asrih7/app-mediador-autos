import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
	createEmptyComunicaciones,
	GlobalInsuranceStore,
	GuardarProyectoStateData,
	GuardarProyectoStore,
	SimulacionStore,
	TuClienteStore
} from '@mnv-autos/data';
import { createEmptyPerson } from '@mnv-autos/shared';
import { GuardarProyectoComponent } from './guardar-proyecto.component';
import { proveedoresDePrueba } from '../../testing/test-providers';

describe('GuardarProyectoComponent', () => {
	let component: GuardarProyectoComponent;
	let fixture: ComponentFixture<GuardarProyectoComponent>;
	let projectState: ReturnType<typeof signal<GuardarProyectoStateData | null>>;
	let guardarProyecto: ReturnType<typeof vi.fn>;
	let print: ReturnType<typeof vi.spyOn>;
	let clearSessionAfterPurchase: ReturnType<typeof vi.fn>;
	let navigate: ReturnType<typeof vi.fn>;

	beforeEach(async () => {
		projectState = signal<GuardarProyectoStateData | null>({
			nombreProyecto: '',
			comunicaciones: createEmptyComunicaciones()
		});
		guardarProyecto = vi.fn();
		print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
		clearSessionAfterPurchase = vi.fn();
		navigate = vi.fn(() => Promise.resolve(true));

		await TestBed.configureTestingModule({
			imports: [GuardarProyectoComponent],
			providers: [
				...proveedoresDePrueba(),
				{ provide: GuardarProyectoStore, useValue: { state: projectState, guardarProyecto } },
				{ provide: TuClienteStore, useValue: { tomador: signal(createEmptyPerson()), updateTomador: vi.fn() } },
				{
					provide: SimulacionStore,
					useValue: { stateCliente: signal({ tomador: createEmptyPerson() }), updateTomadorCliente: vi.fn() }
				},
				{
					provide: GlobalInsuranceStore,
					useValue: { workflow: signal('COTIZACION'), clearSessionAfterPurchase }
				},
				{ provide: Router, useValue: { navigate } }
			]
		})
			.overrideComponent(GuardarProyectoComponent, { set: { imports: [], template: '' } })
			.compileComponents();

		fixture = TestBed.createComponent(GuardarProyectoComponent);
		component = fixture.componentInstance;
	});

	it('shows local validation state and does not save an empty name', () => {
		component['guardarProyecto']();

		expect(component['submitted']()).toBe(true);
		expect(guardarProyecto).not.toHaveBeenCalled();
	});

	it('saves through the store when the name is valid', () => {
		projectState.update((current) => (current ? { ...current, nombreProyecto: 'Mi proyecto' } : null));

		component['guardarProyecto']();

		expect(guardarProyecto).toHaveBeenCalledOnce();
	});

	it('does not save when an optional communication value is invalid', () => {
		projectState.update((current) =>
			current
				? {
						...current,
						nombreProyecto: 'Mi proyecto',
						comunicaciones: { ...current.comunicaciones, correoElectronico: 'correo-invalido' }
					}
				: null
		);

		component['guardarProyecto']();

		expect(guardarProyecto).not.toHaveBeenCalled();
	});

	it('opens the browser print dialog', () => {
		component['imprimir']();

		expect(print).toHaveBeenCalledOnce();
	});

	it('returns to the previous premiums and coverage step', () => {
		component['volver']();

		expect(navigate).toHaveBeenCalledWith(['/primas-y-coberturas']);
	});

	it('clears the wizard and returns to the first step for a new quote', () => {
		component['nuevoPresupuesto']();

		expect(clearSessionAfterPurchase).toHaveBeenCalledOnce();
		expect(navigate).toHaveBeenCalledWith(['/tu-cliente']);
	});

	it('goes to the saved projects list', () => {
		component['irAlListado']();

		expect(navigate).toHaveBeenCalledWith(['/recuperar-proyectos']);
	});
});
