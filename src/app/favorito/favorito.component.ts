import { Component, OnInit } from '@angular/core';
import { FavoritoService } from '../servicios/favorito.service';
import { Router } from '@angular/router';  
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-favorito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorito.component.html',
  styleUrls: ['./favorito.component.css']
})
export class FavoritoComponent implements OnInit {
  favorito: any[] = [];

  constructor(
    private favoritoService: FavoritoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.favoritoService.favorito$.subscribe(favorito => {
      this.favorito = favorito;
    });
  }

  vaciarFavorito() {
    this.favoritoService.vaciarFavorito();
  }

  irAInicio() {
    this.router.navigate(['/inicio']);
  }

  comprarProducto(producto: any) {
    alert(`Has comprado: ${producto.nombre} por ${producto.precio} soles.`);
    // Aquí podrías implementar lógica real de compra
  }
}
