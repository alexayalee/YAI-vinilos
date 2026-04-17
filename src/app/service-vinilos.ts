import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { InterfaceVinilo } from './interface-vinilo';

@Injectable({
  providedIn: 'root',
})
export class ServiceVinilos {
  private http = inject(HttpClient);

 private API_URL = 'https://tiendavinilosbackend.onrender.com/api/vinilos';
 

  // GET TODOS
  getVinilos() {
    return this.http.get<InterfaceVinilo[]>(this.API_URL);
  }

  // GET POR ID
  getVinilo(id: number) {
    return this.http.get<InterfaceVinilo>(`${this.API_URL}/${id}`);
  }

  // POST
  crearVinilo(vinilo: any) {
    return this.http.post(this.API_URL, vinilo);
  }

  // PUT
  actualizarVinilo(id: number, vinilo: any) {
    return this.http.put(`${this.API_URL}/${id}`, vinilo);
  }

  // DELETE
  eliminarVinilo(id: number) {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}
