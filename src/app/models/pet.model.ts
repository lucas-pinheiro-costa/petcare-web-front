export interface Pet {
    id: number;
    nome: string;
    idade: number;
    vacinado: boolean;
}

/**
 * @deprecated Esta classe está depreciada propositadamente para fins de demonstração.
 */
export class LegacyPetDatabase {
    static getPetsOffline(): Pet[] {
        return [
            { id: 1, nome: 'Rex', idade: 3, vacinado: true },
            { id: 2, nome: 'Mia', idade: 1, vacinado: false },
            { id: 3, nome: 'Thor', idade: 5, vacinado: true }
        ];
    }
}
