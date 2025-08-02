import { TestBed } from '@angular/core/testing';

import { SecondLevelBillingService} from './secondlevelbilling.service';

describe('SecondLevelBillingService', () => {
  let service: SecondLevelBillingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SecondLevelBillingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
