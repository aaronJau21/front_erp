import { IPermissions } from './permissions.interface';

export interface IResponseRole {
  total: number;
  roles: IRole[];
}

export interface IRole {
  id: number;
  name: string;
  permission_pluck: string[];
  created_at: string;
}

export interface IRoleShowResponse {
  role: {
    id: number;
    name: string;
    permissions: IPermissions[];
  };
}
