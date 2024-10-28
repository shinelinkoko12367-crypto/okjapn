import { AbstractControl, ValidatorFn } from '@angular/forms';

export function confirmPasswordValidator(passwordField: string, confirmPasswordField: string): ValidatorFn {
  return (control: AbstractControl): { [key: string]: boolean } | null => {
    const password = control.get(passwordField);
    const confirmPassword = control.get(confirmPasswordField);

    // If either of the controls are not available, return null (no error)
    if (!password || !confirmPassword) {
      return null;
    }

    // Check if password and confirmPassword values match
    return password.value === confirmPassword.value ? null : { passwordMismatch: true };
  };
}
