import { NgTemplateOutlet } from '@angular/common';
import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { DsAccordion, DsButton, DsHeading, DsIcon } from '@helvetia-design/angular';

@Component({
	selector: 'lib-card-accordion',
	imports: [NgTemplateOutlet, DsAccordion, DsIcon, DsHeading, DsButton],
	templateUrl: './card-accordion.component.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: './card-accordion.component.scss'
})
export class CardAccordionComponent {
	title = input.required<string>();
	icon = input<string>('');
	isActive = input<boolean>(false);
	collapsible = input<boolean>(true);
	showEditButton = input<boolean>(false);
	editLabel = input<string>('Editar');
	/** Segunda acción junto a la de editar (p. ej. "Editar datos contacto"); vacío = no se muestra. */
	secondaryEditLabel = input<string>('');

	editClicked = output<void>();
	secondaryEditClicked = output<void>();

	/** Evita que el clic en una acción despliegue o pliegue el accordion. */
	protected onEditClick(event: Event, secondary: boolean): void {
		event.stopPropagation();
		(secondary ? this.secondaryEditClicked : this.editClicked).emit();
	}
}
