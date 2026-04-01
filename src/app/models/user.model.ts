export enum Role { ADMIN = 'ADMIN', CLIENT = 'CLIENT' }

export interface User {
  idUser?: string;
  userName: string;
  email: string;
  password: string;
  phone: number;
  role?: Role;
  actif?: boolean;
  dateCreation?: Date;
}