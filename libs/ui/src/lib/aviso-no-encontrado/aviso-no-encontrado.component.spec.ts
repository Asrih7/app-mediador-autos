import { ComponentFixture, TestBed } from '@angular/core/testing';
import { importProvidersFrom } from '@angular/core';
import { provideDesignSystem } from '@helvetia-design/angular';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { DsModalRef } from '@helvetia-design/angular';
import { AvisoNoEncontradoComponent } from './aviso-no-encontrado.component';

describe('AvisoNoEncontradoComponent', () => {
	let component: AvisoNoEncontradoComponent;
	let fixture: ComponentFixture<AvisoNoEncontradoComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AvisoNoEncontradoComponent],
			providers: [
				importProvidersFrom(
					TranslocoTestingModule.forRoot({
						langs: { es: {} },
						translocoConfig: { defaultLang: 'es' },
						preloadLangs: true
					})
				),
				provideDesignSystem(),
				{ provide: DsModalRef, useValue: { dismiss: vi.fn() } }
			]
		}).compileComponents();

		fixture = TestBed.createComponent(AvisoNoEncontradoComponent);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
