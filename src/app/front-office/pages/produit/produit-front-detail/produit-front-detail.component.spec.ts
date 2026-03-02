import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProduitFrontDetailComponent } from './produit-front-detail.component';

describe('ProduitFrontDetailComponent', () => {
  let component: ProduitFrontDetailComponent;
  let fixture: ComponentFixture<ProduitFrontDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProduitFrontDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProduitFrontDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
