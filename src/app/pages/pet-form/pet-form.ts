import { ChangeDetectionStrategy, Component, effect, inject, input, output, signal } from '@angular/core';
import { form, FormField, min, minLength, required } from '@angular/forms/signals';

import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';

import { Pet } from '../../models/pet.model';
import { PetService } from '../../services/pet.service';

const createEmptyPet = (): Pet => ({
    id: 0,
    nome: '',
    idade: 0,
    vacinado: false
});

@Component({
    selector: 'app-pet-form',
    imports: [FormField, ButtonModule, InputTextModule, InputNumberModule, CheckboxModule],
    templateUrl: './pet-form.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class PetFormComponent {
    pet = input<Pet | null>(null);
    closeModal = output<void>();

    private readonly petService = inject(PetService);

    petModel = signal<Pet>(createEmptyPet());

    petForm = form(this.petModel, (schema) => {
        required(schema.nome, { message: 'O nome é obrigatório.' });
        minLength(schema.nome, 3, { message: 'Informe pelo menos 3 caracteres.' });
        required(schema.idade, { message: 'A idade é obrigatória.' });
        min(schema.idade, 0, { message: 'Informe uma idade válida.' });
    });

    constructor() {
        effect(() => {
            const pet = this.pet();
            this.petModel.set(pet ? { ...pet } : createEmptyPet());
        });
    }

    onSave(): void {
        if (this.petForm().valid()) {
            this.petService.salvar(this.petModel());
            this.closeModal.emit();
        }
    }

    onCancel(): void {
        this.closeModal.emit();
    }
}
