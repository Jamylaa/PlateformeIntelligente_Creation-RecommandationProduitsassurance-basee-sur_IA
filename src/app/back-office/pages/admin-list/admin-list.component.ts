import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Admin, Department } from '../../../shared/models/admin.model';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-list.component.html'
})
export class AdminListComponent implements OnInit {

  admins: Admin[] = [];
  adminForm: Admin = {
    idUser: '',
    userName: '',
    email: '',
    password: '',
    phone: 0,
    department: Department.IT,
    active: true // valeur par défaut
  };
  isAdding: boolean = false;
  role: string = 'admin'; // à récupérer depuis auth si nécessaire

  // 🔎 Recherches
  searchName: string = '';
  searchEmail: string = '';
  searchPhone: string = '';

  // ↕ Tri
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  // Pagination
  currentPage: number = 1;
  pageSize: number = 5;

  departmentList = Object.values(Department);

  constructor(private adminService: AdminService, public router: Router) {}

  ngOnInit(): void {
    this.loadAdmins();
  }

  loadAdmins(): void {
    this.adminService.getAllAdmins().subscribe({
      next: data => this.admins = data,
      error: err => console.error('Erreur chargement admins : ', err)
    });
  }

  get filteredAndSortedAdmins(): Admin[] {
    let filtered = this.admins.filter(admin => {
      const matchName = !this.searchName || admin.userName?.toLowerCase().includes(this.searchName.toLowerCase());
      const matchEmail = !this.searchEmail || admin.email?.toLowerCase().includes(this.searchEmail.toLowerCase());
      const matchPhone = !this.searchPhone || admin.phone?.toString().includes(this.searchPhone);
      return matchName && matchEmail && matchPhone;
    });

    if (!this.sortColumn) return filtered;

    return filtered.sort((a: any, b: any) => {
      let valueA = a[this.sortColumn];
      let valueB = b[this.sortColumn];

      if (typeof valueA === 'string') valueA = valueA.toLowerCase();
      if (typeof valueB === 'string') valueB = valueB.toLowerCase();

      return valueA < valueB ? (this.sortDirection==='asc'? -1:1) : valueA > valueB ? (this.sortDirection==='asc'?1:-1) : 0;
    });
  }

  get paginatedAdmins(): Admin[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredAndSortedAdmins.slice(start, start + this.pageSize);
  }

  totalPages(): number { return Math.ceil(this.filteredAndSortedAdmins.length / this.pageSize); }

  goToPage(page: number): void {
    if (page < 1 || page > this.totalPages()) return;
    this.currentPage = page;
  }

  sort(column: string): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
  }

  // Modals
  openAddModal(): void {
    this.adminForm = { 
      idUser: '', 
      userName: '', 
      email: '', 
      password: '', 
      phone: 0, 
      department: Department.IT, 
      active: true 
    };
    this.isAdding = true;
  }

  openEditModal(admin: Admin): void {
    this.adminForm = { ...admin };
    this.isAdding = false;
  }

  closeModal(): void {
    this.isAdding = false;
    this.adminForm = { idUser: '', userName: '', email: '', password:'', phone: 0, department: Department.IT, active: true };
  }

  saveAdmin(): void {
    if (this.isAdding) {
      this.adminService.createAdmin(this.adminForm).subscribe({
        next: res => { 
          this.admins.push(res); 
          alert('Admin ajouté avec succès'); 
          this.closeModal(); 
        },
        error: err => console.error('Erreur ajout : ', err)
      });
    } else {
      if (!this.adminForm.idUser) return;
      this.adminService.updateAdmin(this.adminForm.idUser, this.adminForm).subscribe({
        next: () => { 
          alert('Admin modifié avec succès'); 
          this.loadAdmins(); 
          this.closeModal(); 
        },
        error: err => console.error('Erreur modification : ', err)
      });
    }
  }

  deleteAdmin(idUser: string): void {
    if (!confirm("Voulez-vous supprimer cet admin ?")) return;
    this.adminService.deleteAdmin(idUser).subscribe({
      next: () => { 
        alert('Admin supprimé avec succès'); 
        this.loadAdmins(); 
      },
      error: err => console.error('Erreur suppression : ', err)
    });
  }

}