import { Departement } from './admin.model';

export interface RegisterRequest {
  userName: string;
  password: string;
  email: string;
  phone: number;
  departement?: Departement;
}