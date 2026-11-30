import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lang: 'es-ES',
  title: 'Guía de Hardware',
  description: 'Guía de diagnóstico y reparación de hardware: test de memoria RAM, diagnóstico de discos con SMART y comprobación de fuentes de alimentación.',
  base: '/guia-hardware/',
  lastUpdated: true,
  head: [['link', { rel: 'icon', href: '/guia-hardware/favicon.svg' }]],

  themeConfig: {
    logo: '/favicon.svg',

    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Guía', link: '/guia/introduccion' },
      {
        text: 'Diagnóstico',
        items: [
          { text: 'Memoria RAM', link: '/guia/memoria-ram' },
          { text: 'Discos (SMART)', link: '/guia/discos-smart' },
          { text: 'Fuentes de alimentación', link: '/guia/fuentes' }
        ]
      }
    ],

    sidebar: [
      {
        text: 'Primeros pasos',
        items: [
          { text: 'Introducción', link: '/guia/introduccion' },
          { text: 'Herramientas y seguridad', link: '/guia/herramientas' }
        ]
      },
      {
        text: 'Diagnóstico de componentes',
        items: [
          { text: 'Test de memoria RAM', link: '/guia/memoria-ram' },
          { text: 'Discos y SMART', link: '/guia/discos-smart' },
          { text: 'Fuentes de alimentación', link: '/guia/fuentes' }
        ]
      }
    ],

    outline: { level: [2, 3], label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    lastUpdated: { text: 'Última actualización' },
    returnToTopLabel: 'Volver arriba',
    sidebarMenuLabel: 'Menú',
    darkModeSwitchLabel: 'Tema',
    search: { provider: 'local' },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/meratreyesluis/guia-hardware' }
    ],

    footer: {
      message: 'Guía de Diagnóstico y Reparación de Hardware',
      copyright: 'Luis Merat Reyes · 2026'
    }
  }
})
