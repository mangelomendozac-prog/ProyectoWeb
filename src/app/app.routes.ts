import { Routes } from '@angular/router';

import { Index } from './paginas/index/index';
import { Lugaresemblematicos } from './paginas/lugaresemblematicos/lugaresemblematicos';
import { Vidaactualycuriosidades } from './paginas/vidaactualycuriosidades/vidaactualycuriosidades';

export const routes: Routes = [
  { path: '', component: Index },
  { path: 'index', component: Index },
  { path: 'lugaresemblematicos', component: Lugaresemblematicos },
  { path: 'vida-actual-y-curiosidades', component: Vidaactualycuriosidades }
];

