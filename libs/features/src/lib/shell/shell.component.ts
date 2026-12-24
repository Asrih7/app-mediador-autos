import { Component, inject, OnInit, viewChild, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import {
	DsButton,
	DsButtonGroup,
	DsHeading,
	DsSheet,
	DsStack,
	DsStep,
	DsStepPanel,
	DsSteps
} from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';
import { InsuranceFlowService, WizardStep } from '@mnv-autos/core';
import {
	ConfiguracionTransversalStore,
	GlobalInsuranceStore,
	PrimasYCoberturasStore,
	RecuperacionSimulacionStore,
	SimulacionStore,
	TuClienteStore
} from '@mnv-autos/data';
import { CurrencyPipe, registerLocaleData } from "@angular/common";
import localeEs from '@angular/common/locales/es';

registerLocaleData(localeEs);

@Component({
	selector: 'lib-shell.component',
	imports: [
		RouterOutlet,
		DsHeading,
		DsSteps,
		DsStep,
		DsStepPanel,
		DsStack,
		DsButton,
		DsButtonGroup,
		DsSheet,
		CurrencyPipe,
		TranslocoDirective
	],
	templateUrl: './shell.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: './shell.component.scss'
})
export class ShellComponent implements OnInit {
	private router = inject(Router);
	private readonly configStore = inject(ConfiguracionTransversalStore);

	protected store = inject(GlobalInsuranceStore); // Centralized state rules
	protected readonly flowService = inject(InsuranceFlowService);

	protected readonly primasStore = inject(PrimasYCoberturasStore);
	protected readonly simulacionStore = inject(SimulacionStore);
	private readonly transitionStore = inject(RecuperacionSimulacionStore);
	private readonly tuClienteStore = inject(TuClienteStore);

	private dsSteps = viewChild(DsSteps);

	ngOnInit(): void {
		this.configStore.inicializarConfiguracionGlobal({
			lineaNegocio: 'AU02',
			codigoMediador: '323232',
			combinacionComercial: 'A1C001',
			precotizado: false
		});
	}

	/**
	 * Intercepts manual header clicks on ds-steps.
	 * Permits jumping backward to any prior wizard step, while blocking all forward clicks.
	 */
	protected onStepClick(event: CustomEvent<{ value: string }>): void {
		const targetStep = event.detail.value as WizardStep;

		if (!targetStep) return;

		const currentStep = this.flowService.activeRouteStep();
		const steps = this.flowService.stepsSequence;

		const currentIndex = steps.indexOf(currentStep);
		const targetIndex = steps.indexOf(targetStep);

		// Permit navigation to any step whose position index is less than the current index
		if (targetIndex !== -1 && targetIndex < currentIndex) {
			this.router.navigate([`/${targetStep}`]);
		} else {
			// Overrides the internal Helvetia visual update back to the correct step if they clicked forward
			const stepsComponent = this.dsSteps();
			if (stepsComponent) {
				stepsComponent.value = currentStep;
			}
		}
	}

	protected onNext(): void {
		// En "Tu cliente" no se avanza hasta que validar-cotizar no devuelva error
		if (this.flowService.activeRouteStep() === 'tu-cliente') {
			this.tuClienteStore.validarCliente().subscribe((valido) => {
				if (valido) this.navegarAlSiguientePaso();
			});
			return;
		}

		this.navegarAlSiguientePaso();
	}

	private navegarAlSiguientePaso(): void {
		const currentStep = this.flowService.activeRouteStep();

		const currentIndex = this.flowService.stepsSequence.indexOf(currentStep);

		if (currentIndex !== -1 && currentIndex < this.flowService.stepsSequence.length - 1) {
			const nextRoute = this.flowService.stepsSequence[currentIndex + 1];
			this.router.navigate([`/${nextRoute}`]);
		}
	}

	protected onBack(): void {
		const currentStep = this.flowService.activeRouteStep();

		// Caso especial para flujo de simulación
		if (currentStep === 'primas-y-coberturas' && this.simulacionStore.isComplete()) {
			this.router.navigate(['/simulacion']);
			return;
		}

		const currentIndex = this.flowService.stepsSequence.indexOf(currentStep);

		if (currentIndex > 0) {
			const prevRoute = this.flowService.stepsSequence[currentIndex - 1];
			this.router.navigate([`/${prevRoute}`]);
		}
	}

	protected async startCotization() {
		const completed = await this.transitionStore.recuperarSimulacion();

		if (completed) {
			this.router.navigate(['/tu-cliente']);
		}
	}
}
