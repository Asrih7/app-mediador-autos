import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { DsCard, DsCardContent, DsHeading, DsIcon, DsText } from '@helvetia-design/angular';
import { AuthSessionService, NotificationListenerService } from '@mnv-autos/core';
import { IconAlertTriangle } from '@helvetia-design/assets';
@Component({
	imports: [RouterModule, TranslocoDirective, DsCard, DsCardContent, DsHeading, DsIcon, DsText],
	selector: 'app-root',
	templateUrl: './app.html',
	changeDetection: ChangeDetectionStrategy.Eager,
	styleUrl: './app.scss'
})
export class App {
	private readonly _ = inject(NotificationListenerService);
	protected readonly session = inject(AuthSessionService);
	protected readonly iconoAviso = IconAlertTriangle;
}
