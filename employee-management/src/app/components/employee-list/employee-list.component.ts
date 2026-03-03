import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';
import { Employee, DEPARTMENTS } from '../../models/employee.model';
import { EmployeeFormComponent } from '../employee-form/employee-form.component';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [FormsModule, EmployeeFormComponent, DatePipe],
  template: `
    <div class="employee-list">
      <div class="page-header">
        <div class="header-content">
          <h1>Employees</h1>
          <p>Manage your team members</p>
        </div>
        <button class="add-btn" (click)="openAddModal()">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
          Add Employee
        </button>
      </div>

      <div class="filters">
        <div class="search-box">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search employees..." 
            [(ngModel)]="searchTerm"
            (ngModelChange)="onSearchChange()"
          >
        </div>
        <select [(ngModel)]="selectedDepartment" (ngModelChange)="onSearchChange()">
          <option value="">All Departments</option>
          @for (dept of departments; track dept) {
            <option [value]="dept">{{ dept }}</option>
          }
        </select>
      </div>

      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Position</th>
              <th>Hire Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (employee of filteredEmployees(); track employee.id) {
              <tr>
                <td>
                  <div class="employee-info">
                    <img [src]="employee.avatar" [alt]="employee.firstName" class="avatar">
                    <div class="details">
                      <span class="name">{{ employee.firstName }} {{ employee.lastName }}</span>
                      <span class="email">{{ employee.email }}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="dept-badge">
                    {{ employee.department }}
                  </span>
                </td>
                <td>{{ employee.position }}</td>
                <td>{{ employee.hireDate | date:'mediumDate' }}</td>
                <td>
                  <span class="status-badge" [class.active]="employee.status === 'active'">
                    {{ employee.status }}
                  </span>
                </td>
                <td>
                  <div class="actions">
                    <button class="action-btn edit" (click)="openEditModal(employee)">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button class="action-btn delete" (click)="confirmDelete(employee)">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="6" class="empty-state">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p>No employees found</p>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      @if (showModal()) {
        <app-employee-form
          [employee]="selectedEmployee()"
          (close)="closeModal()"
          (save)="onSave($event)"
        />
      }

      @if (showDeleteConfirm()) {
        <div class="delete-confirm-overlay" (click)="cancelDelete()">
          <div class="delete-confirm" (click)="$event.stopPropagation()">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete {{ employeeToDelete()?.firstName }} {{ employeeToDelete()?.lastName }}?</p>
            <div class="confirm-actions">
              <button class="cancel-btn" (click)="cancelDelete()">Cancel</button>
              <button class="delete-btn" (click)="executeDelete()">Delete</button>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      flex-wrap: wrap;
      gap: 1rem;
    }

    .header-content {
      h1 {
        font-family: 'Orbitron', sans-serif;
        font-size: 2rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 3px;
        color: #A9D6E5;
        margin-bottom: 0.5rem;
      }

      p {
        color: #D1E8E2;
      }
    }

    .add-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.25rem;
      background: #19747E;
      border: none;
      border-radius: 6px;
      color: #E2E2E2;
      font-weight: 600;
      font-size: 0.9rem;
      cursor: pointer;
      transition: background 0.2s ease;

      svg {
        width: 18px;
        height: 18px;
      }

      &:hover {
        background: #A9D6E5;
        color: #132226;
      }
    }

    .filters {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
    }

    .search-box {
      flex: 1;
      min-width: 220px;
      position: relative;

      svg {
        position: absolute;
        left: 1rem;
        top: 50%;
        transform: translateY(-50%);
        width: 18px;
        height: 18px;
        color: #A9D6E5;
      }

      input {
        width: 100%;
        padding: 0.75rem 1rem 0.75rem 3rem;
        background: #132226;
        border: 1px solid #19747E;
        border-radius: 6px;
        color: #E2E2E2;
        font-size: 1rem;

        &::placeholder {
          color: #A9D6E5;
        }

        &:focus {
          outline: none;
          border-color: #A9D6E5;
        }
      }
    }

    select {
      padding: 0.75rem 1rem;
      background: #132226;
      border: 1px solid #19747E;
      border-radius: 6px;
      color: #E2E2E2;
      font-size: 1rem;
      cursor: pointer;

      &:focus {
        outline: none;
        border-color: #A9D6E5;
      }

      option {
        background: #132226;
      }
    }

    .table-container {
      background: #132226;
      border: 1px solid #19747E;
      border-radius: 8px;
      overflow: hidden;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    thead {
      background: #19747E;
      
      th {
        padding: 1rem;
        text-align: left;
        font-family: 'Orbitron', sans-serif;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: #E2E2E2;
      }
    }

    tbody {
      tr {
        border-bottom: 1px solid #19747E;

        &:last-child {
          border-bottom: none;
        }
      }

      td {
        padding: 1rem;
        color: #E2E2E2;
      }
    }

    .employee-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .avatar {
      width: 36px;
      height: 36px;
      border-radius: 6px;
      background: #19747E;
    }

    .details {
      display: flex;
      flex-direction: column;
    }

    .name {
      font-weight: 600;
    }

    .email {
      font-size: 0.85rem;
      color: #A9D6E5;
    }

    .dept-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 4px;
      font-size: 0.8rem;
      font-weight: 500;
      background: #19747E;
      color: #E2E2E2;
    }

    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 4px;
      font-size: 0.8rem;
      font-weight: 500;
      text-transform: capitalize;
      background: #D1E8E2;
      color: #132226;

      &.active {
        background: #19747E;
        color: #E2E2E2;
      }
    }

    .actions {
      display: flex;
      gap: 0.5rem;
    }

    .action-btn {
      width: 32px;
      height: 32px;
      border-radius: 6px;
      border: 1px solid #19747E;
      background: transparent;
      color: #A9D6E5;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;

      svg {
        width: 16px;
        height: 16px;
      }

      &.edit:hover {
        background: #19747E;
        color: #E2E2E2;
      }

      &.delete:hover {
        background: #D1E8E2;
        color: #132226;
        border-color: #D1E8E2;
      }
    }

    .empty-state {
      text-align: center;
      padding: 3rem !important;
      color: #A9D6E5;

      svg {
        width: 40px;
        height: 40px;
        margin-bottom: 1rem;
      }
    }

    .delete-confirm-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
    }

    .delete-confirm {
      background: #132226;
      border: 1px solid #19747E;
      border-radius: 8px;
      padding: 2rem;
      max-width: 400px;
      width: 90%;

      h3 {
        font-family: 'Orbitron', sans-serif;
        color: #D1E8E2;
        margin-bottom: 1rem;
      }

      p {
        color: #A9D6E5;
        margin-bottom: 1.5rem;
      }
    }

    .confirm-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
    }

    .cancel-btn, .delete-btn {
      padding: 0.75rem 1.25rem;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
    }

    .cancel-btn {
      background: transparent;
      border: 1px solid #19747E;
      color: #A9D6E5;

      &:hover {
        background: #19747E;
        color: #E2E2E2;
      }
    }

    .delete-btn {
      background: #D1E8E2;
      border: none;
      color: #132226;

      &:hover {
        background: #A9D6E5;
      }
    }
  `]
})
export class EmployeeListComponent {
  employeeService = inject(EmployeeService);
  departments = DEPARTMENTS;
  
