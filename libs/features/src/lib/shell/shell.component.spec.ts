import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { InsuranceFlowService, WizardStep } from '@mnv-autos/core';
import {
	ConfiguracionTransversalStore,
	GlobalInsuranceStore,
	PrimasYCoberturasStore,
	SimulacionStore
} from '@mnv-autos/data';
import { ShellComponent } from './shell.component';
import { proveedoresDePrueba } from '../testing/test-providers';

describe('ShellComponent', () => {
	let component: ShellComponent;
	let fixture: ComponentFixture<ShellComponent>;
	let activeRouteStep: ReturnType<typeof signal<WizardStep>>;
	let navigate: ReturnType<typeof vi.fn>;
	let primaSeleccionada: ReturnType<typeof signal<number>>;
	let guardarProyecto: ReturnType<typeof vi.fn>;

	beforeEach(async () => {
		activeRouteStep = signal<WizardStep>('tu-cliente');
		navigate = vi.fn(() => Promise.resolve(true));
		guardarProyecto = vi.fn();
		primaSeleccionada = signal(0);

		await TestBed.configureTestingModule({
			imports: [ShellComponent],
			providers: [
				...proveedoresDePrueba(),
				{ provide: Router, useValue: { navigate } },
				{ provide: ConfiguracionTransversalStore, useValue: { inicializarConfiguracionGlobal: vi.fn() } },
				{
					provide: GlobalInsuranceStore,
					useValue: {
						isClienteComplete: signal(true),
						isVehiculoComplete: signal(true),
						isConductoresComplete: signal(true),
						isPrimasCoberturasComplete: signal(false),
						isFinalFlowComplete: signal(false),
						primasDisableMainActions: signal(false)
					}
				},
				{ provide: PrimasYCoberturasStore, useValue: { guardarProyecto, primaSeleccionada } },
				{ provide: SimulacionStore, useValue: { isComplete: signal(false) } },
				{
					provide: InsuranceFlowService,
					useValue: {
						activeRouteStep,
						productionStepLabelKey: signal('produccion'),
						currentStepTitle: signal('titulo'),
						backButtonLabelKey: signal('anterior'),
						nextButtonLabelKey: signal('siguiente'),
						stepsSequence: ['tu-cliente', 'vehiculos', 'intervinientes', 'primas-y-coberturas', 'produccion']
					}
				}
			]
		}).compileComponents();

		fixture = TestBed.createComponent(ShellComponent);
		component = fixture.componentInstance;
	});

	it('solo muestra las acciones de Primas cuando hay precio disponible', async () => {
		activeRouteStep.set('primas-y-coberturas');
		await fixture.whenStable();
		expect(fixture.nativeElement.querySelector('footer ds-button')).toBeNull();

		primaSeleccionada.set(250);
		await fixture.whenStable();
		expect(fixture.nativeElement.querySelector('ds-sheet ds-button')).toBeTruthy();

		primaSeleccionada.set(0);
		await fixture.whenStable();
		expect(fixture.nativeElement.querySelector('ds-sheet')).toBeNull();
	});

	it('creates the shell', () => {
		expect(component).toBeTruthy();
	});

	it('regresa de Primas a Intervinientes con Atrás del asistente', () => {
		activeRouteStep.set('primas-y-coberturas');

		component['onBack']();

		expect(navigate).toHaveBeenCalledWith(['/intervinientes']);
	});

	it('avanza de Primas a Producción con Siguiente del asistente', () => {
		activeRouteStep.set('primas-y-coberturas');

		component['onNext']();

		// Guardar proyecto se lanza desde el botón del pie de Primas (primasStore.guardarProyecto), no desde onNext
		expect(guardarProyecto).not.toHaveBeenCalled();
		expect(navigate).toHaveBeenCalledWith(['/produccion']);
	});
});
