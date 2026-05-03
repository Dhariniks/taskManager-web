import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TaskItem, CreateTaskDto, Project, DashboardData, Comment } from '../models/models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = 'http://localhost:5112/api';
  constructor(private http: HttpClient) {}

  getDashboard(): Observable<DashboardData> {
    return this.http.get<DashboardData>(`${this.base}/tasks/dashboard`);
  }

  getTasks(f?: { status?: string; priority?: string; projectId?: number }): Observable<TaskItem[]> {
    let p = new HttpParams();
    if (f?.status)    p = p.set('status',    f.status);
    if (f?.priority)  p = p.set('priority',  f.priority);
    if (f?.projectId) p = p.set('projectId', String(f.projectId));
    return this.http.get<TaskItem[]>(`${this.base}/tasks`, { params: p });
  }

  createTask(dto: CreateTaskDto): Observable<TaskItem> {
    return this.http.post<TaskItem>(`${this.base}/tasks`, dto);
  }

  updateTask(id: number, dto: CreateTaskDto): Observable<void> {
    return this.http.put<void>(`${this.base}/tasks/${id}`, dto);
  }

  updateTaskStatus(id: number, status: string): Observable<void> {
    return this.http.patch<void>(
      `${this.base}/tasks/${id}/status`,
      JSON.stringify(status),
      { headers: { 'Content-Type': 'application/json' } });
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/tasks/${id}`);
  }

  getProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.base}/projects`);
  }

  createProject(name: string, description?: string): Observable<Project> {
    return this.http.post<Project>(`${this.base}/projects`, { name, description });
  }

  deleteProject(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/projects/${id}`);
  }

  getComments(taskId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.base}/tasks/${taskId}/comments`);
  }

  addComment(taskId: number, content: string): Observable<void> {
    return this.http.post<void>(
      `${this.base}/tasks/${taskId}/comments`,
      JSON.stringify(content),
      { headers: { 'Content-Type': 'application/json' } });
  }
}