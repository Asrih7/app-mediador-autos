export interface Historico {
	readonly numero: number;
	readonly categoria: string;
	readonly tipoModificacion: string;
	readonly codigoUsuario: string;
	readonly fechaGrabacion: string;
	readonly fechaEfecto: string;
	readonly notificacion: 'pendiente_peritaje' | null;
}

export const HISTORICOS_MOCK: readonly Historico[] = [
	{
		numero: 2,
		categoria: 'Anulación',
		tipoModificacion: 'Anulación Póliza',
		codigoUsuario: '0034',
		fechaGrabacion: '18/09/2026 10:00',
		fechaEfecto: '20/09/2026',
		notificacion: 'pendiente_peritaje'
	},
	{
		numero: 1,
		categoria: 'Suplemento',
		tipoModificacion: 'Baja de conductor adicional',
		codigoUsuario: '0034',
		fechaGrabacion: '03/06/2026 8:55',
		fechaEfecto: '10/06/2026',
		notificacion: null
	},
	{
		numero: 0,
		categoria: 'Alta Póliza',
		tipoModificacion: 'Creación Póliza',
		codigoUsuario: '0034',
		fechaGrabacion: '12/05/2025 9:40',
		fechaEfecto: '12/05/2025',
		notificacion: null
	}
];
