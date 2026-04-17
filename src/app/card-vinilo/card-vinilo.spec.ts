import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardVinilo } from './card-vinilo';

describe('CardVinilo', () => {
  let component: CardVinilo;
  let fixture: ComponentFixture<CardVinilo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardVinilo],
    }).compileComponents();

    fixture = TestBed.createComponent(CardVinilo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
