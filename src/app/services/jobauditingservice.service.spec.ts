import { TestBed } from '@angular/core/testing';

import { JobAuditingService} from './jobauditingservice.service';

describe('JobAuditingService', () => {
  let service: JobAuditingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JobAuditingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
