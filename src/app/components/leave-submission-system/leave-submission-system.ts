import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-leave-submission-system',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './leave-submission-system.html',
  styleUrl: './leave-submission-system.css',
})
export class LeaveSubmissionSystem {

  leaveApplicationForm = new FormGroup(
    {
      empName: new FormControl('', [Validators.required, Validators.minLength(5)]),
      empId: new FormControl('', [Validators.required, Validators.minLength(5)]),
      email: new FormControl('', [Validators.required, Validators.email]),
      leaveType: new FormControl('', [Validators.required]),
      fromDate: new FormControl('', Validators.required),
      toDate: new FormControl('', Validators.required),
      reason: new FormControl('', Validators.required)
    }
  )

  onSubmit(){
    console.log(this.leaveApplicationForm.value);
  }

}
