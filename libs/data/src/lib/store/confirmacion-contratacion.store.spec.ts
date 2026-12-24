import { ConfirmacionContratacionStore } from './confirmacion-contratacion.store';

const respuesta = { lineaNegocio: 'AUT', idPoliza: '1', numPoliza: '000123' };

describe('ConfirmacionContratacionStore', () => {
	it('conserva el número de emisión, el cliente y la prima anual', () => {
		const store = new ConfirmacionContratacionStore();
		store.guardarRespuesta(respuesta, true, 'Ana García', 419.25);
		expect(store.resultado()).toMatchObject({
			tipo: 'contratada',
			recibirDomicilio: true,
			poliza: { numeroPoliza: '000123', cliente: 'Ana García', primaAnual: 419.25 }
		});

		store.limpiar();
		expect(store.resultado()).toBeNull();
	});

	it('mantiene la confirmación pendiente si falta alguno de los datos reales', () => {
		const store = new ConfirmacionContratacionStore();
		store.guardarRespuesta({ ...respuesta, numPoliza: '' }, false, 'Ana García', 369);
		expect(store.resultado()?.tipo).toBe('pendiente');
		store.guardarRespuesta(respuesta, false, '', 369);
		expect(store.resultado()?.tipo).toBe('pendiente');
		store.guardarRespuesta(respuesta, false, 'Ana García', 0);
		expect(store.resultado()?.tipo).toBe('pendiente');
	});
});
