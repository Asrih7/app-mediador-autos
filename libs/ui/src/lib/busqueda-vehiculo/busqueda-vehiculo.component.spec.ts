import { ComponentFixture, TestBed } from '@angular/core/testing';
import { importProvidersFrom } from '@angular/core';
import { provideDesignSystem } from '@helvetia-design/angular';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { BusquedaVehiculoComponent } from './busqueda-vehiculo.component';

describe('BusquedaVehiculoComponent', () => {
	let component: BusquedaVehiculoComponent;
	let fixture: ComponentFixture<BusquedaVehiculoComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [BusquedaVehiculoComponent],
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

		fixture = TestBed.createComponent(BusquedaVehiculoComponent);
		fixture.componentRef.setInput('marcas', []);
		fixture.componentRef.setInput('modelos', []);
		fixture.componentRef.setInput('isSearchingVehiculo', false);
		fixture.componentRef.setInput('isLoadingMarcas', false);
		fixture.componentRef.setInput('isLoadingModelos', false);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
