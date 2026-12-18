import { Component } from '@angular/core';
import { Proyectos } from '../secciones/proyectos';
import { Resenas } from '../secciones/resenas';
import { Sobre } from '../secciones/sobre';

@Component({
  selector: 'app-inicio',
  imports: [Sobre, Proyectos, Resenas],
  templateUrl: './inicio.html',
})
export class Inicio {}
