import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login-page/login-page';
import { loginGuard, generalGuard } from './core/route.guard';
import { TODO_ROUTES } from './features/todo/todo.routes';

export const routes: Routes = [
  TODO_ROUTES,
  {
    path: 'login',
    canActivate: [loginGuard],
    component: LoginComponent,
  },
  {
    path: '**',
    redirectTo: 'todo', // redirect unknown paths to home
  },
];
