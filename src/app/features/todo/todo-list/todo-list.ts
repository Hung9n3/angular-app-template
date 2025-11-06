import { Component, ChangeDetectionStrategy, effect } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { TodoStore } from "../stores/states/todo.store";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'todo-list',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterOutlet],
    providers: [],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './todo-list.html',
    styleUrl: './todo-list.scss'
})
export class TodoListComponent {
  newTodo = '';
  
  constructor(private _todoStore: TodoStore) {
    effect(() => {
      if (_todoStore.error()) {
        alert(_todoStore.error()!.message);
      }
    });
  }
  
  get todos() {
    return this._todoStore.todos;
  }

  get isLoading() {
    return this._todoStore.isLoading;
  }

  ngOnInit() {
    this._todoStore.get();
  }

  add() {
    //new item with id = 0, when removing -> exception
    this._todoStore.add({id: 0, title: '', completed: false});
  }

  remove(i: number) {
    this._todoStore.remove(i);
  }
}