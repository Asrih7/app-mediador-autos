import { ComponentFixture, TestBed } from '@angular/core/testing';
import { importProvidersFrom } from '@angular/core';
import { provideDesignSystem } from '@helvetia-design/angular';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { ClienteBusquedaComponent } from './cliente-busqueda.component';

describe('ClienteBusquedaComponent', () => {
	let component: ClienteBusquedaComponent;
	let fixture: ComponentFixture<ClienteBusquedaComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ClienteBusquedaComponent],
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

		fixture = TestBed.createComponent(ClienteBusquedaComponent);
		fixture.componentRef.setInput('isSearching', false);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
