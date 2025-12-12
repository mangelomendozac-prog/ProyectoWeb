import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Lugaresemblematicos } from './lugaresemblematicos';

describe('Lugaresemblematicos', () => {
  let component: Lugaresemblematicos;
  let fixture: ComponentFixture<Lugaresemblematicos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lugaresemblematicos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Lugaresemblematicos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
