import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ServiceBusqueda {
    private terminoBusqueda = new BehaviorSubject<string>('');

  // observable para escuchar cambios
  termino$ = this.terminoBusqueda.asObservable();

  // actualizar búsqueda
  setBusqueda(termino: string) {
    this.terminoBusqueda.next(termino);
  }

}

