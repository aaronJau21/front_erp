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
