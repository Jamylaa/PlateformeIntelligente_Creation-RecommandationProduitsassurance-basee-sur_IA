import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
// import { AuthService, RegisterRequest } from '../../services/auth.service';
import { AuthService, RegisterRequest } from '../../core/services/auth.service';

import { Observable } from 'rxjs';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {

  registerForm!: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService) {

    this.registerForm = this.fb.group({
      userName: ['', Validators.required],
      password: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      role: ['client', Validators.required],  // UI value
    //  companyName: [''],   // ✅ corrigé
      department: ['']
    });
  }

  onSubmit() {

    if (this.registerForm.invalid) return;

    const formValue = this.registerForm.value;

    // 🔥 Construction propre de l'objet
    const request: RegisterRequest = {
      userName: formValue.userName,
      password: formValue.password,
      email: formValue.email,
      phone: Number(formValue.phone)
    };

    let request$: Observable<string>;

    if (formValue.role === 'admin') {

      if (!formValue.department) {
        alert('Merci de choisir un département pour l’admin');
        return;
      }

      request.department = formValue.department;
      request$ = this.authService.registerAdmin(request);

    } else {

      if (!formValue.companyName) {
        alert('Merci de saisir le nom de la société');
        return;
      }

      request.companyName = formValue.companyName;
      request$ = this.authService.registerClient(request);
    }

    request$.subscribe({
      next: () => {
        alert('Inscription réussie !');
        this.registerForm.reset();
      },
      error: () => {
        alert('Erreur lors de l’inscription.');
      }
    });
  }
}