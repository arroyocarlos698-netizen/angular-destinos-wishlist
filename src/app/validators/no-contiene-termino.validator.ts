import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function noContieneTermino(termino: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = String(control.value ?? '').toLocaleLowerCase();
    return valor.includes(termino.toLocaleLowerCase())
      ? { terminoProhibido: { termino } }
      : null;
  };
}
