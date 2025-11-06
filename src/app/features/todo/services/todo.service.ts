import { Inject, inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BASE_API_URL, ENVIRONMENT } from '../../../core/environment.token';
import { Todo } from '../models/todo';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
//   private todoController = `${inject(ENVIRONMENT).baseApiServiceUrl}/todos`;
  private todoController = `todos`;
  constructor(private http: HttpClient) {}

  // Get all todos
  getAllTodos(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.todoController);
  }

  // Get todo by id
  getTodoById(id: number): Observable<Todo> {
    return this.http.get<Todo>(`${this.todoController}/${id}`);
  }

  // Create new todo
  createTodo(todo: Todo): Observable<Todo> {
    return this.http.post<Todo>(this.todoController, todo);
  }

  // Update todo
  updateTodo(id: number, todo: Todo): Observable<Todo> {
    return this.http.put<Todo>(`${this.todoController}/${id}`, todo);
  }

  // Delete todo
  deleteTodo(id: number): Observable<any> {
    return this.http.delete<any>(`${this.todoController}/${id}`);
  }
}
