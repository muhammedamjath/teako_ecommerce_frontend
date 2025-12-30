import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private router = inject(Router);
  isMenuOpen = false;

  toggleMenuOpen(): void {
    this.isMenuOpen = true;
  }

  toggleMenuClose(): void {
    this.isMenuOpen = false;
  }

  navigateTo(route: string): void {
    this.router.navigate([route]);
    this.isMenuOpen = false; // Close mobile menu after navigation
  }

  logout(): void {
    // Add your logout logic here
    console.log('Logout clicked');
    // Clear tokens, navigate to login, etc.
    this.router.navigate(['/login']);
  }

  goToContactSection() {
    this.router.navigate(['/']).then(() => {
      const contactSection = document.getElementById('contactsection');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    });
  }
}
