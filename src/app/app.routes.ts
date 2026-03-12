import { Routes } from '@angular/router';
import { Discover } from './pages/discover/discover';
import { NotFound } from './pages/not-found/not-found'

export const routes: Routes = [
  {
    path: '',
    component: Discover,
  },
  {
    path: '**',
    component: NotFound,
  },
];
