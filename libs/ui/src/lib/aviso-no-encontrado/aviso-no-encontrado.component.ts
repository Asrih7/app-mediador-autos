import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { DsButton, DsButtonGroup, DsModalBody, DsModalHeader, DsModalRef } from '@helvetia-design/angular';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
	selector: 'lib-aviso-no-encontrado',
	imports: [DsModalHeader, DsModalBody, DsButton, DsButtonGroup, TranslocoDirective],
	templateUrl: './aviso-no-encontrado.component.html',
	changeDetection: ChangeDetectionStrategy.Eager
})
export class AvisoNoEncontradoComponent {
	private readonly modalRef = inject(DsModalRef);

	closeModal(action: 'RETRY' | 'MANUAL') {
		this.modalRef.dismiss({ action });
	}
}
