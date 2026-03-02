import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface RegisterRequest {
  userName: string;
  password: string;
  email: string;
  phone: number;
  role?: 'ROLE_CLIENT' | 'ROLE_ADMIN';
  department?: string;
  companyName?: string;
}
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:9090/api/auth';
  private tokenKey = 'authToken';
  private roleKey = 'userRole';

  constructor(private http: HttpClient) {}

  // ================= LOGIN =================
  login(userName: string, password: string): Observable<string> {
    return this.http.post(
      `${this.baseUrl}/login`,
      { userName, password },
      { responseType: 'text' }
    ).pipe(
      tap(token => this.storeToken(token))
    );
  }

  // ================= REGISTER CLIENT =================
  registerClient(user: RegisterRequest): Observable<string> {
    user.role = 'ROLE_CLIENT';   //  forcer rôle
    return this.http.post(
      `${this.baseUrl}/register`,
      user,
      { responseType: 'text' }
    ).pipe(
      tap(token => this.storeToken(token))
    );
  }

  // ================= REGISTER ADMIN =================
  registerAdmin(user: RegisterRequest): Observable<string> {
    user.role = 'ROLE_ADMIN';   //  forcer rôle
    return this.http.post(
      `${this.baseUrl}/registerAdmin`,
      user,
      { responseType: 'text' }
    ).pipe(
      tap(token => this.storeToken(token))
    );
  }

  // ================= TOKEN MANAGEMENT =================
  private storeToken(token: string) {
    localStorage.setItem(this.tokenKey, token);

    const payload = this.decodeToken(token);
    if (payload?.role) {
      localStorage.setItem(this.roleKey, payload.role);
    }
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.roleKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getRole(): string | null {
    return localStorage.getItem(this.roleKey);
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;

    const payload = this.decodeToken(token);
    if (!payload) return false;

    return payload.exp * 1000 > Date.now();
  }

  // ================= DECODE JWT =================
  private decodeToken(token: string): any | null {
    try {
      return JSON.parse(atob(token.split('.')[1]));
    } catch {
      return null;
    }
  }
}