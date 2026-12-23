import { Component, debounced, inject, linkedSignal, signal } from '@angular/core';
import { Title } from '../../../shared/components/title/title';
import { AppIcon } from '../../../shared/components/icon/icon';
import { AppButton } from '../../../shared/directives/button/button';
import { HttpErrorResponse, httpResource } from '@angular/common/http';
import { IUser, IUsersResponse } from './interfaces';
import { environment } from '../../../../environments/environment.development';
import { AppInput } from '../../../shared/directives/input/input';
import { AppTable, AppThead, AppTh, AppTr, AppTd } from '../../../shared/directives/table/table';
import { Pagination } from '../../../shared/components/pagination/pagination';
import { Dialog } from '../../../shared/directives/dialog/dialog';
import { CreateUser } from './components/create-user/create-user';
import { UpdateUser } from './components/update-user/update-user';
import { AuthServices } from '../../auth/services/authservices';
import { UserService } from './services/user.service';
import { toast } from 'ngx-sonner';

@Component({
  selector: 'app-user',
  imports: [
    Title,
    AppIcon,
    AppButton,
    AppInput,
    AppTable,
    AppThead,
    AppTh,
    AppTr,
    AppTd,
    Pagination,
    Dialog,
    CreateUser,
    UpdateUser
],
  templateUrl: './user.html',
})
export class User {

  // Inject
  private readonly service = inject(UserService);
  protected readonly can = inject(AuthServices).can;

  // Signal
  protected search = signal('');
  private readonly searchTerm = debounced(this.search, 300);

  protected page = linkedSignal({ source: () => this.searchTerm.value(), computation: () => 1 });
  protected readonly pageSize = 10;

  // Usuario abierto en el modal de editar; null = cerrado
  protected editingId = signal<number | null>(null);

  protected users = httpResource<IUsersResponse>(() => ({
    url: `${environment.API_URL}/administracion/users`,
    params: { page: this.page(), search: this.searchTerm.value() },
  }));


  protected delete(user: IUser) {
    if (!confirm(`¿Eliminar al usuario "${user.name}"?`)) return;

    this.service.delete(user.id).subscribe({
      next: () => {
        toast.success('Usuario eliminado');
        // si era el último de la página, retrocede; cambiar page() ya vuelve a pedir la lista
        if (this.page() > 1 && this.users.hasValue() && this.users.value().users.length === 1) {
          this.page.update((p) => p - 1);
        } else {
          this.users.reload();
        }
      },
      error: (err: HttpErrorResponse) =>
        toast.error(err.error?.message ?? 'No se pudo eliminar el usuario'),
    });
  }
}
