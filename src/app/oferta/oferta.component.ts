import { Component, OnInit, OnDestroy } from '@angular/core';
import { CarritoService } from '../servicios/carrito.service';
import { CommonModule } from '@angular/common';
import { Producto } from '../modelos/producto.model'; // Asegúrate de tener esta ruta correcta

interface Auto {
  nombre: string;
  descripcion: string;
  precio: number;
  imagenes: string[];
  currentIndex: number;
}

@Component({
  selector: 'app-oferta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './oferta.component.html',
  styleUrls: ['./oferta.component.css']
})
export class OfertaComponent implements OnInit, OnDestroy {
  autosEnOferta: Auto[] = [
    { nombre: 'Oferta Golf', descripcion: 'Hatchback compacto con gran rendimiento y tecnología avanzada.', precio: 4000000, imagenes: [
        'https://images.dealer.com/ddc/vehicles/2024/Volkswagen/Golf%20R/Hatchback/perspective/front-left/2024_24.png',
        'https://images.jazelc.com/uploads/galpinvolkswagen/2023-Volkswagen-Golf-GTI.png'
      ], currentIndex: 0 
    },
    { nombre: 'Oferta Taos', descripcion: 'SUV compacto con excelente eficiencia y tecnología moderna.', precio: 5500000, imagenes: [
        'https://tse4.mm.bing.net/th/id/OIP.IhJ_qEBs1lywq5Tfq4mvAQHaEc?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        'https://th.bing.com/th/id/R.cf05ee86a0cee7c5eae7320296783a9f?rik=hUc1ryUTmN8yOA&pid=ImgRaw&r=0'
      ], currentIndex: 0
    },
    { nombre: 'Oferta Passat', descripcion: 'Sedán elegante y espacioso ideal para viajes largos y confort diario.', precio: 5900000, imagenes: [
        'https://tse1.mm.bing.net/th/id/OIP.kQD_MI3p0ndK_N9fhb_ctwHaEF?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        'https://www.pngmart.com/files/22/Volkswagen-Passat-2019-Download-PNG-Image.png'
      ], currentIndex: 0
    },
    { nombre: 'Oferta Jetta', descripcion: 'Sedán compacto con diseño moderno, eficiente y confiable.', precio: 4500000, imagenes: [
        'https://images.dealer.com/ddc/vehicles/2024/Volkswagen/Jetta/Sedan/perspective/front-left/2024_24.png',
        'https://tse2.mm.bing.net/th/id/OIP.V7RHFxYnKp17Ze0IFdkHugHaFj?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3'
      ], currentIndex: 0
    }
  ];

  intervalId: any;

  constructor(private carritoService: CarritoService) {}

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.autosEnOferta.forEach(auto => {
        auto.currentIndex = (auto.currentIndex + 1) % auto.imagenes.length;
      });
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  // Método corregido para convertir Auto en Producto antes de agregarlo al carrito
  agregarAlCarrito(auto: Auto): void {
    const producto: Producto = {
      id: Math.floor(Math.random() * 100000), // ID temporal único
      nombre: auto.nombre,
      descripcion: auto.descripcion,
      precio: auto.precio,
      imagen: auto.imagenes[auto.currentIndex], // toma la imagen actual
      stock: 10 // stock fijo por defecto
    };

    this.carritoService.agregarAlCarrito(producto);
    alert(`${producto.nombre} agregado al carrito`);
  }
}
