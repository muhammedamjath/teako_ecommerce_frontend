import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: string;
  severity: 'success' | 'error' | 'warn' | 'info';
  summary?: string;
  detail: string;
  life?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private _messages = signal<ToastMessage[]>([]);
  public messages = this._messages.asReadonly();

  private defaultLife = 5000;

  show(message: Omit<ToastMessage, 'id'>): void {
    const toast: ToastMessage = {
      ...message,
      id: this.generateId(),
      life: message.life ?? this.defaultLife // Ensure life always has a value
    };

    // Add to messages array
    this._messages.update(messages => [...messages, toast]);

    // Auto-hide if life is set and greater than 0
    const lifeTime = toast.life ?? 0; // Safe guard against undefined
    if (lifeTime > 0) {
      setTimeout(() => {
        this.hide(toast.id);
      }, lifeTime);
    }
  }

  // Convenience methods
  success(detail: string, summary?: string, life?: number): void {
    this.show({ severity: 'success', detail, summary, life });
  }

  error(detail: string, summary?: string, life?: number): void {
    this.show({ severity: 'error', detail, summary, life: life ?? 8000 });
  }

  warn(detail: string, summary?: string, life?: number): void {
    this.show({ severity: 'warn', detail, summary, life });
  }

  info(detail: string, summary?: string, life?: number): void {
    this.show({ severity: 'info', detail, summary, life });
  }

  hide(id: string): void {
    this._messages.update(messages => 
      messages.filter(message => message.id !== id)
    );
  }

  clear(): void {
    this._messages.set([]);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  }
}
 