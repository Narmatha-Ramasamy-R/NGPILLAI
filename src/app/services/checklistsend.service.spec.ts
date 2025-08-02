import { TestBed } from '@angular/core/testing';

import { ChecklistSendService} from './checklistsend.service';

describe('ChecklistSendService', () => {
  let service: ChecklistSendService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChecklistSendService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
