import { Injectable, inject } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ToastService } from '../services/toast.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  private router = inject(Router);
  private toastService = inject(ToastService);

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    
    return next.handle(req).pipe(
      // Retry failed requests up to 2 times for GET requests
      retry({
        count: req.method === 'GET' ? 2 : 0,
        delay: 1000
      }),
      catchError((error: HttpErrorResponse) => {
        return this.handleError(error, req);
      })
    );
  }

  private handleError(error: HttpErrorResponse, req: HttpRequest<any>): Observable<never> {
    let errorMessage = '';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client Error: ${error.error.message}`;
      this.toastService.error(
        'Please check your internet connection and try again.',
        'Connection Error'
      );
    } else {
      // Server-side error
      errorMessage = `Server Error: ${error.status} - ${error.message}`;
      
      switch (error.status) {
        case 400:
          this.toastService.warn(
            error.error?.message || 'Please check your input and try again.',
            'Invalid Request'
          );
          break;
          
        case 401:
          this.toastService.error(
            'Please login again to continue.',
            'Session Expired'
          );
          this.handleUnauthorized();
          break;
          
        case 403:
          this.toastService.warn(
            'You don\'t have permission to perform this action.',
            'Access Denied'
          );
          break;
          
        case 404:
          this.toastService.error(
            'The requested resource was not found.',
            'Not Found'
          );
          break;
          
        case 409:
          this.toastService.warn(
            error.error?.message || 'This resource already exists.',
            'Conflict'
          );
          break;
          
        case 422:
          this.toastService.error(
            this.handleValidationErrors(error.error),
            'Validation Failed'
          );
          break;
          
        case 429:
          this.toastService.warn(
            'Please wait a moment before trying again.',
            'Too Many Requests'
          );
          break;
          
        case 500:
          this.toastService.error(
            'Something went wrong on our end. Please try again later.',
            'Server Error'
          );
          break;
          
        case 503:
          this.toastService.error(
            'Service is temporarily unavailable. Please try again later.',
            'Service Unavailable'
          );
          break;
          
        default:
          this.toastService.error(
            'An unexpected error occurred. Please try again.',
            'Error'
          );
      }
    }

    // Log error for debugging
    console.error('HTTP Error Details:', {
      url: req.url,
      method: req.method,
      status: error.status,
      message: errorMessage,
      timestamp: new Date().toISOString()
    });

    return throwError(() => ({
      ...error,
      userMessage: errorMessage,
      timestamp: new Date().toISOString()
    }));
  }

  private handleUnauthorized(): void {
    // Clear stored auth data
    localStorage.removeItem('authToken');
    localStorage.removeItem('userInfo');
    
    // Redirect to login page
    this.router.navigate(['/login'], {
      queryParams: { returnUrl: this.router.url }
    });
  }

  private handleValidationErrors(errorData: any): string {
    if (errorData && errorData.errors) {
      // Handle validation errors array
      const errors = Object.values(errorData.errors).flat() as string[];
      return errors.join(', ');
    }
    return errorData?.message || 'Validation failed. Please check your input.';
  }
}
