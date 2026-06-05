import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface BedroomProduct {
  id: number;
  name: string;
  description: string;
  image: string;
  features: string[];
}

@Component({
  selector: 'app-bedroomset',
  imports: [CommonModule],
  templateUrl: './bedroomset.component.html',
  styleUrl: './bedroomset.component.css',
})
export class BedroomsetComponent implements OnInit {
  whatsappNumber = '+918943454306';
  isScrolled = false;
  lightboxImage: BedroomProduct | null = null;

  constructor(private router: Router) {}

  bedroomProducts: BedroomProduct[] = [
    {
      id: 1,
      name: 'Luxury Upholstered Suite',
      description:
        'Sophisticated master bedroom with a plush upholstered panel headboard, warm neutral tones and premium linen bedding. A serene retreat that exudes timeless luxury.',
      image:
        'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&h=600&fit=crop',
      features: ['Upholstered Headboard', 'Premium Linen', 'King Size'],
    },
    {
      id: 2,
      name: 'Modern Minimalist Bedroom',
      description:
        'Clean-lined contemporary bedroom with low-profile platform bed, matte white walls and subtle wood accents. Designed for those who appreciate calm, clutter-free living.',
      image:
        'https://images.unsplash.com/photo-1551516594-56cb78394645?w=800&h=600&fit=crop',
      features: ['Platform Bed', 'Minimalist Design', 'Eco-Friendly Wood'],
    },

    {
      id: 4,
      name: 'Contemporary LED Bedroom',
      description:
        'Sleek high-gloss bedroom with integrated LED ambient lighting, floating nightstands and a storage-ottomaned bed base. Style meets smart functionality.',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=600&fit=crop',
      features: ['LED Ambient Lights', 'Storage Bed', 'High-Gloss Finish'],
    },
    {
      id: 5,
      name: 'Scandinavian Oak Bedroom',
      description:
        'Light oak Scandinavian-inspired bedroom with natural textures, linen curtains and indoor plants. A breath of fresh air that brings the outdoors in.',
      image:
        'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800&h=600&fit=crop',
      features: ['Oak Wood Finish', 'Natural Textures', 'Scandinavian Style'],
    },
    {
      id: 6,
      name: 'Elegant Dark Tone Suite',
      description:
        'Bold and dramatic bedroom set with deep charcoal and walnut tones, velvet accent cushions and gold hardware. Perfect for a statement-making master bedroom.',
      image:
        'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&h=600&fit=crop',
      features: ['Dark Walnut Tone', 'Velvet Accents', 'Gold Hardware'],
    },
  ];

  openLightbox(product: BedroomProduct): void {
    this.lightboxImage = product;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxImage = null;
    document.body.style.overflow = '';
  }

  contactViaWhatsApp(product: BedroomProduct): void {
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
