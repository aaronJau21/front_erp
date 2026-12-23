import { Component, inject, input, linkedSignal, output } from '@angular/core';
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
import { IUserShowResponse, IUserUpdateRequest } from '../../interfaces';

@Component({
  selector: 'app-update-user',
  imports: [AppLabel, AppInput, AppSelect, AppButton, FormField, FieldError],
  templateUrl: './update-user.html',
})
export class UpdateUser {
  // Injects
  private readonly services = inject(UserService);
  private readonly can = inject(AuthServices).can;

  // Inputs and Outputs
  id = input.required<number | null>();
  closed = output<void>();
  updated = output<void>();

  // Con id null (modal cerrado) no se pide nada
  protected user = httpResource<IUserShowResponse>(() => {
    const id = this.id();
    return id === null ? undefined : `${environment.API_URL}/administracion/users/${id}`;
  });

  // El listado de roles viene paginado: se piden 100, el máximo que da el API.
  // Sin permiso no se piden: el modal existe en la página aunque no se pueda abrir
  protected roles = httpResource<IResponseRole>(() =>
    this.can('usuarios.editar')
      ? { url: `${environment.API_URL}/administracion/role`, params: { per_page: 100 } }
      : undefined,
  );

  // Se rellena con el usuario cuando llega del API, y luego el form lo edita
  private readonly modelInputs = linkedSignal<IUserUpdateRequest>(() => {
    const user = this.user.hasValue() ? this.user.value().user : undefined;
    return {
      name: user?.name ?? '',
      surname: user?.surname ?? '',
      type_document: user?.type_document ?? '',
      n_document: user?.n_document ?? '',
      gender: user?.gender ?? '',
      phone: user?.phone ?? '',
      address: user?.address ?? '',
      email: user?.email ?? '',
      role: user?.roles?.[0]?.name ?? '',
      // no se edita aquí, pero hay que reenviarlo o el API lo borra
      avatar: user?.avatar ?? '',
    };
  });

  // Signals Forms (mismas reglas que UserUpdateRequest en el API)
  public updateUserForm = form(this.modelInputs, (f) => {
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
    required(f.role, { message: 'Elige un rol' });
  });

  //Functions
  public reset() {
    this.updateUserForm().reset();
  }

  protected hasError(field: FieldTree<string>) {
    return field().touched() && field().invalid();
  }

  protected updateUser(e: Event) {
    e.preventDefault();
    const id = this.id();
    if (id === null) return;

    submit(this.updateUserForm, {
      action: async () => {
        try {
          await firstValueFrom(this.services.update_user(this.modelInputs(), id));
          toast.success('Usuario actualizado');
          this.updated.emit();
        } catch (err) {
          const message = err instanceof HttpErrorResponse ? err.error?.message : null;
          toast.error(message ?? 'No se pudo actualizar el usuario');
        }
      },
      // lleva el foco al primer campo con error
      onInvalid: (f) => f().errorSummary()[0]?.fieldTree().focusBoundControl(),
    });
  }
}
