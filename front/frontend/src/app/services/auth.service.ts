import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { StorageService } from './storage.service';
import { LoginCredentials } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth';
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  private currentUserSubject = new BehaviorSubject<string | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private storageService: StorageService,
    private http: HttpClient
  ) {
    this.initializeAuthState();
  }

  private initializeAuthState(): void {
    const session = this.storageService.getAuthSession();
    if (session && session.isLoggedIn) {
      this.isLoggedInSubject.next(true);
      this.currentUserSubject.next(session.username);
    }
  }

  login(credentials: LoginCredentials): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      tap(response => {
        if (response.success) {
          this.storageService.setAuthSession(response.data.username);
          this.isLoggedInSubject.next(true);
          this.currentUserSubject.next(response.data.username);
        }
      })
    );
  }

  signup(credentials: LoginCredentials): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/signup`, credentials).pipe(
      tap(response => {
        if (response.success) {
          this.storageService.setAuthSession(response.data.username);
          this.isLoggedInSubject.next(true);
          this.currentUserSubject.next(response.data.username);
        }
      })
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
