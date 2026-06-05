import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about-us',
  imports: [CommonModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css',
})
export class AboutUsComponent {
  constructor(private router: Router) {}

  goToConsultationForm(): void {
    this.router.navigate(['/'], { fragment: 'contactsection' }).then(() => {
      setTimeout(() => {
        const el = document.getElementById('contactsection');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    });
  }
  // Company stats
  stats = [
    { number: '400+', label: 'Projects Completed' },
    { number: '9+', label: 'Years Experience' },
    { number: '50+', label: 'Expert Team Members' },
    { number: '98%', label: 'Client Satisfaction' },
  ];

  // Services offered
  services = [
    {
      icon: '🚪',
      title: 'Complete Door Solutions',
      description:
        'Premium doors for every space - bathroom, bedroom, main entrances, and specialized doors with custom finishes.',
      items: [
        'Bathroom Doors',
        'Bedroom Doors',
        'Main Entrance Doors',
        'Sliding Doors',
        'French Doors',
      ],
    },
    {
      icon: '🪟',
      title: 'Window Collections',
      description:
        'Energy-efficient windows in various styles and materials to enhance natural light and ventilation.',
      items: [
        'Bay Windows',
        'Casement Windows',
        'Sliding Windows',
        'Custom Shapes',
        'Energy Efficient',
      ],
    },
    {
      icon: '🏠',
      title: 'Interior Design Services',
      description:
        'End-to-end interior design solutions transforming spaces into functional and beautiful living areas.',
      items: [
        'Kitchen Design',
        'Living Room Design',
        'Bedroom Design',
        'Space Planning',
        'Custom Furniture',
      ],
    },
    {
      icon: '🪟',
      title: 'Curtain Solutions',
      description:
        'Comprehensive curtain services from selection to installation for perfect window treatments.',
      items: [
        'Custom Curtains',
        'Blinds & Shades',
        'Curtain Rods',
        'Motorized Solutions',
        'Professional Installation',
      ],
    },
  ];

  // Values
  values = [
    {
      title: 'Quality Craftsmanship',
      description:
        'We use premium materials and skilled artisans to deliver products that stand the test of time.',
      icon: '🏆',
    },
    {
      title: 'Innovative Design',
      description:
        'Creative solutions that blend aesthetics with functionality for spaces that inspire.',
      icon: '💡',
    },
    {
      title: 'Customer Focus',
      description:
        'Your vision is our priority. We listen, understand, and deliver beyond expectations.',
      icon: '❤️',
    },
    {
      title: 'End-to-End Service',
      description:
        'From concept to completion, we handle every detail ensuring a seamless experience.',
      icon: '🔧',
    },
  ];
}
