import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interface client
export interface Client {
  idUser?: string;
  userName: string;
  password: string;
  email: string;
  phone: number;
  companyName: string;
  role?: string;
    active: true ; // ✅ ajouté
}

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  //  correspond à ton backend sécurisé
  private baseUrl = 'http://localhost:9090/api/clients';

  constructor(private http: HttpClient) {}

  //  ADMIN uniquement
  createClient(client: Client): Observable<Client> {
    return this.http.post<Client>(`${this.baseUrl}/createClient`, client);
  }

  // Liste des clients – ADMIN uniquement
  getAllClients(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.baseUrl}/getAllClients`);
  }

  // Récupérer un client par id
  getClientById(idUser: string): Observable<Client> {
    return this.http.get<Client>(`${this.baseUrl}/getClientById/${idUser}`);
  }

  // Modifier un client
updateClient(idUser: string, client: Client): Observable<Client> {
  return this.http.put<Client>(
    `${this.baseUrl}/updateClient/${idUser}`,
    client
  );
}

  // Supprimer un client
  deleteClient(idUser: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/deleteClient/${idUser}`);
  }
}