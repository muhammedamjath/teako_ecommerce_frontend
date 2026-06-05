import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface KitchenProduct {
  id: number;
  name: string;
  description: string;
  image: string;
  features: string[];
}

@Component({
  selector: 'app-kitchen',
  imports: [CommonModule],
  templateUrl: './kitchen.component.html',
  styleUrl: './kitchen.component.css',
})
export class KitchenComponent implements OnInit {
  whatsappNumber = '+919656300444';
  isScrolled = false;
  lightboxImage: KitchenProduct | null = null;

  constructor(private router: Router) {}

  kitchenProducts: KitchenProduct[] = [
    {
      id: 1,
      name: 'Modern Modular Kitchen',
      description:
        'Premium white high-gloss modular kitchen with marble countertops, integrated under-cabinet lighting and stainless steel appliances. A seamless, minimal masterpiece.',
      image: 'images/kitchen_modular_white.png',
      features: [
        'High-Gloss Finish',
        'Marble Countertop',
        'Under-Cabinet Lights',
      ],
    },
    {
      id: 2,
      name: 'L-Shaped Modular Kitchen',
      description:
        'Warm wood-finish lower cabinets paired with white uppers and a granite countertop. Open-plan layout with pendant lights perfect for family cooking.',
      image: 'images/kitchen_l_shaped.png',
      features: ['L-Shape Layout', 'Wood-Tone Cabinets', 'Granite Countertop'],
    },
    {
      id: 3,
      name: 'Navy Island Kitchen',
      description:
        'Stunning navy blue cabinetry with a large white quartz island, brass pendant lights and gold hardware. A statement luxury kitchen for the modern home.',
      image: 'images/kitchen_island.png',
      features: ['Central Island', 'Brass Pendants', 'Gold Hardware'],
    },
    {
      id: 4,
      name: 'Parallel / Galley Kitchen',
      description:
        'Sleek matte-grey galley kitchen with two facing counter runs, white quartz surfaces and efficient task lighting. Ideal for compact spaces without compromising style.',
      image: 'images/kitchen_parallel.png',
      features: ['Dual Counter Rows', 'Matte Grey Finish', 'Space Efficient'],
    },
    {
      id: 5,
      name: 'U-Shaped Kitchen',
      description:
        'Spacious U-shaped kitchen with beige and cream cabinets, stone countertops on three sides and an integrated oven column for serious home cooks who need ample storage.',
      image:
        'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&h=600&fit=crop',
      features: ['Three-Sided Layout', 'Oven Column', 'Ample Storage'],
    },
    {
      id: 6,
      name: 'Open-Concept Kitchen',
      description:
        'Contemporary Scandinavian-inspired kitchen with sage green matte cabinets, white countertops, open shelving and natural light — seamlessly flowing into the dining area.',
      image:
        'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800&h=600&fit=crop',
      features: ['Open Layout', 'Sage Green Cabinets', 'Open Shelving'],
    },
  ];

  openLightbox(product: KitchenProduct): void {
    this.lightboxImage = product;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxImage = null;
    document.body.style.overflow = '';
  }

  contactViaWhatsApp(product: KitchenProduct): void {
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
