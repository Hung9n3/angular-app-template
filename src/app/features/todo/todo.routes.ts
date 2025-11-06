import { Route } from "@angular/router";
import { TodoComponent } from "./todo.component";
import { TodoListComponent } from "./todo-list/todo-list";
import { TodoDetailComponent } from "./todo-detail/todo-detail";
import { generalGuard } from "../../core/route.guard";

export const TODO_ROUTES: Route =
  {
    path: 'todo',
    component: TodoComponent,
    //uncomment if having a working auth endpoint
    // canActivate: [generalGuard],
    children: [
      { path: '', component: TodoListComponent },
      { path: ':id', component: TodoDetailComponent },
    ],
  };