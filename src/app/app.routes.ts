import { Routes } from '@angular/router';
import { AppLayout } from './layout/component/app.layout';
import { PetCrudComponent } from './pages/pet-crud/pet-crud';

export const routes: Routes = [
  {
    path: '',
    component: AppLayout,
    children: [
      {
        path: '',
        component: PetCrudComponent,
      },
    ],
  },
];
