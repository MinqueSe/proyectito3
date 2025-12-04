import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritoService {
  // Usamos BehaviorSubject para emitir cambios en los favoritos
  private favoritoSubject = new BehaviorSubject<any[]>([]);

  constructor() {}

  // Método para obtener los favoritos como observable
  get favorito$(): Observable<any[]> {
    return this.favoritoSubject.asObservable();
  }

  // Agregar un producto a favoritos
  agregarProducto(producto: any): void {
    const favoritoActual = this.favoritoSubject.getValue();

    const productoExistente = favoritoActual.find(p => p.nombre === producto.nombre);

    if (!productoExistente) {
      const nuevoFavorito = [...favoritoActual, producto];
      this.favoritoSubject.next(nuevoFavorito);
    } else {
      console.log('El producto ya está en favoritos');
    }
  }

  // Obtener los productos actuales
  obtenerFavorito(): any[] {
    return this.favoritoSubject.getValue();
  }

  // Vaciar los favoritos
  vaciarFavorito(): void {
    this.favoritoSubject.next([]);
  }
}
