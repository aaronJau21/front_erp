import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthServices } from '../../../../auth/services/authservices';
import { UpdateUser } from './update-user';

const USER = {
  id: 4,
  name: 'Juan',
  surname: 'Pérez',
  email: 'juan@correo.com',
  phone: '987654321',
  type_document: 'dni',
  n_document: '12345678',
  address: 'Av. Lima 1',
  avatar: 'foto.png',
  gender: 'M',
};

async function setup(roles?: { name: string }[]) {
  TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  TestBed.inject(AuthServices).permissions.set(['usuarios.editar']);
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(UpdateUser);
  fixture.componentRef.setInput('id', 4);
  fixture.detectChanges();
  http.expectOne((r) => r.url.endsWith('/users/4')).flush({ user: { ...USER, roles } });
  await new Promise((r) => setTimeout(r));
  fixture.detectChanges();
  // los roles llegan después que el usuario: el select debe quedar igual en el rol correcto
  http
    .expectOne((r) => r.url.endsWith('/role'))
    .flush({ total: 1, roles: [{ id: 1, name: 'Vendedor' }] });
  await fixture.whenStable();
  const el: HTMLElement = fixture.nativeElement;
  const send = async () => {
    el.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await new Promise((r) => setTimeout(r));
  };
  return { http, fixture, el, send };
}

describe('UpdateUser', () => {
  it('rellena el formulario y envía el PUT conservando el avatar', async () => {
    const { http, fixture, el, send } = await setup([{ name: 'Vendedor' }]);
    let updated = false;
    fixture.componentInstance.updated.subscribe(() => (updated = true));

    expect(el.querySelector<HTMLInputElement>('#update-name')!.value).toBe('Juan');
    expect(el.querySelector<HTMLSelectElement>('#update-role')!.value).toBe('Vendedor');

    await send();
    const req = http.expectOne({ method: 'PUT' });
    const { id, ...body } = USER;
    expect(req.request.url).toMatch(new RegExp(`/users/${id}$`));
    expect(req.request.body).toEqual({ ...body, role: 'Vendedor' });
    req.flush({ user: USER });
    await new Promise((r) => setTimeout(r));
    expect(updated).toBe(true);
  });

  it('no envía si el API no trae el rol y no se elige uno', async () => {
    const { http, fixture, el, send } = await setup();
    await send();
    http.expectNone({ method: 'PUT' });
    await fixture.whenStable();
    expect(el.textContent).toContain('Elige un rol');
  });
});
