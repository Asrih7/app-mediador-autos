import { Component, computed, inject, OnInit } from '@angular/core';
import {
	BrandIconAccidentInsuranceForEmployeesPurple,
	BrandIconAvatarMenPurple,
	BrandIconEmployeesPurple
} from '@helvetia-design/assets';
import { DsButton } from '@helvetia-design/angular';
import { Router } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import {
	ConductoresStore,
	DatosContratacionStore,
	GoogleAutocompleteService,
	IdiomasStore,
		PaisesStore,
	PrimasYCoberturasStore,
	VehiculosSelectionStore
} from '@mnv-autos/data';
import type {
	BeneficiariosState,
	CamposContratacionPersona,
	CamposContratacionTomador,
	IntervinienteSlot
} from '@mnv-autos/data';
import { TRATAMIENTOS } from '@mnv-autos/shared';
import { CardAccordionComponent, UI_AUTOCOMPLETE_ENGINE } from '@mnv-autos/ui';
import { BeneficiariosContratacionComponent } from './sections/beneficiarios-contratacion/beneficiarios-contratacion.component';
import { IntervinienteContratacionComponent } from './sections/interviniente-contratacion/interviniente-contratacion.component';
import { TomadorContratacionComponent } from './sections/tomador-contratacion/tomador-contratacion.component';
import { VerificacionSeguroComponent } from './sections/verificacion-seguro/verificacion-seguro.component';
import type { SeguroEditado } from './sections/verificacion-seguro/verificacion-seguro.component';
import { VerificacionVehiculoComponent } from './sections/verificacion-vehiculo/verificacion-vehiculo.component';

@Component({
	selector: 'lib-datos-contratacion',
	imports: [
		TranslocoDirective,
		DsButton,
		CardAccordionComponent,
		VerificacionVehiculoComponent,
		VerificacionSeguroComponent,
		TomadorContratacionComponent,
		IntervinienteContratacionComponent,
		BeneficiariosContratacionComponent
	],
	templateUrl: './datos-contratacion.component.html',
	providers: [{ provide: UI_AUTOCOMPLETE_ENGINE, useExisting: GoogleAutocompleteService }]
})
export class DatosContratacionComponent implements OnInit {
	protected readonly store = inject(DatosContratacionStore);
	private readonly conductoresStore = inject(ConductoresStore);
	private readonly vehiculosStore = inject(VehiculosSelectionStore);
	private readonly paisesStore = inject(PaisesStore);
	private readonly idiomasStore = inject(IdiomasStore);
	private readonly primasStore = inject(PrimasYCoberturasStore);
	private readonly router = inject(Router);

	protected readonly state = this.store.state;
	protected readonly tomador = this.store.tomador;
	protected readonly intervinientes = this.store.intervinientes;
	protected readonly seguroAnterior = this.conductoresStore.seguroAnterior;
	protected readonly matricula = computed(() => this.vehiculosStore.state().matricula ?? '');
	protected readonly aseguradoras = this.conductoresStore.aseguradorasDropdown;
	protected readonly nacionalidades = this.paisesStore.options;
	protected readonly tratamientos = TRATAMIENTOS;
	protected readonly idiomas = this.idiomasStore.options;

	protected readonly tomadorIcon = BrandIconAvatarMenPurple;
	protected readonly intervinientesIcon = BrandIconEmployeesPurple;
	protected readonly beneficiariosIcon = BrandIconAccidentInsuranceForEmployeesPurple;

	ngOnInit(): void {
		this.conductoresStore.cargarAseguradoras();
		this.paisesStore.cargarPaises();
		this.idiomasStore.cargarIdiomas();
		this.store.inicializar();
	}

	protected onMatriculaEditada(): void {
		this.store.reiniciarVerificacionVehiculo();
	}

	protected onSeguroEditado(): void {
		this.store.reiniciarVerificacionSeguro();
	}

	protected onConfirmarSeguro({ aseguradoraId, digitosPoliza }: SeguroEditado): void {
		this.store.confirmarSeguro(aseguradoraId, digitosPoliza);
	}

	protected onTomadorChange(patch: Partial<CamposContratacionTomador>): void {
		this.store.actualizarTomador(patch);
	}

	protected onIntervinienteChange(slot: IntervinienteSlot, patch: Partial<CamposContratacionPersona>): void {
		this.store.actualizarPersona(slot, patch);
	}

	protected onBeneficiariosChange(patch: Partial<BeneficiariosState>): void {
		this.store.actualizarBeneficiarios(patch);
	}

	protected onGuardarProyecto(): void {
		this.primasStore.guardarProyecto();
	}

	protected onPasoAnterior(): void {
		this.router.navigate(['/primas-y-coberturas']);
	}

	protected onRevisarYContratar(): void {
		if (!this.store.isComplete() || this.store.isVerificando()) return;
		this.router.navigate(['/produccion/resumen']);
	}
}
