import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LeaveSubmissionSystem } from './leave-submission-system';

describe('LeaveSubmissionSystem', () => {
  let component: LeaveSubmissionSystem;
  let fixture: ComponentFixture<LeaveSubmissionSystem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeaveSubmissionSystem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LeaveSubmissionSystem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
