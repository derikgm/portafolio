import { TestBed } from '@angular/core/testing';
import { Resenas } from './resenas';

describe('Resenas', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Resenas],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Resenas);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
