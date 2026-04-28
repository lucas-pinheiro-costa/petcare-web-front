import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { Pet, LegacyPetDatabase } from '../../models/pet.model';

@Component({
  selector: 'app-pet-crud',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule],
  templateUrl: './pet-crud.html',
})
export class PetCrudComponent implements OnInit {
  pets: Pet[] = [];

  ngOnInit() {
    // Ao invocar o código depreciado, a interface vai funcionar mas fará o pipeline falhar
    this.pets = LegacyPetDatabase.getPetsOffline();
  }
}
