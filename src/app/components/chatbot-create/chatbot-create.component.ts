import { Component, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { ProduitService } from '../../core/services/produit.service';
import { Produit } from '../../shared/models/produit.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chatbot-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: '../../back-office/pages/chatbot-create/chatbot-create.component.html',
  styleUrls: ['../../back-office/pages/chatbot-create/chatbot-create.component.css']
})
export class ChatbotCreateComponent implements AfterViewChecked {

  @ViewChild('chatContainer') chatContainer!: ElementRef;

  messages: any[] = [];
  currentStep = 0;
  isTyping = false;
  awaitingConfirmation = false;

  produit: Produit = {
    nomProduit: '',
    effectiveDate: new Date().toISOString().split('T')[0],
    version: 1,
    category: 'sante',
    nombreBeneficiaries: 1,
    minScore: 0,
    basePrice: 0,
    coverageDuration: 0,
    capital: 0,
    active: true
  };

  // Questions dynamiques selon étape
  questions: any[] = [
    "👋 Bonjour ! Comment souhaitez-vous appeler ce produit ?",
    (prod: Produit) => `Super, <strong>${prod.nomProduit}</strong> ! Quelle date d'effet souhaitez-vous pour ce produit ?`,
    (prod: Produit) => `Quelle version souhaitez-vous pour ce produit ?`,
    (prod: Produit) => `Dans quelle catégorie souhaitez-vous placer <strong>${prod.nomProduit}</strong> ? Santé, Habitation ou Auto ?`
  ];

  constructor(private produitService: ProduitService) {
    this.addBotMessage(this.questions[0]);
  }

  addBotMessage(text: string) {
    this.messages.push({ sender: 'bot', text });
    this.scrollToBottom();
  }

  addUserMessage(text: string) {
    this.messages.push({ sender: 'user', text });
    this.scrollToBottom();
  }

 handleUserInput(input: string) {
  if (!input.trim()) return;

  // ✅ Gérer confirmation
  if (this.awaitingConfirmation) {
    const val = input.toLowerCase().trim();
    if (val === '✅' || val === 'oui') {
      this.saveProduit();
    } else {
      this.addBotMessage("❌ Création annulée. Vous pouvez recommencer.");
    }
    this.awaitingConfirmation = false;
    return;
  }

  // Ajouter le message utilisateur
  this.addUserMessage(input);
  this.isTyping = true;

  setTimeout(() => {
    this.isTyping = false;

    // Assigner la valeur à l'objet produit selon currentStep
    switch (this.currentStep) {
      case 0: this.produit.nomProduit = input; break;
      case 1: this.produit.effectiveDate = input; break;
      case 2: this.produit.version = +input; break;
      case 3: this.produit.category = input.toLowerCase() as any; break;
      case 4: this.produit.nombreBeneficiaries = +input; break;
      case 5: this.produit.minScore = +input; break;
      case 6: this.produit.basePrice = +input; break;
      case 7: this.produit.coverageDuration = +input; break;
      case 8: this.produit.capital = +input; break;
    }

    // Feedback étape
    this.addBotMessage(this.generateFeedback(this.currentStep, input));

    // Incrémenter step uniquement si ce n’est pas la confirmation
    this.currentStep++;

    // Vérifier si c’est la fin
    if (this.currentStep >= this.questions.length) {
      this.showSummary();  // Afficher le résumé et activer confirmation
    } else {
      const nextQ = this.questions[this.currentStep];
      const text = typeof nextQ === 'function' ? nextQ(this.produit) : nextQ;
      setTimeout(() => this.addBotMessage(text), 700);
    }
  }, 700);
}
confirmCreation() {
  this.saveProduit();
  this.awaitingConfirmation = false;
}

cancelCreation() {
  this.addBotMessage("❌ Création annulée.");
  this.awaitingConfirmation = false;
}
  getDynamicQuestions(): any[] {
    const baseQuestions = this.questions.slice(0,4);
    return [
      ...baseQuestions,
      (prod: Produit) => "Combien de bénéficiaires pour ce produit ?",
      (prod: Produit) => "Quel score minimum requis ?",
      (prod: Produit) => "Quel prix de base ?",
      (prod: Produit) => "Quelle durée de couverture (en années) ?",
      (prod: Produit) => "Quel capital pour ce produit ?"
    ];
  }

