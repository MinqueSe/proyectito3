import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { CarritoComponent } from './carrito/carrito/carrito.component';
import { ContactoComponent } from './contacto/contacto.component';
import { NosotrosComponent } from './nosotros/nosotros.component';
import { OfertaComponent } from './oferta/oferta.component';
import { NovedadesComponent } from './novedades/novedades.component';

import { FavoritoComponent } from './favorito/favorito.component';
import { CompraComponent } from './compra/compra.component';
import { InicioSesionComponent } from './auth/inicio-sesion/inicio-sesion.component';
import { RegistroComponent } from './auth/registro/registro.component';
import { AdminGuard } from './guards/admin.guard';
import { AdminComponent } from './admin/admin.component';
import { ProductosComponent } from './productos/productos.component';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', component: InicioComponent },
  { path: 'carrito', component: CarritoComponent },
  { path: 'contacto', component: ContactoComponent },
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'oferta', component: OfertaComponent },
  { path: 'novedades', component: NovedadesComponent },

  { path: 'favorito', component: FavoritoComponent },
  { path: 'compra', component: CompraComponent },
  { path: 'login', component: InicioSesionComponent },
  { path: 'register', component: RegistroComponent },
  { path: 'productos', component: ProductosComponent },


  // ADMIN real
  { path: 'admin', component: AdminComponent, canActivate: [AdminGuard] },

  { path: '**', redirectTo: 'inicio' }
];
