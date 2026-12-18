# Portafolio

Portafolio personal de Derik Gonzalez.

## Secciones

- **Sobre mí**: perfil, graduado en Ciencias Informáticas (UCI), Cuba.
- **Proyectos**: enlaces a los proyectos en GitHub.

## Puesta en marcha

```bash
npm install
npm start
```

La app queda disponible en `http://localhost:4200/`.

## Comandos

| Comando          | Descripción                                               |
| ---------------- | --------------------------------------------------------- |
| `npm start`      | Levanta el servidor de desarrollo con recarga en caliente |
| `npm run build`  | Compila para producción en `dist/portafolio/`           |
| `npm test`       | Ejecuta las pruebas unitarias con Vitest                |

## Estructura

```
src/
├── index.html
├── main.ts
├── styles.css               Tailwind CSS + tema de marca
└── app/
    ├── app.ts               Componente raíz: encabezado, secciones y pie
    ├── app.html
    ├── app.config.ts        Proveedores globales
    ├── datos/
    │   └── proyectos.ts     Datos de los proyectos
    └── secciones/
        ├── sobre.ts         Sección "Sobre mí"
        └── proyectos.ts     Sección "Proyectos"
```

> El archivo [`repositorios`](repositorios) en la raíz del proyecto es
> donde van los enlaces de los proyectos.
