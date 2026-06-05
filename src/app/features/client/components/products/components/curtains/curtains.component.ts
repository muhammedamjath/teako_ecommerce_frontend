import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface CurtainProduct {
  id: number;
  name: string;
  description: string;
  image: string;
  features: string[];
}

@Component({
  selector: 'app-curtains',
  imports: [CommonModule],
  templateUrl: './curtains.component.html',
  styleUrl: './curtains.component.css',
})
export class CurtainsComponent implements OnInit {
  whatsappNumber = '+919656300444';
  isScrolled = false;
  lightboxImage: CurtainProduct | null = null;

  constructor(private router: Router) {}

  curtainProducts: CurtainProduct[] = [
    {
      id: 1,
      name: 'Blackout Curtain',
      description:
        'Superior blackout curtains that block 99% of light — ideal for bedrooms, home theatres, and shift workers needing quality daytime sleep.',
      image: 'images/Blackout Curtain.webp',
      features: ['Blackout', 'Thermal Insulated', 'Energy Saving'],
    },
    {
      id: 2,
      name: 'Eyelet Curtain',
      description:
        'Modern eyelet curtains with wide metal rings for smooth, effortless gliding. Adds a contemporary touch to any room.',
      image: 'images/Eyelet Curtain.webp',
      features: ['Easy Glide', 'Modern Design', 'Premium Fabric'],
    },
    {
      id: 3,
      name: 'Pencil Pleat Curtain',
      description:
        'Classic pencil pleat curtains with tightly gathered folds for a timeless, elegant look. Versatile and works with any décor style.',
      image: 'images/Pencil Pleat Curtain.webp',
      features: ['Classic Style', 'Full Gathers', 'Versatile'],
    },
    {
      id: 4,
      name: 'Pinch Pleat Curtain',
      description:
        'Sophisticated pinch pleat curtains crafted for a formal, tailored appearance. Perfect for living rooms and dining areas.',
      image: 'images/Pinch Pleat Curtain.webp',
      features: ['Tailored Look', 'Formal Style', 'Luxury Finish'],
    },
    {
      id: 5,
      name: 'Rod Pocket Curtain',
      description:
        'Simple and elegant rod pocket curtains that thread directly onto the rod, creating neat, uniform gathers with a relaxed appeal.',
      image: 'images/Rod Pocket Curtain.webp',
      features: ['Easy Install', 'Neat Gathers', 'Lightweight'],
    },
    {
      id: 6,
      name: 'Roller Blind',
      description:
        'Sleek and minimalist roller blinds offering precise light control. Perfect for kitchens, bathrooms, and office spaces.',
      image: 'images/Roller Blind.webp',
      features: ['Light Control', 'Easy Operation', 'Space Saving'],
    },
    {
      id: 7,
      name: 'Roller Blind (Wide)',
      description:
        'Extra-wide roller blinds designed for large windows and panoramic views, delivering seamless coverage and stylish simplicity.',
      image: 'images/Roller Blindd.webp',
      features: ['Wide Coverage', 'Smooth Roll', 'Durable'],
    },
    {
      id: 8,
      name: 'Roman Curtain',
      description:
        'Timeless Roman curtains that fold neatly into horizontal pleats when raised, combining fabric warmth with clean structured lines.',
      image: 'images/Roman curtain.webp',
      features: ['Structured Folds', 'Elegant', 'Multiple Fabrics'],
    },
    {
      id: 9,
      name: 'Sheer Curtain',
      description:
        'Light and airy sheer curtains that diffuse natural light beautifully, creating a soft, ethereal ambiance. Perfect for layering.',
      image: 'images/Sheer Curtain.webp',
      features: ['Sheer & Light', 'Breathable', 'Multiple Sizes'],
    },
    {
      id: 10,
      name: 'Tab Top Curtain',
      description:
        'Casual and stylish tab top curtains with fabric loops that slide over the rod, offering a relaxed, contemporary look.',
      image: 'images/Tab Top Curtain.webp',
      features: ['Tab Loop Design', 'Easy Hanging', 'Casual Style'],
    },
  ];

  openLightbox(product: CurtainProduct): void {
    this.lightboxImage = product;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxImage = null;
    document.body.style.overflow = '';
  }

  contactViaWhatsApp(product: CurtainProduct): void {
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
