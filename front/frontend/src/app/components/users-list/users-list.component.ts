import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';
import { StorageService } from '../../services/storage.service';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { UserRowComponent } from '../user-row/user-row.component';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule, FormsModule, UserRowComponent],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css'
})
export class UsersListComponent implements OnInit {
  users: User[] = [];
  currentUsername: string | null = null;
  isLoading = false;
  searchTerm = '';

  constructor(
    private storageService: StorageService,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.currentUsername = this.authService.getCurrentUser();
  }

  private loadUsers(): void {
    this.isLoading = true;
    setTimeout(() => {
      this.users = this.storageService.getUsers();
      this.isLoading = false;
    }, 300);
  }

  get filteredUsers(): User[] {
    if (!this.searchTerm.trim()) {
      return this.users;
    }

    const term = this.searchTerm.toLowerCase();
    return this.users.filter(user =>
      user.firstName.toLowerCase().includes(term) ||
      user.lastName.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.phone.toLowerCase().includes(term)
    );
  }

  editUser(userId: string): void {
    this.router.navigate(['/user', userId]);
  }

  addNewUser(): void {
    this.router.navigate(['/user/new']);
  }

  deleteUser(userId: string): void {
    if (confirm('Are you sure you want to delete this user?')) {
      this.isLoading = true;
      setTimeout(() => {
        const success = this.storageService.deleteUser(userId);
        if (success) {
          this.loadUsers();
          this.notificationService.success('User deleted successfully');
        } else {
          this.notificationService.error('Failed to delete user');
        }
      }, 300);
    }
  }

  logout(): void {
    this.authService.logout();
    this.notificationService.info('You have been logged out');
    this.router.navigate(['/login']);
  }
}
