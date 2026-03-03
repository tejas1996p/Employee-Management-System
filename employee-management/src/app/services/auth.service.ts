import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser = signal<{ name: string; role: string } | null>(null);
  isLoggedIn = signal(false);

  constructor(private router: Router) {
    const savedUser = localStorage.getItem('neowork_user');
    if (savedUser) {
      this.currentUser.set(JSON.parse(savedUser));
      this.isLoggedIn.set(true);
    }
  }

  login(email: string, password: string): boolean {
    if (email === 'admin@neowork.com' && password === 'admin123') {
      const user = { name: 'Admin User', role: 'System Admin' };
      this.currentUser.set(user);
      this.isLoggedIn.set(true);
      localStorage.setItem('neowork_user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser.set(null);
    this.isLoggedIn.set(false);
    localStorage.removeItem('neowork_user');
    this.router.navigate(['/login']);
  }
}
