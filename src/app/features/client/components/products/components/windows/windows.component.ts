import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface WindowProduct {
  id: number;
  name: string;
  description: string;
  image: string;
  features: string[];
}

@Component({
  selector: 'app-windows',
  imports: [CommonModule],
  templateUrl: './windows.component.html',
  styleUrl: './windows.component.css',
})
export class WindowsComponent implements OnInit {
  whatsappNumber = '+919656300444';
  isScrolled = false;
  lightboxImage: WindowProduct | null = null;

  constructor(private router: Router) {}

  windowProducts: WindowProduct[] = [
    {
      id: 1,
      name: 'Teak Wood Window',
      description:
        'Premium solid teak wood windows with rich natural grain texture and classic multi-pane design. Timeless beauty with exceptional durability and brass fittings for a traditional look.',
      image: 'images/window_teak_wood.png',
      features: ['Solid Teak Wood', 'Natural Grain', 'Brass Fittings'],
    },
    {
      id: 2,
      name: 'Aluminum Window',
      description:
        'Sleek and modern aluminum framed windows with double-glazed glass panels and slim profile. Corrosion-resistant, low-maintenance and perfect for contemporary architecture.',
      image: 'images/window_aluminum.png',
      features: ['Corrosion Resistant', 'Double Glazed', 'Slim Profile'],
    },
    {
      id: 3,
      name: 'UPVC Window',
      description:
        'Energy-efficient uPVC windows with multi-chamber profile and superior thermal insulation. Excellent sound reduction, weather sealing and virtually maintenance-free for modern homes.',
      image: 'images/window_upvc.png',
      features: ['Thermal Insulated', 'Soundproof', 'Energy Saving'],
    },
  ];

  openLightbox(product: WindowProduct): void {
    this.lightboxImage = product;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxImage = null;
    document.body.style.overflow = '';
  }

  contactViaWhatsApp(product: WindowProduct): void {
    const message = encodeURIComponent(
      `Hi! I'm interested in the ${product.name}. Can you provide more details?`,
    );
    const whatsappUrl = `https://wa.me/${this.whatsappNumber.replace(
      /[^0-9]/g,
      '',
    )}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  }

  navigateToProduct(productType: string): void {
    this.router.navigate(['/product', productType]);
  }

  ngOnInit(): void {
    this.checkScroll();
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.checkScroll();
  }

  private checkScroll(): void {
    this.isScrolled = window.pageYOffset > 100;
  }
}
