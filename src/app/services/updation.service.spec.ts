import { TestBed } from '@angular/core/testing';

import { UpdationService} from './updation.service';

describe('UpdationService', () => {
  let service: UpdationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UpdationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
