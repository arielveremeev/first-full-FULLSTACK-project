import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { StorageService } from './storage.service';
import { LoginCredentials, AuthSession } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  private currentUserSubject = new BehaviorSubject<string | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private storageService: StorageService) {
    this.initializeAuthState();
  }

  private initializeAuthState(): void {
    const session = this.storageService.getAuthSession();
    if (session && session.isLoggedIn) {
      this.isLoggedInSubject.next(true);
      this.currentUserSubject.next(session.username);
    }
  }

  login(credentials: LoginCredentials): boolean {
    if (this.validateCredentials(credentials)) {
      this.storageService.setAuthSession(credentials.username);
      this.isLoggedInSubject.next(true);
      this.currentUserSubject.next(credentials.username);
      return true;
    }
    return false;
  }

  private validateCredentials(credentials: LoginCredentials): boolean {
    return (
      credentials.username.trim().length > 0 &&
      credentials.password === 'password' &&
      credentials.username.length > 2
    );
  }

  logout(): void {
    this.storageService.clearAuthSession();
    this.isLoggedInSubject.next(false);
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): string | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.isLoggedInSubject.value;
  }
}
