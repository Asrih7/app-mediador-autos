import { Component } from "@angular/core";
import { DsCard, DsHeading, DsStack, DsCardContent, DsData, DsDataItem, DsDataValue, DsDataLabel } from "@helvetia-design/angular";
import { TranslocoDirective } from "@jsverse/transloco";
import { MOCK_DATOS_POLIZA } from "./poliza.mock";

@Component({
    selector: 'lib-poliza',
    imports: [
        DsCard,
        DsCardContent,
        DsHeading,
        DsData,
        DsDataItem,
        DsDataLabel,
        DsDataValue,
        TranslocoDirective
    ],
    templateUrl: './poliza.component.html'
})
export class PolizaComponent {

    protected readonly detallesPoliza = MOCK_DATOS_POLIZA;

}