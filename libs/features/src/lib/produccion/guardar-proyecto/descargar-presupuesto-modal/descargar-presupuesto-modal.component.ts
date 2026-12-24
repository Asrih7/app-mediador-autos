import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import {
	DsButton,
	DsCheckbox,
	DsCheckboxGroup,
	DsHeading,
	DsModalBody,
	DsModalHeader,
	DsModalRef,
	DsNotification
} from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';

type Feedback = 'none' | 'selectionRequired' | 'unavailable';

@Component({
	selector: 'lib-descargar-presupuesto-modal',
	imports: [
		DsButton,
		DsCheckbox,
		DsCheckboxGroup,
		DsHeading,
		DsModalBody,
		DsModalHeader,
		DsNotification,
		TranslocoDirective
	],
	templateUrl: './descargar-presupuesto-modal.component.html',
	styleUrl: './descargar-presupuesto-modal.component.scss',
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class DescargarPresupuestoModalComponent {
	private readonly modalRef = inject(DsModalRef);

	protected readonly particulares = signal(false);
	protected readonly generales = signal(false);
	protected readonly seleccionarTodo = computed(() => this.particulares() && this.generales());
	protected readonly feedback = signal<Feedback>('none');

	protected cambiarTodo(checked: boolean): void {
		this.particulares.set(checked);
		this.generales.set(checked);
		this.feedback.set('none');
	}

	protected cambiarParticulares(checked: boolean): void {
		this.particulares.set(checked);
		this.feedback.set('none');
	}

	protected cambiarGenerales(checked: boolean): void {
		this.generales.set(checked);
		this.feedback.set('none');
	}

	protected descargar(): void {
		this.feedback.set(this.particulares() || this.generales() ? 'unavailable' : 'selectionRequired');
	}

	protected cancelar(): void {
		void this.modalRef.dismiss();
	}
}
