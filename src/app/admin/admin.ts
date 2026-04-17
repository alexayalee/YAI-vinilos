import { Component, inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ServiceVinilos } from '../service-vinilos';
import { InterfaceVinilo } from '../interface-vinilo';
// Agrega el import
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin implements OnInit {

  private fb      = inject(FormBuilder);
  private service = inject(ServiceVinilos);
  // Agrega la inyección
  private cdr = inject(ChangeDetectorRef);
  

  vinilos: InterfaceVinilo[] = [];
  modoEdicion   = false;
  idEditando: number | null = null;
  cargando      = false;
  mensajeExito  = '';
  confirmarEliminarId: number | null = null;

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    precio: [0,  [Validators.required, Validators.min(1), Validators.max(10000)]],
    imagen: ['', [Validators.required, Validators.pattern('https?://.+'), Validators.minLength(10)]]
  });

  ngOnInit() {
    this.cargarVinilos();
  }



  cargarVinilos() {
    this.cargando = true;
    this.service.getVinilos().subscribe({
      next: (data) => {
        this.vinilos = data;
        this.cargando = false;
        this.cdr.detectChanges(); // ← esta línea es la clave
      },
      error: () => {
        this.cargando = false;
        this.cdr.detectChanges();
      }
    });
  }

  guardar() {
    if (this.form.invalid) return;

    if (this.modoEdicion && this.idEditando !== null) {
      this.service.actualizarVinilo(this.idEditando, this.form.value).subscribe(() => {
        this.mostrarExito('Vinilo actualizado correctamente');
        this.cancelarEdicion();
        this.cargarVinilos();
      });
    } else {
      this.service.crearVinilo(this.form.value).subscribe(() => {
        this.mostrarExito('Vinilo agregado correctamente');
        this.form.reset();
        this.cargarVinilos();
      });
    }
  }

  editarVinilo(v: InterfaceVinilo) {
    this.modoEdicion  = true;
    this.idEditando   = v.id;
    this.form.setValue({ nombre: v.nombre, precio: v.precio, imagen: v.imagen });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelarEdicion() {
    this.modoEdicion = false;
    this.idEditando  = null;
    this.form.reset();
  }

  pedirConfirmacion(id: number) {
    this.confirmarEliminarId = id;
  }

  cancelarEliminacion() {
    this.confirmarEliminarId = null;
  }

  confirmarEliminar() {
    if (this.confirmarEliminarId === null) return;
    this.service.eliminarVinilo(this.confirmarEliminarId).subscribe(() => {
      this.mostrarExito('Vinilo eliminado');
      this.confirmarEliminarId = null;
      this.cargarVinilos();
    });
  }

  mostrarExito(msg: string) {
    this.mensajeExito = msg;
    setTimeout(() => this.mensajeExito = '', 3000);
  }
}