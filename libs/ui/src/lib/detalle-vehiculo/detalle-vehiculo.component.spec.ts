import { ComponentFixture, TestBed } from '@angular/core/testing';
import { importProvidersFrom } from '@angular/core';
import { provideDesignSystem } from '@helvetia-design/angular';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { createInitialVehiculoStateData } from '@mnv-autos/shared';
import { DetalleVehiculoComponent } from './detalle-vehiculo.component';

describe('DetalleVehiculoComponent', () => {
	let component: DetalleVehiculoComponent;
	let fixture: ComponentFixture<DetalleVehiculoComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DetalleVehiculoComponent],
			providers: [
				importProvidersFrom(
					TranslocoTestingModule.forRoot({
						langs: { es: {} },
						translocoConfig: { defaultLang: 'es' },
						preloadLangs: true
					})
				),
				provideDesignSystem()
			]
		}).compileComponents();

		fixture = TestBed.createComponent(DetalleVehiculoComponent);
		fixture.componentRef.setInput('flowState', createInitialVehiculoStateData());
		fixture.componentRef.setInput('tiposCarroceria', []);
		fixture.componentRef.setInput('tiposDeUso', []);
		fixture.componentRef.setInput('cargandoCarrocerias', false);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
