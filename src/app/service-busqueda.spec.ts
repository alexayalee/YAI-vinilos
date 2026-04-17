import { TestBed } from '@angular/core/testing';

import { ServiceBusqueda } from './service-busqueda';

describe('ServiceBusqueda', () => {
  let service: ServiceBusqueda;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceBusqueda);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
