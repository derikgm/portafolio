import { Component, input } from '@angular/core';
import { Proyecto, proyectos } from '../datos/proyectos';

// Repo donde llegan las reseñas «General».
// Cambiar si el repo del portafolio tiene otro nombre en GitHub.
const REPO_GENERAL = 'derikgm/Portafolio';

function repoDeUrl(url: string): string {
  return url
    .replace(/^https?:\/\/github\.com\//, '')
    .replace(/\.git$/, '')
    .replace(/\/$/, '');
}

@Component({
  selector: 'app-resenas',
  templateUrl: './resenas.html',
})
export class Resenas {
  protected readonly proyectos = proyectos;

  /** Proyecto fijo (página de detalle): si está, el formulario no pide proyecto. */
  readonly proyecto = input<Proyecto | null>(null);

  /** 'marca' = rojo del portafolio, 'verde' = verde de Lámpara. */
  readonly tono = input<'marca' | 'verde'>('marca');

  protected get tituloClase(): string {
    return this.tono() === 'verde'
      ? 'text-2xl font-semibold text-verde'
      : 'text-2xl font-semibold text-marca';
  }

  protected get botonClase(): string {
    const base =
      'mt-5 w-full cursor-pointer rounded-md px-5 py-2.5 text-sm font-medium transition-colors sm:w-auto';
    return this.tono() === 'verde'
      ? `${base} bg-verde text-fondo hover:bg-verde-hover`
      : `${base} bg-marca text-white hover:bg-marca-hover`;
  }

  protected enviar(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const datos = new FormData(form);

    const fijo = this.proyecto();
    const nombreProyecto = fijo
      ? fijo.nombre
      : String(datos.get('proyecto') ?? 'General');
    const nombre = String(datos.get('nombre') ?? '').trim();
    const texto = String(datos.get('texto') ?? '').trim();
    if (!texto) return;

    const repo = fijo
      ? repoDeUrl(fijo.url)
      : nombreProyecto === 'General'
        ? REPO_GENERAL
        : repoDeUrl(
            this.proyectos.find((p) => p.nombre === nombreProyecto)?.url ??
              `https://github.com/${REPO_GENERAL}`,
          );

    const titulo = `[Reseña] ${nombreProyecto}${nombre ? ` — ${nombre}` : ''}`;
    const cuerpo = [
      `**Proyecto:** ${nombreProyecto}`,
      `**Nombre:** ${nombre || '(anónimo)'}`,
      '',
      texto,
    ].join('\n');

    const href =
      `https://github.com/${repo}/issues/new` +
      `?title=${encodeURIComponent(titulo)}` +
      `&body=${encodeURIComponent(cuerpo)}`;
    window.open(href, '_blank', 'noopener');
    form.reset();
  }
}
