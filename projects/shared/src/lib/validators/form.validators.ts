import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validate email format
 */
export function emailValidator(): ValidatorFn {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    return emailRegex.test(control.value) ? null : { invalidEmail: true };
  };
}

/**
 * Validate password strength (min 8 chars, at least 1 uppercase, 1 lowercase, 1 number)
 */
export function passwordStrengthValidator(): ValidatorFn {
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    return passwordRegex.test(control.value)
      ? null
      : { weakPassword: true };
  };
}

/**
 * Validate minimum length
 */
export function minLengthValidator(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    return control.value.length >= min
      ? null
      : { minLength: { requiredLength: min, actualLength: control.value.length } };
  };
}

/**
 * Validate phone number (simple format: digits and hyphens)
 */
export function phoneValidator(): ValidatorFn {
  const phoneRegex = /^[\d\-\+\s\(\)]{10,}$/;
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }
    return phoneRegex.test(control.value) ? null : { invalidPhone: true };
  };
}
