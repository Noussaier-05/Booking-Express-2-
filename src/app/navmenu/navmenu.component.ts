import { Component } from '@angular/core';

@Component({
  selector: 'app-navmenu',
  standalone: true,
  imports: [],
  templateUrl: './navmenu.component.html',
  styleUrl: './navmenu.component.css'
})
export class NavmenuComponent {
  toggleMenu() {
    const menu = document.getElementById('menu');
    menu?.classList.toggle('active');

    const hamburger = document.querySelector('.hamburger');
    hamburger?.classList.toggle('active');
  }
}
