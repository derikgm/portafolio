import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { proyectos as lista } from '../datos/proyectos';

@Component({
  selector: 'app-proyectos',
  imports: [RouterLink],
  templateUrl: './proyectos.html',
})
export class Proyectos {
  protected readonly proyectos = lista;
}
