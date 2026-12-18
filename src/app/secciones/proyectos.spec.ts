import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Proyectos } from './proyectos';

describe('Proyectos', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Proyectos],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Proyectos);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
