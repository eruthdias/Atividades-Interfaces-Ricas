import { AbstractControl, ValidationErrors } from '@angular/forms';

export function cpfValidator(control: AbstractControl): ValidationErrors | null {
  const valor = control.value as string;

  if (!valor) return null;

  const formatoCpf = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

  return formatoCpf.test(valor) ? null : { cpfInvalido: true };
}