# Diagnóstico de discos con SMART

**S.M.A.R.T.** (*Self-Monitoring, Analysis and Reporting Technology*) es un sistema que llevan los discos duros y SSD para vigilar su propio estado. El disco guarda contadores de errores, temperatura y horas de uso que podemos leer para **anticipar una avería antes de perder datos**.

## Cómo leer un informe SMART

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; margin: 1rem 0; align-items: center;">
  <div>
    <img src="/capturas/smart.svg" alt="Informe SMART de un disco en estado de precaución" style="width: 100%; border-radius: 8px;" />
  </div>
  <div>

Cada atributo tiene un **valor actual** (normalizado, cuanto más alto mejor), un **umbral** y un **valor bruto** con el dato real.

En la captura el disco está en **precaución**: tiene **96 sectores reasignados** (ID `05`) y **12 sectores pendientes** (ID `C5`). El disco ya está sustituyendo zonas dañadas. Hay que **hacer copia de seguridad cuanto antes** y planificar su cambio.

  </div>
</div>

## Atributos más importantes

| ID | Atributo | Qué indica | Valor bruto preocupante |
| --- | --- | --- | --- |
| 05 | Reallocated Sectors Count | Sectores dañados sustituidos por otros de reserva | Mayor que 0 y creciendo |
| C5 (197) | Current Pending Sector | Sectores inestables pendientes de reasignar | Cualquier valor mayor que 0 |
| C6 (198) | Offline Uncorrectable | Sectores que no se han podido leer | Cualquier valor mayor que 0 |
| C7 (199) | UDMA CRC Error Count | Errores de comunicación | Suele ser el **cable SATA** |
| C2 (194) | Temperature | Temperatura del disco | Más de 50 °C de forma continua |
| 09 | Power-On Hours | Horas de funcionamiento | Informativo |

::: tip Truco: errores CRC
Si solo sube el atributo **C7 (UDMA CRC Error Count)**, el disco suele estar bien: cambia el **cable SATA** o el puerto de la placa antes de cambiar el disco.
:::

## Leer SMART con smartctl

`smartctl` forma parte del paquete **smartmontools** y funciona en Linux, Windows y macOS.

Ver la información básica y el resultado global del test:

```bash
sudo smartctl -i /dev/sda        # modelo, número de serie y si SMART está activo
sudo smartctl -H /dev/sda        # resultado global: PASSED o FAILED
```

Ver la tabla completa de atributos:

```bash
sudo smartctl -A /dev/sda
```

En un SSD NVMe el dispositivo se llama de otra forma y los datos son distintos (porcentaje de vida usado, errores de integridad):

```bash
sudo smartctl -a /dev/nvme0
```

## Lanzar autotests del disco

El propio disco puede hacer una prueba interna mientras el equipo sigue funcionando:

```bash
sudo smartctl -t short /dev/sda   # test corto, unos 2 minutos
sudo smartctl -t long /dev/sda    # test largo, puede tardar horas
sudo smartctl -l selftest /dev/sda  # ver el resultado
```

::: warning Un "PASSED" no garantiza nada
El resultado global `PASSED` solo cambia a `FAILED` cuando el disco ya está muy mal. **Revisa siempre los atributos 05, C5 y C6**, aunque el resumen diga que todo va bien.
:::

## ¿Qué hacer según el resultado?

1. **Todo a 0 y temperatura normal**: el disco está sano.
2. **Solo errores CRC**: cambiar cable SATA y volver a revisar al cabo de unos días.
3. **Sectores reasignados estables**: vigilar cada semana y tener copia de seguridad.
4. **Sectores pendientes o reasignados en aumento**: copia de seguridad **inmediata** y sustituir el disco.