  searchTerm = '';
  selectedDepartment = '';
  showModal = signal(false);
  selectedEmployee = signal<Employee | null>(null);
  showDeleteConfirm = signal(false);
  employeeToDelete = signal<Employee | null>(null);

  filteredEmployees = computed(() => {
    let employees = this.employeeService.employees();
    
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      employees = employees.filter(e => 
        e.firstName.toLowerCase().includes(term) ||
        e.lastName.toLowerCase().includes(term) ||
        e.email.toLowerCase().includes(term)
      );
    }
    
    if (this.selectedDepartment) {
      employees = employees.filter(e => e.department === this.selectedDepartment);
    }
    
    return employees;
  });

  onSearchChange() {}

  openAddModal() {
    this.selectedEmployee.set(null);
    this.showModal.set(true);
  }

  openEditModal(employee: Employee) {
    this.selectedEmployee.set(employee);
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.selectedEmployee.set(null);
  }

  onSave(employeeData: Omit<Employee, 'id'>) {
    const existing = this.selectedEmployee();
    if (existing) {
      this.employeeService.updateEmployee(existing.id, employeeData);
    } else {
      this.employeeService.addEmployee(employeeData);
    }
    this.closeModal();
  }

  confirmDelete(employee: Employee) {
    this.employeeToDelete.set(employee);
    this.showDeleteConfirm.set(true);
  }

  cancelDelete() {
    this.showDeleteConfirm.set(false);
    this.employeeToDelete.set(null);
  }

  executeDelete() {
    const employee = this.employeeToDelete();
    if (employee) {
      this.employeeService.deleteEmployee(employee.id);
    }
    this.cancelDelete();
  }
}
