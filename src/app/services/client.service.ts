import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Client } from '../models/client.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private baseUrl = 'http://localhost:9092/api/clients';

  constructor(private http: HttpClient) {}

  getAllClients(): Observable<Client[]> {
    return this.http.get<Client[]>(`${this.baseUrl}/getAllClients`);
  }

  createClient(client: Client): Observable<Client> {
    return this.http.post<Client>(`${this.baseUrl}/createClient`, client);
  }

  updateClient(idUser: string, client: Client): Observable<Client> {
    return this.http.put<Client>(`${this.baseUrl}/updateClient/${idUser}`, client);
  }

  deleteClient(idUser: string): Observable<string> {
    return this.http.delete<string>(`${this.baseUrl}/deleteClient/${idUser}`);
  }
}