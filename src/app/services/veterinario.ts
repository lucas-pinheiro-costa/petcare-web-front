import { Injectable, signal } from '@angular/core';
import { Veterinario } from '../models/veterinario.model';

@Injectable({
    providedIn: 'root' // Garante que o serviço seja um Singleton (instância única em todo o app)
})
export class VeterinarioService {
    private readonly veterinariosSignal = signal<Veterinario[]>([
        { id: 1, nome: 'Dra. Amanda Silva', crmv: 15420, plantonista: true },
        { id: 2, nome: 'Dr. Carlos Souza', crmv: 9845, plantonista: false }
    ]);

    get veterinarios() {
        return this.veterinariosSignal.asReadonly();
    }

    salvar(vet: Veterinario): void {
        this.veterinariosSignal.update((vets) => {
            if (vet.id) {
                return vets.map((v) => (v.id === vet.id ? vet : v));
            } else {
                const novoId = vets.length ? Math.max(...vets.map((v) => v.id)) + 1 : 1;
                return [...vets, { ...vet, id: novoId }];
            }
        });
    }

    remover(id: number): void {
        this.veterinariosSignal.update((vets) => vets.filter((v) => v.id !== id));
    }
}
