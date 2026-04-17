import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ServiceVinilos } from '../service-vinilos';
import { InterfaceVinilo } from '../interface-vinilo';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { ServiceCarrito } from '../service-carrito';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-vinilo',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './vinilo.html',
  styleUrl: './vinilo.css',
})
export class Vinilo implements OnInit {
  imgBaseUrl = 'https://tiendavinilosbackend.onrender.com/uploads/';
  cargando = true;
  cantidad = 1;
  esFavorito = false;

  private cdr = inject(ChangeDetectorRef);
  private route = inject(ActivatedRoute);
  private service = inject(ServiceVinilos);
  private carritoService = inject(ServiceCarrito);

  vinilo?: InterfaceVinilo;

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.cargando = true;

      this.service.getVinilo(id).subscribe({
        next: (data) => {
          this.vinilo = data;
          this.cargando = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('ERROR:', err);
          this.cargando = false;
        }
      });
    });
  }

  incrementar() {
    this.cantidad++;
  }

  decrementar() {
    if (this.cantidad > 1) this.cantidad--;
  }

  toggleFav() {
    this.esFavorito = !this.esFavorito;
  }

  agregarAlCarrito() {
    if (this.vinilo) {
      for (let i = 0; i < this.cantidad; i++) {
        this.carritoService.agregar(this.vinilo);
      }
    }
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: `Vinilo agregado al carrito`,
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true
    });
    

  }
}