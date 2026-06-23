import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router'; // Importações de Rotas
import { form, FormField, required, minLength, min } from '@angular/forms/signals';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';

import { Veterinario } from '../../models/veterinario.model';
import { VeterinarioService } from '../../services/veterinario';

@Component({
    selector: 'app-veterinario-form',
    standalone: true,
    imports: [CommonModule, FormField, ButtonModule, InputTextModule, InputNumberModule, CheckboxModule],
    templateUrl: './veterinario-form.html'
})
export class VeterinarioFormComponent implements OnInit {
    // Injeção de dependências usando a função inject()
    private veterinarioService = inject(VeterinarioService);
    private route = inject(ActivatedRoute);
    private router = inject(Router);

    // Substitui os inputs() e outputs() por signals internos de controle
    isReadOnly = signal<boolean>(false);
    pageTitle = signal<string>('Novo Veterinário');

    // Signal interno do formulário
    vetModel = signal<Veterinario>({ id: 0, nome: '', crmv: 0, plantonista: false });

    // Signal Form com validações
    vetForm = form(this.vetModel, (schema) => {
        required(schema.nome, { message: 'O nome é obrigatório.' });
        minLength(schema.nome, 5, { message: 'Mínimo de 5 caracteres.' });
        required(schema.crmv, { message: 'O CRMV é obrigatório.' });
        min(schema.crmv, 1, { message: 'Informe um CRMV válido.' });
    });

    ngOnInit() {
        // Ler a URL para saber se a tela é de Detalhe (apenas leitura)
        this.route.url.subscribe((segments) => {
            const isDetalhe = segments.some((segment) => segment.path === 'detalhe');
            this.isReadOnly.set(isDetalhe);

            if (isDetalhe) {
                this.pageTitle.set('Ficha do Veterinário');
            } else if (segments.some((s) => s.path === 'editar')) {
                this.pageTitle.set('Editar Veterinário');
            }
        });

        // Acessa o parâmetro 'id' enviado pela listagem
        this.route.paramMap.subscribe((params) => {
            const idParam = params.get('id');

            if (idParam) {
                const id = Number(idParam);
                // Busca o veterinário no service usando o ID
                const vetEncontrado = this.veterinarioService.veterinarios().find((v) => v.id === id);

                if (vetEncontrado) {
                    this.vetModel.set({ ...vetEncontrado }); // Popula o formulário
                } else {
                    // Redireciona para a página 404 caso o ID não exista no sistema
                    this.router.navigate(['/404']);
                }
            }
        });
    }

    onSave() {
        // Acessa o signal form para verificar a validade
        if (this.vetForm().valid() && !this.isReadOnly()) {
            this.veterinarioService.salvar(this.vetModel()); // Salva diretamente no Service
            this.router.navigate(['/veterinarios']); // Retorna para a listagem
        }
    }

    onCancel() {
        this.router.navigate(['/veterinarios']); // Retorna para a listagem
    }

    // TODO: LIMPAR CÓDIGO DUPLICADO INTENCIONAL
    calcularEstatisticasFalsas() {
        let total = 0;
        for (let i = 0; i < 100; i++) {
            if (i % 2 === 0) {
                total += i * 2;
            } else {
                total -= i;
            }
        }
        return total > 50 ? 'Alto' : 'Baixo';
    }
}
