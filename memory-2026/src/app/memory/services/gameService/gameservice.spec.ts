import { TestBed } from '@angular/core/testing';

import { Gameservice } from './gameservice';

describe('Gameservice', () => {
  let service: Gameservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Gameservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
