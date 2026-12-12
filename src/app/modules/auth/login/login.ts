import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AppInput } from '../../../shared/directives/input/input';
import { AppLabel } from '../../../shared/directives/label/label';
import { AppButton } from '../../../shared/directives/button/button';
import { AuthServices } from '../services/authservices';
import { ILoginRequest } from './interfaces';
import { email, form, minLength, required, FormField } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { toast } from 'ngx-sonner';
import { TogglePassword } from '../../../shared/directives/input/toggle-password';

@Component({
  selector: 'app-login',
  imports: [AppInput, AppLabel, AppButton, FormField, TogglePassword],
  templateUrl: './login.html',
  styleUrl: './login.css',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export default class Login {
  private readonly authServices = inject(AuthServices);
  private readonly modelInputs = signal<ILoginRequest>({ email: '', password: '' });

  public error = signal('');

  public loginForm = form(this.modelInputs, (f) => {
    required(f.email, { message: 'El Correo es obligatorio' });
    email(f.email, { message: 'Correo no válido' });
    required(f.password, { message: 'La contraseña es obligatoria' });
    minLength(f.password, 6, { message: 'Mínimo 6 caracteres' });
  });

  public onSubmit(event: Event) {
    event.preventDefault();

    this.authServices.login(this.loginForm().value()).subscribe({
      next: () => toast.success('Bienvenido'),
      error: (r) => toast.error(r.error.error),
    });
  }
}
