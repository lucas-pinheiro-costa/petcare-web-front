import { Routes } from '@angular/router';
import { AppLayout } from './layout/component/app.layout';
import { PetCrudComponent } from './pages/pet-crud/pet-crud';
import { VeterinarioListComponent } from './pages/veterinario-list/veterinario-list';

export const routes: Routes = [
    {
        path: '',
        component: AppLayout,
        children: [
            {
                path: '',
                component: PetCrudComponent
            },
            {
                path: 'veterinarios',
                component: VeterinarioListComponent
            }
        ]
    }
];
