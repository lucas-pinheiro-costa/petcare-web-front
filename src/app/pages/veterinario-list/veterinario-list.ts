import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';

import { Veterinario } from '../../models/veterinario.model';
import { VeterinarioFormComponent } from '../veterinario-form/veterinario-form';

@Component({
    selector: 'app-veterinario-list',
    standalone: true,
    imports: [CommonModule, TableModule, ButtonModule, DialogModule, VeterinarioFormComponent],
    templateUrl: './veterinario-list.html'
})
export class VeterinarioListComponent implements OnInit {
    veterinarios = signal<Veterinario[]>([]);

    // Controle do Modal e passagem de dados via Signal
    vetDialog = signal(false);
    selectedVet = signal<Veterinario | null>(null);
    isReadOnly = signal(false);
    dialogHeader = signal('Detalhes do Veterinário');

    ngOnInit() {
        this.veterinarios.set([
            { id: 1, nome: 'Dra. Amanda Silva', crmv: 15420, plantonista: true },
            { id: 2, nome: 'Dr. Carlos Souza', crmv: 9845, plantonista: false }
        ]);
    }

    // Operação: INCLUIR
    openNew() {
        this.selectedVet.set(null);
        this.isReadOnly.set(false);
        this.dialogHeader.set('Novo Veterinário');
        this.vetDialog.set(true);
    }

    // Operação: ALTERAR
    editVet(vet: Veterinario) {
        this.selectedVet.set(vet);
        this.isReadOnly.set(false);
        this.dialogHeader.set('Editar Veterinário');
        this.vetDialog.set(true);
    }

    // Operação: DETALHAR (Somente leitura)
    viewVet(vet: Veterinario) {
        this.selectedVet.set(vet);
        this.isReadOnly.set(true);
        this.dialogHeader.set('Ficha do Veterinário');
        this.vetDialog.set(true);
    }

    // Operação: REMOVER
    deleteVet(vet: Veterinario) {
        this.veterinarios.update((vets) => vets.filter((v) => v.id !== vet.id));
    }

    hideDialog() {
        this.vetDialog.set(false);
    }

    // Recebe o evento de salvar do Output do componente filho
    saveVet(vet: Veterinario) {
        this.veterinarios.update((vets) => {
            if (vet.id) {
                return vets.map((v) => (v.id === vet.id ? vet : v));
            } else {
                const novoId = vets.length ? Math.max(...vets.map((v) => v.id)) + 1 : 1;
                return [...vets, { ...vet, id: novoId }];
            }
        });
        this.vetDialog.set(false);
    }
}
