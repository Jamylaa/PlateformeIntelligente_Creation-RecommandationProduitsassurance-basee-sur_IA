import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { Admin, Department } from '../../../shared/models/admin.model';

@Component({
  selector: 'app-admin-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './admin-edit.component.html'
})
export class AdminEditComponent implements OnInit {

  admin!: Admin;   // On utilise directement l'objet Admin
  DepartmentEnum = Department;
  loading = true;

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idUser = this.route.snapshot.paramMap.get('idUser');

    if (!idUser) {
      console.error('ID manquant');
      return;
    }

    this.http.get<Admin>(`http://localhost:9090/api/admins/getAdminById/${idUser}`)
      .subscribe({
        next: (data: Admin) => {
          this.admin = data;
          this.loading = false;
        },
        error: (err: any) => {
          console.error('Erreur chargement admin:', err);
          this.loading = false;
        }
      });
  }

  updateAdmin(form: NgForm): void {
    if (form.invalid) {
      form.form.markAllAsTouched();
      return;
    }

    this.http.put<Admin>(
      `http://localhost:9090/api/admins/updateAdmin/${this.admin.idUser}`,
      this.admin
    ).subscribe({
      next: () => {
        alert('Admin mis à jour avec succès !');
        this.router.navigate(['/admin-list']);
      },
      error: (err: any) => {
        console.error('Erreur update admin:', err);
      }
    });
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.admin.phone = Number(input.value);
  }
}