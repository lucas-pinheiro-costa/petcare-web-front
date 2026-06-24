import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';

import { Veterinario } from '../../models/veterinario.model';
import { VeterinarioService } from '../../services/veterinario';

@Component({
    selector: 'app-veterinario-list',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule],
    templateUrl: './veterinario-list.html'
})
export class VeterinarioListComponent {
    public veterinarioService = inject(VeterinarioService);
    private readonly router = inject(Router);

    get veterinarios() {
        return this.veterinarioService.veterinarios;
    }

    openNew() {
        this.router.navigate(['/veterinarios/novo']);
    }

    editVet(vet: Veterinario) {
        this.router.navigate(['/veterinarios/editar', vet.id]);
    }

    viewVet(vet: Veterinario) {
        this.router.navigate(['/veterinarios/detalhe', vet.id]);
    }

    deleteVet(vet: Veterinario) {
        this.veterinarioService.remover(vet.id);
    }
}
