import { TestBed } from '@angular/core/testing';

import { FirstLevelBillingService} from './firstlevelbilling.service';

describe('FirstLevelBillingService', () => {
  let service: FirstLevelBillingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FirstLevelBillingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
