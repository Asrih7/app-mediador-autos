import {
  ChangeDetectionStrategy,
  Component,
  inject
} from '@angular/core';

import {
  AsyncPipe,
  CurrencyPipe
} from '@angular/common';

import { Observable } from 'rxjs';

import { DsButton, DsCard, DsCardContent, DsHeading, DsIcon, DsTag } from '@helvetia-design/angular';

import { ContractedInsuranceMockService } from './summary.mock';
import { contractInsuranceGlassSummary } from '@mnv-autos/data';
import { HttpClient } from '@angular/common/http';
import { StreamIO } from '@mnv-autos/core';
import { BrandIconWarrantyGreen, IconDownload } from '@helvetia-design/assets';

@Component({
  selector: 'lib-contratacion-resumen',

  standalone: true,

  imports: [
    AsyncPipe,
    CurrencyPipe,
    DsHeading,
			DsCardContent,
			DsIcon,
			DsTag,
			DsButton,
			DsCard,
  ],

  templateUrl: './contratacion.resumen.component.html',
  styleUrl: './contratacion.resumen.component.scss',

  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContratacionResumenComponent {

	protected iconShield = BrandIconWarrantyGreen;
	protected iconDownload = IconDownload;
  private readonly insuranceService =
    inject(ContractedInsuranceMockService);

  private readonly http = inject(HttpClient);

  readonly insurance$: Observable<contractInsuranceGlassSummary> =
    this.insuranceService.getContractedInsurance();

  downloadPolicy(): void {

    const pdfUrl =
      'https://file-examples.com/wp-content/storage/2017/10/file-sample_150kB.pdf';

    this.http
      .get(pdfUrl, {
        responseType: 'blob'
      })
      .subscribe({
        next: blob => {
          StreamIO.downloadPdf(
            blob,
            'poliza-terceros-lunas.pdf'
          );
        },

        error: error => {
          console.error(
            'Error downloading policy',
            error
          );
        }
      });
  }
}