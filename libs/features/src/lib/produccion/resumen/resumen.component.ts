import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import {
	BrandIconAccidentInsuranceForEmployeesPurple,
	BrandIconAvatarMenPurple,
	BrandIconCarPurple,
	BrandIconCardsPurple,
	BrandIconCreditCardPurple,
	BrandIconCurrentAccountPurple,
	BrandIconEmployeesPurple,
	BrandIconInsurancesPurple,
	BrandIconMobilePaymentDebitCreditCardPurple,
	BrandIconPayoutHowPurple
} from '@helvetia-design/assets';
import { DsButton } from '@helvetia-design/angular';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InsuranceFlowService } from '@mnv-autos/core';
import {
	ConfirmacionContratacionStore,
	ConfiguracionTransversalStore,
	DatosContratacionStore,
	GlobalInsuranceStore,
	IdiomasStore,
	PaisesStore,
	PrimasYCoberturasStore,
	mapToResumenViewData,
	EmisionContratarStore,
	ResumenViewData,
	TuClienteStore,
	ApiResponseFormaPago,
} from '@mnv-autos/data';
import { ResumenDataBlocksComponent } from './sections/resumen-data-blocks/resumen-data-blocks.component';
import { ResumenDetallesComponent } from './sections/resumen-detalles/resumen-detalles.component';
import { FormaPagoViewModel, ResumenPagoFormComponent } from './sections/resumen-pago-form/resumen-pago-form.component';

@Component({
	selector: 'lib-produccion-resumen',
	imports: [
		ReactiveFormsModule,
		ResumenDataBlocksComponent,
		ResumenDetallesComponent,
		ResumenPagoFormComponent,
		DsButton
	],
	templateUrl: './resumen.component.html',
	styleUrl: './resumen.component.scss'
})
export class ResumenComponent {
	private readonly fb = inject(NonNullableFormBuilder);
	private readonly router = inject(Router);
	private readonly destroyRef = inject(DestroyRef);
	protected readonly emisionContratarStore = inject(EmisionContratarStore);
	private readonly confirmacionStore = inject(ConfirmacionContratacionStore);
	protected readonly globalStore = inject(GlobalInsuranceStore);
	private readonly primasStore = inject(PrimasYCoberturasStore);
	private readonly paisesStore = inject(PaisesStore);
	protected readonly transversalStore = inject(ConfiguracionTransversalStore);
	protected readonly flowService = inject(InsuranceFlowService);
	private readonly datosContratacionStore = inject(DatosContratacionStore);
	private readonly clienteStore = inject(TuClienteStore);
	private readonly idiomasStore = inject(IdiomasStore);

	protected insuranceIcon = BrandIconInsurancesPurple;
	protected clienteIcon = BrandIconAvatarMenPurple;
	protected vehiculoIcon = BrandIconCarPurple;
	protected beneficiariosIcon = BrandIconAccidentInsuranceForEmployeesPurple;
	protected intervinientesIcon = BrandIconEmployeesPurple;
	protected primasCoberturasIcon = BrandIconPayoutHowPurple;

	protected readonly opcionesResto = signal<FormaPagoViewModel[]>([]);
	protected readonly opcionesPrimerPago = signal<FormaPagoViewModel[]>([]);

	protected readonly tomador = this.clienteStore.tomador();

	protected resumenForm = this.fb.group({
		recibirDomicilio: [false],
		metodoPago: this.fb.control<string>('BANC', Validators.required),
		primerPagoDiferente: [false],
		metodoPrimerPago: this.fb.control<string>({ value: '', disabled: true }, Validators.required),
		iban: ['', [Validators.required, Validators.pattern(/^ES\d{22}$/)]],
		titularNombre: [this.tomador.nombre ?? '', Validators.required],
		titularPrimerApellido: [this.tomador.primerApellido ?? '', Validators.required],
		titularSegundoApellido: [this.tomador.segundoApellido ?? ''],
		aceptaTerminos: [false, Validators.requiredTrue]
	});

	protected readonly metodoResto = toSignal(this.resumenForm.controls.metodoPago.valueChanges, {
		initialValue: this.resumenForm.controls.metodoPago.value
	});
	protected readonly primerPagoDiferente = toSignal(this.resumenForm.controls.primerPagoDiferente.valueChanges, {
		initialValue: this.resumenForm.controls.primerPagoDiferente.value
	});
	protected readonly metodoPrimerPago = toSignal(this.resumenForm.controls.metodoPrimerPago.valueChanges, {
		initialValue: this.resumenForm.controls.metodoPrimerPago.value
	});
	protected readonly restoDomiciliado = computed(() => this.metodoResto() === 'BANC');

