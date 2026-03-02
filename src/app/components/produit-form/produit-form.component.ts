import { Component } from '@angular/core';
import { ProduitService } from '../../core/services/produit.service';
import { Produit } from '../../shared/models/produit.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-produit-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: '../../back-office/pages/produit-form/produit-form.component.html',
 // styleUrls:  '../../back-office/pages/produit-form/produit-form.component.css'
})
export class ProduitFormComponent {

  getTodayDate(): string {
    const today = new Date();
    return today.toISOString().split('T')[0]; // format YYYY-MM-DD
  }

  produit: Produit = {
    nomProduit: '',
    effectiveDate: this.getTodayDate(),
    version: 1,
    category: 'sante',
    nombreBeneficiaries: 0,
    minScore: 0,
    basePrice: 0,
    coverageDuration: 0,
    capital: 0,
    active: true
  };

  constructor(private produitService: ProduitService) {}

  saveProduit() {
    this.produitService.createProduit(this.produit).subscribe(() => {
      alert("Produit créé !");
      this.resetForm();
    });
  }

  resetForm() {
    this.produit = {
      nomProduit: '',
      effectiveDate: this.getTodayDate(),
      version: 1,
      category: 'sante',
      nombreBeneficiaries: 0,
      minScore: 0,
      basePrice: 0,
      coverageDuration: 0,
      capital: 0,
      active: true
    };
  }
}