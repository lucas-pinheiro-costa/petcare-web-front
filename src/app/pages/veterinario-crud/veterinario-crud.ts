import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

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
    FormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    InputNumberModule,
    CheckboxModule,
  ],
  templateUrl: './veterinario-crud.html',
})
export class VeterinarioCrudComponent implements OnInit {
  veterinarios: Veterinario[] = [];
  vetDialog = false;
  veterinario!: Veterinario;
  submitted = false;

  ngOnInit() {
    // Populando com dados iniciais para visualização
    this.veterinarios = [
      { id: 1, nome: 'Dra. Amanda Silva', crmv: 15420, plantonista: true },
      { id: 2, nome: 'Dr. Carlos Souza', crmv: 9845, plantonista: false },
    ];
  }

  openNew() {
    this.veterinario = { id: 0, nome: '', crmv: 0, plantonista: false };
    this.submitted = false;
    this.vetDialog = true;
  }

  editVet(vet: Veterinario) {
    this.veterinario = { ...vet };
    this.vetDialog = true;
  }

  deleteVet(vet: Veterinario) {
    this.veterinarios = this.veterinarios.filter((v) => v.id !== vet.id);
  }

  hideDialog() {
    this.vetDialog = false;
    this.submitted = false;
  }

  saveVet() {
    this.submitted = true;
    if (this.veterinario.nome?.trim()) {
      if (this.veterinario.id) {
        this.veterinarios = this.veterinarios.map((v) =>
          v.id === this.veterinario.id ? this.veterinario : v,
        );
      } else {
        this.veterinario.id = this.gerarId();
        this.veterinarios.push(this.veterinario);
      }
      this.veterinarios = [...this.veterinarios];
      this.vetDialog = false;
    }
  }

  gerarId(): number {
    return this.veterinarios.length ? Math.max(...this.veterinarios.map((v) => v.id)) + 1 : 1;
  }
}
