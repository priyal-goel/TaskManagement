import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { TaskList } from './features/tasks/task-list/task-list';
import { Register } from './features/auth/register/register';
import { Login } from './features/auth/login/login';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'tasks', component: TaskList, canActivate: [AuthGuard] }
];
