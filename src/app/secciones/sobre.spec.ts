import { TestBed } from '@angular/core/testing';
import { Sobre } from './sobre';

describe('Sobre', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sobre],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Sobre);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
