import { Injectable, signal } from '@angular/core';
import type { ContratarResponseDto } from '../dtos/gestion-proyecto-response.dto';
import type { ConfirmacionContratacion } from '../models/confirmacion-contratacion.model';
import { esPolizaContratada } from '../models/confirmacion-contratacion.model';

// Datos simulados hasta que emisión devuelva el detalle de la póliza.
const detallePolizaMock = {
	nombreProducto: 'Póliza terceros + lunas',
	segmentacion: 'Platino',
	estado: 'Activa',
	estadoActivo: true,
	inicioCobertura: '10/09/2026',
	finCobertura: '10/09/2027',
	moneda: 'EUR'
};

@Injectable({ providedIn: 'root' })
export class ConfirmacionContratacionStore {
	private readonly _resultado = signal<ConfirmacionContratacion | null>(null);
	public readonly resultado = this._resultado.asReadonly();

	public guardarRespuesta(
		respuesta: ContratarResponseDto,
		recibirDomicilio: boolean,
		cliente: string,
		primaAnual: number
	): void {
		const poliza = { ...detallePolizaMock, numeroPoliza: respuesta?.numPoliza, cliente, primaAnual };
		this._resultado.set(
			esPolizaContratada(poliza) && primaAnual > 0
				? { tipo: 'contratada', poliza, recibirDomicilio }
				: { tipo: 'pendiente', respuesta, recibirDomicilio }
		);
	}

	public limpiar(): void {
		this._resultado.set(null);
	}
}
