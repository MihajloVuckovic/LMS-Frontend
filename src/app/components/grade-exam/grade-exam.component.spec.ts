import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GradeExamComponent } from './grade-exam.component';

describe('GradeExamComponent', () => {
  let component: GradeExamComponent;
  let fixture: ComponentFixture<GradeExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GradeExamComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GradeExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
