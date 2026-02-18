// import { UserList } from './../user-list/user-list';
import { Routes } from '@angular/router';
import { Login } from '../login/login';
import { UserList } from '../user-list/user-list';
import { Skills } from '../skills/skills';

export const routes: Routes = [
  {
    path: 'login',
    component: Login,
    pathMatch: 'full',
  },
  {
    path: 'user-list',
    // component: UserList,
    loadComponent: () => import('../user-list/user-list').then((m) => m.UserList),
    pathMatch: 'full',
  },
  { path: 'edit-user', component: UserList, pathMatch: 'full' },
  {
    path: 'skills',
    component: Skills,
    pathMatch: 'full',
  },
];
