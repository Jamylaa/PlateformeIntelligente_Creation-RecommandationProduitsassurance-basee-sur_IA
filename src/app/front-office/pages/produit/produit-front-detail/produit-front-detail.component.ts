import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProduitService } from '../../../../core/services/produit.service';
import { Produit } from '../../../../shared/models/produit.model';

@Component({
  selector: 'app-produit-front-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './produit-front-detail.component.html'
})
export class ProduitFrontDetailComponent implements OnInit {

  produit?: Produit;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    const idProduit = this.route.snapshot.paramMap.get('id');
    if (idProduit) {
      this.produitService.getProduitById(idProduit).subscribe({
        next: data => {
          this.produit = data;
          this.loading = false;
        },
        error: err => {
          console.error('Erreur chargement produit', err);
          this.loading = false;
        }
      });
    }
  }
}