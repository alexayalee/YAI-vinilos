import { TestBed } from '@angular/core/testing';

import { ServiceVinilos } from './service-vinilos';

describe('ServiceVinilos', () => {
  let service: ServiceVinilos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceVinilos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
