import { ComponentFixture, TestBed } from '@angular/core/testing';
import { importProvidersFrom } from '@angular/core';
import { provideDesignSystem } from '@helvetia-design/angular';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { createInitialSeguroAnteriorState } from '@mnv-autos/shared';
import { SeguroAnteriorComponent } from './seguro-anterior.component';

describe('SeguroAnteriorComponent', () => {
	let component: SeguroAnteriorComponent;
	let fixture: ComponentFixture<SeguroAnteriorComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [SeguroAnteriorComponent],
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

		fixture = TestBed.createComponent(SeguroAnteriorComponent);
		fixture.componentRef.setInput('state', createInitialSeguroAnteriorState());
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
