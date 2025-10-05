import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Task {
  _id?: string;
  title: string;
  description: string;
  status: 'pending' | 'completed';
  createdAt?: string;
  updatedAt?: string;
}

// for form submissions
export interface CreateTaskDto {
  title: string;
  description: string;
  status: 'pending' | 'completed';
}


@Injectable({ providedIn: 'root' })
export class Task {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/tasks';

  private get headers() {
    const token = localStorage.getItem('token');
    return token
      ? { headers: new HttpHeaders({ 'x-auth-token': token }) }
      : {};
  }

  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl, this.headers);
  }

addTask(task: CreateTaskDto): Observable<Task> {
  return this.http.post<Task>(this.apiUrl, task, this.headers);
}

updateTask(id: string, task: Partial<CreateTaskDto>): Observable<Task> {
  return this.http.put<Task>(`${this.apiUrl}/${id}`, task, this.headers);
}


  deleteTask(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, this.headers);
  }
}
