import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ElementAgenda } from './element-agenda';

describe('ElementAgenda', () => {
  let component: ElementAgenda;
  let fixture: ComponentFixture<ElementAgenda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElementAgenda],
    }).compileComponents();

    fixture = TestBed.createComponent(ElementAgenda);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
