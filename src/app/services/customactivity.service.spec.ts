import { TestBed } from '@angular/core/testing';

import { CustomActivityService} from './customactivity.service';

describe('CustomActivityService', () => {
  let service: CustomActivityService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CustomActivityService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
