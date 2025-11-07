/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';

@Injectable()
export class EmployeeService {
  private employees = [
    { id: 1, name: 'Alice Smith', position: 'Developer' },
    { id: 2, name: 'Bob Johnson', position: 'Manager' },
  ];

  getAllEmployees() {
    return this.employees;
  }

  getEmployeeById(id: number) {
    return this.employees.find(emp => emp.id === id);
  }
}
