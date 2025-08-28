import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  getTasks(userId: string, params: any = {}) {
    let httpParams = new HttpParams({ fromObject: params });
    return this.http.get(`${this.baseUrl}/users/${userId}/tasks`, { params: httpParams });
  }
  gettask(userId: string, taskId: string) {
    return this.http.get(`${this.baseUrl}/users/${userId}/tasks/${taskId}`);
  }
  getUserId(username: string, password: string) {
    let headers = new HttpHeaders({
      'Authorization': 'Basic ' + btoa(username + ':' + password)
    })
    return this.http.get(`${this.baseUrl}/user`, { headers });
  }
  deleteTaskById(userId: string, taskId: any) {
    return this.http.delete(`${this.baseUrl}/users/${userId}/tasks/${taskId}`);
  }
  signup(username: string, password: string) {
    let userCredentials = { "username": username, "password": password };
    return this.http.post(`${this.baseUrl}/register`, userCredentials);
  }
  createTask(userId: string, task: any) {
    let bodyRequest = {
      "title": task.title,
      "description": task.description,
      "status": task.status,
      "due_date": task.due_date
    }
    return this.http.post(`${this.baseUrl}/users/${userId}/tasks`, bodyRequest);
  }
  updateTask(userId: string, taskId: string, task: any) {
    let bodyRequest = {
      "title": task.title,
      "description": task.description,
      "status": task.status,
      "due_date": task.due_date
    }
    return this.http.put(`${this.baseUrl}/users/${userId}/tasks/${taskId}`, bodyRequest);
  }
}
