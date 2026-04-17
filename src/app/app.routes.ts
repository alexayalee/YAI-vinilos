import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Catalogo } from './catalogo/catalogo';
import { Vinilo } from './vinilo/vinilo';
import { Carrito } from './carrito/carrito';
import { Nosotros } from './nosotros/nosotros';
import { NotFound } from './not-found/not-found';
import { Admin } from './admin/admin';
import { Contacto } from './contacto/contacto';


//AQUI ESTAN LAS 7 RUTAS
export const routes: Routes = [
    {path: '', component: Home},                        //INICIO
    {path: 'catalogo', component: Catalogo},            //CATALOGO DE VINILOS
    {path: 'admin', component: Admin},          //NOVEDADES 
    {path: 'vinilo/:id', component: Vinilo},            //DETALLES DE LOS VINILOS
    {path: 'carrito', component: Carrito},              //CARRITO
    {path: 'nosotros', component: Nosotros},            //NOSOTROS
    {path: 'contacto', component: Contacto },           //CONTACTANOS
    {path: '**', component: NotFound}                   //ERROR 
];
