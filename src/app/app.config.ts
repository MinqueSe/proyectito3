import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';

// Importa función interceptor (necesitas convertir la clase a función)
// O usa este enfoque:

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient() // El interceptor se configura diferente en Angular 15+
    // Para interceptores en Angular 15+, necesitas funciones
  ]
};