import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToyotaService {

  constructor() {}

  obtenerAutosToyota() {
    return [
      {
        nombre: 'Toyota Corolla',
        descripcion: 'Sedán confiable con excelente eficiencia de combustible.',
        precio: 4300000,
        imagen: 'https://toyota.scene7.com/is/image/toyota/Corolla_MY24_0010_V001?$SCL_Desktop$'
      },
      {
        nombre: 'Toyota Hilux',
        descripcion: 'Pickup robusta ideal para todo tipo de terrenos.',
        precio: 6800000,
        imagen: 'https://toyota.scene7.com/is/image/toyota/Hilux_MY23_0001_V001?$SCL_Desktop$'
      },
      {
        nombre: 'Toyota Yaris',
        descripcion: 'Compacto, moderno y eficiente para la ciudad.',
        precio: 3600000,
        imagen: 'https://toyota.scene7.com/is/image/toyota/Yaris_MY24_0002_V001?$SCL_Desktop$'
      }
    ];
  }
}
