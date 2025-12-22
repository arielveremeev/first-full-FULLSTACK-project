import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  isSubmitting = false;
  showPassword = false;
  isSignupMode = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/users']);
    }
  }

  private initializeForm(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(1)]]
    });
  }

  get username() {
    return this.loginForm.get('username');
  }

  get password() {
    return this.loginForm.get('password');
  }

  toggleMode(): void {
    this.isSignupMode = !this.isSignupMode;
    this.loginForm.reset();
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.notificationService.error('Please fill in all fields correctly');
      return;
    }

    this.isSubmitting = true;
    const credentials = this.loginForm.value;

    if (this.isSignupMode) {
      this.authService.signup(credentials).subscribe({
        next: (response) => {
          this.notificationService.success(`Welcome ${credentials.username}!`);
          this.router.navigate(['/users']);
          this.isSubmitting = false;
        },
        error: (error) => {
          this.notificationService.error(error.error?.message || 'Signup failed');
          this.isSubmitting = false;
        }
      });
    } else {
      this.authService.login(credentials).subscribe({
        next: (response) => {
          this.notificationService.success(`Welcome back ${credentials.username}!`);
          this.router.navigate(['/users']);
          this.isSubmitting = false;
        },
        error: (error) => {
          this.notificationService.error(error.error?.message || 'Invalid credentials');
          this.isSubmitting = false;
        }
      });
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  get isFormValid(): boolean {
    return this.loginForm.valid && !this.isSubmitting;
  }
}
