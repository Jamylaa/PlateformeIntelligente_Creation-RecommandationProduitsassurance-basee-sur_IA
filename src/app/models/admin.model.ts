import { User } from './user.model';
export enum Departement { IT = 'IT', Fiance = 'Fiance' }

export interface Admin extends User {
  departement: Departement;
}