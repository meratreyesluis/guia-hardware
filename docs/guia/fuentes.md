# Fuentes de alimentación

La fuente de alimentación (PSU) convierte la corriente alterna del enchufe en las tensiones continuas que necesitan los componentes. Una fuente defectuosa puede causar que el equipo **no arranque**, que **se apague bajo carga** o incluso que dañe otras piezas.

## Síntomas típicos

- El equipo no hace nada al pulsar el botón de encendido.
- Arranca un segundo y se apaga.
- Se reinicia o se apaga al jugar, renderizar o con mucha carga.
- Olor a quemado, ventilador de la fuente parado o ruidos (pitidos agudos o *coil whine*).

## Cómo leer un comprobador de fuentes

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; margin: 1rem 0; align-items: center;">
  <div>
    <img src="/capturas/fuente.svg" alt="Lecturas de un comprobador de fuentes ATX con el raíl de +12V bajo" style="width: 100%; border-radius: 8px;" />
  </div>
  <div>

Un **comprobador de fuentes ATX** se conecta al conector de 24 pines y a los de periféricos, y muestra la tensión de cada raíl y la señal **Power Good (PG)**.

En la captura todos los raíles están bien excepto el de **+12 V**, que marca **11,38 V**, por debajo del mínimo de 11,40 V. Como el +12 V alimenta al procesador y a la gráfica, esta fuente fallará **bajo carga**: hay que **sustituirla**.

  </div>
</div>

## Tolerancias del estándar ATX

| Raíl | Valor nominal | Mínimo | Máximo | Color del cable |
| --- | --- | --- | --- | --- |
| +3,3 V | 3,3 V | 3,14 V | 3,47 V | Naranja |
| +5 V | 5 V | 4,75 V | 5,25 V | Rojo |
| +12 V | 12 V | 11,40 V | 12,60 V | Amarillo |
| -12 V | -12 V | -10,80 V | -13,20 V | Azul |
| +5 VSB | 5 V | 4,75 V | 5,25 V | Morado |

## Prueba del clip (arranque sin placa)

Sirve para comprobar si la fuente **enciende** sin depender de la placa base.

1. Desconecta la fuente de todos los componentes.
2. En el conector de 24 pines, une con un clip el cable **verde (PS_ON)** con cualquier cable **negro (GND)**.
3. Enchufa la fuente y enciende el interruptor trasero: el ventilador debe girar.

::: warning Atención
La prueba del clip solo indica que la fuente **arranca**, no que entregue tensiones correctas. Hay que medir los raíles con un comprobador o un multímetro.
:::

## Medir con un multímetro

Con el multímetro en **voltios de corriente continua (V⎓)**, la punta negra en un pin negro y la roja en el pin del raíl que quieras medir. Compara el valor con la tabla de tolerancias.

## Vigilar tensiones desde Linux

Si el equipo arranca, la placa base informa de las tensiones que mide. Con `lm-sensors`:

```bash
sudo sensors-detect --auto   # detecta los chips de sensores
sensors                      # muestra tensiones, temperaturas y ventiladores
```

Para ver si la tensión cae al poner el equipo bajo carga, puedes dejar los valores actualizándose mientras ejecutas una prueba de estrés:

```bash
watch -n 1 sensors
```

::: danger No abras la fuente
Aunque esté desenchufada, los condensadores internos pueden conservar tensiones peligrosas. Una fuente averiada se **sustituye entera** por otra de potencia y certificación (80 PLUS) adecuadas.
:::
