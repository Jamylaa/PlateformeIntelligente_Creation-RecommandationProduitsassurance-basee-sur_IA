import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html'
})
export class NavbarComponent {
  isLoggedIn = false;
  role: string = '';
  backPrefix = '/back';

  constructor(private authService: AuthService) {
    const token = this.authService.getToken();
    this.isLoggedIn = !!token;
    this.role = this.authService.getRole() || '';
  }

  logout() {
    this.authService.logout();
    this.isLoggedIn = false;
    this.role = '';
  }
}
// export class NavbarComponent {
//   isLoggedIn = false;
//   role: string = '';

//   constructor(private authService: AuthService, 
//     private produitService: ProduitService) {
//     const token = this.authService.getToken();
//     this.isLoggedIn = !!token;
//     this.role = this.authService.getRole() || '';
//   }

//   logout() {
//     this.authService.logout();
//     this.isLoggedIn = false;
//     this.role = '';
//   }
// }