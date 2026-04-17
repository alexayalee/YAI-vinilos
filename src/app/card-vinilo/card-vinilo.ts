import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InterfaceVinilo } from '../interface-vinilo';

@Component({
  selector: 'app-card-vinilo',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './card-vinilo.html',
  styleUrl: './card-vinilo.css',
})
export class CardVinilo {
  imgBaseUrl = 'https://tiendavinilosbackend.onrender.com/uploads/';
  
  @Input() vinilo!: InterfaceVinilo;

  @Output() agregar = new EventEmitter<InterfaceVinilo>();

  onAgregar() {
    this.agregar.emit(this.vinilo);
  }
}
