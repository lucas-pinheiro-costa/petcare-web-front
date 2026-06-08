import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VeterinarioList } from './veterinario-list';

describe('VeterinarioList', () => {
    let component: VeterinarioList;
    let fixture: ComponentFixture<VeterinarioList>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [VeterinarioList]
        }).compileComponents();

        fixture = TestBed.createComponent(VeterinarioList);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
