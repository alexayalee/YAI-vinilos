import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface ContactoForm {
  nombre: string;
  email: string;
  telefono: string;
  asunto: string;
  mensaje: string;
}

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'   // ← ¿tienes esta línea?
})
export class Contacto {
  formData: ContactoForm = {
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: ''
  };

  enviado = false;
  enviando = false;

  asuntos = [
    'Consulta sobre pedido',
    'Problema con envío',
    'Información de producto',
    'Devoluciones',
    'Otro'
  ];

  onSubmit(form: any): void {
    if (form.invalid) return;

    this.enviando = true;

    // Simula llamada a API
    setTimeout(() => {
      this.enviando = false;
      this.enviado = true;
      form.resetForm();
      this.formData = {
        nombre: '',
        email: '',
        telefono: '',
        asunto: '',
        mensaje: ''
      };
    }, 1500);
  }

  nuevoMensaje(): void {
    this.enviado = false;
  }

  infoItems = [
  { icono: 'bi bi-envelope-fill', titulo: 'Email', valor: 'soporte@vinylshop.mx' },
  { icono: 'bi bi-telephone-fill', titulo: 'Teléfono', valor: '+52 (449) 123-4567' },
  { icono: 'bi bi-geo-alt-fill', titulo: 'Ubicación', valor: 'Aguascalientes, México' },
];

horarios = [
  { dia: 'Lunes – Viernes', hora: '9:00 – 18:00' },
  { dia: 'Sábado', hora: '10:00 – 14:00' },
  { dia: 'Domingo', hora: 'Cerrado' },
];

}

