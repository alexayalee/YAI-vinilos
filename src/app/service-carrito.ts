import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ServiceCarrito {
  carrito: any[] = [];

  agregar(v: any) {

    const existente = this.carrito.find(item => item.id === v.id);

    if (existente) {
      existente.cantidad += 1;
    } else {
      this.carrito.push({
        ...v,
        cantidad: 1
      });
    }
  }

  aumentar(id: number) {
    const item = this.carrito.find(v => v.id === id);
    if (item) item.cantidad++;
  }

  disminuir(id: number) {
    const item = this.carrito.find(v => v.id === id);
    if (item && item.cantidad > 1) {
      item.cantidad--;
    }
  }

  obtener() {
    return this.carrito;
  }

  eliminar(index: number) {
    this.carrito.splice(index, 1);
  }

  total() {
    return this.carrito.reduce(
      (sum, v) => sum + Number(v.precio) * v.cantidad,
      0
    );
  }

  limpiar() {
    this.carrito = [];
  }


}
