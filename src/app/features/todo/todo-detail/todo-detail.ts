import { Component ,ChangeDetectionStrategy } from "@angular/core";
import { TodoStore } from "../stores/states/todo.store";
import { CommonModule } from "@angular/common";
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'todo-detail',
    standalone: true,
    imports: [CommonModule, FormsModule],
    providers: [],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './todo-detail.html',
    styleUrl: './todo-detail.scss'
})
export class TodoDetailComponent {
  newTodo = '';
  
  constructor(private _todoStore: TodoStore) {}
  
  get todos() {
    return this._todoStore.todos;
  }

  get isLoading() {
    return this._todoStore.isLoading;
  }
}