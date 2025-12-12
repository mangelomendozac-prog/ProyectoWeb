import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Vidaactualycuriosidades } from './vidaactualycuriosidades';

describe('Vidaactualycuriosidades', () => {
  let component: Vidaactualycuriosidades;
  let fixture: ComponentFixture<Vidaactualycuriosidades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vidaactualycuriosidades]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Vidaactualycuriosidades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
