import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideDesignSystem } from '@helvetia-design/angular';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { HistoricosTablaComponent } from './historicos-tabla.component';

describe('HistoricosTablaComponent', () => {
	let fixture: ComponentFixture<HistoricosTablaComponent>;
	let host: HTMLElement;

	const numeros = () => Array.from(host.querySelectorAll('tbody tr td:first-child'), (td) => td.textContent?.trim());

	function buscar(termino: string): void {
		host.querySelector('ds-input')?.dispatchEvent(new CustomEvent('dsInput', { detail: termino }));
		fixture.detectChanges();
	}

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [
				HistoricosTablaComponent,
				TranslocoTestingModule.forRoot({
					langs: { es: { informacion_poliza: { historicos: { pendiente_peritaje: 'Pendiente de peritaje' } } } },
					translocoConfig: { defaultLang: 'es', availableLangs: ['es'] },
					preloadLangs: true
				})
			],
			providers: [provideDesignSystem()]
		}).compileComponents();

		fixture = TestBed.createComponent(HistoricosTablaComponent);
		host = fixture.nativeElement;
		await fixture.whenStable();
		fixture.detectChanges();
	});

	it('muestra las siete columnas, las tres modificaciones y una sola notificación', () => {
		expect(host.querySelectorAll('thead ds-button')).toHaveLength(7);
		expect(numeros()).toEqual(['2', '1', '0']);
		expect(host.querySelector('tbody tr td:nth-child(4)')?.textContent).toBe('0034');
		expect(host.querySelectorAll('ds-tag')).toHaveLength(1);
		expect(host.querySelector('ds-tag')?.textContent).toContain('Pendiente de peritaje');
	});

	it('busca en los campos visibles sin distinguir tildes ni mayúsculas y permite limpiar el filtro', () => {
		buscar('creacion POLIZA');
		expect(numeros()).toEqual(['0']);
		buscar('peritaje');
		expect(numeros()).toEqual(['2']);
		buscar('8:55');
		expect(numeros()).toEqual(['1']);
		buscar('inexistente');
		expect(host.querySelector('[role="status"]')).not.toBeNull();
		buscar('');
		expect(numeros()).toEqual(['2', '1', '0']);
	});

	it('ordena cronológicamente las fechas de grabación y efecto en ambos sentidos', () => {
		for (const indice of [4, 5]) {
			const cabecera = host.querySelectorAll('thead th')[indice];
			const boton = cabecera.querySelector('ds-button');
			boton?.dispatchEvent(new CustomEvent('dsClick'));
			fixture.detectChanges();
			expect(cabecera.getAttribute('aria-sort')).toBe('ascending');
			expect(numeros()).toEqual(['0', '1', '2']);
			boton?.dispatchEvent(new CustomEvent('dsClick'));
			fixture.detectChanges();
			expect(cabecera.getAttribute('aria-sort')).toBe('descending');
			expect(numeros()).toEqual(['2', '1', '0']);
		}
	});
});
