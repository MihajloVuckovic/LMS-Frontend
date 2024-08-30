import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacultyAdministrationComponent } from './faculty-administration.component';

describe('FacultyAdministrationComponent', () => {
  let component: FacultyAdministrationComponent;
  let fixture: ComponentFixture<FacultyAdministrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacultyAdministrationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FacultyAdministrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
