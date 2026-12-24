import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { DropdownOption } from '@mnv-autos/shared';
import { ProduccionApiService } from '../services/api/produccion-api.service';

@Injectable({ providedIn: 'root' })
export class IdiomasStore {
	private readonly api = inject(ProduccionApiService);
	private readonly destroyRef = inject(DestroyRef);

	private readonly _options = signal<DropdownOption[]>([]);
	readonly options = this._options.asReadonly();

	cargarIdiomas(): void {
		if (this._options().length > 0) return;

		this.api
			.obtenerIdiomas()
			.pipe(takeUntilDestroyed(this.destroyRef))
			.subscribe({
				next: (idiomas) => this._options.set(idiomas.map((i) => ({ value: i.codigo, label: i.descripcion }))),
				error: () => this._options.set([])
			});
	}
}
