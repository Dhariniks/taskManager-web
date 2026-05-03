import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuthResponse } from '../models/models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:5112/api/auth';
  private userSubject = new BehaviorSubject<AuthResponse | null>(this.getStored());
  currentUser$ = this.userSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.api}/login`, { email, password })
      .pipe(tap(r => this.store(r)));
  }

  register(fullName: string, email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.api}/register`, { fullName, email, password })
      .pipe(tap(r => this.store(r)));
  }

  logout() {
    localStorage.removeItem('tm_user');
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }

  get currentUser() { return this.userSubject.value; }
  get token()       { return this.currentUser?.token ?? null; }
  get isLoggedIn()  { return !!this.currentUser; }

  private store(u: AuthResponse) {
    localStorage.setItem('tm_user', JSON.stringify(u));
    this.userSubject.next(u);
  }
  private getStored(): AuthResponse | null {
    const s = localStorage.getItem('tm_user');
    return s ? JSON.parse(s) : null;
  }
}