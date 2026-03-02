import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  loginForm!: FormGroup;
  loginError: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      userName: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    const { userName, password } = this.loginForm.value;

    this.authService.login(userName, password).subscribe({
      next: token => {
        const role = this.authService.getRole();
        if (role === 'admin') this.router.navigate(['/chatbot']);
        else if (role === 'client') this.router.navigate(['/produits']);
        else this.router.navigate(['/']);
      },
      error: err => {
        this.loginError = 'Login échoué ! Vérifiez vos identifiants.';
      }
    });
  }
}