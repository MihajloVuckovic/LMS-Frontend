import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectSyllabusCardComponent } from './subject-syllabus-card.component';

describe('SubjectSyllabusCardComponent', () => {
  let component: SubjectSyllabusCardComponent;
  let fixture: ComponentFixture<SubjectSyllabusCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectSyllabusCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectSyllabusCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
