import { TestBed } from '@angular/core/testing';

import { ChecklistApprovalService} from './checklistapproval.service';

describe('ChecklistApprovalService', () => {
  let service: ChecklistApprovalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChecklistApprovalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
