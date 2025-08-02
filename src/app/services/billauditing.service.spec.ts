import { TestBed } from '@angular/core/testing';

import { BillAuditingService} from './billauditing.service';

describe('BillAuditingService', () => {
  let service: BillAuditingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BillAuditingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
