import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ServiceVinilos } from '../service-vinilos';
import { ServiceCarrito } from '../service-carrito';
import { InterfaceVinilo } from '../interface-vinilo';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CardVinilo } from '../card-vinilo/card-vinilo';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, CardVinilo],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);
  private vinilosService = inject(ServiceVinilos);
  private carritoService = inject(ServiceCarrito);

  vinilosDestacados: InterfaceVinilo[] = [];
  cargando = true;

  ngOnInit() {
    this.vinilosService.getVinilos().subscribe({
      next: (data) => {
        this.vinilosDestacados = data.slice(0, 4);
        this.cargando = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.cargando = false;
      }

      
    });
  }

  agregarCarrito(vinilo: InterfaceVinilo) {
    this.carritoService.agregar(vinilo);
    Swal.fire({
      icon: 'success',
      title: 'Agregado al carrito 🛒',
      text: `${vinilo.nombre} fue añadido`,
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true
    });
  }
}