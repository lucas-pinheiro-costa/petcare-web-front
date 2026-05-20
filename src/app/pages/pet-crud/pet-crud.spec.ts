import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetCrud } from './pet-crud';

describe('PetCrud', () => {
    let component: PetCrud;
    let fixture: ComponentFixture<PetCrud>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [PetCrud]
        }).compileComponents();

        fixture = TestBed.createComponent(PetCrud);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
