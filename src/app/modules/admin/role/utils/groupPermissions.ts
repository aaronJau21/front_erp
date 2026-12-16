import { IPermissions } from '../interfaces';

// 'usuarios.crear' -> grupo 'usuarios' con acción 'crear'
export function groupPermissions(permissions: IPermissions[]) {
  const map = new Map<string, string[]>();
  for (const p of permissions) {
    const [module, action] = p.name.split('.');
    map.set(module, [...(map.get(module) ?? []), action]);
  }
  return [...map].map(([module, actions]) => ({ module, actions }));
}
