import { ComponentFixture, TestBed } from '@angular/core/testing';
import { createEmptyPerson } from '@mnv-autos/shared';
import { DatosClienteComponent } from './datos-cliente.component';
import { proveedoresDePrueba } from '../../../testing/test-providers';

describe('DatosClienteComponent', () => {
	let component: DatosClienteComponent;
	let fixture: ComponentFixture<DatosClienteComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [DatosClienteComponent],
			providers: [...proveedoresDePrueba()]
		}).compileComponents();

		fixture = TestBed.createComponent(DatosClienteComponent);
		fixture.componentRef.setInput('state', createEmptyPerson());
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
