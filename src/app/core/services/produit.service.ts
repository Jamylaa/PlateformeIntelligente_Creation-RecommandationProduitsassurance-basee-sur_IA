import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from '../../shared/models/produit.model';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {

  private apiUrl = 'http://localhost:9092/api/produits';

  constructor(private http: HttpClient) {}

  getAllProduits(): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/getAllProduits`);
  }

  getProduitById(idProduit: string): Observable<Produit> {
    return this.http.get<Produit>(`${this.apiUrl}/getProduitById/${idProduit}`);
  }

  createProduit(produit: Produit): Observable<Produit> {
    return this.http.post<Produit>(this.apiUrl, produit);
  }

  updateProduit(idProduit: string, produit: Produit): Observable<Produit> {
    return this.http.put<Produit>(`${this.apiUrl}/updateProduit/${idProduit}`, produit);
  }

  deleteProduit(idProduit: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteProduit/${idProduit}`);
  }
}