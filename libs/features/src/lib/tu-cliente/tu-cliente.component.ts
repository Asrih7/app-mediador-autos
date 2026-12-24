import { Component, computed, effect, inject, OnInit } from '@angular/core';
import { DsCard, DsCardContent, DsModalService, DsNotification } from '@helvetia-design/angular';
import { GoogleAutocompleteService, GlobalInsuranceStore, TuClienteStore } from '@mnv-autos/data';
import { AvisoNoEncontradoComponent } from '@mnv-autos/ui';
import {
	ClienteBusquedaComponent,
	DatosPersonalesComponent,
	DatosPersonalesUiState,
	DireccionClienteComponent,
	fromDatosPersonalesUi,
	toDatosPersonalesUi,
	UI_AUTOCOMPLETE_ENGINE
} from '@mnv-autos/ui';
import { TranslocoDirective } from '@jsverse/transloco';
import { DOCUMENT_TYPES, esTipoDocumentoCliente, toDocumentType } from '@mnv-autos/shared';

@Component({
	selector: 'lib-tu-cliente',
	imports: [
		DsCard,
		DsCardContent,
		DsNotification,
		ClienteBusquedaComponent,
		DireccionClienteComponent,
		DatosPersonalesComponent,
		TranslocoDirective
	],
	templateUrl: './tu-cliente.component.html',
	providers: [
		{
			provide: UI_AUTOCOMPLETE_ENGINE,
			useExisting: GoogleAutocompleteService
		}
	]
})
export class TuClienteComponent implements OnInit {
	public readonly store = inject(TuClienteStore);
	private readonly globalInsuranceStore = inject(GlobalInsuranceStore);
	private readonly modalService = inject(DsModalService);

	protected documentTypes = DOCUMENT_TYPES;
	protected readonly datosPersonales = computed(() => toDatosPersonalesUi(this.store.tomador()));

	ngOnInit(): void {
		this.store.cargarPaises();
	}

	constructor() {
		effect(async () => {
			const flujo = this.store.state().flujoBusqueda;

			if (flujo === 'NO_ENCONTRADO_AVISO') {
				const modalRef = await this.modalService.create(AvisoNoEncontradoComponent, undefined, { closable: false });

				const { data } = (await modalRef.onDidDismiss()) as { data?: { action: 'RETRY' | 'MANUAL' } };

				if (data?.action === 'RETRY') {
					this.store.limpiarYBuscarDeNuevo();
				} else if (data?.action === 'MANUAL') {
					this.store.activarCompletarDatosManual();
				}
			}
		});
	}

	protected onTipoDocumentoChange(event: CustomEvent<string | string[] | undefined>): void {
		const rawValue = event.detail;
		const value = Array.isArray(rawValue) ? rawValue[0] : rawValue;

		if (esTipoDocumentoCliente(value)) {
			this.store.updateTomador({ documento: toDocumentType(value) });
		}
	}

	protected onBuscadorKeyPress(event: CustomEvent<KeyboardEvent>, queryValue: string | undefined): void {
		if (event.detail && event.detail.key === 'Enter') {
			this.store.buscarCliente(queryValue);
		}
	}

	/**
	 * Map the incoming generic UI event data into the strict domain store types
	 */
	protected onDatosPersonalesChange(updatedFields: Partial<DatosPersonalesUiState>): void {
		this.store.updateTomador(fromDatosPersonalesUi(updatedFields));
	}
}
