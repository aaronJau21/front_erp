import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { vi } from 'vitest';
import { AuthServices } from '../../auth/services/authservices';
import { User } from './user';

const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));

async function setup(confirmed: boolean, permissions = ['usuarios.eliminar']) {
  vi.stubGlobal('confirm', () => confirmed);
  TestBed.configureTestingModule({ providers: [provideHttpClientTesting()] });
  TestBed.inject(AuthServices).permissions.set(permissions);
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(User);
  const list = async (page: string) => {
    fixture.detectChanges();
    await tick();
    http
      .expectOne((r) => r.url.endsWith('/users') && r.params.get('page') === page)
      .flush({ total: 11, users: [{ id: 4, name: 'Juan' }] });
    await tick();
    fixture.detectChanges();
  };
  fixture.detectChanges();
  await tick(350); // debounce del buscador
  await list('1');
  const remove = () =>
    fixture.nativeElement.querySelector('[aria-label="Eliminar usuario Juan"]').click();
  return { http, fixture, list, remove };
}

describe('User: eliminar', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('sin permisos no muestra los botones ni pide los roles', async () => {
    const { http, fixture } = await setup(true, []);
    const text = [...fixture.nativeElement.querySelectorAll('button')].map(
      (b: HTMLElement) => b.getAttribute('aria-label') ?? b.textContent,
    );
    expect(text.join()).not.toMatch(/Agregar|Editar|Eliminar/);
    http.expectNone((r) => r.url.endsWith('/role'));
  });

  it('no borra si se cancela la confirmación', async () => {
    const { http, remove } = await setup(false);
    remove();
    http.expectNone({ method: 'DELETE' });
  });

  it('borra y recarga la lista', async () => {
    const { http, list, remove } = await setup(true);
    remove();
    const req = http.expectOne({ method: 'DELETE' });
    expect(req.request.url).toMatch(/\/users\/4$/);
    req.flush(null);
    await list('1');
  });

  it('retrocede una página si era el último usuario', async () => {
    const { http, fixture, list, remove } = await setup(true);
    fixture.componentInstance['page'].set(2);
    await list('2');
    remove();
    http.expectOne({ method: 'DELETE' }).flush(null);
    await list('1');
  });
});
