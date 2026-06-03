import { Component, effect, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { form, FormField, required, minLength, min } from '@angular/forms/signals';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';

import { Veterinario } from '../../models/veterinario.model';

@Component({
    selector: 'app-veterinario-form',
    standalone: true,
    imports: [CommonModule, FormField, ButtonModule, InputTextModule, InputNumberModule, CheckboxModule],
    templateUrl: './veterinario-form.html'
})
export class VeterinarioFormComponent {
    // Usando a API input() para receber os dados do componente pai
    veterinarioInput = input<Veterinario | null>(null);

    // Flag para saber se é apenas visualização (Detalhar)
    readonly = input<boolean>(false);

    // Usando a API output() para emitir eventos para o componente pai
    save = output<Veterinario>();
    cancelEvent = output<void>();

    // Signal interno do formulário
    vetModel = signal<Veterinario>({ id: 0, nome: '', crmv: 0, plantonista: false });

    // Signal Form com validações
    vetForm = form(this.vetModel, (schema) => {
        required(schema.nome, { message: 'O nome é obrigatório.' });
        minLength(schema.nome, 5, { message: 'Mínimo de 5 caracteres.' });
        required(schema.crmv, { message: 'O CRMV é obrigatório.' });
        min(schema.crmv, 1, { message: 'Informe um CRMV válido.' });
    });

    constructor() {
        // O 'effect' reage automaticamente toda vez que o input() muda.
        effect(() => {
            const vet = this.veterinarioInput();
            if (vet) {
                this.vetModel.set({ ...vet });
            } else {
                this.vetModel.set({ id: 0, nome: '', crmv: 0, plantonista: false });
            }
        });
    }

    onSave() {
        if (this.vetForm().valid() && !this.readonly()) {
            this.save.emit(this.vetModel());
        }
    }

    onCancel() {
        this.cancelEvent.emit();
    }
}
