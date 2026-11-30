# Test de memoria RAM

Un módulo de RAM defectuoso puede provocar fallos muy variados: pantallazos azules (`MEMORY_MANAGEMENT`, `PAGE_FAULT_IN_NONPAGED_AREA`), cierres de programas, archivos que se corrompen al copiarlos o pitidos al arrancar.

## Cómo leer un test de memoria

<div style="display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; margin: 1rem 0; align-items: center;">
  <div>
    <img src="/capturas/ram.svg" alt="Pantalla de un test de memoria RAM con dos errores" style="width: 100%; border-radius: 8px;" />
  </div>
  <div>

Un test de memoria escribe patrones en toda la RAM y luego comprueba que se leen igual. Se organiza en **pasadas** y cada pasada ejecuta varios **tests** (direcciones, inversiones, bloques, números aleatorios...).

En la captura, la memoria ha superado casi todos los tests, pero el **test #7** ha encontrado **2 errores** en la dirección `0x2F4A1C800`. Con que aparezca **un solo error**, la memoria ya no es fiable.

  </div>
</div>

::: tip ¿Cuántas pasadas hacer?
Para un diagnóstico serio deja que se completen **al menos 4 pasadas**. Algunos fallos solo aparecen cuando el módulo se calienta tras un rato de trabajo.
:::

## Opción 1: MemTest86 desde un USB

Es la prueba más fiable porque se ejecuta **sin arrancar el sistema operativo**, así que puede comprobar casi toda la memoria.

1. Descarga la imagen USB de MemTest86 desde su web oficial.
2. Grábala en un pendrive con la herramienta incluida o con `dd` en Linux.
3. Arranca el equipo desde el USB (tecla `F12`, `F8` o `Esc` según la placa).
4. Deja que termine las 4 pasadas y revisa el resumen.

En Linux, para grabar la imagen en el pendrive (comprueba antes que `/dev/sdX` es el USB):

```bash
lsblk                                   # identifica el pendrive
sudo dd if=memtest86-usb.img of=/dev/sdX bs=4M status=progress
sync
```

::: warning Cuidado con dd
`dd` borra por completo el dispositivo de destino. Si te equivocas de letra puedes borrar tu propio disco.
:::

## Opción 2: Diagnóstico de memoria de Windows

Es más rápido pero menos exhaustivo. Se lanza desde *Ejecutar* (`Win + R`):

```powershell
mdsched.exe
```

Tras reiniciar, el resultado se consulta en el **Visor de eventos**, en *Registros de Windows → Sistema*, filtrando por el origen `MemoryDiagnostics-Results`.

## Opción 3: memtester en Linux

Permite probar una parte de la RAM sin reiniciar. Por ejemplo, 2 GB durante 3 pasadas:

```bash
sudo memtester 2G 3
```

## Aislar el módulo defectuoso

Si el test da errores y el equipo tiene varios módulos:

1. Deja **un solo módulo** en la ranura principal (consulta el manual de la placa, suele ser `A2`).
2. Repite el test.
3. Cambia de módulo y repite. Si un módulo falla en cualquier ranura, **el módulo es el defectuoso**.
4. Si todos los módulos fallan solo en una ranura, el problema está en la **placa base**.

::: info Antes de cambiar el módulo
Desactiva los perfiles **XMP/EXPO** en la BIOS y prueba de nuevo. Un overclock de memoria inestable da errores aunque los módulos estén bien. Limpiar los contactos con una goma de borrar también resuelve muchos fallos.
:::
