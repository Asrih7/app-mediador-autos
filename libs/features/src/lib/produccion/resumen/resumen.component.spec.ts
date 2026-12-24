import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { InsuranceFlowService } from '@mnv-autos/core';
import {
	ConfiguracionTransversalStore,
	ConfirmacionContratacionStore,
	DatosContratacionStore,
	EmisionContratarStore,
	GlobalInsuranceStore,
	ApiResponseFormaPago,
	IdiomasStore,
	PrimasYCoberturasStore,
	TuClienteStore,
	PaisesStore
} from '@mnv-autos/data';
import { proveedoresDePrueba } from '../../testing/test-providers';
import { ResumenComponent } from './resumen.component';

describe('ResumenComponent: medios de pago', () => {
	let component: ResumenComponent;
	let fixture: ComponentFixture<ResumenComponent>;
	let procesarContratacion: ReturnType<typeof vi.fn>;

	beforeEach(async () => {
		procesarContratacion = vi.fn();
		await TestBed.configureTestingModule({
			imports: [ResumenComponent],
			providers: [
				...proveedoresDePrueba(),
				{ provide: IdiomasStore, useValue: { cargarIdiomas: vi.fn() } },
				{ provide: TuClienteStore, useValue: { tomador: signal({ nombre: 'Eva', primerApellido: 'López' }) } },
				{
					provide: PrimasYCoberturasStore,
					useValue: { primaSeleccionada: signal(472.35), state: signal({ datosModalidad: { primaTotal: 200 } }) }
				},
				{ provide: Router, useValue: { navigate: vi.fn() } },
				{ provide: InsuranceFlowService, useValue: {} },
				{ provide: GlobalInsuranceStore, useValue: { clearSessionAfterPurchase: vi.fn() } },
				{ provide: PaisesStore, useValue: { options: signal([]) } },
				{
					provide: ConfiguracionTransversalStore,
					useValue: { datosConfiguracionTransversal: () => ({}), clear: vi.fn() }
				},
				{ provide: DatosContratacionStore, useValue: { state: signal(null) } },
				{
					provide: EmisionContratarStore,
					useValue: {
						state: signal({ numPoliza: null, isSubmitting: false, errorMsg: null }),
						obtenerFormaPago: (callback: (datos: ApiResponseFormaPago[]) => void) =>
							callback([
								{
									tipo: 'sucesivos',
									opciones: [
										{ codigo: 'BANC', descripcion: 'Banco' },
										{ codigo: 'TABA', descripcion: 'Tarjeta' }
									]
								},
								{
									tipo: 'primerRecibo',
									opciones: [
										{ codigo: 'TABA', descripcion: 'Tarjeta' },
										{ codigo: 'BIZU', descripcion: 'Bizum' },
										{ codigo: 'EFEC', descripcion: 'Efectivo' }
									]
								}
							]),
						procesarContratacion,
						clear: vi.fn()
					}
				}
			]
		})
			.overrideComponent(ResumenComponent, { set: { template: '' } })
			.compileComponents();

		fixture = TestBed.createComponent(ResumenComponent);
		component = fixture.componentInstance;
	});

	it('ofrece las opciones correctas y comienza con domiciliación', () => {
		expect(component['opcionesResto']().map(({ codigo }) => codigo)).toEqual(['BANC', 'TABA']);
		expect(component['opcionesPrimerPago']().map(({ codigo }) => codigo)).toEqual(['TABA', 'BIZU', 'EFEC']);
		expect(component['restoDomiciliado']()).toBe(true);
		expect(component['resumenForm'].controls.metodoPrimerPago.disabled).toBe(true);
	});

	it('muestra el primer pago sin preselección', () => {
		const { primerPagoDiferente, metodoPrimerPago } = component['resumenForm'].controls;
		primerPagoDiferente.setValue(true);
		expect(metodoPrimerPago.enabled).toBe(true);
		expect(metodoPrimerPago.value).toBe('');

		metodoPrimerPago.setValue('BIZU');
		expect(metodoPrimerPago.valid).toBe(true);

		primerPagoDiferente.setValue(false);
		expect(metodoPrimerPago.value).toBe('');
		expect(metodoPrimerPago.disabled).toBe(true);
	});

	it('al pasar a tarjeta limpia el primer pago y los datos bancarios', () => {
		const { metodoPago, primerPagoDiferente, metodoPrimerPago, iban, titularNombre, titularPrimerApellido } =
			component['resumenForm'].controls;
		iban.setValue('ES0000000000000000000000');
		titularNombre.setValue('Ana');
		titularPrimerApellido.setValue('Pérez');
		primerPagoDiferente.setValue(true);
		metodoPrimerPago.setValue('BIZU');

		metodoPago.setValue('TABA');
		expect(primerPagoDiferente.value).toBe(false);
		expect(primerPagoDiferente.disabled).toBe(true);
		expect(metodoPrimerPago.value).toBe('');
		expect(metodoPrimerPago.disabled).toBe(true);
		expect(iban.value).toBe('');
		expect(titularNombre.value).toBe('');
		expect(titularPrimerApellido.value).toBe('');
		expect(iban.valid).toBe(true);

		metodoPago.setValue('BANC');
		expect(primerPagoDiferente.enabled).toBe(true);
		expect(iban.hasError('required')).toBe(true);
	});

	it('bloquea el primer pago diferente y solo envía el contrato actual', () => {
		const form = component['resumenForm'];
		form.patchValue({
			iban: 'ES0000000000000000000000',
			titularNombre: 'Ana',
			titularPrimerApellido: 'Pérez',
			aceptaTerminos: true
		});
		expect(form.valid).toBe(true);
		form.controls.primerPagoDiferente.setValue(true);
		form.controls.metodoPrimerPago.setValue('TABA');
		expect(form.valid).toBe(true);
		component['onProcesarPago']();
		expect(procesarContratacion).not.toHaveBeenCalled();

		form.controls.primerPagoDiferente.setValue(false);
		component['onProcesarPago']();
		expect(procesarContratacion).toHaveBeenCalledOnce();
		expect(procesarContratacion.mock.calls[0][0]).toEqual({
			metodoPago: 'BANC',
			iban: 'ES0000000000000000000000'
		});
	});

	it('conserva la elección de domicilio y confirma con el tomador, la prima sin confundirla con la franquicia y el número emitido', () => {
		const form = component['resumenForm'];
		form.patchValue({
			iban: 'ES0000000000000000000000',
			titularNombre: 'Ana',
			titularPrimerApellido: 'Pérez',
			aceptaTerminos: true,
			recibirDomicilio: true
		});
		expect(form.valid).toBe(true);

		component['onProcesarPago']();
		const respuesta = { lineaNegocio: 'AUT', idPoliza: '1', numPoliza: '000123' };
		procesarContratacion.mock.calls[0][2](respuesta);

		expect(TestBed.inject(ConfirmacionContratacionStore).resultado()).toMatchObject({
			tipo: 'contratada',
			poliza: { numeroPoliza: '000123', cliente: 'Eva López', primaAnual: 472.35 },
			recibirDomicilio: true
		});
		expect(TestBed.inject(EmisionContratarStore).clear).toHaveBeenCalledOnce();
		expect(TestBed.inject(GlobalInsuranceStore).clearSessionAfterPurchase).toHaveBeenCalledOnce();
		expect(TestBed.inject(ConfiguracionTransversalStore).clear).toHaveBeenCalledOnce();
		expect(TestBed.inject(Router).navigate).toHaveBeenCalledWith(['/confirmacion']);
	});

	it('mantiene el envío actual para tarjeta en el resto de pagos', () => {
		const form = component['resumenForm'];
		form.patchValue({ aceptaTerminos: true });
		form.controls.metodoPago.setValue('TABA');
		expect(form.valid).toBe(true);

		component['onProcesarPago']();
		expect(procesarContratacion.mock.calls[0][0]).toEqual({
			metodoPago: 'TABA',
			iban: ''
		});
	});
});
