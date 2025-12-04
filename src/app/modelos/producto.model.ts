export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string | null;  // a veces el backend puede enviar null
  stock: number;

  // Campos que usa frontend:
  disponibilidad?: boolean;  // true si stock > 0
  cantidad?: number;          // para carrito
  imagenes?: string[];        // usar carrusel
  currentIndex?: number;      // para las flechas del carrusel
}
