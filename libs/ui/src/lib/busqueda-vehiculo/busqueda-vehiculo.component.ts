import { Component, computed, effect, input, output, signal, ChangeDetectionStrategy } from '@angular/core';
import {
	DsButton,
	DsCard,
	DsHeading,
	DsInput,
	DsSelect,
	DsSelectOption,
	DsTab,
	DsTabPanel,
	DsTabs
} from '@helvetia-design/angular';
import type { DsInputCustomEvent, DsSelectCustomEvent } from '@helvetia-design/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { Marca, Modelo, TipoFlujoVehiculo, VehiculoStateData } from '@mnv-autos/shared';


@Component({
	selector: 'lib-busqueda-vehiculo',
	imports: [
		DsTabs,
		DsTab,
		DsTabPanel,
		DsButton,
		DsSelect,
		DsSelectOption,
		DsInput,
		DsHeading,
		DsCard,
		TranslocoDirective
	],
	templateUrl: './busqueda-vehiculo.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: './busqueda-vehiculo.component.scss'
})
export class BusquedaVehiculoComponent {
	public readonly marcas = input.required<Marca[]>();
	public readonly modelos = input.required<Modelo[]>();
	public readonly flowState = input<VehiculoStateData | null>(null);
	public readonly matriculaEntrada = input('');
	public readonly matriculaValidationError = input<string | null>(null);
	public readonly isSearchingVehiculo = input.required<boolean>();
	public readonly isLoadingMarcas = input.required<boolean>();
	public readonly isLoadingModelos = input.required<boolean>();

	protected readonly pestanaActiva = signal<TipoFlujoVehiculo>('MATRICULA');

	public readonly tabChanged = output<TipoFlujoVehiculo>();
	public readonly manualMarcaSelected = output<string>();
	public readonly manualModeloSelected = output<string>();
	public readonly matriculaChanged = output<string>();
	
	protected readonly searchTriggered = output<{ tipo: 'MATRICULA' | 'BASTIDOR'; valor: string }>();

	protected readonly matriculaLength = computed(() => this.matriculaEntrada().trim().length);
	protected readonly mostrarNoEncuentroMarcaModelo = computed(
		() => !this.flowState()?.marcaSeleccionada?.id || !this.flowState()?.modeloSeleccionado?.id
	);
	protected readonly bastidorLength = signal<number>(0);

	protected readonly matriculaTouched = signal<boolean>(false);
	protected readonly bastidorTouched = signal<boolean>(false);

	protected readonly matriculaErrorVisible = computed(
		() => (this.matriculaTouched() && this.matriculaLength() === 0) || !!this.matriculaValidationError()
	);
	protected readonly bastidorErrorVisible = computed(() => this.bastidorTouched() && this.bastidorLength() === 0);

	constructor() {
		effect(() => {
			const state = this.flowState();
			if (!state) return;

			if (state.tipoFlujo === 'MANUAL') {
				this.pestanaActiva.set(state.tipoFlujo);
			}

			if (state.bastidor) {
				this.bastidorLength.set(state.bastidor.trim().length);
			}
		});
	}

	protected onTabChange(detail: string | undefined): void {
		if (detail === 'MATRICULA' || detail === 'MANUAL' || detail === 'BASTIDOR') {
			const activeTab = detail as TipoFlujoVehiculo;
			this.pestanaActiva.set(activeTab);
			this._limpiarEstadosLocales();
			this.tabChanged.emit(activeTab);
		}
	}

	protected onMarcaChange(event: DsSelectCustomEvent<string | string[] | null>): void {
		const selectedMarcaId = event.detail;
		if (typeof selectedMarcaId === 'string' && selectedMarcaId) {
			this.manualMarcaSelected.emit(selectedMarcaId);
		}
	}

	protected onModeloChange(event: DsSelectCustomEvent<string | string[] | null>): void {
		const selectedModeloId = event.detail;
		if (typeof selectedModeloId === 'string' && selectedModeloId) {
			this.manualModeloSelected.emit(selectedModeloId);
		}
	}

	protected onMatriculaInput(event: DsInputCustomEvent<string | null>): void {
		this.matriculaTouched.set(true);
		this.matriculaChanged.emit(event.detail || '');
	}

	protected onBastidorInput(event: DsInputCustomEvent<string | null>): void {
		this.bastidorTouched.set(true);
		this.bastidorLength.set((event.detail || '').trim().length);
	}
	
	protected onMatriculaKeyPress(event: DsInputCustomEvent<KeyboardEvent>, currentTextValue: string | null | undefined): void {
		if (event.detail && event.detail.key === 'Enter') {
			this.ejecutarBusquedaMatricula(currentTextValue);
		}
	}

	protected onBastidorKeyPress(event: DsInputCustomEvent<KeyboardEvent>, currentTextValue: string | null | undefined): void {
		if (event.detail && event.detail.key === 'Enter') {
			this.ejecutarBusquedaBastidor(currentTextValue);
		}
	}

	protected ejecutarBusquedaMatricula(valor: string | null | undefined): void {
		if (this.isSearchingVehiculo()) return;
		const valorFinal = valor?.trim();

		if (valorFinal) {
			this.searchTriggered.emit({ tipo: 'MATRICULA', valor: valorFinal });
		}
	}

	protected ejecutarBusquedaBastidor(valor: string | null | undefined): void {
		const valorFinal = valor?.trim();

		if (valorFinal) {
			this.searchTriggered.emit({ tipo: 'BASTIDOR', valor: valorFinal });
		}
	}

	private _limpiarEstadosLocales(): void {
		this.matriculaTouched.set(false);
		this.bastidorTouched.set(false);

		const currentState = this.flowState();

		this.bastidorLength.set(currentState?.bastidor ? currentState.bastidor.trim().length : 0);
	}
}
