import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProduitFrontListComponent } from './produit-front-list.component';

describe('ProduitFrontListComponent', () => {
  let component: ProduitFrontListComponent;
  let fixture: ComponentFixture<ProduitFrontListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProduitFrontListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProduitFrontListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
