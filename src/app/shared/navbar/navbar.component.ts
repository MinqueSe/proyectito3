import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

// Servicios
import { AuthService } from '../../servicios/auth.service';
import { CarritoService } from '../../servicios/carrito.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {

  cantidadCarrito = 0;
  usuario: any = null;
  esAdmin = false;
  estaAutenticado = false;

  modoOscuroActivado: boolean = false;

  private suscripciones: Subscription[] = [];

  constructor(
    public authService: AuthService,
    private carritoService: CarritoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.verificarEstadoUsuario();

    // 🔥 CORREGIDO: carrito$ devuelve un array, NO CarritoResponse
    const subCarrito = this.carritoService.carrito$.subscribe((carrito) => {
      this.actualizarCantidadCarrito(carrito);
    });

    this.suscripciones.push(subCarrito);
  }

  private verificarEstadoUsuario(): void {
    this.estaAutenticado = this.authService.estaAutenticado();
    this.esAdmin = this.authService.esAdmin();
    
    const usuarioStr = localStorage.getItem('usuario');
    if (usuarioStr) {
      try {
        this.usuario = JSON.parse(usuarioStr);
      } catch (error) {
        console.error('Error parseando usuario:', error);
      }
    }
  }

  private actualizarCantidadCarrito(carrito: { producto: any; cantidad: number }[]): void {
    if (carrito && Array.isArray(carrito)) {
      this.cantidadCarrito = carrito.reduce((total, item) => {
        return total + (item.cantidad || 1);
      }, 0);
    } else {
      this.cantidadCarrito = 0;
    }
  }

  irAlCarrito() {
    this.router.navigate(['/carrito']);
  }

  logout() {
    this.authService.logout();
    this.verificarEstadoUsuario();
    this.router.navigate(['/inicio']);
  }

  alternarModoOscuro(): void {
    this.modoOscuroActivado = !this.modoOscuroActivado;
    document.body.classList.toggle('dark-mode', this.modoOscuroActivado);
  }

  ngOnDestroy() {
    this.suscripciones.forEach(sub => sub.unsubscribe());
  }
}
