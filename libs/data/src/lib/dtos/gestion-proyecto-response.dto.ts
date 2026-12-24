export interface ContratarResponseDto {
	lineaNegocio: string;
	idPoliza: string;
	numPoliza: string;
}

export interface GestionProyectoResponseDto {
	identificadorCotizacion: number;
	versionCotizacion: number;
	numeroCotizacion: number;
}

export interface ApiResponseFormaPago {
	tipo: 'primerRecibo' | 'sucesivos';
	opciones: {
		codigo: string;
		descripcion: string;
	}[]
}

export interface ApiIdiomaResponse {
	codigo: string;
	descripcion: string;
}