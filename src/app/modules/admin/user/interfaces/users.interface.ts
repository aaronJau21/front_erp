export interface IUsersResponse {
  total: number;
  users: IUser[];
}

export interface IUser {
  id: number;
  name: string;
  email: string;
  surname: null | string;
  phone: null | string;
  type_document: null | string;
  n_document: null | string;
  address: null | string;
  avatar: null | string;
  gender: null | string;
}

export interface IUserShowResponse {
  // roles solo llega si el API los carga en el show
  user: IUser & { roles?: { name: string }[] };
}
