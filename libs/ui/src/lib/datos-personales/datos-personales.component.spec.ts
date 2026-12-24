import { ComponentFixture, TestBed } from '@angular/core/testing';
import { importProvidersFrom } from '@angular/core';
import { provideDesignSystem } from '@helvetia-design/angular';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { createEmptyPerson } from '@mnv-autos/shared';
import { toDatosPersonalesUi } from './datos-personales.adapter';
import { DatosPersonalesComponent } from './datos-personales.component';

describe('DatosPersonalesComponent', () => {
	let component: DatosPersonalesComponent;
	let fixture: ComponentFixture<DatosPersonalesComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DatosPersonalesComponent],
			providers: [
				importProvidersFrom(
					TranslocoTestingModule.forRoot({
						langs: {
							es: {
								'features.cliente.validacion.error_title': 'Error',
								'features.cliente.sections.datos_personales.error_nacionalidades': 'No se pudieron cargar los países.'
							}
						},
						translocoConfig: { defaultLang: 'es', availableLangs: ['es'] },
						preloadLangs: true
					})
				),
				provideDesignSystem()
			]
		}).compileComponents();

		fixture = TestBed.createComponent(DatosPersonalesComponent);
		fixture.componentRef.setInput('state', toDatosPersonalesUi(createEmptyPerson()));
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('muestra el error traducido si no se cargan las nacionalidades para un NIE', async () => {
		fixture.componentRef.setInput('state', { tipoDocumento: 'NIE' });
		fixture.componentRef.setInput('nationalitiesError', true);
		await fixture.whenStable();

		const aviso = fixture.nativeElement.querySelector('ds-notification');
		expect(aviso.heading).toBe('Error');
		expect(aviso.textContent).toContain('No se pudieron cargar los países.');
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
