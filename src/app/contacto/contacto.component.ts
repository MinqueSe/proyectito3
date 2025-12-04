import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // 👈 IMPORTANTE

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule], // 👈 AGREGA FormsModule AQUÍ
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent { 
  contacto = {
    nombre: '',
    email: '',
    telefono: '',
    mensaje: ''
  };

  enviado = false;

  enviarFormulario() {
    console.log('Formulario enviado:', this.contacto);
    this.enviado = true;

    // Aquí podrías integrar un servicio de envío real (por ejemplo, EmailJS, backend con Node, etc.)
  }
}
