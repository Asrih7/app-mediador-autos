import { ComponentFixture, TestBed } from '@angular/core/testing';
import { importProvidersFrom } from '@angular/core';
import { provideDesignSystem } from '@helvetia-design/angular';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { AltaComponent } from './alta.component';

describe('AltaComponent', () => {
	let component: AltaComponent;
	let fixture: ComponentFixture<AltaComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AltaComponent],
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

		fixture = TestBed.createComponent(AltaComponent);
		fixture.componentRef.setInput('state', { fechaInicio: null, confirmacion: false });
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
