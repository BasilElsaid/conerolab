import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesTermsPageComponent } from './sales-terms-page.component';

describe('SalesTermsPageComponent', () => {
  let component: SalesTermsPageComponent;
  let fixture: ComponentFixture<SalesTermsPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesTermsPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesTermsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
