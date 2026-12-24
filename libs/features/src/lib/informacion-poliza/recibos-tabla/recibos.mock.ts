export type EstadoRecibo = 'pendiente' | 'cobrado' | 'anulado';
export type FormaCobro = 'transferencia' | 'domiciliado' | 'tarjeta';

export interface Recibo {
	numero: string;
	importe: number;
	estado: EstadoRecibo;
	fechaEfecto: string;
	fechaVencimiento: string;
	formaCobro: FormaCobro;
}

/** Datos simulados hasta disponer del backend de recibos. */
export const RECIBOS_MOCK: readonly Recibo[] = [
	{ numero: '6823410', importe: 512.75, estado: 'pendiente', fechaEfecto: '15/03/2026', fechaVencimiento: '15/03/2026', formaCobro: 'transferencia' },
	{ numero: '6823411', importe: 189.3, estado: 'pendiente', fechaEfecto: '22/05/2026', fechaVencimiento: '22/05/2026', formaCobro: 'domiciliado' },
	{ numero: '6819205', importe: 720, estado: 'pendiente', fechaEfecto: '10/07/2026', fechaVencimiento: '10/07/2026', formaCobro: 'tarjeta' },
	{ numero: '6817893', importe: 95.5, estado: 'cobrado', fechaEfecto: '01/06/2026', fechaVencimiento: '01/06/2026', formaCobro: 'domiciliado' },
	{ numero: '6810442', importe: 1250, estado: 'cobrado', fechaEfecto: '18/04/2026', fechaVencimiento: '18/04/2026', formaCobro: 'transferencia' },
	{ numero: '6805519', importe: 345.8, estado: 'anulado', fechaEfecto: '29/01/2026', fechaVencimiento: '29/01/2026', formaCobro: 'domiciliado' },
	{ numero: '6798234', importe: 278.15, estado: 'cobrado', fechaEfecto: '05/11/2025', fechaVencimiento: '05/11/2025', formaCobro: 'tarjeta' },
	{ numero: '6795108', importe: 430.6, estado: 'cobrado', fechaEfecto: '12/09/2025', fechaVencimiento: '12/09/2025', formaCobro: 'transferencia' },
	{ numero: '6790021', importe: 167.25, estado: 'cobrado', fechaEfecto: '03/08/2025', fechaVencimiento: '03/08/2025', formaCobro: 'domiciliado' },
	{ numero: '6784567', importe: 892.4, estado: 'cobrado', fechaEfecto: '20/06/2025', fechaVencimiento: '20/06/2025', formaCobro: 'transferencia' },
	{ numero: '6781203', importe: 310.4, estado: 'pendiente', fechaEfecto: '14/05/2025', fechaVencimiento: '14/05/2025', formaCobro: 'domiciliado' },
	{ numero: '6776918', importe: 245, estado: 'cobrado', fechaEfecto: '02/04/2025', fechaVencimiento: '02/04/2025', formaCobro: 'tarjeta' },
	{ numero: '6772340', importe: 1180.9, estado: 'pendiente', fechaEfecto: '10/03/2025', fechaVencimiento: '10/03/2025', formaCobro: 'transferencia' },
	{ numero: '6768215', importe: 88.6, estado: 'anulado', fechaEfecto: '25/02/2025', fechaVencimiento: '25/02/2025', formaCobro: 'domiciliado' },
	{ numero: '6763079', importe: 415.3, estado: 'cobrado', fechaEfecto: '15/01/2025', fechaVencimiento: '15/01/2025', formaCobro: 'transferencia' },
	{ numero: '6759844', importe: 275, estado: 'cobrado', fechaEfecto: '03/12/2024', fechaVencimiento: '03/12/2024', formaCobro: 'tarjeta' },
	{ numero: '6755610', importe: 530.75, estado: 'anulado', fechaEfecto: '18/11/2024', fechaVencimiento: '18/11/2024', formaCobro: 'domiciliado' },
	{ numero: '6751287', importe: 198.4, estado: 'cobrado', fechaEfecto: '29/10/2024', fechaVencimiento: '29/10/2024', formaCobro: 'transferencia' },
	{ numero: '6747902', importe: 362.15, estado: 'anulado', fechaEfecto: '09/10/2024', fechaVencimiento: '09/10/2024', formaCobro: 'domiciliado' },
	{ numero: '6744156', importe: 640, estado: 'cobrado', fechaEfecto: '21/09/2024', fechaVencimiento: '21/09/2024', formaCobro: 'tarjeta' }
];
