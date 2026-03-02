import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientService } from '../../core/services/client.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-client-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: '../../back-office/pages/client-edit/client-edit.component.html',
  styleUrls: ['../../back-office/pages/client-edit/client-edit.component.css']
})
export class ClientEditComponent implements OnInit {
  clientForm!: FormGroup;
  clientId!: string;
  originalClient: any; // pour comparer les changements
  loading: boolean = true; // pour afficher le formulaire après chargement

  constructor(
    private route: ActivatedRoute,
    private clientService: ClientService,
    private fb: FormBuilder,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.clientId = this.route.snapshot.paramMap.get('id')!;
    
    // Initialisation du formulaire avec validations
    this.clientForm = this.fb.group({
      userName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{8,10}$')]],
      companyName: [''] // facultatif
    });

    // Charger les données du client
    this.clientService.getClientById(this.clientId).subscribe({
      next: client => {
        this.originalClient = client;
        this.clientForm.patchValue(client);
        this.loading = false; // formulaire prêt à afficher
      },
      error: err => {
        console.error('Erreur chargement client :', err);
        this.loading = false;
      }
    });
  }

  save(): void {
    if (this.clientForm.invalid) {
      this.clientForm.markAllAsTouched();
      return;
    }

    // Vérifier si des modifications ont été faites
    if (JSON.stringify(this.clientForm.value) === JSON.stringify(this.originalClient)) {
      alert('Aucune modification effectuée.');
      return;
    }

    // Mise à jour du client
    this.clientService.updateClient(this.clientId, this.clientForm.value)
      .subscribe({
        next: () => {
          alert('Client modifié avec succès !');
          this.router.navigate(['/clients']);
        },
        error: err => console.error('Erreur update client :', err)
      });
  }
  onPhoneInput(event: any) {
  const input = event.target as HTMLInputElement;
  const cleaned = input.value.replace(/[^0-9]/g, '');
  input.value = cleaned;
  this.clientForm.get('phone')?.setValue(cleaned, { emitEvent: false });
}
}