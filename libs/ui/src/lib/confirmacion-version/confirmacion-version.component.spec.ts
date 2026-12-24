import { ComponentFixture, TestBed } from '@angular/core/testing';
import { importProvidersFrom } from '@angular/core';
import { provideDesignSystem } from '@helvetia-design/angular';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { ConfirmacionVersionComponent } from './confirmacion-version.component';

describe('ConfirmacionVersionComponent', () => {
	let component: ConfirmacionVersionComponent;
	let fixture: ComponentFixture<ConfirmacionVersionComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ConfirmacionVersionComponent],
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

		fixture = TestBed.createComponent(ConfirmacionVersionComponent);
		fixture.componentRef.setInput('listaVersiones', []);
		fixture.componentRef.setInput('cargandoVersiones', false);
		fixture.componentRef.setInput('marcaYModelo', '');
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