	constructor() {
		this.cargarFormaPago();
		this.idiomasStore.cargarIdiomas();

		const {
			metodoPago,
			primerPagoDiferente,
			metodoPrimerPago,
			iban,
			titularNombre,
			titularPrimerApellido,
			titularSegundoApellido
		} = this.resumenForm.controls;

		metodoPago.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((metodo) => {
			if (metodo === 'BANC') {
				iban.setValidators([Validators.required, Validators.pattern(/^ES\d{22}$/)]);
				titularNombre.setValidators(Validators.required);
				titularPrimerApellido.setValidators(Validators.required);

				[iban, titularNombre, titularPrimerApellido].forEach((control) => control.updateValueAndValidity());

				primerPagoDiferente.enable();
			} else {
				[iban, titularNombre, titularPrimerApellido, titularSegundoApellido].forEach((control) => {
					control.clearValidators();
					control.reset('');
				});

				primerPagoDiferente.setValue(false);
				primerPagoDiferente.disable();
			}
		});

		primerPagoDiferente.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((diferente) => {
			if (diferente) {
				metodoPrimerPago.enable();
			} else {
				metodoPrimerPago.reset('');
				metodoPrimerPago.disable();
			}
		});
	}

	protected readonly viewData = computed<ResumenViewData>(() => {
		return mapToResumenViewData(
			this.clienteStore.state(),
			this.globalStore['vehiculosStore'].state(),
			this.globalStore['conductoresStore'].state(),
			this.primasStore.state(),
			this.paisesStore.options(),
			this.datosContratacionStore.state(),
				this.idiomasStore.options()
		);
	});

	protected onEditarSeccion(stepRoute: string): void {
		this.router.navigate([`/${stepRoute}`]);
	}

	protected onPasoAnterior(): void {
		this.router.navigate(['/produccion/datos-contratacion']);
	}

	protected onProcesarPago(): void {
		// Prevent processing if the form is invalid or another request is currently in-flight
		if (this.resumenForm.invalid || this.primerPagoDiferente() || this.emisionContratarStore.state().isSubmitting)
			return;

		const formValues = this.resumenForm.getRawValue();
		const transversalSnapshot = this.transversalStore.datosConfiguracionTransversal();
		if (!transversalSnapshot) return;

		const { razonSocial, nombre, primerApellido, segundoApellido } = this.clienteStore.tomador();
		const cliente = razonSocial?.trim() || [nombre, primerApellido, segundoApellido].filter(Boolean).join(' ').trim();
		// Los proyectos recuperados pueden tener la prima guardada sin el catálogo de escenarios.
		const primaAnual = this.primasStore.primaSeleccionada() || this.primasStore.state().datosModalidad.primaTotal;

		this.emisionContratarStore.procesarContratacion(
			{ metodoPago: formValues.metodoPago, iban: formValues.iban },
			transversalSnapshot,
			(response) => {
				this.confirmacionStore.guardarRespuesta(response, formValues.recibirDomicilio, cliente, primaAnual);
				this.emisionContratarStore.clear();
				this.globalStore.clearSessionAfterPurchase();
				this.transversalStore.clear();
				this.resumenForm.reset();
				void this.router.navigate(['/confirmacion']);
			}
		);
	}

	//#region Métodos de pago
	private readonly iconosFormaPago: Record<string, string> = {
		BANC: BrandIconMobilePaymentDebitCreditCardPurple,
		TABA: BrandIconCreditCardPurple,
		BIZU: BrandIconCurrentAccountPurple,
		EFEC: BrandIconCardsPurple
	};

	private readonly ordenPrimerRecibo: Record<string, number> = {
		TABA: 1, // Tarjeta Bancaria
		BIZU: 2, // Bizum
		EFEC: 3  // Recibos Físicos
	};

	private readonly ordenSucesivos: Record<string, number> = {
		BANC: 1, // Domiciliación Bancaria
		TABA: 2, // Tarjeta Bancaria
		BIZU: 3, // Bizum
		EFEC: 4  // Recibos Físicos
	};

	private cargarFormaPago() {
		this.emisionContratarStore.obtenerFormaPago(
			(response: ApiResponseFormaPago[]) => {
				response.forEach((catalogo) => {
					switch (catalogo.tipo) {
						case 'sucesivos':
							this.opcionesResto.set(
								this.mapearOpciones(
									this.ordenarOpciones(
										catalogo.opciones,
										this.ordenSucesivos
									)
								)
							);
							break;
						case 'primerRecibo':
							this.opcionesPrimerPago.set(
								this.mapearOpciones(
									this.ordenarOpciones(
										catalogo.opciones,
										this.ordenPrimerRecibo
									)
								)
							);
							break;
						default:
							console.warn('Tipo no reconocido: ', catalogo);
					}
				})
			}
		)
	}

	private ordenarOpciones(
		opciones: ApiResponseFormaPago['opciones'],
		orden: Record<string, number>
	) {
		return [...opciones].sort(
			(a, b) =>
				(orden[a.codigo] ?? Number.MAX_SAFE_INTEGER) -
				(orden[b.codigo] ?? Number.MAX_SAFE_INTEGER)
		);
	}

	private mapearOpciones(
		opciones: ApiResponseFormaPago['opciones']
	): FormaPagoViewModel[] {
		return opciones.map(opcion => ({
			...opcion,
			icono: this.iconosFormaPago[opcion.codigo] ?? BrandIconCardsPurple
		}));
	}
	//#endregion Métodos de pago
}

