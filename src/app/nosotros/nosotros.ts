import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './nosotros.html',
  styleUrl: './nosotros.css',
})
export class Nosotros {

  // ================= HERO =================
  titulo = 'VinylShop';

  descripcion =
    'Un proyecto nacido de la pasión por la música y el amor por los vinilos.';

  badges = ['6° semestre', 'ISC', 'Proyecto académico', 'Amantes de la música'];

  mision =
    'Queremos hacer que descubrir y comprar vinilos sea una experiencia tan buena como escucharlos.';

  // ================= BUSCADOR =================
  busqueda: string = '';

  miembroSeleccionado: any = null;

  // ================= EQUIPO =================
  team = [
    {
      initials: 'AY',
      name: 'Alexa Yalee',
      role: 'Frontend Developer',
      skill: 'Angular',
      descripcion: 'Desarrollo de interfaces modernas y experiencia de usuario.',
      avatarClass: 'av-purple'
    },
    {
      initials: 'IL',
      name: 'Italia Lucero',
      role: 'Fullstack Developer',
      skill: 'Node.js MySQL Angular', 
      descripcion: 'API, lógica de negocio y conexión con base de datos.',
      avatarClass: 'av-blue'
    },
    {
      initials: 'JA',
      name: 'Juan Antonio',
      role: 'Frontend Manager',
      skill: 'Angular',
      descripcion: 'Diseño y administración de bases de datos.',
      avatarClass: 'av-pink'
    }
  ];

  // ================= FILTRO =================
  equipoFiltrado() {
    return this.team.filter(member =>
      member.name.toLowerCase().includes(this.busqueda.toLowerCase())
    );
  }

  // ================= EVENTOS =================
  seleccionarMiembro(member: any) {
    this.miembroSeleccionado = member;
  }

  cerrarDetalle() {
    this.miembroSeleccionado = null;
  }

  // ================= CARDS =================
  whyCards = [
    {
      icon: 'Musica',
      title: 'Sonido auténtico',
      text: 'El vinilo ofrece una experiencia musical única.'
    },
    {
      icon: 'Vinilos',
      title: 'Coleccionables',
      text: 'Cada disco es una pieza especial.'
    },
    {
      icon: 'Gustos',
      title: 'Pasión musical',
      text: 'Escuchar música se vuelve un ritual.'
    }
  ];

  // ================= TECNOLOGÍAS =================
  techs = [
    { name: 'Angular', main: true },
    { name: 'TypeScript', main: true },
    { name: 'Node.js', main: false },
    { name: 'MySQL', main: false },
    { name: 'HTML / CSS', main: false },
    { name: 'Git', main: false },
    { name: 'Bootstrap / SCSS', main: false },
  ];
}