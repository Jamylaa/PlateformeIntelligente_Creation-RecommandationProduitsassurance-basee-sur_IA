import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { from, Observable } from 'rxjs';
import { InsuranceRequest,  InsuranceResponse } from '../../shared/models/insurance.model';
@Injectable({
  providedIn: 'root'
})
export class InsuranceService {

  private apiUrl = 'http://localhost:9092/api/insurance'; 
 
  constructor(private http: HttpClient) {}

  simulateInsurance(request: InsuranceRequest): Observable<InsuranceResponse> {
    return this.http.post<InsuranceResponse>(this.apiUrl, request);  }
}