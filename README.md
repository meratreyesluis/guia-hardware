# Guía de Diagnóstico y Reparación de Hardware

Web de documentación técnica hecha con [VitePress](https://vitepress.dev) por **Luis Merat Reyes**.
Temas: test de memoria RAM, diagnóstico de discos con SMART y comprobación de fuentes de alimentación.

## Comandos

```bash
npm install          # instalar dependencias
npm run docs:dev     # servidor de desarrollo
npm run docs:build   # compilar la web en docs/.vitepress/dist
npm run docs:preview # previsualizar la versión compilada
```

El despliegue en GitHub Pages es automático con GitHub Actions al hacer push a `main`
(`.github/workflows/deploy.yml`). En el repositorio: *Settings → Pages → Source: GitHub Actions*.
