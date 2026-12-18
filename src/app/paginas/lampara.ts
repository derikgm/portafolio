import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lampara } from '../datos/proyectos';
import { Resenas } from '../secciones/resenas';

interface Caracteristica {
  titulo: string;
  texto: string;
}

@Component({
  selector: 'app-lampara',
  imports: [RouterLink, Resenas],
  templateUrl: './lampara.html',
})
export class Lampara {
  protected readonly proyecto = lampara;
  protected readonly caracteristicas: Caracteristica[] = [
    {
      titulo: 'Dos direcciones',
      texto:
        'Ver el texto y recordar la cita; ver la cita y recordar el texto. Cada dirección aprende por separado.',
    },
    {
      titulo: 'Repaso espaciado FSRS',
      texto:
        'Cuatro calificaciones —Otra vez, Difícil, Bien, Fácil— y retención objetivo del 90 %.',
    },
    {
      titulo: 'Cartas temáticas',
      texto:
        'Agrupa citas por tema, elige qué direcciones practica cada carta y cómo se considera «dominada».',
    },
    {
      titulo: 'Sesión adaptativa',
      texto:
        'Las citas nuevas se revelan y se califican; las maduras te piden escribir la referencia.',
    },
    {
      titulo: '«Ya lo sé»',
      texto:
        'Marca una cita como conocida y pásala a un mantenimiento lejano, con opción de deshacer.',
    },
    {
      titulo: 'Captura rápida',
      texto:
        'Pega un bloque con la referencia y la app la detecta; importa listas en JSON o CSV.',
    },
    {
      titulo: 'Todo local',
      texto:
        'SQLite en tu equipo, exportación y restauración manuales. Sin cuentas, sin telemetría, sin nube.',
    },
  ];

  protected readonly stack = [
    'Tauri 2',
    'Rust',
    'React',
    'TypeScript',
    'Vite',
    'Tailwind CSS',
    'SQLite',
  ];
}
