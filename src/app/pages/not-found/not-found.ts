import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
    selector: 'app-not-found',
    imports: [ButtonModule, RouterModule],
    templateUrl: './not-found.html'
})
export class NotFoundComponent {}
