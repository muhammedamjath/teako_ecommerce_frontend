import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

interface DoorProduct {
  id: number;
  name: string;
  description: string;
  image: string;
  features: string[];
}

@Component({
  selector: 'app-doors',
  imports: [CommonModule],
  templateUrl: './doors.component.html',
  styleUrl: './doors.component.css',
})
export class DoorsComponent implements OnInit {
  whatsappNumber = '+919656300444';
  isScrolled = false;
  lightboxImage: DoorProduct | null = null;

  constructor(private router: Router) {}

  doorProducts: DoorProduct[] = [
    {
      id: 1,
      name: 'Teak Wood Door',
      description:
        'Premium handcrafted solid teak wood door with rich natural grain texture and classic panel design. Timeless elegance with superior durability for main entrances.',
      image: 'images/door_teak_wood.png',
      features: ['Solid Teak Wood', 'Natural Grain', 'Weather Resistant'],
    },
    {
      id: 2,
      name: 'Laminate Bedroom Door',
      description:
        'Modern flush bedroom door with premium high-pressure laminate finish. Smooth, contemporary surface that is scratch-resistant and easy to maintain.',
      image: 'images/door_laminate_bedroom.png',
      features: ['Scratch Resistant', 'Easy Maintenance', 'Modern Design'],
    },
    {
      id: 3,
      name: 'WPC Door',
      description:
        'Wood Plastic Composite doors offering the best of both worlds — wood-like aesthetics with the durability of plastic. 100% waterproof and termite-proof.',
      image: 'images/door_wpc.png',
      features: ['Waterproof', 'Termite Proof', 'Eco-Friendly'],
    },
    {
      id: 4,
      name: 'Steel Door',
      description:
        'Heavy-duty steel security door with embossed panel design and powder-coated finish. Provides maximum protection with multi-point locking and fire resistance.',
      image: 'images/door_steel.png',
      features: ['Fire Resistant', 'Multi-Lock', 'Rust Proof'],
    },
    {
      id: 5,
      name: 'PVC Door',
      description:
        'Lightweight and affordable PVC doors ideal for bathrooms and utility areas. Moisture-proof with a clean moulded panel design that is easy to install.',
      image: 'images/door_pvc.png',
      features: ['Moisture Proof', 'Lightweight', 'Low Cost'],
    },
    {
      id: 6,
      name: 'UPVC Door',
      description:
        'Energy-efficient uPVC doors with double-glazed glass inserts and multi-chamber profile. Excellent thermal and sound insulation for modern homes.',
      image: 'images/door_upvc.png',
      features: ['Thermal Insulated', 'Soundproof', 'Energy Saving'],
    },
    {
      id: 7,
      name: 'FRP Door',
      description:
        'Fiberglass Reinforced Plastic doors combining lightweight construction with exceptional strength. Dimensionally stable, rot-proof and ideal for harsh environments.',
      image: 'images/door_frp.png',
      features: ['High Strength', 'Rot Proof', 'Lightweight'],
    },
    {
      id: 8,
      name: 'Membrane Door',
      description:
        'Contemporary interior doors wrapped in smooth PVC membrane film with subtle decorative grooves. Seamless finish with excellent resistance to moisture and yellowing.',
      image: 'images/door_membrane.png',
      features: ['Seamless Finish', 'Moisture Resistant', 'Modern Look'],
    },
    {
      id: 9,
      name: 'Mica Door',
      description:
        'Elegant doors overlaid with premium sunmica/mica laminate for a rich, glossy wood-effect surface. Highly durable with a wide variety of finish options.',
      image: 'images/door_mica.png',
      features: ['Glossy Finish', 'Wide Variety', 'Durable'],
    },
  ];

  openLightbox(product: DoorProduct): void {
    this.lightboxImage = product;
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxImage = null;
    document.body.style.overflow = '';
  }

  contactViaWhatsApp(product: DoorProduct): void {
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
