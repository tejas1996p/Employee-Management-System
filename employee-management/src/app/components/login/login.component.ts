import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="login-page">
      <div class="login-container">
        <div class="login-header">
          <div class="logo">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h1>NeoWork</h1>
          <p>Employee Management System</p>
        </div>

        <form (ngSubmit)="onLogin()" class="login-form">
          @if (error) {
            <div class="error-message">{{ error }}</div>
          }
          
          <div class="form-group">
            <label for="email">Email</label>
            <input 
              type="email" 
              id="email" 
              [(ngModel)]="email" 
              name="email"
              placeholder="admin@neowork.com"
              required
            >
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input 
              type="password" 
              id="password" 
              [(ngModel)]="password" 
              name="password"
              placeholder="Enter password"
              required
            >
          </div>

          <button type="submit" class="login-btn">Sign In</button>

          <div class="demo-hint">
            Demo: admin&#64;neowork.com / admin123
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
    }

    .login-container {
      width: 100%;
      max-width: 380px;
      background: #132226;
      border: 1px solid #19747E;
      border-radius: 12px;
      padding: 2.5rem;
    }

    .login-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .logo {
      width: 60px;
      height: 60px;
      background: #19747E;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1rem;

      svg {
        width: 32px;
        height: 32px;
        color: #E2E2E2;
      }
    }

    h1 {
      font-family: 'Orbitron', sans-serif;
      font-size: 1.5rem;
      color: #A9D6E5;
      letter-spacing: 3px;
      text-transform: uppercase;
      margin-bottom: 0.25rem;
    }

    p {
      color: #A9D6E5;
      font-size: 0.9rem;
    }

    .error-message {
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid #ef4444;
      color: #ef4444;
      padding: 0.75rem;
      border-radius: 6px;
      margin-bottom: 1rem;
      font-size: 0.9rem;
    }

    .form-group {
      margin-bottom: 1.25rem;

      label {
        display: block;
        margin-bottom: 0.5rem;
        color: #A9D6E5;
        font-size: 0.85rem;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      input {
        width: 100%;
        padding: 0.875rem 1rem;
        background: #0a1215;
        border: 1px solid #19747E;
        border-radius: 6px;
        color: #E2E2E2;
        font-size: 1rem;

        &::placeholder {
          color: #A9D6E5;
          opacity: 0.6;
        }

        &:focus {
          outline: none;
          border-color: #A9D6E5;
        }
      }
    }

    .login-btn {
      width: 100%;
      padding: 0.875rem;
      background: #19747E;
      border: none;
      border-radius: 6px;
      color: #E2E2E2;
      font-size: 1rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      cursor: pointer;
      transition: background 0.2s ease;

      &:hover {
        background: #A9D6E5;
        color: #132226;
      }
    }

    .demo-hint {
      margin-top: 1.5rem;
      text-align: center;
      color: #A9D6E5;
      font-size: 0.8rem;
      opacity: 0.7;
    }
  `]
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  error = '';

  onLogin() {
    this.error = '';
    
    if (!this.email || !this.password) {
      this.error = 'Please enter email and password';
      return;
    }

    const success = this.authService.login(this.email, this.password);
    
    if (success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error = 'Invalid email or password';
    }
  }
}
