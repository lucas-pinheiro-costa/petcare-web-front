import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetCrudComponent } from './pet-crud';

describe('PetCrudComponent', () => {
    let component: PetCrudComponent;
    let fixture: ComponentFixture<PetCrudComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [PetCrudComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(PetCrudComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
