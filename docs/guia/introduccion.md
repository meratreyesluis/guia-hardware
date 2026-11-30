# Introducción

Esta guía reúne los procedimientos básicos para **diagnosticar y reparar averías de hardware** en un ordenador de sobremesa o portátil. Se centra en los tres componentes que más fallos provocan y que más cuesta identificar a simple vista:

- **La memoria RAM**, responsable de pantallazos azules, reinicios aleatorios y archivos corruptos.
- **Los discos duros y SSD**, cuyo deterioro se puede anticipar leyendo los datos **SMART**.
- **La fuente de alimentación**, que puede provocar apagados bajo carga o que el equipo no arranque.

## Método de trabajo

Antes de cambiar piezas al azar, conviene seguir siempre el mismo orden:

1. **Recoger síntomas**: qué ocurre, cuándo ocurre y desde cuándo.
2. **Descartar lo sencillo**: cables, conexiones, polvo y temperatura.
3. **Probar cada componente por separado** con una herramienta de diagnóstico.
4. **Sustituir solo la pieza confirmada** como defectuosa y volver a probar.

::: tip Consejo
Anota cada prueba que hagas y su resultado. Un registro ordenado evita repetir pasos y te permite justificar la reparación ante el cliente.
:::

## Tabla rápida de síntomas

| Síntoma | Causa más probable | Dónde mirar |
| --- | --- | --- |
| Pantallazos azules aleatorios | Memoria RAM | [Test de memoria RAM](./memoria-ram) |
| Pitidos al arrancar y sin imagen | Memoria RAM o gráfica | [Test de memoria RAM](./memoria-ram) |
| El equipo va lento y se oyen chasquidos | Disco duro | [Discos y SMART](./discos-smart) |
| Se apaga al jugar o renderizar | Fuente o temperatura | [Fuentes de alimentación](./fuentes) |
| No enciende nada | Fuente de alimentación | [Fuentes de alimentación](./fuentes) |

::: info Alcance
Esta guía está pensada para un nivel de ciclo formativo de informática. No sustituye al servicio técnico del fabricante cuando el equipo está en garantía.
:::
