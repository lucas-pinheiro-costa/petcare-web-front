import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importações do Signal Forms (Angular 21)
import { form, FormField, required, minLength, min } from '@angular/forms/signals';

// Importações do PrimeNG
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';

import { Veterinario } from '../../models/veterinario.model';

@Component({
    selector: 'app-veterinario-crud',
    standalone: true,
    imports: [
        CommonModule,
        FormField,
        TableModule,
        ButtonModule,
        DialogModule,
        InputTextModule,
        InputNumberModule,
        CheckboxModule
    ],
    templateUrl: './veterinario-crud.html'
})
export class VeterinarioCrudComponent implements OnInit {
    veterinarios: Veterinario[] = [];
    vetDialog = false;

    // Signal que guarda os dados do formulário
    vetModel = signal<Veterinario>({ id: 0, nome: '', crmv: 0, plantonista: false });

    // Signal Form e definição das validações de cada campo
    vetForm = form(this.vetModel, (schema) => {
        // Validação do Nome: Obrigatório e mínimo de 5 caracteres
        required(schema.nome, { message: 'O nome do profissional é obrigatório.' });
        minLength(schema.nome, 5, { message: 'O nome deve ter no mínimo 5 caracteres.' });

        // Validação do CRMV: Obrigatório e deve ser maior que 0
        required(schema.crmv, { message: 'O registro CRMV é obrigatório.' });
        min(schema.crmv, 1, { message: 'Informe um CRMV válido.' });
    });

    ngOnInit() {
        this.veterinarios = [
            { id: 1, nome: 'Dra. Amanda Silva', crmv: 15420, plantonista: true },
            { id: 2, nome: 'Dr. Carlos Souza', crmv: 9845, plantonista: false }
        ];
    }

    // Operação INCLUIR (reseta o Signal)
    openNew() {
        this.vetModel.set({ id: 0, nome: '', crmv: 0, plantonista: false });
        this.vetDialog = true;
    }

    // Operação ALTERAR (preenche o Signal com os dados do veterinário clicado)
    editVet(vet: Veterinario) {
        this.vetModel.set({ ...vet });
        this.vetDialog = true;
    }

    deleteVet(vet: Veterinario) {
        this.veterinarios = this.veterinarios.filter((v) => v.id !== vet.id);
    }

    hideDialog() {
        this.vetDialog = false;
    }

    // Operação: SALVAR
    saveVet() {
        // Prevenção extra de segurança: barra o save se o formulário for inválido
        if (this.vetForm().invalid()) return;

        // Extrai o valor atual validado do Signal
        const vetParaSalvar = this.vetModel();

        if (vetParaSalvar.id) {
            // Atualiza
            this.veterinarios = this.veterinarios.map((v) => (v.id === vetParaSalvar.id ? vetParaSalvar : v));
        } else {
            // Insere
            const novoId = this.veterinarios.length ? Math.max(...this.veterinarios.map((v) => v.id)) + 1 : 1;
            this.veterinarios.push({ ...vetParaSalvar, id: novoId });
        }

        this.veterinarios = [...this.veterinarios];
        this.vetDialog = false;
    }
}
