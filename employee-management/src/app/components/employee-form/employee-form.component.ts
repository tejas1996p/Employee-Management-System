import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee, DEPARTMENTS } from '../../models/employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="modal-overlay" (click)="close.emit()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>{{ employee ? 'Edit' : 'Add' }} Employee</h2>
          <button class="close-btn" (click)="close.emit()">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form (ngSubmit)="onSubmit()">
          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First Name</label>
              <input 
                type="text" 
                id="firstName" 
                [(ngModel)]="formData.firstName" 
                name="firstName"
                required
              >
            </div>
            <div class="form-group">
              <label for="lastName">Last Name</label>
              <input 
                type="text" 
                id="lastName" 
                [(ngModel)]="formData.lastName" 
                name="lastName"
                required
              >
            </div>
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input 
              type="email" 
              id="email" 
              [(ngModel)]="formData.email" 
              name="email"
              required
            >
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="department">Department</label>
              <select id="department" [(ngModel)]="formData.department" name="department" required>
                @for (dept of departments; track dept) {
                  <option [value]="dept">{{ dept }}</option>
                }
              </select>
            </div>
            <div class="form-group">
              <label for="position">Position</label>
              <input 
                type="text" 
                id="position" 
                [(ngModel)]="formData.position" 
                name="position"
                required
              >
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="salary">Salary</label>
              <input 
                type="number" 
                id="salary" 
                [(ngModel)]="formData.salary" 
                name="salary"
                required
              >
            </div>
            <div class="form-group">
              <label for="hireDate">Hire Date</label>
              <input 
                type="date" 
                id="hireDate" 
                [(ngModel)]="formData.hireDate" 
                name="hireDate"
                required
              >
            </div>
          </div>

          <div class="form-group">
            <label for="status">Status</label>
            <div class="status-toggle">
              <button 
                type="button"
                class="toggle-btn" 
                [class.active]="formData.status === 'active'"
                (click)="formData.status = 'active'"
              >
                Active
              </button>
              <button 
                type="button"
                class="toggle-btn" 
                [class.active]="formData.status === 'inactive'"
                (click)="formData.status = 'inactive'"
              >
                Inactive
              </button>
            </div>
          </div>

          <div class="form-actions">
            <button type="button" class="cancel-btn" (click)="close.emit()">Cancel</button>
            <button type="submit" class="submit-btn">
              {{ employee ? 'Update' : 'Add' }} Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .modal-overlay {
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
      padding: 1rem;
    }

    .modal {
      background: #132226;
      border: 1px solid #19747E;
      border-radius: 8px;
      width: 100%;
      max-width: 500px;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid #19747E;

      h2 {
        font-family: 'Orbitron', sans-serif;
        font-size: 1.1rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 2px;
        color: #A9D6E5;
      }
    }

    .close-btn {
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

      svg {
        width: 18px;
        height: 18px;
      }

      &:hover {
        background: #19747E;
        color: #E2E2E2;
      }
    }

    form {
      padding: 1.5rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;

      @media (max-width: 500px) {
        grid-template-columns: 1fr;
      }
    }

    .form-group {
      margin-bottom: 1rem;

      label {
        display: block;
        margin-bottom: 0.5rem;
        color: #A9D6E5;
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      input, select {
        width: 100%;
        padding: 0.75rem;
        background: #0a1215;
        border: 1px solid #19747E;
        border-radius: 6px;
        color: #E2E2E2;
        font-size: 1rem;

        &:focus {
          outline: none;
          border-color: #A9D6E5;
        }
      }

      select {
        cursor: pointer;
        
        option {
          background: #0a1215;
        }
      }
    }

    .status-toggle {
      display: flex;
      gap: 0.5rem;
    }

    .toggle-btn {
      flex: 1;
      padding: 0.75rem;
      border: 1px solid #19747E;
      border-radius: 6px;
      background: transparent;
      color: #A9D6E5;
      font-weight: 500;
      cursor: pointer;

      &:hover {
        background: rgba(25, 116, 126, 0.2);
      }

      &.active {
        background: #19747E;
        color: #E2E2E2;
      }
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 1.5rem;
      padding-top: 1.5rem;
      border-top: 1px solid #19747E;
    }

    .cancel-btn, .submit-btn {
      padding: 0.75rem 1.25rem;
      border-radius: 6px;
      font-weight: 600;
      cursor: pointer;
      text-transform: uppercase;
      letter-spacing: 1px;
      font-size: 0.85rem;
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

    .submit-btn {
      background: #19747E;
      border: none;
      color: #E2E2E2;

      &:hover {
        background: #A9D6E5;
        color: #132226;
      }
    }
  `]
})
export class EmployeeFormComponent implements OnInit {
  @Input() employee: Employee | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<Omit<Employee, 'id'>>();

  departments = DEPARTMENTS;
  formData: Omit<Employee, 'id'> = {
    firstName: '',
    lastName: '',
    email: '',
    department: 'Engineering',
    position: '',
    salary: 50000,
    hireDate: new Date().toISOString().split('T')[0],
    avatar: '',
    status: 'active'
  };

  ngOnInit() {
    if (this.employee) {
      this.formData = {
        firstName: this.employee.firstName,
        lastName: this.employee.lastName,
        email: this.employee.email,
        department: this.employee.department,
        position: this.employee.position,
        salary: this.employee.salary,
        hireDate: this.employee.hireDate,
        avatar: this.employee.avatar,
        status: this.employee.status
      };
    } else {
      this.formData.avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`;
    }
  }

  onSubmit() {
    this.save.emit(this.formData);
  }
}
