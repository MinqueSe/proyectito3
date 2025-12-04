import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ProductService } from '../servicios/product.service';
import { CarritoService } from '../servicios/carrito.service';
import { FavoritoService } from '../servicios/favorito.service';
import { Producto } from '../modelos/producto.model';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {

  productos: Producto[] = [];
  cargando = true;
  error: string | null = null;

  constructor(
    private productService: ProductService,
    private carritoService: CarritoService,
    private favoritoService: FavoritoService
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.productos = data.map(prod => {
          // Generar URL completa de la imagen
          const imagenURL = prod.imagen
            ? `http://localhost/api_proyecto/public/uploads/${prod.imagen}`
            : 'assets/no-image.png';

          return {
            ...prod,
            disponibilidad: prod.stock > 0,
            cantidad: 1,
            imagenes: [imagenURL],  // Carrusel compatible
            currentIndex: 0
          };
        });

        this.cargando = false;
      },

      error: (err) => {
        this.error = err.message;
        this.cargando = false;
      }
    });
  }

  // ================================
  // 🖼️ MÉTODOS PARA EL CARRUSEL
  // ================================
  
  // Navegar a imagen anterior
  imagenAnterior(producto: Producto): void {
    if (!producto.imagenes || producto.imagenes.length <= 1) return;
    
    // Asegurar que currentIndex existe
    if (producto.currentIndex === undefined) {
      producto.currentIndex = 0;
    }
    
    producto.currentIndex = producto.currentIndex > 0 
      ? producto.currentIndex - 1 
      : producto.imagenes.length - 1;
  }

  // Navegar a imagen siguiente
  imagenSiguiente(producto: Producto): void {
    if (!producto.imagenes || producto.imagenes.length <= 1) return;
    
    // Asegurar que currentIndex existe
    if (producto.currentIndex === undefined) {
      producto.currentIndex = 0;
    }
    
    producto.currentIndex = (producto.currentIndex + 1) % producto.imagenes.length;
  }

  // Obtener URL de imagen actual
  getImagenActual(producto: Producto): string {
    if (!producto.imagenes || producto.imagenes.length === 0) {
      return 'assets/no-image.png';
    }
    
    const index = producto.currentIndex || 0;
    return producto.imagenes[index] || 'assets/no-image.png';
  }

  // ================================
  // 🛒 AGREGAR AL CARRITO
  // ================================
  agregar(producto: Producto) {
    this.carritoService.agregarProducto(producto);
  }

  // ================================
  // ⭐ AGREGAR A FAVORITOS
  // ================================
  agregarAFavoritos(producto: Producto) {
    this.favoritoService.agregarProducto(producto);
  }

  // ================================
  // 💵 COMPRAR
  // ================================
  comprar(producto: Producto) {
    console.log("Comprar →", producto);
    // Aquí puedes redirigir a /compra
  }
}