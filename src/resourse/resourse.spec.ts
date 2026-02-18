import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Resourse } from './resourse';

describe('Resourse', () => {
  let component: Resourse;
  let fixture: ComponentFixture<Resourse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Resourse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Resourse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
