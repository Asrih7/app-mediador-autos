export type EstadoSuplemento = 'pendiente_peritaje' | 'registrado' | 'rechazado';

export interface SuplementoFila {
	cliente: string;
	fechaGrabacion: string;
	fechaEfecto: string;
	codigoUsuario: string;
	estado: EstadoSuplemento;
}

export const SUPLEMENTOS_MOCK: readonly SuplementoFila[] = [
	{
		cliente: 'Marta Sánchez Ruiz',
		fechaGrabacion: '10/09/2026 15:00',
		fechaEfecto: '10/12/2026 00:00',
		codigoUsuario: '0034 · Mediación Levante',
		estado: 'pendiente_peritaje'
	}
];

export interface TareaPendiente {
	nombre: string;
	vence: string;
}

export const TAREAS_PENDIENTES_MOCK: readonly TareaPendiente[] = [
	{ nombre: 'Subir DNI', vence: '10/12/2026' },
	{ nombre: 'Peritaje', vence: '10/12/2026' },
	{ nombre: 'Vinculación Autohelp', vence: '15/03/2027' }
];
