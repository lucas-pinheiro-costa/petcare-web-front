import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Importações do PrimeNG
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { ToolbarModule } from 'primeng/toolbar';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';
// Modelo personalizado e depreciada
import { Pet } from '../../models/pet.model';

@Component({
    selector: 'app-pet-crud',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        TableModule,
        ButtonModule,
        DialogModule,
        ToolbarModule,
        InputTextModule,
        InputNumberModule,
        CheckboxModule
    ],
    templateUrl: './pet-crud.html'
})
export class PetCrudComponent implements OnInit {
    pets: Pet[] = [];

    // Variáveis para controlar o Modal (Dialog)
    petDialog = false;
    pet!: Pet;
    submitted = false;

    ngOnInit() {
        // Aqui são carregados os dados depreciados (o "Listar")
        // O spread operator [...] é usado para criar uma cópia e não alterar o banco original diretamente
        // this.pets = [...LegacyPetDatabase.getPetsOffline()];
        this.pets = [];
    }

    // Inclusão (abre o modal vazio)
    openNew() {
        this.pet = { id: 0, nome: '', idade: 0, vacinado: false };
        this.submitted = false;
        this.petDialog = true;
    }

    // Alteração / Detalhamento (abre o modal com os dados do pet selecionado)
    editPet(petSelecionado: Pet) {
        this.pet = { ...petSelecionado }; // Cria uma cópia do objeto para edição
        this.petDialog = true;
    }

    // Remoção (filtra a lista tirando o pet clicado)
    deletePet(petParaRemover: Pet) {
        this.pets = this.pets.filter((val) => val.id !== petParaRemover.id);
    }

    // Esconde o modal sem salvar
    hideDialog() {
        this.petDialog = false;
        this.submitted = false;
    }

    // Salva o Pet (serve tanto para Inclusão quanto para Alteração)
    savePet() {
        this.submitted = true;

        // Validação simples: o nome não pode ser vazio
        if (this.pet.nome?.trim()) {
            if (this.pet.id) {
                // Se já tem ID, é Alteração (Update)
                this.pets = this.pets.map((p) => (p.id === this.pet.id ? this.pet : p));
            } else {
                // Se não tem ID, é Inclusão (Create)
                this.pet.id = this.gerarId();
                this.pets.push(this.pet);
            }

            this.pets = [...this.pets]; // Força a tabela a atualizar visualmente
            this.petDialog = false;
            this.pet = { id: 0, nome: '', idade: 0, vacinado: false }; // Limpa o objeto
        }
    }

    // Função auxiliar para criar um ID novo
    gerarId(): number {
        return this.pets.length ? Math.max(...this.pets.map((p) => p.id)) + 1 : 1;
    }
}
