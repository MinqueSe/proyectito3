import { Injectable, Inject, PLATFORM_ID, EventEmitter } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // URL base del backend para usuarios
  private apiUrl = 'http://localhost/api_proyecto/public/users';

  // Detectar si estamos en navegador (necesario para localStorage)
  private isBrowser: boolean;

  // Evento global que notifica cuando un usuario inicia sesión
  loginEvent = new EventEmitter<void>();

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  // ---------------------------------------------------------
  // LOGIN
  // ---------------------------------------------------------
  login(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((response: any) => {
        if (response?.token && this.isBrowser) {

          // Guardar token y usuario
          localStorage.setItem('token', response.token);
          localStorage.setItem('usuario', JSON.stringify(response.usuario));

          // Emitir evento global para que NavBar se actualice
          this.loginEvent.emit();
        }
      })
    );
  }

  // ---------------------------------------------------------
  // REGISTER
  // ---------------------------------------------------------
  register(usuario: { nombre: string; email: string; password: string; rol?: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, usuario);
  }

  // ---------------------------------------------------------
  // LOGOUT
  // ---------------------------------------------------------
  logout(): void {
    if (this.isBrowser) {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
    }
  }

  // ---------------------------------------------------------
  // TOKEN
  // ---------------------------------------------------------
  getToken(): string | null {
    if (!this.isBrowser) return null;
    return localStorage.getItem('token');
  }

  // ---------------------------------------------------------
  // OBTENER USUARIO
  // ---------------------------------------------------------
  getUsuario(): any {
    if (!this.isBrowser) return null;

    const raw = localStorage.getItem('usuario');

    if (!raw || raw === 'undefined' || raw === 'null') return null;

    try {
      return JSON.parse(raw);
    } catch (e) {
      console.warn('JSON de usuario corrupto — se limpia storage');
      localStorage.removeItem('usuario');
      return null;
    }
  }

  // ---------------------------------------------------------
  // ESTADO DE LOGIN (método principal)
  // ---------------------------------------------------------
  isLoggedIn(): boolean {
    if (!this.isBrowser) return false;
    return !!localStorage.getItem('token');
  }

  // ---------------------------------------------------------
  // COMPATIBILIDAD (usado por navbar y componentes antiguos)
  // ---------------------------------------------------------
  estaAutenticado(): boolean {
    return this.isLoggedIn();
  }

  // ---------------------------------------------------------
  // ADMIN CHECK
  // ---------------------------------------------------------
  esAdmin(): boolean {
    const usuario = this.getUsuario();
    return usuario?.rol === 'admin';
  }
}
