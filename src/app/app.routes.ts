import { Routes } from '@angular/router';
import { AppLayout } from './layout/component/app.layout';
import { PetCrudComponent } from './pages/pet-crud/pet-crud';
import { VeterinarioListComponent } from './pages/veterinario-list/veterinario-list';
import { VeterinarioFormComponent } from './pages/veterinario-form/veterinario-form';
import { NotFoundComponent } from './pages/not-found/not-found';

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
            },
            {
                path: 'veterinarios/novo',
                component: VeterinarioFormComponent
            },
            {
                path: 'veterinarios/editar/:id',
                component: VeterinarioFormComponent
            },
            {
                path: 'veterinarios/detalhe/:id',
                component: VeterinarioFormComponent
            }
        ]
    },
    // A Rota Curinga (Wildcard) fica sempre no final do array de rotas
    {
        path: '**',
        component: NotFoundComponent
    }
];
