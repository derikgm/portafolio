export interface Proyecto {
  nombre: string;
  url: string;
  /** Ruta interna que explica el proyecto, p. ej. '/proyectos/lamp'. */
  ruta?: string;
  imagen?: string;
  descripcion?: string;
}

export const lampara: Proyecto = {
  nombre: 'Lámpara',
  url: 'https://github.com/derikgm/Lampara',
  ruta: '/proyectos/lamp',
  imagen: 'lampara.svg',
  descripcion:
    'Aplicación de escritorio para memorizar citas bíblicas con repaso espaciado FSRS. Local, sin cuentas ni nube. Tauri 2 · Rust · React.',
};

// Proyectos del portafolio. Las URLs se agregan también en el
// archivo 'repositorios' de la raíz del proyecto.
export const proyectos: Proyecto[] = [lampara];
