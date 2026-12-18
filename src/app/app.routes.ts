import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio';
import { Lampara } from './paginas/lampara';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Derik Gonzalez | Portafolio' },
  {
    path: 'proyectos/lamp',
    component: Lampara,
    title: 'Lámpara | Derik Gonzalez',
  },
  { path: '**', redirectTo: '' },
];
