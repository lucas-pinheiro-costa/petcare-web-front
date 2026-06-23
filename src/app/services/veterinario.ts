import { Injectable, signal } from '@angular/core';
import { Veterinario } from '../models/veterinario.model';

@Injectable({
    providedIn: 'root' // Garante que o serviço seja um Singleton (instância única em todo o app)
})
export class VeterinarioService {
    private veterinariosSignal = signal<Veterinario[]>([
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

    // TODO: Limpar trecho com Code Smells intencionais
    processarDadosLegados() {
        // 1. Code Smell: Variável declarada e nunca utilizada
        const variavelInutil = 'Não faço nada';

        // 2. Code Smell: Número Mágico
        const dataLimite = Date.now() + 86400000;

        // 3. Code Smell: Bloco vazio
        try {
            console.log('Processando...');
        } catch (error) {
            // Bloco catch engolindo o erro em silêncio
        }
    }
}
