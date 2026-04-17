import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ServiceVinilos } from '../service-vinilos';
import { InterfaceVinilo } from '../interface-vinilo';
import { ServiceCarrito } from '../service-carrito';
import { CardVinilo } from '../card-vinilo/card-vinilo';
import { SkeletonCard } from '../skeleton-card/skeleton-card';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ServiceBusqueda } from '../service-busqueda';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';



@Component({
  selector: 'app-catalogo',
  standalone: true,
imports: [CommonModule, RouterLink, RouterLinkActive, CardVinilo, FormsModule, SkeletonCard],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css',
})
export class Catalogo {
  cargando = true;
  private cdr = inject(ChangeDetectorRef);
  private vinilosService = inject(ServiceVinilos);
  private carritoService = inject(ServiceCarrito);
  private busquedaService = inject(ServiceBusqueda);
  //para los query param
  private route = inject(ActivatedRoute);
  vinilos: InterfaceVinilo[] = [];
  vinilosFiltrados: InterfaceVinilo[] = [];
  terminoActual: string = '';
  generoActual: string = 'todos';
  
ngOnInit() {
  this.vinilosService.getVinilos().subscribe({
    next: (data) => {
      this.vinilos = data;

      // QUERY PARAMS
      this.route.queryParams.subscribe(params => {
        this.generoActual = params['genero'] || 'todos';
        this.aplicarFiltros();
      });

      // BUSQUEDA
      this.busquedaService.termino$.subscribe(termino => {
        this.terminoActual = termino;
        this.aplicarFiltros();
      });

      this.cargando = false;
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error('ERROR API:', err);
      this.cargando = false;
    }
  });
}

  verDetalle(id: number) {
    console.log('Ir a detalle', id);
  }

  agregarCarrito(v: InterfaceVinilo) {
    this.carritoService.agregar(v);
    Swal.fire({
      icon: 'success',
      title: 'Agregado al carrito 🛒',
      text: `${v.nombre} fue añadido`,
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true
    });
  }

aplicarFiltros() {
  this.vinilosFiltrados = this.vinilos.filter(v => {

    const coincideGenero =
      this.generoActual === 'todos' ||
      v.genero?.toLowerCase() === this.generoActual.toLowerCase();

    const coincideBusqueda =
      !this.terminoActual ||
      v.nombre?.toLowerCase().includes(this.terminoActual.toLowerCase()) ||
      v.artista?.toLowerCase().includes(this.terminoActual.toLowerCase());

    return coincideGenero && coincideBusqueda;
  });
}

  limpiarFiltros() {
    this.generoActual = 'todos';
    this.terminoActual = '';
    this.aplicarFiltros();
  }
}

