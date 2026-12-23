import { Component, inject, output, signal } from '@angular/core';
import { HttpErrorResponse, httpResource } from '@angular/common/http';
import {
  email,
  FieldTree,
  form,
  FormField,
  minLength,
  required,
  submit,
} from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { toast } from 'ngx-sonner';
import { environment } from '../../../../../../environments/environment.development';
import { AppLabel } from '../../../../../shared/directives/label/label';
import { AppInput } from '../../../../../shared/directives/input/input';
import { AppSelect } from '../../../../../shared/directives/select/select';
import { AppButton } from '../../../../../shared/directives/button/button';
import { FieldError } from '../../../../../shared/components/field-error/field-error';
import { IResponseRole } from '../../../role/interfaces';
import { AuthServices } from '../../../../auth/services/authservices';
import { UserService } from '../../services/user.service';
import { IUserRequest } from '../../interfaces';

const EMPTY_USER: IUserRequest = {
  name: '',
  surname: '',
  type_document: '',
  n_document: '',
  gender: '',
  phone: '',
  address: '',
  email: '',
  password: '',
  role: '',
  avatar: '',
};

@Component({
  selector: 'app-create-user',
  imports: [AppLabel, AppInput, AppSelect, AppButton, FormField, FieldError],
  templateUrl: './create-user.html',
})
export class CreateUser {
  // Injects
  private readonly services = inject(UserService);
  private readonly can = inject(AuthServices).can;

  // Signals
  private readonly modelInputs = signal<IUserRequest>(EMPTY_USER);

  // El listado de roles viene paginado: se piden 100, el máximo que da el API.
  // Sin permiso no se piden: el modal existe en la página aunque no se pueda abrir
  protected roles = httpResource<IResponseRole>(() =>
    this.can('usuarios.crear')
      ? { url: `${environment.API_URL}/administracion/role`, params: { per_page: 100 } }
      : undefined,
  );

  // Inputs and Outputs
  closed = output<void>();
  created = output<void>();

  // Signals Forms (mismas reglas que UserRequest en el API)
  public createUserForm = form(this.modelInputs, (f) => {
    required(f.name, { message: 'El nombre es obligatorio' });
    minLength(f.name, 3, { message: 'Mínimo 3 caracteres' });
    required(f.surname, { message: 'Los apellidos son obligatorios' });
    required(f.type_document, { message: 'Elige un tipo de documento' });
    required(f.n_document, { message: 'El número de documento es obligatorio' });
    required(f.gender, { message: 'Elige un género' });
    required(f.phone, { message: 'El teléfono es obligatorio' });
    required(f.address, { message: 'La dirección es obligatoria' });
    required(f.email, { message: 'El correo es obligatorio' });
    email(f.email, { message: 'Correo no válido' });
    required(f.password, { message: 'La contraseña es obligatoria' });
    minLength(f.password, 9, { message: 'Mínimo 9 caracteres' });
    required(f.role, { message: 'Elige un rol' });
  });

  //Functions
  public reset() {
    this.createUserForm().reset(EMPTY_USER);
  }

  protected hasError(field: FieldTree<string>) {
    return field().touched() && field().invalid();
  }

  protected createUser(e: Event) {
    e.preventDefault();
    submit(this.createUserForm, {
      action: async () => {
        try {
          await firstValueFrom(this.services.create_user(this.modelInputs()));
          toast.success('Usuario creado');
          this.created.emit();
        } catch (err) {
          const message = err instanceof HttpErrorResponse ? err.error?.message : null;
          toast.error(message ?? 'No se pudo crear el usuario');
        }
      },
      // lleva el foco al primer campo con error
      onInvalid: (f) => f().errorSummary()[0]?.fieldTree().focusBoundControl(),
    });
  }
}
