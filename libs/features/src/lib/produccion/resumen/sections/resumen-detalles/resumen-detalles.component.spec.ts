import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RESUMEN_VIEW_DATA } from '../../../../testing/resumen-view-data';
import { ResumenDetallesComponent } from './resumen-detalles.component';
import { proveedoresDePrueba } from '../../../../testing/test-providers';

describe('ResumenDetallesComponent', () => {
	let component: ResumenDetallesComponent;
	let fixture: ComponentFixture<ResumenDetallesComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ResumenDetallesComponent],
			providers: [...proveedoresDePrueba()]
		}).compileComponents();

		fixture = TestBed.createComponent(ResumenDetallesComponent);
		fixture.componentRef.setInput('data', RESUMEN_VIEW_DATA);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
