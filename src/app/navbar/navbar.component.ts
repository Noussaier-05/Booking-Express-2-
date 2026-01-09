import { Component, HostListener, AfterViewInit, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements AfterViewInit {
  private lastScrollPosition = 0;
  private navbar: HTMLElement | null = null;
  private scrollThreshold = 100; // Minimum scroll amount before showing/hiding

  constructor(private renderer: Renderer2, private router: Router) {}

  ngAfterViewInit() {
    this.navbar = document.querySelector('.navbar');
    if (this.navbar) {
      // Initially show the navbar
      this.renderer.addClass(this.navbar, 'navbar-visible');
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!this.navbar) return;

    const currentScrollPosition = window.pageYOffset || document.documentElement.scrollTop;

    // If we're at the very top of the page, always show the navbar
    if (currentScrollPosition <= 10) {
      this.renderer.removeClass(this.navbar, 'navbar-hidden');
      this.renderer.addClass(this.navbar, 'navbar-visible');
      this.lastScrollPosition = currentScrollPosition;
      return;
    }

    // Check if we've scrolled enough to trigger a change
    if (Math.abs(currentScrollPosition - this.lastScrollPosition) < this.scrollThreshold) {
      return;
    }

    // Scrolling down - hide the navbar
    if (currentScrollPosition > this.lastScrollPosition) {
      this.renderer.removeClass(this.navbar, 'navbar-visible');
      this.renderer.addClass(this.navbar, 'navbar-hidden');
    }
    // Scrolling up - show the navbar
    else {
      this.renderer.removeClass(this.navbar, 'navbar-hidden');
      this.renderer.addClass(this.navbar, 'navbar-visible');
    }

    this.lastScrollPosition = currentScrollPosition;
  }

  // Toggle side menu
  toggleMenu() {
    const menu = document.getElementById('menu');
    const hamburger = document.querySelector('.hamburger');

    if (menu) {
      menu.classList.toggle('active');
    }

    if (hamburger) {
      hamburger.classList.toggle('active');
    }
  }

  // Navigate to login page
  navigateToLogin() {
    this.router.navigate(['/login']);
  }
  navigateTosearch() {
    this.router.navigate(['/search']);
  }
}
