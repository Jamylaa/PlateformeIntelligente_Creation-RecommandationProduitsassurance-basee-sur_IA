import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//import { NavbarComponent } from "../shared/navbar/navbar.component";

@Component({
  selector: 'app-front-layout',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet> `
})
export class FrontLayoutComponent {}