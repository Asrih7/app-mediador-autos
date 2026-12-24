export interface SiniestroFila {
	expediente: string;
	fechaOcurrencia: string;
	fechaApertura: string;
	fechaCierre: string;
	garantiaAfectada: string;
}

// Datos mock: sustituir por la fuente real (API/store) cuando esté disponible.
export const SINIESTROS_MOCK: readonly SiniestroFila[] = [
	{
		expediente: 'SIN-2026-00341',
		fechaOcurrencia: '18/06/2026',
		fechaApertura: '18/06/2026',
		fechaCierre: '18/06/2026',
		garantiaAfectada: 'Ocupantes'
	},
	{
		expediente: 'SIN-2025-19920',
		fechaOcurrencia: '18/10/2025',
		fechaApertura: '18/10/2025',
		fechaCierre: '18/10/2025',
		garantiaAfectada: 'Colisión por animal'
	},
	{
		expediente: 'SIN-2025-18704',
		fechaOcurrencia: '02/03/2025',
		fechaApertura: '05/03/2025',
		fechaCierre: '20/03/2025',
		garantiaAfectada: 'Robo parcial'
	},
	{
		expediente: 'SIN-2024-15532',
		fechaOcurrencia: '14/11/2024',
		fechaApertura: '15/11/2024',
		fechaCierre: '10/01/2025',
		garantiaAfectada: 'Daños por granizo'
	},
	{
		expediente: 'SIN-2024-09871',
		fechaOcurrencia: '27/07/2024',
		fechaApertura: '28/07/2024',
		fechaCierre: '28/07/2024',
		garantiaAfectada: 'Rotura de cristales'
	},
	{
		expediente: 'SIN-2023-04418',
		fechaOcurrencia: '09/01/2023',
		fechaApertura: '10/01/2023',
		fechaCierre: '15/02/2023',
		garantiaAfectada: 'Responsabilidad civil'
	},
	{
		expediente: 'SIN-2025-17290',
		fechaOcurrencia: '11/02/2025',
		fechaApertura: '12/02/2025',
		fechaCierre: '03/04/2025',
		garantiaAfectada: 'Colisión con vehículo'
	},
	{
		expediente: 'SIN-2025-16108',
		fechaOcurrencia: '30/12/2024',
		fechaApertura: '02/01/2025',
		fechaCierre: '21/05/2025',
		garantiaAfectada: 'Robo total'
	},
	{
		expediente: 'SIN-2024-14002',
		fechaOcurrencia: '22/09/2024',
		fechaApertura: '23/09/2024',
		fechaCierre: '16/10/2024',
		garantiaAfectada: 'Incendio'
	},
	{
		expediente: 'SIN-2024-13567',
		fechaOcurrencia: '05/08/2024',
		fechaApertura: '06/08/2024',
		fechaCierre: '06/08/2024',
		garantiaAfectada: 'Vandalismo'
	},
	{
		expediente: 'SIN-2024-12210',
		fechaOcurrencia: '18/04/2024',
		fechaApertura: '19/04/2024',
		fechaCierre: '30/09/2024',
		garantiaAfectada: 'Daños propios'
	},
	{
		expediente: 'SIN-2024-11875',
		fechaOcurrencia: '02/03/2024',
		fechaApertura: '04/03/2024',
		fechaCierre: '12/03/2024',
		garantiaAfectada: 'Inundación'
	},
	{
		expediente: 'SIN-2024-10349',
		fechaOcurrencia: '14/01/2024',
		fechaApertura: '15/01/2024',
		fechaCierre: '20/02/2024',
		garantiaAfectada: 'Asistencia en viaje'
	},
	{
		expediente: 'SIN-2023-08831',
		fechaOcurrencia: '25/11/2023',
		fechaApertura: '26/11/2023',
		fechaCierre: '14/12/2023',
		garantiaAfectada: 'Lunas'
	},
	{
		expediente: 'SIN-2023-07724',
		fechaOcurrencia: '07/10/2023',
		fechaApertura: '08/10/2023',
		fechaCierre: '30/10/2023',
		garantiaAfectada: 'Colisión por animal'
	},
	{
		expediente: 'SIN-2023-06512',
		fechaOcurrencia: '19/06/2023',
		fechaApertura: '20/06/2023',
		fechaCierre: '11/07/2023',
		garantiaAfectada: 'Robo parcial'
	},
	{
		expediente: 'SIN-2023-05190',
		fechaOcurrencia: '03/04/2023',
		fechaApertura: '04/04/2023',
		fechaCierre: '28/04/2023',
		garantiaAfectada: 'Daños por granizo'
	},
	{
		expediente: 'SIN-2022-02037',
		fechaOcurrencia: '16/12/2022',
		fechaApertura: '17/12/2022',
		fechaCierre: '09/01/2023',
		garantiaAfectada: 'Responsabilidad civil'
	}
];
