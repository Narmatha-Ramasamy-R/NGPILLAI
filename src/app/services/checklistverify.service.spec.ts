import { TestBed } from '@angular/core/testing';

import { ChecklistVerifyService} from './checklistverify.service';

describe('ChecklistVerifyService', () => {
  let service: ChecklistVerifyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChecklistVerifyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
