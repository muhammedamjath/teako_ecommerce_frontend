import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environment/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  private readonly API_BASE_URL = environment.baseUrl;
  private readonly publicEndpoints = ['/auth/login', '/auth/signup', '/auth/forgot-password'];

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    
    // Check if this is a public endpoint that doesn't need auth
    const isPublicEndpoint = this.publicEndpoints.some(endpoint => 
      req.url.includes(endpoint)
    );

    // Get token from localStorage
    const token = localStorage.getItem('authToken');
    
    let authReq = req;

    // Add base URL if not absolute URL
    if (!req.url.startsWith('http')) {
      authReq = req.clone({
        url: `${this.API_BASE_URL}${req.url}`
      });
    }

    // Add authorization header if token exists and not a public endpoint
    if (token && !isPublicEndpoint) {
      authReq = authReq.clone({
        setHeaders: {
          'Authorization': `Bearer ${token}`
        }
      });
    }

    // Set content type for POST/PUT requests
    if ((req.method === 'POST' || req.method === 'PUT') && !req.headers.has('Content-Type')) {
      authReq = authReq.clone({
        setHeaders: {
          'Content-Type': 'application/json'
        }
      });
    }

    return next.handle(authReq);
  }
}
