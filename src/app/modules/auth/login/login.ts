import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AppInput } from '../../../shared/directives/input/input';
import { AppLabel } from '../../../shared/directives/label/label';
import { AppButton } from '../../../shared/directives/button/button';
import { AuthServices } from '../services/authservices';
import { ILoginRequest } from '../interfaces';
import { email, form, minLength, required, FormField } from '@angular/forms/signals';
import { finalize } from 'rxjs';
import { toast } from 'ngx-sonner';
import { TogglePassword } from '../../../shared/directives/input/toggle-password';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [AppInput, AppLabel, AppButton, FormField, TogglePassword],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export default class Login {
  private readonly authServices = inject(AuthServices);
  private readonly modelInputs = signal<ILoginRequest>({ email: '', password: '' });
  private readonly route = inject(Router);

  public disableButton = signal<boolean>(false);

  public loginForm = form(this.modelInputs, (f) => {
    required(f.email, { message: 'El Correo es obligatorio' });
    email(f.email, { message: 'Correo no válido' });
    required(f.password, { message: 'La contraseña es obligatoria' });
    minLength(f.password, 6, { message: 'Mínimo 6 caracteres' });
  });

  public onSubmit(event: Event): void {
    event.preventDefault();
    if (this.loginForm().invalid()) return;
    this.disableButton.set(true);

    this.authServices
      .login(this.loginForm().value())
      .pipe(finalize(() => this.disableButton.set(false)))
      .subscribe({
        next: (r) => {
          toast.success('Bienvenido');

          this.authServices.saveToken(r);
          this.route.navigateByUrl('/');
        },
        error: (r) => toast.error(r.error.error),
      });
  }
}
