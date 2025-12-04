import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../app/servicios/product.service';
import { Producto } from '../../app/modelos/producto.model';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent {

  productos: Producto[] = [];

  productoActual: Producto = {
    id: 0,
    nombre: '',
    descripcion: '',
    precio: 0,
    imagen: '',
    stock: 0
  };

  imagenSeleccionada: File | null = null;
  imagenPreview: string | ArrayBuffer | null = null;

  constructor(private productService: ProductService) {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productService.getProducts().subscribe({
      next: (res) => this.productos = res,
      error: (err) => console.error(err)
    });
  }

  seleccionarProducto(p: Producto) {
    this.productoActual = { ...p };
    this.imagenPreview = p.imagen
      ? `http://localhost/api_proyecto/public/uploads/${p.imagen}`
      : null;

    this.imagenSeleccionada = null;
  }

  nuevoProducto() {
    this.productoActual = { id: 0, nombre: '', descripcion: '', precio: 0, imagen: '', stock: 0 };
    this.imagenSeleccionada = null;
    this.imagenPreview = null;
  }

  onFileSelected(event: any) {
    this.imagenSeleccionada = event.target.files[0];

    if (this.imagenSeleccionada) {
      const reader = new FileReader();
      reader.onload = e => this.imagenPreview = e.target?.result ?? null;
      reader.readAsDataURL(this.imagenSeleccionada);
    }
  }

  guardarProducto() {

    if (this.productoActual.id === 0) {
      // ---------- CREAR PRODUCTO ----------
      const formData = new FormData();
      formData.append('nombre', this.productoActual.nombre);
      formData.append('descripcion', this.productoActual.descripcion);
      formData.append('precio', this.productoActual.precio.toString());
      formData.append('stock', this.productoActual.stock.toString());

      if (this.imagenSeleccionada) {
        formData.append('imagen', this.imagenSeleccionada);
      }

      this.productService.addProduct(formData).subscribe({
        next: () => {
          alert('Producto creado');
          this.cargarProductos();
          this.nuevoProducto();
        },
        error: (err) => alert('Error al crear: ' + err.message)
      });

    } else {
      // ---------- ACTUALIZAR PRODUCTO ----------
      const formData = new FormData();
      formData.append('nombre', this.productoActual.nombre);
      formData.append('descripcion', this.productoActual.descripcion);
      formData.append('precio', this.productoActual.precio.toString());
      formData.append('stock', this.productoActual.stock.toString());

      if (this.imagenSeleccionada) {
        formData.append('imagen', this.imagenSeleccionada);
      }

      this.productService.updateProduct(this.productoActual.id, formData).subscribe({
        next: () => {
          alert('Producto actualizado');
          this.cargarProductos();
        },
        error: (err) => alert('Error al actualizar: ' + err.message)
      });
    }
  }

  eliminar(id: number) {
    if (!confirm('¿Seguro que deseas eliminarlo?')) return;

    this.productService.deleteProduct(id).subscribe({
      next: () => {
        alert('Producto eliminado');
        this.cargarProductos();
      },
      error: (err) => alert('Error al eliminar: ' + err.message)
    });
  }
}
