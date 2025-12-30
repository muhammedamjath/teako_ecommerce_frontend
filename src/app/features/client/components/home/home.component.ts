import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  userForm: FormGroup;
  submittedData: any | null = null;

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      place: ['', [Validators.required]],
      mobNo: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      email: ['', [Validators.email]],
      message: ['', [Validators.maxLength(500)]],
    });
  }

  get f() {
    return this.userForm.controls;
  }

  onSubmit() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    // Here you can send the data to a service or API
    this.submittedData = this.userForm.value;
    console.log('Submitted data:', this.submittedData);

    // Optionally reset the form
    // this.userForm.reset();
  }

  gotToProducts() {
    const contactSection = document.getElementById('products');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }
}
