import { AfterViewInit, Component, ElementRef, EventEmitter, OnDestroy, Output, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { fromEvent, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, map } from 'rxjs/operators';
import { DestinoViaje } from '../models/destino-viaje.model';
import { noContieneTermino } from '../validators/no-contiene-termino.validator';

@Component({ standalone: false, selector: 'app-formulario-destino', templateUrl: './formulario-destino.html' })
export class FormularioDestino implements AfterViewInit, OnDestroy {
  @Output() destinoCreado = new EventEmitter<DestinoViaje>();
  @ViewChild('nombre') private nombreInput!: ElementRef<HTMLInputElement>;
  formulario;
  constructor(private readonly formBuilder: FormBuilder) {
    this.formulario = this.formBuilder.group({
      nombre: ['', [Validators.required, noContieneTermino('spam')]],
      imagenUrl: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/i)]],
    });
  }
  private readonly nombresSugeridos = [
    'Buenos Aires',
    'Cartagena',
    'Ciudad de México',
    'Lima',
    'Madrid',
    'Medellín',
    'Nueva York',
    'París',
  ];
  private suscripcionAutocompletado?: Subscription;
  sugerencias: string[] = [];

  ngAfterViewInit(): void {
    this.suscripcionAutocompletado = fromEvent(this.nombreInput.nativeElement, 'input')
      .pipe(
        map((evento) => (evento.target as HTMLInputElement).value.trim()),
        debounceTime(200),
        distinctUntilChanged(),
        map((consulta) => {
          if (consulta.length < 4) return [];
          const normalizada = consulta.toLocaleLowerCase();
          return this.nombresSugeridos.filter((nombre) =>
            nombre.toLocaleLowerCase().includes(normalizada),
          );
        }),
      )
      .subscribe((sugerencias) => (this.sugerencias = sugerencias));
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

    this.destinoCreado.emit(new DestinoViaje(nombreLimpio, imagenLimpia, crypto.randomUUID()));
    this.formulario.reset();
  }

}
