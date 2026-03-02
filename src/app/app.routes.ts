import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.gard';
// Layouts
import { FrontLayoutComponent } from './front-office/front-layout.component';
import { BackLayoutComponent } from './back-office/back-layout.component';
// Public
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
// Front
import { ProduitFrontListComponent } from './front-office/pages/produit/produit-front-list/produit-front-list.component';
import { ProduitFrontDetailComponent } from './front-office/pages/produit/produit-front-detail/produit-front-detail.component';
// Back
import { AdminListComponent } from './back-office/pages/admin-list/admin-list.component';
import { AdminFormComponent } from './back-office/pages/admin-form/admin-form.component';
import { AdminEditComponent } from './back-office/pages/admin-edit/admin-edit.component';

import { ClientListComponent } from './back-office/pages/client-list/client-list.component';
import { ClientCreateComponent } from './back-office/pages/client-create/client-create.component';
import { ClientEditComponent } from './back-office/pages/client-edit/client-edit.component';

import { ProduitFormComponent } from './back-office/pages/produit-form/produit-form.component';
import { ProduitDashboardComponent } from './back-office/pages/produit-dashboard/produit-dashboard.component';
import { ChatbotCreateComponent } from './back-office/pages/chatbot-create/chatbot-create.component';
export const routes: Routes = [

  // == PUBLIC ROUTES
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // ==== FRONT OFFICE (PUBLIC)
  {
  path: '',
  component: FrontLayoutComponent,
  children: [
    { path: '', redirectTo: 'produits-list', pathMatch: 'full' },
    { path: 'produits-list', component: ProduitFrontListComponent },
    { path: 'produit-detail/:id', component: ProduitFrontDetailComponent },
  ]
},


  // = BACK OFFICE (ADMIN)
 {
  path: 'back',
  component: BackLayoutComponent,
  canActivate: [authGuard],
  data: { role: 'admin' },
  children: [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: ProduitDashboardComponent },

    // Admins
    { path: 'admins', component: AdminListComponent },
    { path: 'admins/new', component: AdminFormComponent },
    { path: 'admins/edit/:idUser', component: AdminEditComponent },

    // Clients
    { path: 'clients', component: ClientListComponent },
    { path: 'clients/new', component: ClientCreateComponent },
    { path: 'clients/edit/:id', component: ClientEditComponent },

    // Produits
    { path: 'produits', component: ProduitDashboardComponent }, // optionnel: liste
    { path: 'produit/create', component: ProduitFormComponent },

    // Chatbot
    { path: 'chatbot', component: ChatbotCreateComponent },
  ]
},
  // ❌ WILDCARD
  { path: '**', redirectTo: '' }
];