import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';

import { Veterinario } from '../../models/veterinario.model';
import { VeterinarioFormComponent } from '../veterinario-form/veterinario-form';
import { VeterinarioService } from '../../services/veterinario';

@Component({
    selector: 'app-veterinario-list',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, DialogModule, VeterinarioFormComponent],
    templateUrl: './veterinario-list.html'
})
export class VeterinarioListComponent {
    vetDialog = signal(false);
    selectedVet = signal<Veterinario | null>(null);
    isReadOnly = signal(false);
    dialogHeader = signal('Detalhes do Veterinário');

    // Injeção de Dependência do Service usando a função `inject()`
    private veterinarioService = inject(VeterinarioService);

    get veterinarios() {
        return this.veterinarioService.veterinarios;
    }

    openNew() {
        this.selectedVet.set(null);
        this.isReadOnly.set(false);
        this.dialogHeader.set('Cadastrar novo veterinário');
        this.vetDialog.set(true);
    }

    editVet(vet: Veterinario) {
        this.selectedVet.set(vet);
        this.isReadOnly.set(false);
        this.dialogHeader.set('Editar dados do veterinário');
        this.vetDialog.set(true);
    }

    viewVet(vet: Veterinario) {
        this.selectedVet.set(vet);
        this.isReadOnly.set(true);
        this.dialogHeader.set('Exibir ficha do veterinário');
        this.vetDialog.set(true);
    }

    hideDialog() {
        this.vetDialog.set(false);
    }

    deleteVet(vet: Veterinario) {
        this.veterinarioService.remover(vet.id);
    }

    saveVet(vet: Veterinario) {
        this.veterinarioService.salvar(vet);
        this.vetDialog.set(false);
    }
}
