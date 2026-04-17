import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vinilo } from './vinilo';

describe('Vinilo', () => {
  let component: Vinilo;
  let fixture: ComponentFixture<Vinilo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vinilo],
    }).compileComponents();

    fixture = TestBed.createComponent(Vinilo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
