import { TestBed } from '@angular/core/testing';

import { CardFactory } from './card-factory';

describe('CardFactory', () => {
  let service: CardFactory;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CardFactory);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
