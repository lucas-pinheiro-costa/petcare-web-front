import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeterinarioCrud } from './veterinario-crud';

describe('VeterinarioCrud', () => {
    let component: VeterinarioCrud;
    let fixture: ComponentFixture<VeterinarioCrud>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [VeterinarioCrud]
        }).compileComponents();

        fixture = TestBed.createComponent(VeterinarioCrud);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
