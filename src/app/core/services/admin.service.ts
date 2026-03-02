import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Admin } from '../../shared/models/admin.model';
@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private baseUrl = 'http://localhost:9090/api/admins';

  constructor(private http: HttpClient) {}

  getAllAdmins(): Observable<Admin[]> {
    return this.http.get<Admin[]>(`${this.baseUrl}/getAllAdmins`);
  }

  getAdminById(idUser: string): Observable<Admin> {
    return this.http.get<Admin>(`${this.baseUrl}/getAdminById/${idUser}`);
  }

  createAdmin(admin: Admin): Observable<Admin> {
    return this.http.post<Admin>(`${this.baseUrl}/createAdmin`, admin);
  }

  updateAdmin(idUser: string, admin: Admin): Observable<Admin> {
    return this.http.put<Admin>(`${this.baseUrl}/updateAdmin/${idUser}`, admin);
  }

  deleteAdmin(idUser: string): Observable<any> {
  return this.http.delete(`${this.baseUrl}/deleteAdmin/${idUser}`);
}
}