import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EwayBillExpiryComponent } from './eway-bill-expiry.component';

describe('EwayBillExpiryComponent', () => {
  let component: EwayBillExpiryComponent;
  let fixture: ComponentFixture<EwayBillExpiryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EwayBillExpiryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EwayBillExpiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
