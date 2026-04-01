import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RegisterRequest } from '../models/register-request.model';
import { AuthRequest } from '../models/auth-request.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:9092/api/auth';

  constructor(private http: HttpClient) {}

  registerAdmin(request: RegisterRequest): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}/register/admin`, request);
  }

  login(request: AuthRequest): Observable<string> {
    return this.http.post<string>(`${this.baseUrl}/login`, request);
  }

  logout() {
    localStorage.removeItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}