import { Injectable, signal, computed } from '@angular/core';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private employeesSignal = signal<Employee[]>(this.getInitialData());
  
  employees = this.employeesSignal.asReadonly();
  
  totalEmployees = computed(() => this.employeesSignal().length);
  activeEmployees = computed(() => this.employeesSignal().filter(e => e.status === 'active').length);
  departmentStats = computed(() => {
    const depts: { [key: string]: number } = {};
    this.employeesSignal().forEach(e => {
      depts[e.department] = (depts[e.department] || 0) + 1;
    });
    return depts;
  });

  private getInitialData(): Employee[] {
    return [
      {
        id: 1,
        firstName: 'Alex',
        lastName: 'Chen',
        email: 'alex.chen@neowork.io',
        department: 'Engineering',
        position: 'Senior Developer',
        salary: 95000,
        hireDate: '2023-03-15',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
        status: 'active'
      },
      {
        id: 2,
        firstName: 'Maya',
        lastName: 'Rodriguez',
        email: 'maya.rodriguez@neowork.io',
        department: 'Design',
        position: 'UI/UX Designer',
        salary: 82000,
        hireDate: '2023-06-20',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maya',
        status: 'active'
      },
      {
        id: 3,
        firstName: 'Jordan',
        lastName: 'Kim',
        email: 'jordan.kim@neowork.io',
        department: 'Marketing',
        position: 'Marketing Manager',
        salary: 78000,
        hireDate: '2022-11-08',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan',
        status: 'active'
      },
      {
        id: 4,
        firstName: 'Sam',
        lastName: 'Patel',
        email: 'sam.patel@neowork.io',
        department: 'Engineering',
        position: 'DevOps Engineer',
        salary: 92000,
        hireDate: '2024-01-10',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam',
        status: 'active'
      },
      {
        id: 5,
        firstName: 'Riley',
        lastName: 'Thompson',
        email: 'riley.thompson@neowork.io',
        department: 'HR',
        position: 'HR Specialist',
        salary: 65000,
        hireDate: '2023-09-01',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Riley',
        status: 'inactive'
      },
      {
        id: 6,
        firstName: 'Casey',
        lastName: 'Nakamura',
        email: 'casey.nakamura@neowork.io',
        department: 'Finance',
        position: 'Financial Analyst',
        salary: 72000,
        hireDate: '2022-05-22',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casey',
        status: 'active'
      },
      {
        id: 7,
        firstName: 'Taylor',
        lastName: 'Okonkwo',
        email: 'taylor.okonkwo@neowork.io',
        department: 'Operations',
        position: 'Operations Manager',
        salary: 85000,
        hireDate: '2023-02-14',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor',
        status: 'active'
      },
      {
        id: 8,
        firstName: 'Morgan',
        lastName: 'Foster',
        email: 'morgan.foster@neowork.io',
        department: 'Engineering',
        position: 'Frontend Developer',
        salary: 88000,
        hireDate: '2024-02-28',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Morgan',
        status: 'active'
      }
    ];
  }

  addEmployee(employee: Omit<Employee, 'id'>): void {
    const newId = Math.max(...this.employeesSignal().map(e => e.id), 0) + 1;
    this.employeesSignal.update(employees => [...employees, { ...employee, id: newId }]);
  }

  updateEmployee(id: number, updatedEmployee: Partial<Employee>): void {
    this.employeesSignal.update(employees =>
      employees.map(e => e.id === id ? { ...e, ...updatedEmployee } : e)
    );
  }

  deleteEmployee(id: number): void {
    this.employeesSignal.update(employees => employees.filter(e => e.id !== id));
  }

  getEmployee(id: number): Employee | undefined {
    return this.employeesSignal().find(e => e.id === id);
  }
}
