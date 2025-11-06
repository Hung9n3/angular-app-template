import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { JwtInterceptor } from '@auth0/angular-jwt';
import { TodoHttpInterceptor } from './interceptors/todo.interceptor';

@Component({
  selector: 'todo',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet> `,
})
export class TodoComponent {
  constructor() {}
}
