export interface IUserRequest {
  name: string;
  surname: string;
  email: string;
  phone: string;
  type_document: string;
  n_document: string;
  address: string;
  avatar: string;
  gender: string;
  password: string;
  role: string;
}

// Al editar, el API no recibe la contraseña
export type IUserUpdateRequest = Omit<IUserRequest, 'password'>;
