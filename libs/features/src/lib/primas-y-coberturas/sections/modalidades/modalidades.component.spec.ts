import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalidadesComponent } from './modalidades.component';
import { proveedoresDePrueba } from '../../../testing/test-providers';

describe('ModalidadesComponent', () => {
	let component: ModalidadesComponent;
	let fixture: ComponentFixture<ModalidadesComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [ModalidadesComponent],
			providers: [...proveedoresDePrueba()]
		}).compileComponents();

		fixture = TestBed.createComponent(ModalidadesComponent);
		fixture.componentRef.setInput('modalidadesAgrupadas', []);
		fixture.componentRef.setInput('seleccionGrupo', null);
		fixture.componentRef.setInput('escenarioSeleccionado', '');
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
