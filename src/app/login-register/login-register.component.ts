import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login-register.component.html',
  styleUrl: './login-register.component.css'
})
export class LoginRegisterComponent {
  loginData = {
    email: '',
    password: '',
    rememberMe: false
  };

  showPassword = false;

  constructor(private router: Router) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    // In a real application, you would call an authentication service here
    console.log('Login submitted:', this.loginData);

    // For demo purposes, we'll just simulate a successful login
    localStorage.setItem('auth_token', 'demo_token');

    // Redirect to home page
    this.router.navigate(['/home']);
  }
}
