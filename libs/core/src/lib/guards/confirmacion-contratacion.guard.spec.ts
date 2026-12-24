import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, UrlTree } from '@angular/router';
import { ConfirmacionContratacionStore } from '@mnv-autos/data';
import { confirmacionContratacionGuard } from './confirmacion-contratacion.guard';

describe('confirmacionContratacionGuard', () => {
	const urlTree = {} as UrlTree;
	const createUrlTree = vi.fn(() => urlTree);

	function runGuard(resultado: unknown) {
		TestBed.configureTestingModule({
			providers: [
				{ provide: ConfirmacionContratacionStore, useValue: { resultado: signal(resultado) } },
				{ provide: Router, useValue: { createUrlTree } }
			]
		});

		return TestBed.runInInjectionContext(() => confirmacionContratacionGuard({} as never, {} as never));
	}

	beforeEach(() => createUrlTree.mockClear());

	it('permite la ruta cuando hay una contratación confirmada', () => {
		expect(runGuard({ numeroPoliza: '1' })).toBe(true);
		expect(createUrlTree).not.toHaveBeenCalled();
	});

	it('redirige a tu-cliente cuando no hay contratación confirmada', () => {
		expect(runGuard(null)).toBe(urlTree);
		expect(createUrlTree).toHaveBeenCalledWith(['/tu-cliente']);
	});
});
