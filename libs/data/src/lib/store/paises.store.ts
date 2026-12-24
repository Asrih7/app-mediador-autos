import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { DropdownOption } from '@mnv-autos/shared';
import { mapPaisesToOptions } from '../mappers/pais.mapper';
import { ClienteApiService } from '../services/api/cliente-api.service';

const PAIS_FALLBACK: DropdownOption = { value: 'ES', label: 'ESPAÑA' };

@Injectable({ providedIn: 'root' })
export class PaisesStore {
	private readonly api = inject(ClienteApiService);
	private readonly destroyRef = inject(DestroyRef);

	private readonly _options = signal<DropdownOption[]>([]);
	private readonly _loading = signal(false);
	private readonly _error = signal(false);

	/** Si falla la carga (o llega vacía) se ofrece al menos España. */
	readonly options = computed<DropdownOption[]>(() =>
		this._options().length === 0 && this._error() ? [PAIS_FALLBACK] : this._options()
	);
	readonly loading = this._loading.asReadonly();
	readonly error = this._error.asReadonly();

	cargarPaises(): void {
		if (this._loading() || this._options().length > 0) return;

		this._loading.set(true);
		this._error.set(false);
		this.api
			.buscarPaises()
			.pipe(takeUntilDestroyed(this.destroyRef))
			.subscribe({
				next: (paises) => {
					const options = mapPaisesToOptions(paises);
					this._options.set(options);
					this._error.set(options.length === 0);
					this._loading.set(false);
				},
				error: () => {
					this._error.set(true);
					this._loading.set(false);
				}
			});
	}
}
