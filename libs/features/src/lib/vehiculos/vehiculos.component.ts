import { Component, computed, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { DsSpinner } from '@helvetia-design/angular';
import { VehiculoCatalogoStore, VehiculosSelectionStore } from '@mnv-autos/data';

import { BusquedaVehiculoComponent, ConfirmacionVersionComponent, DetalleVehiculoComponent } from '@mnv-autos/ui';
import { AccesoriosComponent } from './sections/accesorios/accesorios.component';
import { ScrollOnRenderDirective, TipoFlujoVehiculo, VehiculoStateData } from '@mnv-autos/shared';

@Component({
	selector: 'lib-vehiculos',
	imports: [
		BusquedaVehiculoComponent,
		ConfirmacionVersionComponent,
		DsSpinner,
		DetalleVehiculoComponent,
		AccesoriosComponent,
		ScrollOnRenderDirective
	],
	templateUrl: './vehiculos.component.html',
	changeDetection: ChangeDetectionStrategy.Eager
})
export class VehiculosComponent implements OnInit {
	protected readonly store = inject(VehiculosSelectionStore);
	protected readonly catalogoStore = inject(VehiculoCatalogoStore);

	protected readonly despliegaVersiones = computed<boolean>(() => {
		const state = this.store.state();
		const viaBusquedaFiltro = !!(state.matricula || state.bastidor) && state.versionesDisponibles.length > 0;
		const viaSeleccionManual = !!state.modeloSeleccionado?.id;

		return viaBusquedaFiltro || viaSeleccionManual;
	});

	ngOnInit(): void {
		// 1. Mandatory initialization of the root brand database catalog
		this.catalogoStore.cargarMarcas();

		// 2. Safely inspect restored session states
		const activeState = this.store.state();
		if (activeState) {
			this._ejecutarRehydrationCheck(activeState);
		}
	}

	private _ejecutarRehydrationCheck(state: VehiculoStateData): void {
		// Cascade A: Hydrate drop-downs silently using stored parameters without dispatching cleanup triggers
		if (state.versionSeleccionada) {
			this.store.rehidratarVersionSilenciosamente(state.versionSeleccionada);
		}

		// Cascade B: Re-populate select drop-downs if the user used the manual selection tree
		if (state.tipoFlujo === 'MANUAL') {
			if (state.marcaSeleccionada?.id) {
				this.catalogoStore.cargarModelos(state.marcaSeleccionada.id);
			}
			if (state.modeloSeleccionado?.id) {
				this.catalogoStore.cargarVersiones(state.modeloSeleccionado.id);
			}
		} 
		// Cascade C: Re-hydrate raw collections
		else if ((state.tipoFlujo === 'MATRICULA' || state.tipoFlujo === 'BASTIDOR') && state.versionesDisponibles.length > 0) {
			const defaultId = this.catalogoStore.versionMasContratadaId() || 
				(state.versionSeleccionada ? String(state.versionSeleccionada.id) : null);
			
			this.catalogoStore.patchCatalogs({
				versionesCatalog: state.versionesDisponibles,
				versionMasContratadaId: defaultId
			});
		}
	}

	protected handleTabChanged(tipoFlujo: TipoFlujoVehiculo): void {
		this.store.clearCatalogsAndSelections('TAB');
		this.store.updateData({ tipoFlujo });

		if (tipoFlujo === 'MANUAL') {
			this.catalogoStore.cargarMarcas();
		}
	}
}
