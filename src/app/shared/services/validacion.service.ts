import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ValidacionService {

  
  constructor() {}

  getErrorMessage(controlName: string, formGroup: FormGroup): string {
    const control = formGroup.get(controlName);
    if (!control || !control.errors) return '';

    if (control.errors['required']) return 'Este campo es obligatorio.';
    if (control.errors['pattern']) return 'Solo se permiten números.';
    if (control.errors['min']) return 'No puede ser un número negativo.';
    if (control.errors['max']) return 'Supera el valor permitido.';
    if (control.errors['maxlength']) return 'Supera la longitud máxima.';
    if (control.errors['email']) return 'Formato de correo no válido.';
    return '';
  }

  shouldShowError(controlName: string, formGroup: FormGroup): boolean {
    const control = formGroup.get(controlName);
    return !!(control && control.invalid && (control.touched || control.dirty));
  }
}
