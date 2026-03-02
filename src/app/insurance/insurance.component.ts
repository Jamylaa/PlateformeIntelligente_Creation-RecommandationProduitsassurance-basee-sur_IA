import { Component } from '@angular/core';
import { InsuranceService } from '../core/services/insurance.service';
import { InsuranceRequest, InsuranceResponse } from '../shared/models/insurance.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-insurance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './insurance.component.html',
  styleUrls: ['./insurance.component.css']
})
export class InsuranceComponent {
  insuranceRequest: InsuranceRequest = {
    category: '',
    clientScore: 0
  };
  insuranceResponse?: InsuranceResponse;
  errorMessage: string = '';

  constructor(private insuranceService: InsuranceService) {}

  submitForm(): void {
    this.errorMessage = '';
    this.insuranceResponse = undefined;
    this.insuranceService.simulateInsurance(this.insuranceRequest)
      .subscribe({
        next: (response: InsuranceResponse) => this.insuranceResponse = response,
        error: (error) => { console.error(error); this.errorMessage="Erreur lors de la simulation."; }
      });
  }
}