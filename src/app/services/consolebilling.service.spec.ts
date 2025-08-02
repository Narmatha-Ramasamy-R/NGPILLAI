import { TestBed } from '@angular/core/testing';

import { ConsoleBillingService} from './consolebilling.service';

describe('ConsoleBillingService', () => {
  let service: ConsoleBillingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConsoleBillingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
