import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import {
	createEmptyComunicaciones,
	GlobalInsuranceStore,
	SolicitarDerogacionStateData,
	SolicitarDerogacionStore,
	TuClienteStore
} from '@mnv-autos/data';
import { createEmptyPerson } from '@mnv-autos/shared';
import { SolicitarDerogacionesComponent } from './solicitar-derogaciones.component';
import { proveedoresDePrueba } from '../../testing/test-providers';

describe('SolicitarDerogacionesComponent', () => {
	let component: SolicitarDerogacionesComponent;
	let fixture: ComponentFixture<SolicitarDerogacionesComponent>;
	let derogacionState: ReturnType<typeof signal<SolicitarDerogacionStateData | null>>;
	let solicitarDerogacion: ReturnType<typeof vi.fn>;
	let print: ReturnType<typeof vi.spyOn>;
	let clearSessionAfterPurchase: ReturnType<typeof vi.fn>;
	let navigate: ReturnType<typeof vi.fn>;

	beforeEach(async () => {
		derogacionState = signal<SolicitarDerogacionStateData | null>({
			notasDerogacion: '',
			comunicaciones: createEmptyComunicaciones()
		});
		solicitarDerogacion = vi.fn();
		print = vi.spyOn(window, 'print').mockImplementation(() => undefined);
		clearSessionAfterPurchase = vi.fn();
		navigate = vi.fn(() => Promise.resolve(true));

		await TestBed.configureTestingModule({
			imports: [SolicitarDerogacionesComponent],
			providers: [
				...proveedoresDePrueba(),
				{ provide: SolicitarDerogacionStore, useValue: { state: derogacionState, solicitarDerogacion } },
				{ provide: TuClienteStore, useValue: { tomador: signal(createEmptyPerson()), updateTomador: vi.fn() } },
				{ provide: GlobalInsuranceStore, useValue: { clearSessionAfterPurchase } },
				{ provide: Router, useValue: { navigate } }
			]
		})
			.overrideComponent(SolicitarDerogacionesComponent, { set: { imports: [], template: '' } })
			.compileComponents();

		fixture = TestBed.createComponent(SolicitarDerogacionesComponent);
		component = fixture.componentInstance;
	});

	it('requests the derogation through the store with empty notes', () => {
		component['solicitarDerogacion']();

		expect(solicitarDerogacion).toHaveBeenCalledOnce();
	});

	it('does not request it when an optional communication value is invalid', () => {
		derogacionState.update((current) =>
			current
				? { ...current, comunicaciones: { ...current.comunicaciones, correoElectronico: 'correo-invalido' } }
				: null
		);

		component['solicitarDerogacion']();

		expect(solicitarDerogacion).not.toHaveBeenCalled();
	});

	it('does nothing while the state is not initialised', () => {
		derogacionState.set(null);

		component['solicitarDerogacion']();

		expect(solicitarDerogacion).not.toHaveBeenCalled();
	});

	it('opens the browser print dialog', () => {
		component['imprimir']();

		expect(print).toHaveBeenCalledOnce();
	});

	it('returns to the prices grid', () => {
		component['volver']();

		expect(navigate).toHaveBeenCalledWith(['/primas-y-coberturas']);
	});

	it('clears the wizard and returns to the first step for a new quote', () => {
		component['nuevoPresupuesto']();

		expect(clearSessionAfterPurchase).toHaveBeenCalledOnce();
		expect(navigate).toHaveBeenCalledWith(['/tu-cliente']);
	});
});
