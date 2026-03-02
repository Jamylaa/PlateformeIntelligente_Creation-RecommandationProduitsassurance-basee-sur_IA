import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ClientService } from '../../core/services/client.service';
import { Client } from '../../core/services/client.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-client-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: '../../back-office/pages/client-list/client-list.component.html',
  styleUrls: ['../../back-office/pages/client-list/client-list.component.css'],
})
export class ClientListComponent implements OnInit {
  clients: Client[] = [];
  filteredClients: Client[] = [];
  role: string = '';

  // Recherche séparée
  searchName: string = '';
  searchEmail: string = '';
  searchPhone: string = '';

  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalPages: number = 0;
  pages: number[] = [];

  // Client sélectionné pour modification
  selectedClient: Client | null = null;

  constructor(
    private clientService: ClientService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.role = this.authService.getRole() || '';
    this.loadClients();
  }

  loadClients(): void {
    this.clientService.getAllClients().subscribe(data => {
      this.clients = data;
      this.applyFilter();
    });
  }

  applyFilter(): void {
    this.filteredClients = this.clients.filter(client =>
      (this.searchName ? client.userName.toLowerCase().includes(this.searchName.toLowerCase()) : true) &&
      (this.searchEmail ? client.email.toLowerCase().includes(this.searchEmail.toLowerCase()) : true) &&
      (this.searchPhone ? client.phone.toString().includes(this.searchPhone) : true)
    );
    this.currentPage = 1;
    this.updatePagination();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredClients.length / this.itemsPerPage);
    this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get paginatedClients(): Client[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredClients.slice(start, start + this.itemsPerPage);
  }

  goToPage(page: number): void { this.currentPage = page; }
  prevPage(): void { if (this.currentPage > 1) this.currentPage--; }
  nextPage(): void { if (this.currentPage < this.totalPages) this.currentPage++; }

  deleteClient(idUser?: string): void {
    if (!idUser) return;
    if (confirm('Voulez-vous vraiment supprimer ce client ?')) {
      this.clientService.deleteClient(idUser).subscribe(() => this.loadClients());
    }
  }

  // Ouvrir le modal pour modifier
  openEditModal(client: Client): void {
    this.selectedClient = { ...client }; // clone pour éviter les modifications directes
  }

  closeModal(): void {
    this.selectedClient = null;
  }

  // Corrige l'erreur TypeScript : vérifie que idUser est défini
  saveClient(): void {
    if (!this.selectedClient || !this.selectedClient.idUser) return;
    this.clientService.updateClient(this.selectedClient.idUser, this.selectedClient)
      .subscribe(() => {
        this.loadClients();
        this.closeModal();
      });
  }

  addClient(): void {
    this.router.navigate(['/clients/new']);
  }
}