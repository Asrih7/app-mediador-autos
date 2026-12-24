import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import type { ApiIdiomaResponse } from '../dtos/gestion-proyecto-response.dto';
import { ProduccionApiService } from '../services/api/produccion-api.service';
import { IdiomasStore } from './idiomas.store';

describe('IdiomasStore', () => {
	let store: IdiomasStore;
	let requests: Subject<ApiIdiomaResponse[]>[];

	beforeEach(() => {
		requests = [];
		TestBed.configureTestingModule({
			providers: [
				{
					provide: ProduccionApiService,
					useValue: {
						obtenerIdiomas: () => {
							const request = new Subject<ApiIdiomaResponse[]>();
							requests.push(request);
							return request.asObservable();
						}
					}
				}
			]
		});
		store = TestBed.inject(IdiomasStore);
	});

	it('transforma codigo y descripcion en opciones value/label', () => {
		store.cargarIdiomas();

		requests[0].next([
			{ codigo: 'ES', descripcion: 'Español' },
			{ codigo: 'CA', descripcion: 'Català' }
		]);
		requests[0].complete();

		expect(store.options()).toEqual([
			{ value: 'ES', label: 'Español' },
			{ value: 'CA', label: 'Català' }
		]);
	});

	it('no vuelve a llamar al servicio cuando ya tiene idiomas cargados', () => {
		store.cargarIdiomas();
		requests[0].next([{ codigo: 'ES', descripcion: 'Español' }]);

		store.cargarIdiomas();

		expect(requests).toHaveLength(1);
		expect(store.options()).toEqual([{ value: 'ES', label: 'Español' }]);
	});

	it('ante un error deja la lista vacía sin lanzar excepción', () => {
		store.cargarIdiomas();

		expect(() => requests[0].error(new Error('network'))).not.toThrow();
		expect(store.options()).toEqual([]);
	});

	it('permite reintentar tras un error', () => {
		store.cargarIdiomas();
		requests[0].error(new Error('network'));

		store.cargarIdiomas();
		expect(requests).toHaveLength(2);

		requests[1].next([{ codigo: 'ES', descripcion: 'Español' }]);
		expect(store.options()).toEqual([{ value: 'ES', label: 'Español' }]);
	});

	it('una respuesta vacía deja la lista vacía y permite reintentar', () => {
		store.cargarIdiomas();
		requests[0].next([]);
		expect(store.options()).toEqual([]);

		store.cargarIdiomas();
		expect(requests).toHaveLength(2);
	});
});
