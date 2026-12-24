import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GrupoEscenarios, PrimasYCoberturasStore } from '@mnv-autos/data';
import { PrimasYCoberturasComponent } from './primas-y-coberturas.component';
import { proveedoresDePrueba } from '../testing/test-providers';

describe('PrimasYCoberturasComponent', () => {
	let component: PrimasYCoberturasComponent;
	let fixture: ComponentFixture<PrimasYCoberturasComponent>;
	let cotizar: ReturnType<typeof vi.fn>;
	let cargarCampos: ReturnType<typeof vi.fn>;
	let modalidadesAgrupadas: ReturnType<typeof signal<GrupoEscenarios[]>>;
	let grupoSeleccionado: ReturnType<typeof signal<string | null>>;
	let escenarioSeleccionado: ReturnType<typeof signal<string>>;

	beforeEach(async () => {
		cotizar = vi.fn();
		cargarCampos = vi.fn();
		modalidadesAgrupadas = signal<GrupoEscenarios[]>([]);
		grupoSeleccionado = signal<string | null>(null);
		escenarioSeleccionado = signal<string>('');

		await TestBed.configureTestingModule({
			imports: [PrimasYCoberturasComponent],
			providers: [
				...proveedoresDePrueba(),
				{
					provide: PrimasYCoberturasStore,
					useValue: {
						modalidadesAgrupadas,
						grupoSeleccionado,
						escenarioSeleccionado,
						cargarCampos,
						cotizar
					}
				}
			]
		})
			.overrideComponent(PrimasYCoberturasComponent, { set: { imports: [], template: '' } })
			.compileComponents();

		fixture = TestBed.createComponent(PrimasYCoberturasComponent);
		component = fixture.componentInstance;
	});

	it('loads configuration and requests the price grid when it is empty', () => {
		fixture.detectChanges();

		expect(cargarCampos).toHaveBeenCalledOnce();
		expect(cotizar).toHaveBeenCalledOnce();
	});

	it('requests the price grid on init even when it is already loaded', () => {
		modalidadesAgrupadas.set([
			{ codigo: 'TERCEROS', descripcion: 'Terceros', orden: 1, coberturasOpcionales: [], escenarios: [] }
		]);

		fixture.detectChanges();

		// El componente siempre recotiza al entrar; el store evita las peticiones simultáneas
		expect(cargarCampos).toHaveBeenCalledOnce();
		expect(cotizar).toHaveBeenCalledOnce();
	});

	it('exposes the optional coverages of the selected scenario', () => {
		const coberturasOpcionales = [
			{ codigo: 'CXC', descripcion: 'Coche por coche', contratada: false, codigoRelacion: 'TERCEROS' }
		];
		modalidadesAgrupadas.set([
			{
				codigo: 'TERCEROS',
				descripcion: 'Terceros',
				orden: 1,
				coberturasOpcionales: [],
				escenarios: [{ codigo: 'T1', coberturasOpcionales }] as never
			}
		]);
		grupoSeleccionado.set('TERCEROS');
		escenarioSeleccionado.set('T1');

		expect(component.coberturasOpcionales()).toBe(coberturasOpcionales);
	});
});
