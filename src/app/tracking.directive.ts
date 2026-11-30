import { Directive, ElementRef, inject, Input, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { fromEvent, Subscription } from 'rxjs';
import { registrarClic } from './state/tracking.reducer';
@Directive({ selector: '[appTracking]', standalone: true })
export class TrackingDirective implements OnInit, OnDestroy {
  @Input() appTracking = '';
  private readonly elemento = inject(ElementRef<HTMLElement>);
  private readonly store = inject(Store);
  private suscripcion?: Subscription;
  ngOnInit(): void {
    this.suscripcion = fromEvent(this.elemento.nativeElement, 'click').subscribe(() => {
      const etiqueta = this.appTracking || this.elemento.nativeElement.dataset['trackingTag'];
      if (etiqueta) this.store.dispatch(registrarClic({ etiqueta }));
    });
  }
  ngOnDestroy(): void { this.suscripcion?.unsubscribe(); }
}