  generateFeedback(step: number, input: string): string {
    switch(step) {
      case 0: return `🎉 Le produit s'appellera "<strong>${input}</strong>".`;
      case 1: return `📅 Date d'effet : <strong>${input}</strong>.`;
      case 2: return +input > 2 ? `🚀 Version ${input} !` : `🔖 Version <strong>${input}</strong> enregistrée.`;
      case 3: return `🏷️ Catégorie "<strong>${input}</strong>" enregistrée.`;
      case 4: return `👥 Nombre de bénéficiaires : <strong>${input}</strong>.`;
      case 5: return `⚠️ Score minimum : <strong>${input}</strong>.`;
      case 6: return `💰 Prix de base : <strong>${input}</strong>.`;
      case 7: return `⏳ Durée de couverture : <strong>${input}</strong> années.`;
      case 8: return `💵 Capital : <strong>${input}</strong>.`;
      default: return '';
    }
  }

  showSummary() {
    let summary = `
      <ul>
        <li><strong>Nom :</strong> ${this.produit.nomProduit}</li>
        <li><strong>Date :</strong> ${this.produit.effectiveDate}</li>
        <li><strong>Version :</strong> ${this.produit.version}</li>
        <li><strong>Catégorie :</strong> ${this.produit.category}</li>
        <li><strong>Bénéficiaires :</strong> ${this.produit.nombreBeneficiaries}</li>
        <li><strong>Score minimum :</strong> ${this.produit.minScore}</li>
        <li><strong>Prix de base :</strong> ${this.produit.basePrice}</li>
        <li><strong>Durée :</strong> ${this.produit.coverageDuration} ans</li>
        <li><strong>Capital :</strong> ${this.produit.capital}</li>
      </ul>
      Voulez-vous confirmer la création ? ✅ / ❌
    `;
    this.addBotMessage(summary);
    this.awaitingConfirmation = true;
  }

  saveProduit() {
    this.produitService.createProduit(this.produit).subscribe(() => {
      this.addBotMessage("✅ Produit créé avec succès !");
    }, () => {
      this.addBotMessage("❌ Erreur lors de la création du produit.");
    });
  }

  resetChat() {
    this.messages = [];
    this.currentStep = 0;
    this.awaitingConfirmation = false;
    this.produit = {
      nomProduit: '',
      effectiveDate: new Date().toISOString().split('T')[0],
      version: 1,
      category: 'sante',
      nombreBeneficiaries: 1,
      minScore: 0,
      basePrice: 0,
      coverageDuration: 0,
      capital: 0,
      active: true
    };
    this.questions = [
      "👋 Bonjour ! Comment souhaitez-vous appeler ce produit ?",
      (prod: Produit) => `Super, <strong>${prod.nomProduit}</strong> ! Quelle date d'effet souhaitez-vous ?`,
      (prod: Produit) => `Quelle version souhaitez-vous pour ce produit ?`,
      (prod: Produit) => `Dans quelle catégorie souhaitez-vous placer <strong>${prod.nomProduit}</strong> ? Santé, Habitation ou Auto ?`
    ];
    this.addBotMessage(this.questions[0]);
  }

  ngAfterViewChecked() { this.scrollToBottom(); }
  scrollToBottom() {
    if (this.chatContainer) this.chatContainer.nativeElement.scrollTop = this.chatContainer.nativeElement.scrollHeight;
  }

  ngOnInit() { this.questions = this.getDynamicQuestions();}
}