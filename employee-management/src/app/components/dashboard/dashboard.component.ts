import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    <div class="dashboard">
      <div class="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to NeoWork Management System</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ employeeService.totalEmployees() }}</span>
            <span class="stat-label">Total Employees</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon active">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ employeeService.activeEmployees() }}</span>
            <span class="stat-label">Active Employees</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ getDepartmentCount() }}</span>
            <span class="stat-label">Departments</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">{{ getAvgSalary() | currency:'USD':'symbol':'1.0-0' }}</span>
            <span class="stat-label">Avg Salary</span>
          </div>
        </div>
      </div>

      <div class="quick-actions">
        <h2>Quick Actions</h2>
        <div class="actions-grid">
          <a routerLink="/employees" class="action-btn">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            View All Employees
          </a>
        </div>
      </div>

      <div class="departments-section">
        <h2>Department Overview</h2>
        <div class="departments-grid">
          @for (dept of getDepartmentList(); track dept.name) {
            <div class="dept-card">
              <div class="dept-name">{{ dept.name }}</div>
              <div class="dept-count">{{ dept.count }}</div>
              <div class="dept-bar">
                <div class="dept-fill" [style.width.%]="(dept.count / employeeService.totalEmployees()) * 100"></div>
              </div>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 2rem;
      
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
        font-size: 1.1rem;
      }
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .stat-card {
      background: #132226;
      border: 1px solid #19747E;
      border-radius: 8px;
      padding: 1.5rem;
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .stat-icon {
      width: 50px;
      height: 50px;
      background: #19747E;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;

      svg {
        width: 24px;
        height: 24px;
        color: #E2E2E2;
      }

      &.active {
        background: #D1E8E2;
        
        svg {
          color: #19747E;
        }
      }
    }

    .stat-info {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-family: 'Orbitron', sans-serif;
      font-size: 1.5rem;
      font-weight: 600;
      color: #E2E2E2;
    }

    .stat-label {
      color: #A9D6E5;
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .quick-actions {
      margin-bottom: 3rem;

      h2 {
        font-family: 'Orbitron', sans-serif;
        font-size: 1.2rem;
        color: #A9D6E5;
        margin-bottom: 1rem;
        text-transform: uppercase;
        letter-spacing: 2px;
      }
    }

    .actions-grid {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .action-btn {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1.25rem;
      background: #19747E;
      border-radius: 8px;
      color: #E2E2E2;
      text-decoration: none;
      font-weight: 500;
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

    .departments-section {
      h2 {
        font-family: 'Orbitron', sans-serif;
        font-size: 1.2rem;
        color: #A9D6E5;
        margin-bottom: 1rem;
        text-transform: uppercase;
        letter-spacing: 2px;
      }
    }

    .departments-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 1rem;
    }

    .dept-card {
      background: #132226;
      border: 1px solid #19747E;
      border-radius: 8px;
      padding: 1rem;
    }

    .dept-name {
      color: #E2E2E2;
      font-weight: 500;
      margin-bottom: 0.5rem;
    }

    .dept-count {
      font-family: 'Orbitron', sans-serif;
      font-size: 1.25rem;
      color: #A9D6E5;
      margin-bottom: 0.5rem;
    }

    .dept-bar {
      height: 4px;
      background: #19747E;
      border-radius: 2px;
    }

    .dept-fill {
      height: 100%;
      background: #D1E8E2;
      border-radius: 2px;
    }
  `]
})
export class DashboardComponent {
  employeeService = inject(EmployeeService);

  getDepartmentCount(): number {
    return Object.keys(this.employeeService.departmentStats()).length;
  }

  getAvgSalary(): number {
    const employees = this.employeeService.employees();
    if (employees.length === 0) return 0;
    const total = employees.reduce((sum, e) => sum + e.salary, 0);
    return total / employees.length;
  }

  getDepartmentList(): { name: string; count: number }[] {
    const stats = this.employeeService.departmentStats();
    return Object.entries(stats).map(([name, count]) => ({ name, count }));
  }
}
