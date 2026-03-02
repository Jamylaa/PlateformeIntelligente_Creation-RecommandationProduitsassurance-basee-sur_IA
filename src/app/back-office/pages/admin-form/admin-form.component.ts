import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-form',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterModule],
  templateUrl: './admin-form.component.html'
})
export class AdminFormComponent {
  userName = '';
  email = '';
  phone = '';
  password = '';
  department = 'IT';

  constructor(private http: HttpClient, private router: Router) {}

  createAdmin(form: NgForm) {
    if (form.invalid) {
      form.form.markAllAsTouched(); // afficher les erreurs
      return; }

    const admin = {
      userName: this.userName,
      email: this.email,
      phone: this.phone,
      password: this.password,
      department: this.department
    };
    this.http.post('http://localhost:9090/api/admins/createAdmin', admin)
      .subscribe(() => this.router.navigate(['/admin-list']));
  }

  // Bloquer les lettres dans le champ téléphone
  onPhoneInput(event: any) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.phone = input.value;
  }
}