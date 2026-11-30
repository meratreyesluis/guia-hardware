# Herramientas y seguridad

Para seguir esta guía necesitas un pequeño kit de herramientas físicas y algunos programas gratuitos.

## Herramientas físicas

- Destornillador de estrella (PH1 y PH2).
- **Pulsera antiestática** conectada a una parte metálica del chasis.
- Multímetro digital y, si es posible, un **comprobador de fuentes ATX**.
- Aire comprimido y alcohol isopropílico para limpiar contactos.

## Programas de diagnóstico

| Herramienta | Uso | Sistema |
| --- | --- | --- |
| MemTest86 | Test de memoria RAM desde USB arrancable | Independiente |
| Diagnóstico de memoria de Windows | Test rápido de RAM | Windows |
| memtester | Test de RAM desde el sistema | Linux |
| smartctl (smartmontools) | Lectura de datos SMART | Linux, Windows, macOS |
| CrystalDiskInfo | Lectura de SMART con interfaz gráfica | Windows |

En Linux (Debian/Ubuntu) puedes instalar las herramientas de consola con:

```bash
sudo apt update
sudo apt install smartmontools memtester lm-sensors
```

## Normas de seguridad

::: danger Peligro: alta tensión
**Nunca abras una fuente de alimentación.** Sus condensadores pueden mantener una carga peligrosa aunque esté desenchufada. Si la fuente falla, se sustituye completa.
:::

::: warning Antes de tocar nada
Apaga el equipo, desconecta el cable de corriente y pulsa el botón de encendido unos segundos para descargar la energía que quede en la placa.
:::
