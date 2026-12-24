import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { provideDesignSystem } from '@helvetia-design/angular';
import { TranslocoService, TranslocoTestingModule } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { ConfirmacionContratacionStore } from '@mnv-autos/data';
import { ConfirmacionContratacionComponent } from './confirmacion-contratacion.component';

describe('ConfirmacionContratacionComponent', () => {
	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [
				ConfirmacionContratacionComponent,
				TranslocoTestingModule.forRoot({
					langs: {
						es: {
							features: {
								produccion: {
									confirmacion: {
										seguro_contratado: {
											pendiente_titulo: 'Confirmación pendiente',
											pendiente_descripcion: 'El pago se ha procesado.',
											inicio: 'Inicio'
										}
									}
								}
							}
						}
					},
					translocoConfig: { defaultLang: 'es', availableLangs: ['es'] },
					preloadLangs: true
				})
			],
			providers: [provideHttpClient(), { provide: Router, useValue: { navigate: vi.fn() } }, provideDesignSystem()]
		}).compileComponents();
		await firstValueFrom(TestBed.inject(TranslocoService).load('es'));
	});

	it('muestra la póliza emitida con el cliente y la prima anual', async () => {
		const store = TestBed.inject(ConfirmacionContratacionStore);
		store.guardarRespuesta({ lineaNegocio: 'AUT', idPoliza: '1', numPoliza: '000123' }, true, 'Eva López', 472.35);
		const fixture = TestBed.createComponent(ConfirmacionContratacionComponent);
		fixture.detectChanges();
		await fixture.whenStable();
		fixture.detectChanges();

		const contenido: HTMLElement = fixture.nativeElement;
		expect(contenido.textContent).toContain('000123');
		expect(contenido.textContent).toContain('Eva López');
		expect(contenido.textContent).toContain('472,35');
		expect(contenido.textContent).not.toContain('Confirmación pendiente');
	});

	it('muestra confirmación pendiente sin pedir otro pago y borra el estado al salir', async () => {
		const store = TestBed.inject(ConfirmacionContratacionStore);
		store.guardarRespuesta({ lineaNegocio: 'AUT', idPoliza: '1', numPoliza: '' }, true, 'Ana García', 369);

		const fixture = TestBed.createComponent(ConfirmacionContratacionComponent);
		fixture.detectChanges();
		await fixture.whenStable();
		fixture.detectChanges();
		const contenido: HTMLElement = fixture.nativeElement;
		expect(contenido.textContent).toContain('Confirmación pendiente');
		expect(contenido.textContent).toContain('El pago se ha procesado.');
		expect(contenido.textContent).not.toContain('Procesar pago');

		fixture.destroy();
		expect(store.resultado()).toBeNull();
	});
});
