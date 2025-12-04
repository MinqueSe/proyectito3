import { Component } from '@angular/core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { CarritoService } from '../servicios/carrito.service';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [NgClass, NgFor, NgIf],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent {
  // Datos de los autos
  autos = [
  {
    nombre: 'Mercedes-Benz amg 63',
    descripcion: 'SUV de alto rendimiento con motor V8 biturbo, interior premium y tecnología AMG orientada al lujo y la potencia.',
    precio: 185_000_000, // ARS
    imagen: 'https://purepng.com/public/uploads/large/purepng.com-mercedes-amg-c63-coupe-carcarvehicletransportmercedes-benzmercedes-amg-961524645132cn9nw.png'
  },
  {
    nombre: 'Toyota 86',
    descripcion: 'Coupé deportivo ligero con motor bóxer, tracción trasera y un manejo ágil pensado para una conducción divertida.',
    precio: 75_000_000, // ARS
    imagen: 'https://www.pngmart.com/files/22/Toyota-86-2.0-PNG-Isolated-File.png'
  },
  {
    nombre: 'Ford Kuga',
    descripcion: 'SUV moderno, espacioso y eficiente, con buen equipamiento de seguridad, confort y un rendimiento equilibrado para uso urbano y ruta.',
    precio: 48_000_000, // ARS
    imagen: 'https://www.pngmart.com/files/22/Ford-Kuga-PNG-HD.png'
  }
];

  

  mensaje = ''; // mensaje temporal de confirmación

  constructor(private carritoService: CarritoService) {}

  // Método para agregar un auto al carrito
  agregarAlCarrito(auto: any) {
    this.carritoService.agregarProducto(auto);
    this.mensaje = `${auto.nombre} agregado al carrito`;

    // Borra el mensaje después de 2 segundos
    setTimeout(() => this.mensaje = '', 2000);
  }
}














