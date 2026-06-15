import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
// Importações do PrimeNG
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { ToolbarModule } from 'primeng/toolbar';

import { Pet } from '../../models/pet.model';
import { PetFormComponent } from '../pet-form/pet-form';
import { PetService } from '../../services/pet.service';

@Component({
    selector: 'app-pet-crud',
    imports: [CommonModule, TableModule, ButtonModule, DialogModule, ToolbarModule, PetFormComponent],
    templateUrl: './pet-crud.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PetCrudComponent {
    readonly petService = inject(PetService);

    petDialog = signal(false);
    selectedPet = signal<Pet | null>(null);
    dialogHeader = computed(() => (this.selectedPet() ? 'Editar Pet' : 'Novo Pet'));

    openNew(): void {
        this.selectedPet.set(null);
        this.petDialog.set(true);
    }

    editPet(pet: Pet): void {
        this.selectedPet.set(pet);
        this.petDialog.set(true);
    }

    deletePet(pet: Pet): void {
        this.petService.remover(pet.id);
    }

    hideDialog(): void {
        this.petDialog.set(false);
        this.selectedPet.set(null);
    }
}
