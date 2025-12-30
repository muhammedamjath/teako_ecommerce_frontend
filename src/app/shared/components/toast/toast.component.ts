import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-4 right-4 z-[99999] space-y-2 max-w-sm">
      @for (message of toastService.messages(); track message.id) {
        <div 
          [ngClass]="{
            'bg-green-500 text-white border-l-4 border-green-700': message.severity === 'success',
            'bg-red-500 text-white border-l-4 border-red-700': message.severity === 'error',
            'bg-yellow-500 text-white border-l-4 border-yellow-700': message.severity === 'warn',
            'bg-blue-500 text-white border-l-4 border-blue-700': message.severity === 'info'
          }" 
          class="px-4 py-3 rounded-lg shadow-lg flex items-start gap-3 min-w-80 animate-slide-in backdrop-blur-sm"
          role="alert"
        >
          <span class="material-symbols-outlined flex-shrink-0 mt-0.5">
            {{ getIcon(message.severity) }}
          </span>
          
          <div class="flex-1 min-w-0">
            @if (message.summary) {
              <div class="font-semibold text-sm mb-1">{{ message.summary }}</div>
            }
            <div class="text-sm leading-tight">{{ message.detail }}</div>
          </div>
          
          <button 
            (click)="toastService.hide(message.id)" 
            class="ml-2 hover:opacity-70 transition-opacity flex-shrink-0 p-1 rounded hover:bg-black/10"
            aria-label="Close notification"
          >
            <span class="material-symbols-outlined text-lg">close</span>
          </button>
        </div>
      }
    </div>

    <!-- Mobile responsive version -->
    <div class="fixed top-4 left-4 right-4 z-[99999] space-y-2 sm:hidden">
      @for (message of toastService.messages(); track message.id) {
        <div 
          [ngClass]="{
            'bg-green-500 text-white border-l-4 border-green-700': message.severity === 'success',
            'bg-red-500 text-white border-l-4 border-red-700': message.severity === 'error',
            'bg-yellow-500 text-white border-l-4 border-yellow-700': message.severity === 'warn',
            'bg-blue-500 text-white border-l-4 border-blue-700': message.severity === 'info'
          }" 
          class="px-4 py-3 rounded-lg shadow-lg flex items-start gap-3 animate-slide-in backdrop-blur-sm"
          role="alert"
        >
          <span class="material-symbols-outlined flex-shrink-0 mt-0.5 text-lg">
            {{ getIcon(message.severity) }}
          </span>
          
          <div class="flex-1 min-w-0">
            @if (message.summary) {
              <div class="font-semibold text-sm mb-1">{{ message.summary }}</div>
            }
            <div class="text-sm leading-tight">{{ message.detail }}</div>
          </div>
          
          <button 
            (click)="toastService.hide(message.id)" 
            class="ml-2 hover:opacity-70 transition-opacity flex-shrink-0 p-1 rounded hover:bg-black/10"
            aria-label="Close notification"
          >
            <span class="material-symbols-outlined text-lg">close</span>
          </button>
        </div>
      }
    </div>
  `,
  styles: [`
    .animate-slide-in {
      animation: slideInRight 0.3s ease-out;
    }
    
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    /* Hide desktop version on mobile */
    @media (max-width: 639px) {
      .max-w-sm {
        display: none;
      }
    }

    /* Hide mobile version on desktop */
    @media (min-width: 640px) {
      .sm\\:hidden {
        display: none !important;
      }
    }
  `]
})
export class ToastComponent {
  public toastService = inject(ToastService);

  getIcon(severity: string): string {
    switch (severity) {
      case 'success': return 'check_circle';
      case 'error': return 'error';
      case 'warn': return 'warning';
      case 'info': return 'info';
      default: return 'info';
    }
  }
}
