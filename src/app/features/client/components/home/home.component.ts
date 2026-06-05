import { CommonModule } from '@angular/common';
import { Component, AfterViewInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements AfterViewInit {
  userForm: FormGroup;
  submittedData: any | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      place: ['', [Validators.required]],
      mobNo: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.email]],
      message: ['', [Validators.maxLength(500)]],
    });
  }

  ngAfterViewInit() {
    // Set up Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    // Observe all elements with scroll-animate class
    const animateElements = document.querySelectorAll('.scroll-animate');
    animateElements.forEach((el) => observer.observe(el));
  }

  get f() {
    return this.userForm.controls;
  }

  onSubmit() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    this.submittedData = this.userForm.value;

    // Format the message for WhatsApp
    const { name, place, mobNo, email, message } = this.submittedData;

    let whatsappMessage = `*New Contact Form Submission*\n\n`;
    whatsappMessage += `Name: ${name}\n`;
    whatsappMessage += `Place: ${place}\n`;
    whatsappMessage += `Mobile: ${mobNo}\n`;
    if (email) {
      whatsappMessage += `Email: ${email}\n`;
    }
    if (message) {
      whatsappMessage += `\n💬 *Message:*\n${message}`;
    }

    // WhatsApp business number
    const phoneNumber = '919656300444'; // Remove + and country code format

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Open WhatsApp in a new window
    window.open(whatsappUrl, '_blank');

    // Optionally reset the form after submission
    this.userForm.reset();
  }

  gotToProducts() {
    const contactSection = document.getElementById('products');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }

  navigateToProduct(type: string) {
    this.router.navigate(['/product', type]);
  }

  navigateToProducts() {
    this.router.navigate(['/product/curtain']);
  }

  scrollToServices() {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scrollToContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
