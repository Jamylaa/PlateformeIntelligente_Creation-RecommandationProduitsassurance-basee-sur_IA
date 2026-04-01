import { User } from './user.model';
export interface Client extends User {
  age?: number;
  sexe?: string;
  profession?: string;
  situationFamiliale?: string;
}