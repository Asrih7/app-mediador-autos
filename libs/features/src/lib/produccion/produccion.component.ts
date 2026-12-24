import { Component, inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
    createEmptyComunicaciones,
    GuardarProyectoStateData,
    GuardarProyectoStore,
    SolicitarDerogacionStateData,
    SolicitarDerogacionStore
} from '@mnv-autos/data';

@Component({
    selector: 'lib-produccion',
    imports: [RouterOutlet],
    templateUrl: './produccion.component.html',
    changeDetection: ChangeDetectionStrategy.Eager
})
export class ProduccionComponent implements OnInit {
    private readonly guardarProyectoStore = inject(GuardarProyectoStore);
    private readonly solicitarDerogacionStore = inject(SolicitarDerogacionStore);

    public ngOnInit(): void {
        const guardarProyectoState: GuardarProyectoStateData = {
            comunicaciones: createEmptyComunicaciones(),
            nombreProyecto: ''
        };

        const solicitarDerogacionState: SolicitarDerogacionStateData = {
            comunicaciones: createEmptyComunicaciones(),
            notasDerogacion: ''
        };

        this.guardarProyectoStore.initializeData(guardarProyectoState);
        this.solicitarDerogacionStore.initializeData(solicitarDerogacionState);
    }
}
