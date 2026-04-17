import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServiceCarrito } from '../service-carrito';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito {
  imgBaseUrl = 'https://tiendavinilosbackend.onrender.com/uploads/';
  private carritoService = inject(ServiceCarrito);

  carrito: any[] = [];

  ngOnInit() {
    this.carrito = this.carritoService.obtener();
  }

  eliminar(index: number) {
    this.carritoService.eliminar(index);
  }

  aumentar(id: number) {
    this.carritoService.aumentar(id);
  }

  disminuir(id: number) {
    this.carritoService.disminuir(id);
  }

  total() {
    return this.carritoService.total();
  }

  limpiar() {
    this.carritoService.limpiar();
    this.carrito = [];
  }
}