import { CurrencyPipe, registerLocaleData } from "@angular/common";
import localeEs from '@angular/common/locales/es';
import { Component, computed, effect, input, output, signal, ChangeDetectionStrategy } from "@angular/core";
import { DsButton, DsCard, DsCardContent, DsCardHeader, DsCardTitle, DsCarousel, DsCarouselItem, DsDivider, DsHeading, DsList, DsItem, DsSelect, DsSelectOption, DsSnackbar, DsSpinner, DsStack, DsTab, DsTabPanel, DsTabs } from '@helvetia-design/angular';
import { TranslocoDirective } from "@jsverse/transloco";
import { Escenario, GrupoEscenarios, COMPARATIVA_TAB_VALUE } from "@mnv-autos/data";

registerLocaleData(localeEs);

@Component({
    selector: 'lib-modalidades',
    standalone: true,
    imports: [
        DsButton,
        DsCard,
        DsCardContent,
        DsCardHeader,
        DsCardTitle,
        DsCarousel,
        DsCarouselItem,
        DsDivider,
        DsHeading,
        DsList,
        DsItem,
        DsSelect,
        DsSelectOption,
        DsSnackbar,
        DsSpinner,
        DsStack,
        DsTab,
        DsTabPanel,
        DsTabs,
        CurrencyPipe,
        TranslocoDirective
    ],
    templateUrl: './modalidades.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './modalidades.component.scss'
})
export class ModalidadesComponent {
    readonly loadingCotizar = input<boolean>(true);

    readonly modalidadesAgrupadas = input.required<GrupoEscenarios[]>();
    readonly seleccionGrupo = input.required<string | null>();
    readonly escenarioSeleccionado = input.required<string>();
    readonly precotizado = input<boolean>(false);

    readonly cambioGrupo = output<string>();
    readonly seleccionarEscenario = output<Escenario>();
    readonly irModalidad = output<Escenario>();

    readonly COMPARATIVA_TAB_VALUE = COMPARATIVA_TAB_VALUE;
    readonly listaEscenarios = computed(() =>
        this.modalidadesAgrupadas().flatMap(g => g.escenarios)
    );

    readonly TODO_RIESGO_CODE = "TR" as const;
    readonly grupoTodoRiesgo = computed(() =>
        this.modalidadesAgrupadas().find(g => g.codigo === this.TODO_RIESGO_CODE)
    );

    readonly todoRiesgoSinFranquicia = computed(() =>
        this.grupoTodoRiesgo()?.escenarios.find(e => e.franquicia === 0)
    )
    readonly todoRiesgoConFranquicias = computed(() =>
        (this.grupoTodoRiesgo()?.escenarios ?? []).filter(escenario => escenario.franquicia > 0)
    )

    readonly franquiciaSeleccionada = computed(() => {
        const franquicias = this.todoRiesgoConFranquicias() ?? [];

        const escenarioActual = franquicias.find(
            escenario => escenario.codigo === this.escenarioSeleccionado()
        );

        if (escenarioActual) return escenarioActual;

        const ultimaSeleccionada = franquicias.find(
            escenario => escenario.codigo === this.ultimaFranquiciaSeleccionada()
        );

        return ultimaSeleccionada ?? franquicias[0];
    });

    private readonly ultimaFranquiciaSeleccionada = signal<string | null>(null);

    constructor() {
        effect(() => {
            const escenarioSeleccionado = this.escenarioSeleccionado();

            const franquiciaEncontrada =
                this.todoRiesgoConFranquicias()?.find(
                    escenario => escenario.codigo === escenarioSeleccionado
                );

            if (franquiciaEncontrada) {
                this.ultimaFranquiciaSeleccionada.set(
                    franquiciaEncontrada.codigo
                );
            }
        });
    }

    cambiarFranquicia(ev: CustomEvent): void {
        const codigoEscenario = ev.detail;

        const escenario = this.todoRiesgoConFranquicias()?.find(
            escenario => escenario.codigo === codigoEscenario
        );

        if (!escenario) return;

        this.ultimaFranquiciaSeleccionada.set(escenario.codigo);
        this.seleccionarEscenario.emit(escenario);
    }

    cambiarGrupo(ev: CustomEvent): void {
        // workaround para evitar cambios detonados por dsChange de elementos anidados
        const valor = ev.detail?.value;
        if (this.modalidadesAgrupadas().some(grupo => grupo.codigo === valor)
            || valor === COMPARATIVA_TAB_VALUE) {
            this.cambioGrupo.emit(valor);
        }
    }

    clickEscenario(escenario: Escenario): void {
        // evita actualizaciones innecesarias y llamados duplicados
        if (escenario.codigo === this.escenarioSeleccionado()) {
            return;
        }

        this.seleccionarEscenario.emit(escenario);
    }

    verModalidad(escenario: Escenario): void {
        this.irModalidad.emit(escenario);
    }

    mostrarOpcionales(escenario: Escenario): boolean {
        return escenario.coberturasOpcionales.some(op => op.contratada);
    }
}