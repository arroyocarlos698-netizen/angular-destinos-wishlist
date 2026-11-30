import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { fromEvent, Subscription } from 'rxjs';
import { catchError, debounceTime, distinctUntilChanged, map, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';
import { DestinoViaje } from '../models/destino-viaje.model';
import { noContieneTermino } from '../validators/no-contiene-termino.validator';
import { agregarDestino, cargarDestinos, eliminarDestino, reiniciarVotos, votarAFavor as votarAFavorAction, votarEnContra as votarEnContraAction } from '../state/destinos.actions';
import { seleccionarDestinos } from '../state/destinos.selectors';
import { DestinosApiService } from '../services/destinos-api.service';

@Component({
  standalone: false,
  selector: 'app-lista-destinos',
  templateUrl: './lista-destinos.html',
  styleUrl: './lista-destinos.css',
})
export class ListaDestinos implements AfterViewInit, OnDestroy, OnInit {
  @ViewChild('nombre') private nombreInput!: ElementRef<HTMLInputElement>;
  private readonly formBuilder = inject(FormBuilder);
  private readonly store = inject(Store);
  private readonly destinosApi = inject(DestinosApiService);
  private readonly detector = inject(ChangeDetectorRef);
  destinos$: Observable<DestinoViaje[]> = this.store.select(seleccionarDestinos);

  formulario = this.formBuilder.group({
    nombre: ['', [Validators.required, noContieneTermino('spam')]],
    imagenUrl: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/i)]],
  });

  private suscripcionAutocompletado?: Subscription;
  sugerencias: string[] = [];

  ngOnInit(): void {
    this.store.dispatch(cargarDestinos());
  }

  ngAfterViewInit(): void {
    this.suscripcionAutocompletado = fromEvent(this.nombreInput.nativeElement, 'input')
      .pipe(
        map((evento) => (evento.target as HTMLInputElement).value.trim()),
        debounceTime(200),
        distinctUntilChanged(),
        switchMap((consulta) =>
          consulta.length < 3
            ? of([])
            : this.destinosApi.buscarCiudades(consulta).pipe(catchError(() => of([]))),
        ),
      )
      .subscribe((sugerencias) => {
        this.sugerencias = sugerencias;
        this.detector.markForCheck();
      });
  }

  ngOnDestroy(): void {
    this.suscripcionAutocompletado?.unsubscribe();
  }

  elegirSugerencia(nombre: string): void {
    this.formulario.controls.nombre.setValue(nombre);
    this.sugerencias = [];
  }

  guardar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const nombreLimpio = (this.formulario.controls.nombre.value ?? '').trim();
    const imagenLimpia = (this.formulario.controls.imagenUrl.value ?? '').trim();
    if (!nombreLimpio || !imagenLimpia) return;

    const destino = new DestinoViaje(nombreLimpio, imagenLimpia, crypto.randomUUID());
    this.store.dispatch(agregarDestino({ destino }));
    this.formulario.reset();
  }

  eliminar(destino: DestinoViaje): void {
    this.store.dispatch(eliminarDestino({ destino }));
  }

  votarAFavor(destino: DestinoViaje): void {
    if (destino.id) this.store.dispatch(votarAFavorAction({ id: destino.id }));
  }

  votarEnContra(destino: DestinoViaje): void {
    if (destino.id) this.store.dispatch(votarEnContraAction({ id: destino.id }));
  }

  reiniciarContadores(): void {
    this.store.dispatch(reiniciarVotos());
  }
}
