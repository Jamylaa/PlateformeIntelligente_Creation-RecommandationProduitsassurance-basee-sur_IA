import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProduitService } from '../../../core/services/produit.service';
import { Produit } from '../../../shared/models/produit.model';
import { RouterModule } from '@angular/router';
declare var bootstrap: any;

@Component({
  selector: 'app-produit-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './produit-dashboard.component.html'
})
export class ProduitDashboardComponent implements OnInit {

  produits: Produit[] = [];
  filteredProduits: Produit[] = [];
  selectedProduit: Produit | null = null;
  produitToDelete: Produit | null = null;
  newProduit: Produit = this.initNewProduit();

  searchTerm: string = '';
  searchCategory: string = '';

  // Pagination
  currentPage: number = 1;
  pageSize: number = 5;

  // Tri
  sortColumn: keyof Produit = 'nomProduit';
  sortDirection: 'asc' | 'desc' = 'asc';

  // Chatbot
  chatInput: string = '';

  @ViewChild('toast') toastElement!: ElementRef;

  constructor(private produitService: ProduitService) {}

  ngOnInit() {
    this.loadProduits();
  }

  initNewProduit(): Produit {
    return {
      nomProduit: '',
      effectiveDate: new Date().toISOString().split('T')[0],
      version: 1,
      category: 'sante',
      nombreBeneficiaries: 0,
      active: true
    };
  }

  loadProduits() {
    this.produitService.getAllProduits().subscribe(data => {
      this.produits = data;
      this.filterProduits();
    });
  }

  filterProduits() {
    this.filteredProduits = this.produits.filter(p => {
      const matchesName = p.nomProduit.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCategory = this.searchCategory ? p.category === this.searchCategory : true;
      return matchesName && matchesCategory;
    });
    this.currentPage = 1;
    this.sortProduits();
  }

  // Pagination
  get paginatedProduits(): Produit[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredProduits.slice(start, start + this.pageSize);
  }

  nextPage() { if ((this.currentPage * this.pageSize) < this.filteredProduits.length) this.currentPage++; }
  prevPage() { if (this.currentPage > 1) this.currentPage--; }
  get totalPages(): number { return Math.ceil(this.filteredProduits.length / this.pageSize); }

  // Tri
  sortBy(column: keyof Produit) {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
    this.sortProduits();
  }

  sortProduits() {
    this.filteredProduits.sort((a, b) => {
      const valA = a[this.sortColumn] ?? '';
      const valB = b[this.sortColumn] ?? '';
      if (valA < valB) return this.sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }

  // Modals
  openEditModal(produit: Produit) {
    this.selectedProduit = { ...produit };
    setTimeout(() => {
      const modal = new bootstrap.Modal(document.getElementById('editModal')!);
      modal.show();
    });
  }

  openAddModal() {
    this.newProduit = this.initNewProduit();
    setTimeout(() => {
      const modal = new bootstrap.Modal(document.getElementById('addModal')!);
      modal.show();
    });
  }

  openDeleteModal(produit: Produit) {
    this.produitToDelete = produit;
    setTimeout(() => {
      const modal = new bootstrap.Modal(document.getElementById('deleteModal')!);
      modal.show();
    });
  }

  // CRUD
  addProduit() {
    this.produitService.createProduit(this.newProduit).subscribe(prod => {
      this.produits.push(prod);
      this.filterProduits();
      this.showToast('Produit ajouté !', 'success');
      bootstrap.Modal.getInstance(document.getElementById('addModal')!)?.hide();
    });
  }

  updateProduit() {
    if (!this.selectedProduit?.idProduit) return;
    this.produitService.updateProduit(this.selectedProduit.idProduit, this.selectedProduit)
      .subscribe(updated => {
        const index = this.produits.findIndex(p => p.idProduit === updated.idProduit);
        if (index !== -1) this.produits[index] = updated;
        this.filterProduits();
        this.showToast('Produit modifié !', 'success');
        bootstrap.Modal.getInstance(document.getElementById('editModal')!)?.hide();
        this.selectedProduit = null;
      });
  }

  deleteProduit() {
    if (!this.produitToDelete?.idProduit) return;
    this.produitService.deleteProduit(this.produitToDelete.idProduit).subscribe(() => {
      this.produits = this.produits.filter(p => p.idProduit !== this.produitToDelete!.idProduit);
      this.filterProduits();
      this.showToast('Produit supprimé !', 'success');
      bootstrap.Modal.getInstance(document.getElementById('deleteModal')!)?.hide();
      this.produitToDelete = null;
    });
  }

  // Toast
  showToast(message: string, type: 'success' | 'error' = 'success') {
    const toastEl = this.toastElement.nativeElement;
    const toastBody = toastEl.querySelector('.toast-body');
    toastBody.textContent = message;
    toastEl.classList.remove('bg-success', 'bg-danger');
    toastEl.classList.add(type === 'success' ? 'bg-success' : 'bg-danger');
    new bootstrap.Toast(toastEl).show();
  }

  // Chatbot
  sendChatCommand() {
    if (!this.chatInput.trim()) return;
    const match = this.chatInput.match(/ajouter produit (.+) catégorie (\w+)/i);
    if (match) {
      const [_, nom, category] = match;
      const newProd: Produit = {
        nomProduit: nom,
        effectiveDate: new Date().toISOString().split('T')[0],
        version: 1,
        category: category.toLowerCase() as 'sante' | 'habitation' | 'auto',
        nombreBeneficiaries: 0,
        active: true
      };
      this.produitService.createProduit(newProd).subscribe(prod => {
        this.produits.push(prod);
        this.filterProduits();
        this.showToast('Produit ajouté via chatbot !', 'success');
      });
    } else {
      this.showToast('Commande non reconnue', 'error');
    }
    this.chatInput = '';
  }
}