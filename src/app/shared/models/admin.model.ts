export enum Department {
  IT = 'IT',
  Finance = 'Finance'
}
export interface Admin {
  idUser: string;
  userName: string;
  password: string;
  email: string;
  phone: number;
  department: Department;
  role?: string;
  active:true;
}