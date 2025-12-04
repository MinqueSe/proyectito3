import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Producto } from '../modelos/producto.model'; 

// 👉 Para evitar el error "has no exported member CarritoResponse"
export interface CarritoResponse {
  productos: { producto: Producto; cantidad: number }[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  private carritoSubject = new BehaviorSubject<{ producto: Producto; cantidad: number }[]>([]);
  carrito$ = this.carritoSubject.asObservable();

  // -------------------------------------------
  // MÉTODOS DEL CARRITO
  // -------------------------------------------

  // 👉 Nombre original
  agregarAlCarrito(producto: Producto) {
    const productos = this.carritoSubject.getValue();
    const encontrado = productos.find(p => p.producto.id === producto.id);

    if (encontrado) {
      encontrado.cantidad++;
      this.carritoSubject.next([...productos]);
    } else {
      this.carritoSubject.next([...productos, { producto, cantidad: 1 }]);
    }
  }

  // 👉 Alias para que NO falle en tus componentes
  agregarProducto(producto: Producto) {
    this.agregarAlCarrito(producto);
  }

  eliminarDelCarrito(productoId: number) {
    const productos = this.carritoSubject.getValue().filter(p => p.producto.id !== productoId);
    this.carritoSubject.next(productos);
  }

  vaciarCarrito() {
    this.carritoSubject.next([]);
  }

  actualizarCantidad(productoId: number, nuevaCantidad: number) {
    const productos = this.carritoSubject.getValue().map(item => {
      if (item.producto.id === productoId) {
        return { ...item, cantidad: nuevaCantidad };
      }
      return item;
    });

    this.carritoSubject.next(productos);
  }

  obtenerProductos() {
    return this.carritoSubject.getValue();
  }

  obtenerTotal(): number {
    const productos = this.carritoSubject.getValue();
    return productos.reduce((total, item) => total + item.producto.precio * item.cantidad, 0);
  }
}
