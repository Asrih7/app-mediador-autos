import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { ConfiguracionTransversalStore, GlobalInsuranceStore, SimulacionStore } from '@mnv-autos/data';
import { SimulacionComponent } from './simulacion.component';
import { proveedoresDePrueba } from '../testing/test-providers';

describe('SimulacionComponent', () => {
	const store = {
		clienteNoEncontrado: signal(null),
		precargarMarcasModelosVersiones: vi.fn(),
		cargarAniosAsegurado: vi.fn(),
		cargarNumeroSiniestros: vi.fn()
	};
	const setOperationalMode = vi.fn();
	const inicializarConfiguracionGlobal = vi.fn();

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SimulacionComponent],
			providers: [
				...proveedoresDePrueba(),
				{ provide: SimulacionStore, useValue: store },
				{ provide: Router, useValue: { navigate: vi.fn() } },
				{ provide: ConfiguracionTransversalStore, useValue: { inicializarConfiguracionGlobal } },
				{ provide: GlobalInsuranceStore, useValue: { setOperationalMode } }
			]
		})
			.overrideComponent(SimulacionComponent, { set: { imports: [], template: '' } })
			.compileComponents();
	});

	it('entra en modo simulación y precarga los catálogos', () => {
		const fixture = TestBed.createComponent(SimulacionComponent);
		fixture.detectChanges();

		expect(setOperationalMode).toHaveBeenCalledWith('SIMULACION');
		expect(inicializarConfiguracionGlobal).toHaveBeenCalledWith(expect.objectContaining({ precotizado: true }));
		expect(store.precargarMarcasModelosVersiones).toHaveBeenCalledOnce();
		expect(store.cargarAniosAsegurado).toHaveBeenCalledOnce();
		expect(store.cargarNumeroSiniestros).toHaveBeenCalledOnce();
	});
});
