import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { NotificationService } from '../../services/notification.service';
import { UppercaseDirective } from '../../directives/uppercase.directive';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UppercaseDirective],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css'
})
export class UserFormComponent implements OnInit {
  userForm!: FormGroup;
  isSubmitting = false;
  isEditMode = false;
  userId: string | null = null;
  existingUser: User | null = null;
  pageTitle = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private notificationService: NotificationService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.route.params.subscribe(params => {
      if (params['id'] && params['id'] !== 'new') {
        this.isEditMode = true;
        this.userId = params['id'];
        this.pageTitle = 'Edit User';
        this.loadUserData();
      } else {
        this.isEditMode = false;
        this.pageTitle = 'Add New User';
      }
    });
  }

  private initializeForm(): void {
    this.userForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^0\d{9}$/)]]
    });
  }

  private loadUserData(): void {
    if (this.userId) {
      this.userService.getUserById(this.userId).subscribe({
        next: (response) => {
          if (response.data) {
            this.existingUser = response.data;
            this.userForm.patchValue({
              firstName: response.data.firstName,
              lastName: response.data.lastName,
              email: response.data.email,
              phone: response.data.phone
            });
          }
        },
        error: (error) => {
          this.notificationService.error('User not found');
          this.router.navigate(['/users']);
        }
      });
    }
  }

  get firstName() {
    return this.userForm.get('firstName');
  }

  get lastName() {
    return this.userForm.get('lastName');
  }

  get email() {
    return this.userForm.get('email');
  }

  get phone() {
    return this.userForm.get('phone');
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.notificationService.error('Please fill in all fields correctly');
      return;
    }

    this.isSubmitting = true;
    const formData = this.userForm.value;

    if (this.isEditMode && this.userId) {
      this.userService.updateUser(this.userId, formData).subscribe({
        next: (response) => {
          this.notificationService.success('User updated successfully');
          this.router.navigate(['/users']);
        },
        error: (error) => {
          this.notificationService.error('Failed to update user');
          this.isSubmitting = false;
        }
      });
    } else {
      this.userService.createUser(formData).subscribe({
        next: (response) => {
          this.notificationService.success('User created successfully');
          this.router.navigate(['/users']);
        },
        error: (error) => {
          this.notificationService.error('Failed to create user');
          this.isSubmitting = false;
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }

  get isFormValid(): boolean {
    return this.userForm.valid && !this.isSubmitting;
  }

  get submitButtonText(): string {
    return this.isEditMode ? 'Update User' : 'Create User';
  }
}
