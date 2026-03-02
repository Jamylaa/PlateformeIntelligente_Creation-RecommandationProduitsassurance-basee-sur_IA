export interface Client {
  idUser?: string;
  userName: string;
  password: string;
  email: string;
  phone: number;
  //score: number;
  role?: string;
  companyName:string;
  active:true;
}