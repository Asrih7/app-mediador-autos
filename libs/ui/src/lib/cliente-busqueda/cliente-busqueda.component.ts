import { Component, effect, input, output, signal, ChangeDetectionStrategy } from '@angular/core';
import { DsButton, DsCard, DsCardContent, DsHeading, DsInput } from '@helvetia-design/angular';
import type { DsInputCustomEvent } from '@helvetia-design/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { ScrollOnRenderDirective } from '@mnv-autos/shared';

@Component({
	selector: 'lib-cliente-busqueda',
	imports: [
		DsCard,
		DsCardContent,
		DsHeading,
		DsInput,
		DsButton,
		TranslocoDirective,
		ScrollOnRenderDirective
	],
	templateUrl: './cliente-busqueda.component.html',
	changeDetection: ChangeDetectionStrategy.Eager
})
export class ClienteBusquedaComponent {
	public isSearching = input.required<boolean>();
	public errorMsg = input<string | null>(null);
	public searchClient = output<string | undefined>();
	public preInputValue = input<string | null>();

	protected inputValue = signal('');

	constructor() {
		effect(() => {
			const initialValue = this.preInputValue();

			if (initialValue) {
				this.inputValue.set(initialValue.trim());
			}
		});
	}

	protected onInput(value: string | null | undefined): void {
		this.inputValue.set((value || '').trim());
	}

	protected onKeyPress(event: DsInputCustomEvent<KeyboardEvent>): void {
		const currentVal = this.inputValue();
		if (event.detail?.key === 'Enter' && currentVal) {
			this.searchClient.emit(currentVal);
		}
	}
}
