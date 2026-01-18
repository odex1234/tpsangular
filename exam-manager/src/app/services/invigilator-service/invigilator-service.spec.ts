import { TestBed } from '@angular/core/testing';

import { InvigilatorService } from './invigilator-service';

describe('InvigilatorService', () => {
  let service: InvigilatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InvigilatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
