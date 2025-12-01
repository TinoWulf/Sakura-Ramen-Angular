import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './navbar/navbar.component';
@Component({
    selector: 'app-landingPage',
    standalone: true,
    imports: [CommonModule, NavbarComponent],
    template:  
    `<section>
    <h1>Hallo Welt</h1>
    <app-navbar></app-navbar>
    <h2>Willkommen auf der Landing Page</h2>
    </section>
    `,
    styleUrls: ['./landingPage.components.scss']
})
export class LandingPageComponent {

}