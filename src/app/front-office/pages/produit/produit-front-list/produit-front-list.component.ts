import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProduitService } from '../../../../core/services/produit.service';
import { Produit } from '../../../../shared/models/produit.model';

@Component({
  selector: 'app-produit-front-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './produit-front-list.component.html'
})
export class ProduitFrontListComponent implements OnInit {

  produits: Produit[] = [];
  loading = true;

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.produitService.getAllProduits().subscribe({
      next: data => {
        this.produits = data;
        this.loading = false;
      },
      error: err => {
        console.error('Erreur chargement produits', err);
        this.loading = false;
      }
    });
  }
}