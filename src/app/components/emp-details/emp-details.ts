import { Component, OnInit } from '@angular/core';
import { EmpService } from '../../emp-service';
import { Employee } from '../../models/employee.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-emp-details',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './emp-details.html',
  styleUrls: ['./emp-details.css'],
})
export class EmpDetails implements OnInit{

  constructor(private emp_service:EmpService ){}

  empDetails:Employee[] = [];
  errorMessage!:string;

  ngOnInit(): void {
    this.loadEmployeesDetails();
  }
  
  loadEmployeesDetails(){
    this.emp_service.getEmployees().subscribe({
      next:(data:Employee[]) => {
        this.empDetails = data;
        console.log(data);
      },
      error:(err) => {
        this.errorMessage = err;
      }  
    })
    
  }
}
