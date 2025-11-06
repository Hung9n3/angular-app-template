import { Injectable, signal, computed } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo';

@Injectable({ providedIn: 'root' })
export class TodoStore {
  // private signal state
  public readonly todos = signal<Todo[]>([]);
  public readonly isLoading = signal(false);
  //trick - in case duplicated message errors fired, they have different ref
  public readonly error = signal<{time: number ,message: string}|null>(null);

  constructor(private _todoService: TodoService) {}

  // actions
  get() {
    this.isLoading.set(true);
    this._todoService.getAllTodos().subscribe({
      next: (data) => {
        this.todos.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set({ message: 'Failed to load todos', time: Date.now() });
        this.isLoading.set(false);
      },
    });
  }

  add(todo: Todo) {
    this.isLoading.set(true);
    this._todoService.createTodo(todo).subscribe({
      next: (data) => {
        this.todos.update((list) => [...list, todo]);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set({ message: 'Failed to add todos', time: Date.now() });
        this.isLoading.set(false);
      },
    });
  }

  remove(id: number) {
    this.isLoading.set(true);
    this._todoService.deleteTodo(id).subscribe({
      next: (data) => {
        this.todos.update((list) => list.filter((todo) => todo.id !== id));
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set({ message: 'Failed to remove todos', time: Date.now() });
        this.isLoading.set(false);
      },
    });
  }
}
