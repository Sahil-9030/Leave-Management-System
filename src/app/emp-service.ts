import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from './models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmpService {
  
  constructor(private http:HttpClient){}

  private json_url = 'assets/Employee.json';

  getEmployees():Observable<Employee[]>{
    return this.http.get<Employee[]>(this.json_url);
  }
}
