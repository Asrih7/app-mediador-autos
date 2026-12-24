import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
	InformacionPolizaComponent,
	PESTANA_HISTORICOS,
	PESTANA_RECIBOS,
	PESTANA_SINIESTROS
} from './informacion-poliza.component';
import { proveedoresDePrueba } from '../testing/test-providers';

describe('InformacionPolizaComponent', () => {
	let component: InformacionPolizaComponent;
	let fixture: ComponentFixture<InformacionPolizaComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [InformacionPolizaComponent],
			providers: [...proveedoresDePrueba()]
		}).compileComponents();

		fixture = TestBed.createComponent(InformacionPolizaComponent);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});

	it('selecciona la pestaña de recibos por defecto', () => {
		expect(component['pestanaActiva']()).toBe(PESTANA_RECIBOS);
	});

	it('cambia la pestaña activa al recibir dsChange', () => {
		const evento = new CustomEvent('dsChange', { detail: { value: PESTANA_SINIESTROS } });

		component['cambiarPestana'](evento);

		expect(component['pestanaActiva']()).toBe(PESTANA_SINIESTROS);
	});

	it('vuelve a recibos cuando se selecciona recibos de nuevo', () => {
		component['cambiarPestana'](new CustomEvent('dsChange', { detail: { value: PESTANA_SINIESTROS } }));
		component['cambiarPestana'](new CustomEvent('dsChange', { detail: { value: PESTANA_RECIBOS } }));

		expect(component['pestanaActiva']()).toBe(PESTANA_RECIBOS);
	});

	it('ignora dsChange anidados de otros componentes', () => {
		const host: HTMLElement = fixture.nativeElement;

		host.querySelector('lib-recibos-tabla')?.dispatchEvent(new CustomEvent('dsChange', { detail: 2, bubbles: true }));
		fixture.detectChanges();

		expect(component['pestanaActiva']()).toBe(PESTANA_RECIBOS);
	});

	it('ignora dsChange con un valor que no es una pestaña (p. ej. el buscador al perder el foco)', () => {
		component['cambiarPestana'](new CustomEvent('dsChange', { detail: { value: PESTANA_SINIESTROS } }));
		component['cambiarPestana'](new CustomEvent('dsChange', { detail: { value: '' } }));

		expect(component['pestanaActiva']()).toBe(PESTANA_SINIESTROS);
	});

	it('mantiene la tabla visible al perder el foco en el buscador', () => {
		component['cambiarPestana'](new CustomEvent('dsChange', { detail: { value: PESTANA_SINIESTROS } }));
		fixture.detectChanges();

		const buscador = (fixture.nativeElement as HTMLElement).querySelector('lib-siniestros-tabla ds-input');
		buscador?.dispatchEvent(new CustomEvent('dsChange', { bubbles: true, detail: { value: null } }));
		fixture.detectChanges();

		expect((fixture.nativeElement as HTMLElement).querySelector('lib-siniestros-tabla')).not.toBeNull();
		expect(component['pestanaActiva']()).toBe(PESTANA_SINIESTROS);
	});

	it('renderiza el grupo de pestañas con sus tres tabs', () => {
		const host: HTMLElement = fixture.nativeElement;

		expect(host.querySelector('ds-tabs')).not.toBeNull();
		expect(host.querySelectorAll('ds-tab').length).toBe(3);
		expect(host.querySelectorAll('ds-tab-panel').length).toBe(3);
	});

	it('muestra los históricos solo al seleccionar su pestaña', () => {
		const host: HTMLElement = fixture.nativeElement;
		const tabs = host.querySelector('ds-tabs');
		expect(host.querySelector('lib-historicos-tabla')).toBeNull();

		tabs?.dispatchEvent(new CustomEvent('dsChange', { detail: { value: PESTANA_HISTORICOS } }));
		fixture.detectChanges();
		expect(host.querySelector('lib-historicos-tabla')).not.toBeNull();

		tabs?.dispatchEvent(new CustomEvent('dsChange', { detail: { value: PESTANA_RECIBOS } }));
		fixture.detectChanges();
		expect(host.querySelector('lib-historicos-tabla')).toBeNull();
	});

	it('muestra la tabla de siniestros solo en la pestaña siniestros', () => {
		const host: HTMLElement = fixture.nativeElement;

		expect(host.querySelector('lib-siniestros-tabla')).toBeNull();

		component['cambiarPestana'](new CustomEvent('dsChange', { detail: { value: PESTANA_SINIESTROS } }));
		fixture.detectChanges();

		expect(host.querySelector('lib-siniestros-tabla')).not.toBeNull();

		component['cambiarPestana'](new CustomEvent('dsChange', { detail: { value: PESTANA_RECIBOS } }));
		fixture.detectChanges();

		expect(host.querySelector('lib-siniestros-tabla')).toBeNull();
	});
});
