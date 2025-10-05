import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

interface UserResponse {
  token: string;
}
export interface RegisterDto {
  username: string;
  email: string;
  password: string;
}
export interface LoginDto {
  email: string;
  password: string;
}



@Injectable({ providedIn: 'root' })
export class Auth {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/auth';

  login(data: LoginDto) {
  return this.http.post<UserResponse>(`${this.apiUrl}/login`, data).pipe(
    tap(res => localStorage.setItem('token', res.token))
  );
}


register(data: RegisterDto) {
  return this.http.post(`${this.apiUrl}/register`, data);
}

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout(): void {
    localStorage.removeItem('token');
  }
}
