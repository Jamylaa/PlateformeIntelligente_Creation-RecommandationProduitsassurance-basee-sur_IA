import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ClientService } from '../../core/services/client.service';
import { Client } from '../../core/services/client.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-client-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
 templateUrl:'../../back-office/pages/client-create/client-create.component.html',
 styleUrls: ['../../back-office/pages/client-create/client-create.component.css']
})
export class ClientCreateComponent implements OnInit {
  client: Client = { userName: '', email: '', password: '', phone: 0, companyName: '', active:true };
  isAdmin: boolean = false; 

  constructor(
    private clientService: ClientService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Vérifie si l'utilisateur connecté est admin
    this.isAdmin = this.authService.getRole() === 'admin';
  }

createClient() {
  if (!this.isAdmin) return; // sécurité supplémentaire

  this.clientService.createClient(this.client).subscribe(() => {
    alert('Client créé avec succès !');
    this.router.navigate(['/back/clients']);
  });
}
}