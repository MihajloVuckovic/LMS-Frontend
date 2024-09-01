import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubjectAdministrationComponent } from './subject-administration.component';

describe('SubjectAdministrationComponent', () => {
  let component: SubjectAdministrationComponent;
  let fixture: ComponentFixture<SubjectAdministrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubjectAdministrationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubjectAdministrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
