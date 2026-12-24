import type { ResumenViewData } from '@mnv-autos/data';

const INTERVINIENTE = { nombre: 'Ana Pérez', documento: '12345678Z', fechaNacimiento: '01/01/1980' };

/** Resumen mínimo pero completo para montar los componentes del resumen en tests. */
export const RESUMEN_VIEW_DATA: ResumenViewData = {
	tomadorNombre: 'Ana Pérez',
	vehiculoResumen: 'Marca Modelo',
	modalidad: 'Todo riesgo',
	primaTotal: '300 €',
	inicioCobertura: '01/01/2027',
	finCobertura: '01/01/2028',
	cliente: {
		nombre: 'Ana Pérez',
		documento: '12345678Z',
		fechaNacimiento: '01/01/1980',
		nacionalidad: 'ES',
		direccion: 'Calle Mayor 1',
		codigoPostal: '28001',
		localidad: 'Madrid'
	},
	vehiculo: {
		version: 'Versión',
		fechaMatriculation: '01/01/2020',
		remolque: 'No',
		carroceria: 'Berlina',
		uso: 'Particular',
		accesoriosDeclarados: '0 €'
	},
	intervinientes: {
		tomador: INTERVINIENTE,
		tomadorEsPropietario: true,
		tomadorEsConductorHabitual: true,
		conductoresOcasionales: []
	},
	coberturas: {
		modalidad: 'Todo riesgo',
		fraccionamiento: { label: 'Anual', value: 'A' },
		incluidas: ['Responsabilidad civil'],
		opcionales: []
	}
};
