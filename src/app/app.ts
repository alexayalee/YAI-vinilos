import { Component, signal, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, Router } from '@angular/router';
import { ServiceBusqueda } from './service-busqueda';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend_TiendaVinilos');

  private router = inject(Router);
  private busquedaService = inject(ServiceBusqueda);

  buscar(event: any) {
    const valor = event.target.value;
    this.busquedaService.setBusqueda(valor);
  }

  navegarA(ruta: string) {
    this.router.navigate([ruta]);
  }
}
