import { Injectable, signal } from '@angular/core';

import { Pet } from '../models/pet.model';

@Injectable({
    providedIn: 'root'
})
export class PetService {
    private readonly petsState = signal<Pet[]>([
        { id: 1, nome: 'Rex', idade: 3, vacinado: true },
        { id: 2, nome: 'Mia', idade: 1, vacinado: false },
        { id: 3, nome: 'Thor', idade: 5, vacinado: true }
    ]);

    readonly pets = this.petsState.asReadonly();

    salvar(pet: Pet): void {
        this.petsState.update((pets) => {
            const existingIndex = pets.findIndex((currentPet) => currentPet.id === pet.id);

            if (existingIndex >= 0) {
                return pets.map((currentPet) => (currentPet.id === pet.id ? { ...pet } : currentPet));
            }

            const nextId = pets.length ? Math.max(...pets.map((currentPet) => currentPet.id)) + 1 : 1;

            return [...pets, { ...pet, id: pet.id > 0 ? pet.id : nextId }];
        });
    }

    remover(id: number): void {
        this.petsState.update((pets) => pets.filter((pet) => pet.id !== id));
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
